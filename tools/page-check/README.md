# page-check

Checks a single-file web page against the [principles](../../PRINCIPLES.md), and keeps its Content Security Policy fingerprints up to date. It needs only Node.js 18 or later. It has no dependencies and uses no network.

```bash
node page-check.mjs index.html                       # check the page
node page-check.mjs index.html --allow=storage       # the page keeps data on the device on purpose
node page-check.mjs index.html --fix-fingerprints    # after editing the script or styles
```

It prints one line per check and exits with 0 if everything passes, 1 if any check fails, and 2 if the file can't be read. In a test:

```js
import { checkPage } from './page-check.mjs';
const failed = checkPage(html, ['storage']).filter(r => !r.ok);
```

## What it checks

| Rule | Passes when | Why |
| --- | --- | --- |
| `policy-present` | there is exactly one `Content-Security-Policy` `<meta>` tag | The policy is the page's main safety lock |
| `policy-first` | it comes before any script, style or link | Only what comes after the policy is covered |
| `default-none` | `default-src 'none'` | Anything not explicitly allowed is blocked |
| `base-uri`, `form-action` | both `'none'` | These two aren't covered by `default-src` |
| `trusted-types` | `require-trusted-types-for 'script'` | Chrome and Edge refuse to turn text into HTML or code |
| `no-unsafe` | no `'unsafe-...'` source | Those switch off the protection |
| `no-wide-sources` | only quoted keywords, fingerprints, `blob:` and `data:` | Naming another site, or `*`, lets the page talk to it |
| `script-fingerprints`, `style-fingerprints` | the policy lists exactly the fingerprints of the page's blocks | Otherwise the browser blocks the page, or allows code that's gone |
| `script-hash-only`, `style-hash-only` | those directives list only fingerprints | Only the page's own code may run |
| `no-outside-files` | nothing is loaded from another site | A file from elsewhere can change under you |
| `no-inline-handlers`, `no-style-attributes` | no `onclick=` or `style=` attributes | The policy blocks them, so they would silently not work |
| `links-https` | links are `https:`, relative or `#` | `javascript:` and `data:` links can run code |
| `html` | no `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write` | They turn text into HTML: the usual way code gets injected |
| `eval` | no `eval`, `new Function`, or text passed to `setTimeout` | They run text as code |
| `network` | no `XMLHttpRequest`, `WebSocket`, `EventSource`, `sendBeacon` | The page should not talk to the network |
| `fetch` | no `fetch(` | Allow it only for the page's own files |
| `storage` | no `localStorage`, `sessionStorage`, `indexedDB`, cookies | Allow it only when keeping data is the feature |
| `worker` | no service workers or workers | Background code; allow it only when needed |
| `window` | no `window.open` or changing `location` | The page should stay where it is |
| `ascii` (a note, never a failure) | the file is plain ASCII | It then reads the same in any text encoding |

`--allow` takes rule names, separated by commas. Write down why in the project's DECISIONS.md.

## How it works, and its limits

- It reads the page in order and skips HTML comments, so a comment that mentions `<script>` isn't mistaken for a real block.
- A fingerprint is the SHA-256 of a block's exact text, after line endings are turned into `\n` (the browser does the same), in base64.
- `<script type="text/plain">` and other non-JavaScript types are data, so they need no fingerprint.
- It reads code as text, not as a program, so a JavaScript comment that names a risky feature also counts. Reword the comment rather than allowing the rule.
- It expects the policy tag written as `<meta http-equiv="Content-Security-Policy" content="...">`, in that order.
- It is a safety net, not a proof. It can't see what the code does at run time. Browser tests and reading the code are still needed.

## Using it in a project

Copy `page-check.mjs` into the project (for example `tests/page-check.mjs`) and note the date or commit you copied, so each project stays self-contained. Tested on the five pages published so far.

Run the tests from the workbench folder with `node --test`.
