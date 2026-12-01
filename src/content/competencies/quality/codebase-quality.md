---
title: Quality Competency — Overall Evaluation of the GrinnSkill Codebase
summary: An honest evaluation of GrinnSkill's code cleanliness, documentation, tools, and process, with measured numbers, my own part in it, and the fixes planned before the end of the semester.
status: Partial Evidence
order: 70
---

## Overview

The official requirement (Sprint 2 planning slides, required for an A) is:

> *Imagine that you were up for promotion and your case rests on the quality of your project's codebase. Provide an overall evaluation of its quality.*

It does not require perfection. It looks at four areas:

- **code cleanliness**: well-formed, well-organized, stylistically coherent;
- **documentation**: function-level docstrings everywhere, plus useful external docs like the README;
- **tools**: appropriate tools invoked **automatically during PRs**;
- **process**: the issue tracker, PRs, and code reviews used **consistently**.

I evaluated the GrinnSkill `main` branch (commit `24be6b6`) on **November 30, 2026**. Below, "team" means the whole codebase. "My part" means my own contributions to its quality.

### Summary

| Area | Team rating | Why |
| --- | --- | --- |
| Code cleanliness | **Strong** | Consistent structure, small files, almost no leftover debug code |
| Documentation | **Mixed** | Excellent README and project docs, but many methods have no docstring |
| Tools | **Weak at PR time** | Many tests and a strict linter, but nothing runs automatically on pull requests |
| Process | **Weak** | Issues and PRs are used, but real code review is rare |

**Status: Partial Evidence.** The codebase evaluation on this page is complete. The engineering improvements it identifies are still remaining work, especially in Tools and Process. They are listed under "Planned improvements" below.

## Process

I collected the numbers with scripts and the GitHub API, not by estimating.

