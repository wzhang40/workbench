# Workbench

How my projects are made: the principles they follow, the lessons learned while building them, and the tools and templates worth reusing.

| Path | What it is |
| --- | --- |
| [`PRINCIPLES.md`](PRINCIPLES.md) | The rules every project follows, in order of priority: safety, the core function, simplicity, portability. Also covers licensing, recording decisions and lessons, and reusing tools. Appendices give the concrete practices for web pages, command-line tools and larger projects. |
| [`LESSONS.md`](LESSONS.md) | Lessons from the projects that apply more widely, each linked to where it came from |
| [`DECISIONS.md`](DECISIONS.md) | Decisions about how all projects are made, such as the licence |
| [`tools/`](tools/) | Reusable tools that meet the principles. Projects copy them, not link to them. |
| [`templates/`](templates/) | Starting files for a new project: DECISIONS, LESSONS, SECURITY and CLAUDE.md |

## Tools

| Tool | What it does | Needs |
| --- | --- | --- |
| [`page-check`](tools/page-check/README.md) | Checks a single-file web page's security policy, fingerprints and risky code, and updates the fingerprints after an edit | Node.js 18 or later |

Run all tool tests with `node --test` in this folder.

## Projects

The published pages are listed at https://wzhang40.github.io/.

## Licence

[MIT](LICENSE)
