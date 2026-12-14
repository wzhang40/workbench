# Notes for Claude

This repository holds the principles (PRINCIPLES.md), the general lessons (LESSONS.md), the shared decisions (DECISIONS.md), reusable tools (tools/) and templates (templates/) for all of wzhang40's projects.

- **PRINCIPLES.md is the reference copy of the `safe-dev-principles` skill.** If you change one, propose the same change to the other, and record it in DECISIONS.md.
- **A tool joins tools/ only when it meets the principles:** no dependencies where reasonable, works offline, tests (`node --test` from this folder), a README that says what it checks and its limits, and the MIT licence. Projects copy tools rather than depend on this repository.
- **When adding a lesson to LESSONS.md,** keep it to one or two sentences, put it under the right heading, and link to the project where it came from.
- **Before every commit:** `node --test` passes.