- **Cleanliness.** I checked the package structure, file sizes, and counts of `TODO`/`FIXME` comments, `console.log`, `printStackTrace`, and commented-out code.
- **Documentation.** A small script counted public Java classes and methods that have a `/** ... */` Javadoc comment, and exported frontend functions and components that have a JSDoc comment.
- **Tools.** I checked which workflows exist, whether `main` is protected, and whether recent PRs had any check runs.
- **Process.** I counted every issue and pull request (65 issues, 70 PRs), the reviews, who merged each PR, and how many PRs mention an issue.
- **Tests.** I re-ran the backend and frontend tests with coverage (see [Testing strategies](#/competencies/verification/testing-strategies)).

## My Contributions

### 1. Code cleanliness — Strong

**Team:**

- The backend has 12 feature packages, and each one follows the same layout: controller, service, repository, exception handler, `dto/`.
- The frontend is split into `api/` (one fetch wrapper), `hooks/`, `pages/`, and `components/<feature>/`.
- No production file is longer than 500 lines. The largest are the tutorial steps (483 lines), the tutorial runner (427), and the image service (324).
- Production code has **0** `TODO`/`FIXME` comments, **0** `console.log`, **0** `printStackTrace`, and no commented-out code.
- Oxlint finds **0** problems with the strict rules.

**Technical debt:**

- unused mock data files in `frontend/src/data/`;
- 10 very similar exception handlers;
- a shared `ErrorResponse` class that lives in the `auth` package but is used by 12 files;
- a misspelled folder name (`backend/scrips/`);
- one test file with 1,530 lines.

**My part:**

- I removed duplicated permission code with `ExchangeAccess` (PR [#123](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/123)).
- I made the lint rules strict (PR [#129](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/129)).
- I removed a dead field that SpotBugs found (PR [#128](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/128)).

### 2. Documentation — Mixed

| Measure | Result |
| --- | ---: |
| Public Java classes with Javadoc | **79%** (131/165) |
| Public Java methods with Javadoc | **37%** (93/252); 51% without constructors and overrides |
| Controller endpoints with Javadoc | **20%** (12/60) |
| Frontend exports with a JSDoc comment directly above | **56%** (127/226) |
| Frontend files with a header comment that covers their exports | 99% (224/226) |

So "function-level docstrings everywhere" is **not met yet**, especially for controller endpoints and the `report/` package.

External documentation is strong:

- The README has all seven sections required for the MVP: About, Install, Usage, Future Work, Acknowledgements, Generative AI statement, Contributors.
- There are also useful documents: `CONTRIBUTING.md`, a deployment guide, exchange permissions, security audit, static analysis, lint and hooks, account deletion, and the formal evaluation.

**My part:**

- By the same count, the files I mostly wrote have higher rates than the team average: 83% of classes, 46% of methods, and 66% of frontend exports.
- I wrote many of the project documents: `CONTRIBUTING.md`, `code-quality-process.md`, `exchange-permissions.md`, `account-deletion.md`, `rating-integration-review.md`, `static-analysis.md`, `lint-and-hooks.md`, the formal evaluation, and the sprint documents.
- Oskar rewrote and maintained the README. Danny wrote the deployment guide and the security audit.

### 3. Tools — Weak at PR time

**What exists:**

- 719 backend tests (87.2% line coverage) and 506 frontend tests;
- Playwright end-to-end tests (Oskar);
- strict Oxlint and `npm run check`;
- an optional pre-commit hook;
- opt-in SpotBugs;
- Jenkins, which runs the tests after merges (Danny).

**What is missing:**

- There are **no GitHub Actions workflows**.
- `main` is **not protected**.
- Recent PRs (#126 to #135) had **0 check runs**.
- **No tool runs automatically on a pull request.**

The requirement asks for exactly that, so this is the biggest gap.

**My part:** the lint, check, and hook work (#129), SpotBugs (#128, #131), and the PR template with its testing checklist (#124). See [Code cleanliness](#/competencies/advanced/code-cleanliness) and [Verification](#/competencies/advanced/verification-static-analysis).

### 4. Process — Weak

| Measure | Result |
| --- | ---: |
| Issues closed | 88% of 65 |
| Issues with an assignee | 65% |
| Issues with a priority or severity label | **0%** (no labels were used) |
| PRs merged | 94% of 70 |
| Merged PRs reviewed by someone other than the author before merging | **17%** (11 of 66) |
| PRs merged by their own author | 41% |
| PRs that mention an issue | 21% before Sprint 2, **58%** after |
| Commits on `main` that did not come through a PR | 22 of 86 |

The team started using issues and PR links much more in Sprint 2. But real code review is rare, and the team review rate is only 17%. **My own record is worse:** only 1 of my 32 merged PRs was reviewed by a teammate before merging. I gave most of the team's reviews (9 of the 11 pre-merge reviews), but some of my approvals came after the merge. Details are on [Process and Collaboration](#/competencies/development/process-and-collaboration).

## Evidence

| What | Link |
| --- | --- |
| Code quality process review and gap list (G1–G7) | [PR #124](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/124) (`docs/code-quality-process.md`) |
| Lint, check, and hook | [PR #129](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/129) |
| Static analysis | [PR #128](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/128), [PR #131](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/131) |
| Permission refactor | [PR #123](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/123) |
| Test and coverage numbers | [Testing strategies](#/competencies/verification/testing-strategies) |

The documentation and process numbers come from scripts I ran on November 30 against the repository and the GitHub API. "Files I mostly wrote" is based on git blame, so those numbers are estimates.

> 🔒 Links to `grinnell-csc324-fall-2026/skill-trade` point to a **private course repository**. They need access to the course GitHub organization.

### Planned improvements

These are improvements I plan to propose to the team. They are not official course requirements.

| When | Work item | Area |
| --- | --- | --- |
| Before Dec 4 | Add a GitHub Actions workflow that runs `npm run check` and the backend tests on every pull request (team PR, reviewed) | Tools |
| Before Dec 4 | Every new PR gets a real teammate review before merging, starting with #135 | Process |
| Before Dec 11 | Branch protection on `main`: required check + 1 approval (team decision) | Tools, Process |
| Before Dec 11 | Priority labels on open issues, and "Closes #N" in every PR | Process |
| Before Dec 11 | Javadoc for controller and service methods and the `report/` package; re-run the count | Documentation |
| Finals week | Remove unused mock files; add JaCoCo to the build; update this page with the new numbers | Cleanliness, Tools |

### Daybook entries

- [Oct 28: the Quality competency and the other competencies in Sprint 2 planning](#/daybook#entry-2026-10-28-sprint-2-planning)
- [Nov 23: the permission refactor and the review process](#/daybook#entry-2026-11-23-exchange-access-review-process)
- [Nov 29: static analysis and linting](#/daybook#entry-2026-11-29-static-analysis-and-linting)
- [Nov 30: measuring quality for this evaluation](#/daybook#entry-2026-11-30-evidence-audit)

## Reflection

The GrinnSkill codebase demonstrates several strengths, including structured backend services, reusable permission logic, extensive testing, and project documentation. The coverage measurements and static analysis results provide concrete evidence for evaluating its quality. However, some quality practices still depend on developers remembering to run checks and request reviews. Improving automated checks, documentation consistency, and peer review would make the development process more reliable. This evaluation helped me identify both the strengths of our current codebase and the areas that need further improvement.

## Lessons Learned

- Measuring quality (coverage, doc rate, review rate) is more convincing than describing it, and it shows where to improve.
- Good code structure is not enough. Quality also depends on the process around the code.
- Set up PR checks and review rules at the start of a project, when they are cheapest to add.

## AI Use

While working on GrinnSkill, I used Claude (through Claude Code) as a programming assistant. 31 of my 51 GrinnSkill commits include a `Co-Authored-By: Claude` line. I also used Claude Code to collect evidence from my GitHub records and draft this page, and I reviewed and modified it. Claude Code also ran the measurement scripts for this evaluation.
