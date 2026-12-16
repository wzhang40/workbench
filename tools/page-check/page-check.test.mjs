// Tests for page-check.mjs. Run from the workbench folder: node --test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkPage, fixFingerprints, fingerprint, findBlocks } from './page-check.mjs';

const SCRIPT = "\n'use strict';\ndocument.getElementById('out').textContent = 'hi';\n";
const STYLE = '\n  body { font-family: system-ui, sans-serif; }\n';
const page = ({ policy, script = SCRIPT, style = STYLE, body = '<p id="out"></p>' } = {}) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<!-- A comment that mentions <script> and <style> must be ignored. -->
<meta http-equiv="Content-Security-Policy" content="${policy ?? `default-src 'none'; script-src '${fingerprint(script)}'; style-src '${fingerprint(style)}'; base-uri 'none'; form-action 'none'; require-trusted-types-for 'script'`}">
<style>${style}</style>
</head>
<body>
${body}
<script>${script}</script>
</body>
</html>
`;
const failures = html => checkPage(html).filter(r => !r.ok).map(r => r.rule);

test('a correct page passes every check', () => {
  assert.deepEqual(failures(page()), []);
});

test('text that changes length when lowercased (Turkish İ) does not hide the next block', () => {
  const html = page({ body: '<script type="application/json" id="d">{"name": "TÜRKİYE İİİİ"}</script>' });
  const blocks = findBlocks(html);
  assert.deepEqual(blocks.map(b => b.tag), ['style', 'script', 'script']);
  assert.equal(blocks[2].text, SCRIPT);
  assert.deepEqual(failures(html).filter(r => r !== 'ascii'), []);
});

test('comments that mention tags are not mistaken for blocks', () => {
  const blocks = findBlocks(page());
  assert.equal(blocks.length, 2);
  assert.deepEqual(blocks.map(b => b.tag), ['style', 'script']);
});

test('a changed script fails, and --fix-fingerprints repairs it without touching the rest', () => {
  const html = page().replace("'hi'", "'hello'");
  assert.deepEqual(failures(html), ['script-fingerprints']);
  const fixed = fixFingerprints(html);
  assert.deepEqual(failures(fixed), []);
  assert.equal(fixFingerprints(fixed), fixed, 'fixing twice changes nothing');
  assert.equal(fixed.replace(/'sha256-[^']+'/g, ''), html.replace(/'sha256-[^']+'/g, ''), 'only fingerprints change');
});

test('Windows line endings give the same fingerprint as the browser sees', () => {
  assert.equal(fingerprint('a\r\nb\rc\n'), fingerprint('a\nb\nc\n'));
  assert.deepEqual(failures(page().replace(/\n/g, '\r\n')), []);
});

test('a data block (type="text/plain") is not a script and needs no fingerprint', () => {
  const html = page().replace('</body>', '<script type="text/plain" id="data">Tokyo|Japan</script>\n</body>');
  assert.deepEqual(failures(html), []);
});

test('risky code is reported, and can be allowed by name', () => {
  const script = "\ndocument.body.innerHTML = location.hash;\nlocalStorage.setItem('a', 'b');\n";
  const html = page({ script });
  assert.deepEqual(failures(html), ['html', 'storage']);
  const allowed = checkPage(html, ['storage']);
  assert.ok(allowed.find(r => r.rule === 'storage').allowed);
  assert.ok(!allowed.find(r => r.rule === 'html').ok, 'allowing one rule does not allow others');
});

test('weak policies are reported', () => {
  const base = "default-src 'none'; base-uri 'none'; form-action 'none'; require-trusted-types-for 'script'";
  const hashes = `script-src '${fingerprint(SCRIPT)}'; style-src '${fingerprint(STYLE)}'`;
  assert.ok(failures(page({ policy: `${base}; ${hashes} 'unsafe-inline'` })).includes('no-unsafe'));
  assert.ok(failures(page({ policy: `${base}; ${hashes}; img-src *` })).includes('no-wide-sources'));
  assert.ok(failures(page({ policy: `${base}; ${hashes}; connect-src https:` })).includes('no-wide-sources'));
  assert.ok(failures(page({ policy: `${base}; ${hashes}; connect-src example.com` })).includes('no-wide-sources'));
  assert.ok(failures(page({ policy: `default-src 'self'; ${hashes}` })).includes('default-none'));
  assert.deepEqual(failures(page({ policy: `${base}; ${hashes}; media-src blob: 'self'` })), []);
});

test('outside files, inline handlers and unsafe links are reported', () => {
  assert.ok(failures(page({ body: '<img src="https://example.com/x.png" alt="">' })).includes('no-outside-files'));
  assert.ok(failures(page({ body: '<img src="//example.com/x.png" alt="">' })).includes('no-outside-files'));
  assert.ok(failures(page({ body: '<button onclick="go()">Go</button>' })).includes('no-inline-handlers'));
  assert.ok(failures(page({ body: '<a href="javascript:go()">Go</a>' })).includes('links-https'));
  assert.deepEqual(failures(page({ body: '<a href="https://example.com/">Example</a>' })), []);
});

test('a missing or duplicated policy is reported', () => {
  const html = page();
  const noPolicy = html.replace(/<meta http-equiv[^>]*>/, '');
  assert.deepEqual(failures(noPolicy), ['policy-present']);
  const twice = html.replace(/(<meta http-equiv[^>]*>)/, '$1\n$1');
  assert.deepEqual(failures(twice), ['policy-present']);
});

test('non-ASCII text is a note, not a failure', () => {
  const html = page({ body: '<p id="out">12 × 7</p>' });
  assert.deepEqual(failures(html), []);
  assert.ok(checkPage(html).find(r => r.rule === 'ascii').warning);
});
