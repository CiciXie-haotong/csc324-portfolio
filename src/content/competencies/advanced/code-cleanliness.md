---
title: Code cleanliness (Advanced)
summary: I made the frontend linter strict, added a one-command quality check and an optional pre-commit hook, but nothing yet enforces these checks on pull requests.
status: Partial Evidence
order: 55
---

## Overview

The official requirement (Sprint 2 planning slides) is:

> *Code cleanliness: automate the process of ensuring code quality via linters and build hooks.*

I improved GrinnSkill's quality checks in two pull requests:

- [#124](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/124): a written review process (PR template and contributing guide).
- [#129](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/129): a strict Oxlint configuration, one command that runs lint, tests, and build (`npm run check`), and a Git pre-commit hook.

**What is automated today, honestly:**

| Check | How it runs |
| --- | --- |
| Oxlint (frontend) | Manually (`npm run lint`), inside `npm run check`, or by the pre-commit hook |
| `npm run check` (lint → tests → build) | **Manually** |
| Pre-commit hook (whitespace + conflict markers + Oxlint) | Automatically on `git commit`, **but only after each developer turns it on**. It can be skipped with `--no-verify`. |
| Checks on pull requests | **None.** There is no GitHub Actions workflow and no branch protection. |
| Tests on Jenkins | Automatically, but **only after** code reaches `main` (Danny's server setup) |

So the existing setup does **not** automatically check every pull request.

**Status: Partial Evidence.** The linter rules, the `check` command, and the optional pre-commit hook are completed work. Automatic checks on pull requests are not in place; this is a current enforcement gap. Whether a PR check is needed for this competency is a question for Professor Osera.

## Process

### 1. Review the current state (November 23, issue #81)

I wrote `docs/code-quality-process.md`. It lists the checks the project had and seven gaps (G1–G7). The first gap was "no automated checks on pull requests". I also added a PR template with a checklist: backend tests, `npm run lint`, `npm test`, `npm run build`, no secrets, AI use, and a reviewer checklist. I added a `CONTRIBUTING.md` as well.

### 2. Make the linter strict (November 29)

Oskar created the original Oxlint setup in September. In that setup, rule violations were only **warnings**, so `npm run lint` still passed. I changed `frontend/.oxlintrc.json` so that:

- the "correctness" rule group (about 100 rules) reports **errors**;
- extra rules are errors too: `no-console` (except warn/error), `eqeqeq`, `prefer-const`, `no-var`, and React `rules-of-hooks`.

The existing code already passed the stricter rules, so I did not have to change application code.

### 3. One command and a hook (November 29)

- I added `npm run check`, which runs `npm run lint && npm test && npm run build`. If any step fails, the command fails.
- I added `.githooks/pre-commit`. When it is turned on, every commit runs:
  - `git diff --cached --check`, which blocks trailing whitespace and leftover conflict markers;
  - Oxlint, but only when frontend files are staged.

  To turn it on, run once: `git config core.hooksPath .githooks`.

### 4. Test the hook

I wrote a demo script that creates a throwaway repository and checks 22 expected results. All 22 passed. For example:

- with the old config, a violation was only a warning (exit 0), and with the new config the same file fails (exit 1);
- a staged lint error blocks the commit;
- trailing whitespace blocks the commit;
- conflict markers block the commit.

The demo also records two known **limitations** of the hook: it lints the working copy, not only the staged version of a file.

## My Contributions

**My work:**

- the strict `.oxlintrc.json` rules;
- the `check` script;
- the pre-commit hook;
- the demo and its output;
- `docs/lint-and-hooks.md`;
- the PR template, `CONTRIBUTING.md`, and `docs/code-quality-process.md`.

**Not mine:**

- Oskar wrote the original Oxlint setup.
- Danny wrote the GitHub Actions *deploy* workflow (PRs #44/#45), which only built and deployed and never ran lint or tests. He removed it on November 16 when the team moved to Jenkins.
- Danny set up the Jenkins pipeline, which runs tests after merges.

I re-ran `npm run check` on the current `main` on **November 30**. Results: Oxlint 0 findings, 506 frontend tests passed in 56 files, and the production build succeeded.

## Evidence

| What | Link |
| --- | --- |
| Strict lint, `npm run check`, pre-commit hook, demo | [PR #129](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/129), commit [`bff3232`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/bff3232) |
| PR template, CONTRIBUTING, quality process review | [PR #124](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/124), commit [`27de490`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/27de490) |
| Hook demo results (22 PASS) | `docs/lint-and-hooks/demo-output.txt` in the repository |
| Full explanation | `docs/lint-and-hooks.md` in the repository |

> 🔒 Links to `grinnell-csc324-fall-2026/skill-trade` point to a **private course repository**. They need access to the course GitHub organization.

### Current gaps

1. **No check on pull requests.** Nothing runs `npm run check` or the backend tests when a PR is opened. `main` is not protected, so a PR can be merged without any check.
2. **The hook is optional.** Each developer must turn it on. It is not turned on in my own local copy right now.
3. **Frontend only.** There is no Java linter or formatter (no Checkstyle or Spotless), and there is no Prettier.
4. **No review of my own quality PRs.** I merged #124 and #129 myself, without a teammate review.

### Possible next steps (improvements, not yet started)

1. Open a team PR that adds a GitHub Actions workflow on `pull_request`. It would run `npm ci && npm run check` and the backend tests (`./mvnw test`).
2. Get it reviewed by Danny or Oskar, and show one green run on a real PR.
3. Propose branch protection on `main` that requires this check to pass.
4. Turn on the hook in my own copy and show it blocking a real commit.

### Daybook entries

- [Nov 23: PR template, CONTRIBUTING.md, and the code-quality process review](#/daybook#entry-2026-11-23-exchange-access-review-process)
- [Nov 29: strict Oxlint rules, `npm run check`, and the optional pre-commit hook](#/daybook#entry-2026-11-29-static-analysis-and-linting)

## Reflection

Making the linter fail instead of warn was a small change with a big effect: problems now stop the command instead of scrolling past. But I learned that "automated" depends on *who* has to remember to run it. A hook that each person must turn on, and a command that each person must run, still depend on people. The missing piece is a check that runs on every pull request without anyone remembering.

## Lessons Learned

- Important linting rules should produce clear failures rather than warnings that are easy to overlook.
- Local hooks are useful, while automated CI checks and appropriate branch protection can make enforcement more consistent.
- Quality tools should also be tested to understand what they detect and what their limitations are.

## AI Use

While working on GrinnSkill, I used Claude (through Claude Code) as a programming assistant. 31 of my 51 GrinnSkill commits include a `Co-Authored-By: Claude` line. I also used Claude Code to collect evidence from my GitHub records and draft this page, and I reviewed and modified it. The lint and hook commit (`bff3232`) includes the co-author line; Claude helped with the hook script and documentation.
