# Principles

These apply to every project, whatever it is built with. When two of them pull in different directions, the order decides: **safety, then the core function, then simplicity, then portability.** Licensing and record-keeping apply throughout.

The same rules are packaged as a Claude skill, `safe-dev-principles`, so they can be switched on by name in a chat. This file is the reference copy. If the two ever differ, this file wins, and the skill should be updated.

## 1. Safety first

- **The tool must not be a weakness.** It should give an attacker nothing to exploit and add no vulnerability to the system it runs on. We can't control what people do with a tool, but the tool itself shouldn't be harmful by design.
- **Assume it will be audited, attacked, studied and reused.** Every line should be defendable: you can say why it is there and why it is safe.
- **Smallest attack surface.** No feature, permission, network access or dependency that the core function doesn't need.
- **Defence in depth.** Don't rely on one protection. For example, a web page both avoids turning text into HTML and has a security policy that would block it.
- **Untrusted input is data, never code.** That includes what the user types, saved data and files. Check it where it enters, and treat text as text.
- **Never write your own cryptography.** Use the platform's own (such as Web Crypto) or a vetted library.
- **Follow the standards and best practice.** If a standard and safety ever conflict, keep safety and record the decision.
- **Write down the threat model** in SECURITY.md: what the tool protects against, what it can't, and how to report a problem privately.

## 2. The core function, and nothing more

- Users can do the core function fully, without weakening safety.
- They can't do anything the core function doesn't strictly need (least functionality, least privilege).
- **Fail early, fail safe.** Check input at the edges. Refuse bad input with a clear message, keep the last good state, and never crash, hang or leave half-done results.
- State every limit where the user sees it, and enforce it.

## 3. Simple, clean and transparent

- The minimum amount of code that is safe and functional, with a clear structure and best practice.
- Written so that someone with high-school knowledge and no background in the field can use it, and at least in principle understand, verify, reproduce, debug and modify it.
- Documentation: a README (what it is, how to use it, its limits), a tutorial (how it works step by step, how to check it, how to change it), SECURITY.md and comments in the code.
- Tests anyone can run with one command. Where possible, tests also tie the documentation to the code, so neither can drift.
- Tests run where others can repeat them: on Claude's own working computer and in continuous integration (GitHub Actions), including the check of the live page. The owner's personal computers and browsers are not used for testing, unless the project lives on that computer.
- Be honest about what the tool can and can't do, and about how each claim is known: tested automatically, tested by hand (with the date and device), or only expected.

## 4. Portable

- Works on any common platform, with open, standard formats.
- **No dependencies where reasonable.** If one is needed: reputable and battle-tested, pinned to an exact version with an integrity check, its licence compatible, and the reason recorded as a decision.
- **Works offline, ideally even on an air-gapped computer.** Nothing is fetched at run time. Building and testing should also work offline after a one-time setup.
- An early version may relax this when it would add too much complexity. Record the relaxation, and the plan to remove it, as a decision.

## 5. Free and open source, consistently

- Every project uses the **MIT Licence**, with the same holder (wzhang40). The licence includes the standard disclaimer of warranty and liability.
- Respect other people's rights: credit data and code as their licences require, keep third-party code out unless its licence fits (and record it), and note trademarks.
- Being clear about limits (principle 3) also protects users from relying on something the tool can't do.

## 6. Decisions are discussed and recorded

- When a direction or decision is proposed, discuss it briefly first: what is right or wrong with it, what is good or bad, the trade-offs and the alternatives. Then act.
- Record each major decision in the project's **DECISIONS.md**: the date, the context, the options, the decision and its trade-offs. A short entry is enough. Small, obvious choices don't need one.

## 7. Lessons are recorded

- Each project keeps a **LESSONS.md** of what was learned, especially surprises and mistakes.
- A lesson that applies beyond the project is also added to [LESSONS.md](LESSONS.md) here, with a link back.
- The project is as much about learning the techniques, and learning from each round of development, as about the tool itself.

## 8. Reusable tools are kept

- A tool built during a project that could help others moves to [tools/](tools/) here, once it meets these principles: it has tests and documentation and no surprises.
- Projects **copy** a tool rather than depend on this repository, so each project stays self-contained. They note the date or commit they copied.

## 9. Not just web pages

These principles apply to every kind of project. The appendix lists the concrete practices for the kinds built so far. Add a section when a new kind of project starts.

---

## Appendix A: single-file web pages

- One self-contained `index.html` with plain HTML, CSS and JavaScript. Works in any modern browser, from GitHub Pages and from a downloaded file.
- A `<meta>` Content Security Policy before any script or style, with:
  - `default-src 'none'`, `base-uri 'none'`, `form-action 'none'` and `require-trusted-types-for 'script'`
  - `script-src` and `style-src` listing only SHA-256 fingerprints
  - no `'unsafe-...'` source
  - anything else only if needed, limited to `'self'`, `blob:` or `data:`
- Text is handled with `.value` and `.textContent`, never `innerHTML`, `eval` or `new Function`. Spell-check and autocomplete are off on free-text fields.
- No side effects (downloads, storage, cookies, clipboard) unless they are the feature.
- Works in iPhone Lockdown Mode: no WebAssembly, WebGL, web fonts or Web Audio; system fonts only.
- ASCII-only files where practical (HTML entities, `\u` escapes).
- [tools/page-check](tools/page-check/README.md) checks these rules and updates the fingerprints.
- Repository: README, TUTORIAL (or EXPLAINED), SECURITY, LICENSE, DECISIONS, LESSONS, CLAUDE.md, `tests/` (run with `node --test`), `tools/` with its own README, and `.nojekyll`. Published with GitHub Pages and listed on https://wzhang40.github.io/.
- Continuous integration, if used: GitHub Actions pinned to commit SHAs, `permissions: contents: read`, `persist-credentials: false`, and time limits on tests and jobs.

## Appendix B: command-line tools and scripts

- Prefer the language's standard library: Python's, or Node.js's built-in modules.
- No network unless it is the feature. Then make it explicit and opt-in, use https only, and set timeouts.
- Arguments are checked before anything happens. Explicit input and output paths, and no overwriting without a flag.
- Never pass untrusted text to a shell (no `shell=True`, no string-built commands).
- Clear error messages, and exit codes: 0 for success, non-zero for each kind of failure.
- Tests with `python -m unittest` or `node --test`.
- If a dependency is unavoidable: exact versions with hashes (`pip install --require-hashes`, or npm's lockfile with `npm ci`).

## Appendix C: anything larger

- Split the project into small parts, each one following these principles and each with its own tests.
- Publish SHA-256 fingerprints of release files, and make builds reproducible: the same inputs give the same files.
- Write the threat model before the code.
