# Lessons

Lessons from my projects that apply beyond the project where they were learned. Each one links to where it came from. Newest projects first.

## Standards and correctness

- **Check a hand-written optimizer three ways:** exact brute force on small random problems, a textbook trap (Beale's cycling example for the simplex method), and a certificate checked on every real answer (LP duality). ([cheapest-diet](https://github.com/wzhang40/cheapest-diet/blob/main/LESSONS.md))
- **Verify a data mirror against the publisher's own counts.** With USDA's servers unreachable, a GitHub copy of its nutrient database matched USDA's documented counts exactly (8,789 foods, 679,045 rows), which made it usable. ([cheapest-diet](https://github.com/wzhang40/cheapest-diet/blob/main/LESSONS.md))
- **A summarizing web reader can misreport a number.** One fetch said a BLS price was missing; fetching the row again showed it, consistent with the table's own percent changes. Check fetched numbers against something else on the same page. ([cheapest-diet](https://github.com/wzhang40/cheapest-diet/blob/main/LESSONS.md))
- **Cross-check reference data against a second, independent source.** The Bright Star Catalogue lists a recurrent nova at its outburst brightness and variable stars at their maximum; comparing with Hipparcos found all ten cases at once. ([celestial-globe](https://github.com/wzhang40/celestial-globe/blob/main/LESSONS.md))
- **A published rule of thumb is a cheap independent check.** FEMA's "10 square feet per person for 5 hours" gave 5.1 hours from the sealed-room formula, with nothing to download. ([sealed-room-air](https://github.com/wzhang40/sealed-room-air/blob/main/LESSONS.md))
- **Check a physical model with a plain simulation.** A second-by-second count of moles, with no algebra, catches dropped terms and wrong constants in the closed-form formula. ([sealed-room-air](https://github.com/wzhang40/sealed-room-air/blob/main/LESSONS.md))
- **Read the standard for its defaults. Common practice can quietly break them.** QR codes' byte mode means Latin-1 unless the code says otherwise, so UTF-8 text needs an "ECI 26" marker, which many encoders leave out. ([qr-generator](https://github.com/wzhang40/qr-generator/blob/main/LESSONS.md))
- **When a standard is ambiguous, implementations disagree.** Pick the most literal reading, match a respected reference, and record the choice. (QR mask rule 3: [qr-generator](https://github.com/wzhang40/qr-generator/blob/main/LESSONS.md))
- **Verify against an independent reference, part by part.** Fix every choice the program would make (size, level, mask) and compare one part at a time, then compare whole outputs. Store the reference outputs so the tests need nothing to download. ([qr-generator](https://github.com/wzhang40/qr-generator/blob/main/tests/vectors.json))
- **Checkers have bugs too.** jsQR can't read one size of QR code, even when the reference library made it. Use at least two independent checkers, and when one fails, find out which side is wrong. ([qr-generator](https://github.com/wzhang40/qr-generator/blob/main/LESSONS.md))
- **Edge cases and random round trips find different bugs.** Use both, for example daylight-saving gaps plus 30,000 random conversions. ([world-clock](https://github.com/wzhang40/world-clock/blob/main/LESSONS.md))
- **A published package can be wrong about the standard.** The `morse-talk` Python package gives `(` the code for `)`; check any reference against the standard itself. ([morse-code](https://github.com/wzhang40/morse-code/blob/main/LESSONS.md))
- **Decode the output instead of re-running the encoder.** Turning generated sound samples and recorded flash times back into dots and dashes checks what a person actually gets. ([morse-code](https://github.com/wzhang40/morse-code/blob/main/LESSONS.md))

## Safety

- **A byte is not a character.** The HTML `maxlength` limit counts UTF-16 units, not bytes, so a limit in bytes has to be enforced in code. ([qr-generator](https://github.com/wzhang40/qr-generator/blob/main/LESSONS.md))
- **The browser itself can leak text, and a security policy can't stop it.** Chrome's enhanced spell-check sends what you type to Google, so turn spell-check off on private text fields. ([qr-generator](https://github.com/wzhang40/qr-generator/blob/main/LESSONS.md))
- **Saved data is untrusted input.** Check it against the known-good list every time it is loaded, and reset it if it doesn't fit. ([world-clock](https://github.com/wzhang40/world-clock/blob/main/LESSONS.md))
- **A fingerprint-based policy needs careful text extraction.** A comment that mentions `<script>` can fool a simple search and give the wrong fingerprint. Read the file in order and skip comments. ([tools/page-check](tools/page-check/README.md))
- **Check downloaded files against fingerprints** before using them, even files from your own site. ([grid-piano](https://github.com/wzhang40/grid-piano/blob/main/LESSONS.md))
- **Pin CI actions to commit SHAs**, give the workflow read-only permissions, and don't keep credentials in the checkout. A tag can be moved to different code. ([grid-piano](https://github.com/wzhang40/grid-piano/blob/main/LESSONS.md))
- **Seizure safety sets a hard limit for flashing.** WCAG 2.3.1 allows no more than 3 flashes in any one second, so a page that flashes the screen in a pattern must cap its speed (for Morse, 2 units of at least 333 ms: 7 words per minute). ([morse-code](https://github.com/wzhang40/morse-code/blob/main/LESSONS.md))

## Platforms

- **Python 3.12 changed how `sum()` adds floats,** so rounding noise in printed results differed between versions and committed outputs stopped matching. `math.fsum` is exactly rounded on every version. ([cheapest-diet](https://github.com/wzhang40/cheapest-diet/blob/main/LESSONS.md))
- **Test on the oldest version you claim.** Formatting a `Fraction` with `,` works only from Python 3.13; only the Windows runner, which had 3.12, caught it. Pin the versions in CI with a matrix. ([cheapest-diet](https://github.com/wzhang40/cheapest-diet/blob/main/LESSONS.md))
- **An MP3 can be built by copying frames, without an encoder.** With LAME's bit reservoir off, a silent frame is always the same bytes and a sound after silence is a fixed run of frames, so a page can stitch exactly timed clicks into a file that Lockdown Mode will play. ([metronome](https://github.com/wzhang40/metronome/blob/main/LESSONS.md))
- **Firefox sends no Playwright `request` event for a `file://` page,** while Chromium and WebKit do. Check that nothing else was requested, and count requests on a local http server. ([sealed-room-air](https://github.com/wzhang40/sealed-room-air/blob/main/LESSONS.md))
- **iPhone Lockdown Mode** turns off JIT compilation, WebAssembly, WebGL, web fonts and the Web Audio API. Safari then plays only the sound formats on a list in WebKit's source (AAC and MP3, not WAV). When the documentation is silent, the engine's source code is the authority. ([grid-piano](https://github.com/wzhang40/grid-piano/blob/main/LESSONS.md))
- **iOS won't open a downloaded HTML file in Safari**, so "offline from a file" works on computers but not on iPhones. ([grid-piano](https://github.com/wzhang40/grid-piano/blob/main/LESSONS.md))
- **Measure text with the same kind of element that shows it.** A hidden `<div>` said a line fitted while the `<textarea>` showing it overflowed by 2 pixels, because a `<div>` lets a space at the end of a line hang past the edge and a text box counts it. ([fullscreen-text](https://github.com/wzhang40/fullscreen-text/blob/main/LESSONS.md))
- **A fixed line height can be smaller than the font's own.** With `line-height: 1.2`, Inter's letters (1.21 tall) reached past their lines and a text box grew by 0.5% of the font size; `line-height: normal` avoids it. Fonts differ: Segoe UI needs about 1.33. ([fullscreen-text](https://github.com/wzhang40/fullscreen-text/blob/main/LESSONS.md))
- **One change can bring several `input` events.** Chrome sends one `beforeinput` and an `input` per line for multi-line text inserted by automation, so input handlers must cope with events where nothing changed. ([fullscreen-text](https://github.com/wzhang40/fullscreen-text/blob/main/LESSONS.md))
- **Once text is over its `maxlength`, Chrome turns a same-length replacement into a deletion,** and blocks typing more. ([fullscreen-text](https://github.com/wzhang40/fullscreen-text/blob/main/LESSONS.md))
- **Count both kinds of pixel for a smallest text size.** About 12 screen pixels draw any character (Chinese; Latin needs about 5), but on a phone with 3 screen pixels per CSS pixel that is under a millimetre, so keep a floor in CSS pixels too, and use `devicePixelRatio` for zoomed-out pages. ([fullscreen-text](https://github.com/wzhang40/fullscreen-text/blob/main/LESSONS.md))
- **Safari on iPhone zooms in on text boxes whose text is under 16 CSS pixels.** ([fullscreen-text](https://github.com/wzhang40/fullscreen-text/blob/main/LESSONS.md))
- **A browser's minimum font size breaks measuring text.** If a person sets one, smaller text is drawn at that size anyway; find it by measuring a sample at 100 pixels and at 1 pixel. Chromium driven by Playwright ignores the setting in its profile; Firefox takes it as a start-up preference. ([fullscreen-text](https://github.com/wzhang40/fullscreen-text/blob/main/LESSONS.md))
- **WebKit reports an unknown viewport setting as a console error,** such as Android's `interactive-widget`. ([fullscreen-text](https://github.com/wzhang40/fullscreen-text/blob/main/LESSONS.md))
- **Squares on screen must be whole device pixels** to stay equal in size. Draw at the screen's real pixel size and show the canvas 1:1. ([qr-generator](https://github.com/wzhang40/qr-generator/blob/main/LESSONS.md))
- **iPhones type curly quotes by default,** so a page that looks characters up in a table should treat `’` and `“ ”` as `'` and `"`. ([morse-code](https://github.com/wzhang40/morse-code/blob/main/LESSONS.md))

## Simplicity

- **Measure what a constraint costs before dropping it.** Dropping Lockdown Mode support from the World Clock saved no code, while dropping offline support (service worker, manifest, icons) removed most of it. ([world-clock](https://github.com/wzhang40/world-clock/blob/main/LESSONS.md))
- **Keep the fuller earlier version** in an archived folder when simplifying, so nothing learned is lost. ([world-clock](https://github.com/wzhang40/world-clock/tree/main/first-version))

## Honesty and testing

- **Headless Chrome contacts Google's component updater at start-up,** which looks like a request from the page under test. Start it with `--disable-component-update` when counting a page's requests. ([cheapest-diet](https://github.com/wzhang40/cheapest-diet/blob/main/LESSONS.md))
- **On CI machines, sound can play slower than the wall clock.** Compare what the page shows with how far the sound actually played (`currentTime`), not with wall time. ([metronome](https://github.com/wzhang40/metronome/blob/main/LESSONS.md))
- **Encoder output depends on the encoder's version.** Pin the CI image when tests remake encoded data byte for byte, and skip with a reason on other versions. ([metronome](https://github.com/wzhang40/metronome/blob/main/LESSONS.md))
- **Check orientation and sign conventions with a screenshot, not by reasoning.** A tilt went the wrong way and showed the wrong pole; one screenshot caught it. ([celestial-globe](https://github.com/wzhang40/celestial-globe/blob/main/LESSONS.md))
- **Don't claim what hasn't been tested.** A README once said "works in Lockdown Mode" before anyone had tried it on a device. State how each claim is known. ([world-clock](https://github.com/wzhang40/world-clock/blob/main/LESSONS.md))
- **Simulate restrictive platforms in tests, then confirm on the real device**, and record the date of the device test. ([grid-piano](https://github.com/wzhang40/grid-piano/blob/main/LESSONS.md))
- **Break the code on purpose to test the tests.** Of five deliberate faults, one passed: a check for vertical centring excused text with no gap above it, so a page with no centring at all passed. ([fullscreen-text](https://github.com/wzhang40/fullscreen-text/blob/main/LESSONS.md))
- **Whole-pixel sizes hide small changes.** A rule "a change may not make the text smaller" let new lines through, because one more line among forty shrank the text by less than a pixel. ([fullscreen-text](https://github.com/wzhang40/fullscreen-text/blob/main/LESSONS.md))
- **When a limit grows, re-measure the speed.** Allowing 44,000 characters made each measurement slow; starting the search from the current answer cut a key press from twelve measurements to three. ([fullscreen-text](https://github.com/wzhang40/fullscreen-text/blob/main/LESSONS.md))
- **Test where anyone can repeat it.** Run checks on the project's own test computer and on GitHub, not on the owner's personal devices, unless the project lives there. ([fullscreen-text](https://github.com/wzhang40/fullscreen-text/blob/main/LESSONS.md))
- **Read GitHub Actions results through the REST API** (`/actions/runs/ID/logs`, `/jobs`, `/check-runs/ID/annotations`) when the web page asks for a sign-in. ([fullscreen-text](https://github.com/wzhang40/fullscreen-text/blob/main/LESSONS.md))
- **Make test loops fail fast.** A loop that waited for the page to say "Full" ran for ten minutes when that check was broken; cap every loop well above what a working page needs. ([fullscreen-text](https://github.com/wzhang40/fullscreen-text/blob/main/LESSONS.md))
- **Check the live page from CI, byte for byte.** A web fetch tool returned the page without its head or script; a workflow step that downloads the live page and compares it with the commit can confirm what was deployed. ([fullscreen-text](https://github.com/wzhang40/fullscreen-text/blob/main/LESSONS.md))
- **Firefox asks for `/favicon.ico` by itself**, and logs an error when the page's policy blocks it; tests can ignore exactly that message rather than loosen the policy. ([fullscreen-text](https://github.com/wzhang40/fullscreen-text/blob/main/LESSONS.md))
- **Put time limits on every test and CI job.** A browser test once froze and would otherwise have run for hours. ([grid-piano](https://github.com/wzhang40/grid-piano/blob/main/LESSONS.md))
- **Playwright's fake clock drives `requestAnimationFrame` and `performance.now()` too,** so a `MutationObserver` can record every screen change with its time while `page.clock.runFor` runs a minute in moments. ([morse-code](https://github.com/wzhang40/morse-code/blob/main/LESSONS.md))
- **Don't copy a large file out of a page through `page.evaluate`, or spread a large array into `Math.max(...)`:** a 17 MB sound file crashed the page, and 1.3 million samples overflowed the call stack. ([morse-code](https://github.com/wzhang40/morse-code/blob/main/LESSONS.md))

## Working with GitHub

- **GitHub Pages:** a repository named `USERNAME.github.io` is published automatically. Any other repository needs Pages turned on under Settings > Pages.
- **When a tool can't do one step** (such as creating a repository), prepare everything else first, then ask for that one step. ([qr-generator](https://github.com/wzhang40/qr-generator/blob/main/LESSONS.md))
