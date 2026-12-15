# Decisions

Major decisions about how all projects are made. Each project keeps its own DECISIONS.md for its own choices.

## W1. One shared "workbench" repository (14 December 2026)

- **Context:** Principles, general lessons and reusable tools were spread across projects, or existed only in chats.
- **Options:** keep everything inside each project; keep private notes; use one public repository.
- **Decision:** one public repository holds the principles, the general lessons and the reusable tools.
- **Trade-offs:** It is open to the same review as the projects, and easy to find and link. It is one more repository to keep up to date.

## W2. MIT Licence for every project (14 December 2026)

- **Context:** Two projects used MIT and the piano used the Unlicense. The aim is free and open source, consistent, and staying out of trouble.
- **Options:**
  - MIT: short, very widely used, with attribution and a warranty disclaimer.
  - The Unlicense: a public-domain dedication. Some countries don't recognise giving up copyright, and some companies avoid it for that reason.
  - Apache-2.0: adds an explicit patent grant, but is longer and asks for notices on changes.
  - 0BSD: like MIT without the attribution requirement.
- **Decision:** MIT everywhere, with the same holder (wzhang40). The piano moved from the Unlicense to MIT. Copies released earlier stay under the Unlicense, which can't be taken back.
- **Trade-offs:** MIT has no explicit patent grant. That's acceptable for small tools with no patents involved. This is a summary, not legal advice.

## W3. Projects copy tools instead of depending on the workbench (14 December 2026)

- **Context:** Tools here are meant for reuse, but each project should be self-contained and work offline.
- **Decision:** a project copies the tool file and notes the date or commit it copied. It never downloads from the workbench at build or run time.
- **Trade-offs:** An improvement here doesn't reach projects automatically. Each project chooses when to update its copy.

## W4. Priority order: safety, function, simplicity, portability (14 December 2026)

- **Context:** The principles sometimes conflict, for example when offline support adds a lot of code.
- **Decision:** safety first. Then the core function, but never at the cost of safety. Then simplicity, because portability "may be relaxed if it adds too much complexity".
- **Trade-offs:** An early version may need a network or a dependency. That is then recorded as a decision, with a plan.

## W5. Preferences live in a skill, the principles file, and a CLAUDE.md per project (14 December 2026)

- **Context:** The same preferences were being repeated in every chat, but they shouldn't apply to unrelated chats.
- **Options:** account-wide instructions (apply everywhere); a Claude Project (applies inside it); a skill (applied when named); a CLAUDE.md file in each repository (read when that repository is opened).
- **Decision:** the general rules live in the `safe-dev-principles` skill and in PRINCIPLES.md. Each repository's CLAUDE.md holds only what is specific to that project.
- **Trade-offs:** There are two copies of the rules, the skill and this file, which must be kept in step. This file is the reference.

## W6. Test where others can repeat it (14 December 2026)

- **Context:** In fullscreen-text, some checks used the browser built into the Claude app on wzhang40's own computer. Nobody else can repeat those, and they reach into a personal device. wzhang40 asked for tests to run on Claude's own working computer and in CI by default, and on a personal computer only when the project lives there.
- **Options:** test wherever a browser is handy, including personal devices; or only on Claude's working computer and in CI, whose logs anyone can read (GitHub's REST API serves them).
- **Decision:** the second, added to PRINCIPLES.md section 3 and to the `safe-dev-principles` skill. It covers checking the live page too: a CI step can download it and compare it with the commit.
- **Trade-offs:** no real phones, Windows or Mac in routine testing; what only real devices show stays "not tried" in each README until someone tests by hand and records the date and device. Browsers the working computer can't download run only in CI, so fixing them takes a push per attempt.
