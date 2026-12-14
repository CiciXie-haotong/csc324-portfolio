---
title: Code Cleanliness (provisional)
status: Pending instructor confirmation
order: 10
---

## Location

Sample: Stricter Frontend Linting and Optional Pre-commit Checks

Repository: grinnell-csc324-fall-2026/skill-trade

Reference commit: 24be6b6

Full commit hash: 24be6b640b021360d98ed3fac1a29e7df1123abf

Development period: November 29, 2026

GitHub evidence:

PR #129 "Strengthen Frontend Linting and Add Optional Pre-commit Checks"

Implementation commit bff3232

Related PR #124 "Docs #81: Improve code quality and PR review process"

Related Issue #81 (code quality and PR process)

Related PR #136 (Oskar's PR-time automated test workflow)

PR #129 changed 11 files (+1247 / −4), added no new dependencies and did not change the application source code. The implementation commit was on November 29 01:51 CST, and I opened and self-merged the PR at 01:52 CST, so there is no formal GitHub Code Review on this PR.

Relevant files and line ranges:

frontend/.oxlintrc.json, lines 1–15 (the lint configuration)

frontend/.oxlintrc.json, lines 4–6 and 10–13 (my configuration changes)

frontend/package.json, line 13 (the combined check command)

.githooks/pre-commit, lines 1–100 (the pre-commit hook)

.githooks/pre-commit, lines 31–45 (the staged whitespace and conflict-marker checks)

.githooks/pre-commit, lines 47–75 (the conditional lint execution)

.githooks/pre-commit, lines 77–91 (the missing dependency checks)

.githooks/pre-commit, lines 93–98 (the lint execution)

.githooks/.gitattributes, lines 1–3 (the LF line endings)

CONTRIBUTING.md, lines 53–65 and 73–90 (the development instructions)

docs/code-quality-process.md, lines 33–34 and 64 (the code quality process)

docs/lint-and-hooks.md, lines 1–336 (the full documentation)

docs/lint-and-hooks.md, lines 77–94 (the rule selection and tradeoffs)

docs/lint-and-hooks.md, lines 99–115 (the combined check command)

docs/lint-and-hooks.md, lines 117–204 (the hook design)

docs/lint-and-hooks.md, lines 206–292 (the verification evidence)

docs/lint-and-hooks.md, lines 294–324 (the limitations)

docs/lint-and-hooks/demo.sh, lines 1–348 (the reproducible verification script)

docs/lint-and-hooks/demo-output.txt, lines 327–350 (the demo assertion results)

docs/lint-and-hooks/frontend-check-output.txt, lines 8–9, 27–28 and 59 (the full check results)

Verification evidence:

The demo script ran in a throwaway test repository, so the real project was not changed.

22 out of 22 demo assertions passed.

The full npm run check result: 0 lint findings, 498 tests in 54 test files all passed, the build succeeded, exit code 0, and the full check took about 17 seconds.

Evidence limitations:

The hook was tested on Windows only, and Linux compatibility was not tested.

I cannot confirm whether my teammates installed or used the optional hook, so there is no confirmed team adoption.

PR #129 has no formal code review.

PR #136 runs the tests on pull requests, but it does not run the lint, so it does not enforce this linting rule.

I cannot tell the exact AI-generated part in each file.

### Displayed evidence

<div class="evidence-gallery">
<figure class="evidence-figure"><a href="images/daybook/2026-12-13.jpg" target="_blank" rel="noopener"><img src="images/daybook/2026-12-13-sm.jpg" alt="Handwritten notebook page, December 13, 2026" width="960"></a><figcaption>Handwritten notebook page, December 13, 2026 · <a href="#/daybook#entry-2026-12-13">Daybook entry</a> · <a href="images/daybook/2026-12-13.jpg" target="_blank" rel="noopener">Full size</a></figcaption></figure>
</div>

### Evidence references

- Repository: [`grinnell-csc324-fall-2026/skill-trade`](https://github.com/grinnell-csc324-fall-2026/skill-trade) (private course repository; GitHub links need course-organization access). File links are pinned to commit `24be6b6` (`main`, November 30, 2026). Code is linked, not excerpted.
- [PR #129](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/129) “Strengthen Frontend Linting and Add Optional Pre-commit Checks”
- [Commit `bff3232`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/bff3232) “feat: enforce frontend lint rules and add optional pre-commit checks”
- [PR #124](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/124) “Docs #81: Improve code quality and PR review process”
- [Issue #81](https://github.com/grinnell-csc324-fall-2026/skill-trade/issues/81) “Review code quality and PR process”
- [PR #136](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/136) “Test coverage: measure it, show it on GitHub (Actions) and in VS Code”; workflow triggers and frontend test step: [`.github/workflows/tests.yml`, lines 10–13](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/ca217fb/.github/workflows/tests.yml#L10-L13), [`.github/workflows/tests.yml`, lines 29–31](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/ca217fb/.github/workflows/tests.yml#L29-L31)
- [`frontend/.oxlintrc.json`, lines 1–15](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/frontend/.oxlintrc.json#L1-L15); [`frontend/.oxlintrc.json`, lines 4–6](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/frontend/.oxlintrc.json#L4-L6); [`frontend/.oxlintrc.json`, lines 10–13](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/frontend/.oxlintrc.json#L10-L13)
- [`frontend/package.json`, line 13](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/frontend/package.json#L13)
- [`.githooks/pre-commit`, lines 1–100](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/.githooks/pre-commit#L1-L100); [`.githooks/pre-commit`, lines 31–45](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/.githooks/pre-commit#L31-L45); [`.githooks/pre-commit`, lines 47–75](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/.githooks/pre-commit#L47-L75); [`.githooks/pre-commit`, lines 77–91](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/.githooks/pre-commit#L77-L91); [`.githooks/pre-commit`, lines 93–98](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/.githooks/pre-commit#L93-L98)
- [`.githooks/.gitattributes`, lines 1–3](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/.githooks/.gitattributes#L1-L3)
- [`CONTRIBUTING.md`, lines 53–65](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/CONTRIBUTING.md#L53-L65); [`CONTRIBUTING.md`, lines 73–90](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/CONTRIBUTING.md#L73-L90)
- [`docs/code-quality-process.md`, lines 33–34](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/code-quality-process.md#L33-L34); [`docs/code-quality-process.md`, line 64](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/code-quality-process.md#L64)
- [`docs/lint-and-hooks.md`, lines 1–336](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/lint-and-hooks.md#L1-L336); [`docs/lint-and-hooks.md`, lines 77–94](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/lint-and-hooks.md#L77-L94); [`docs/lint-and-hooks.md`, lines 99–115](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/lint-and-hooks.md#L99-L115); [`docs/lint-and-hooks.md`, lines 117–204](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/lint-and-hooks.md#L117-L204); [`docs/lint-and-hooks.md`, lines 206–292](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/lint-and-hooks.md#L206-L292); [`docs/lint-and-hooks.md`, lines 294–324](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/lint-and-hooks.md#L294-L324)
- [`docs/lint-and-hooks/demo.sh`, lines 1–348](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/lint-and-hooks/demo.sh#L1-L348)
- [`docs/lint-and-hooks/demo-output.txt`, lines 327–350](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/lint-and-hooks/demo-output.txt#L327-L350)
- [`docs/lint-and-hooks/frontend-check-output.txt`, lines 8–9](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/lint-and-hooks/frontend-check-output.txt#L8-L9); [`docs/lint-and-hooks/frontend-check-output.txt`, lines 27–28](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/lint-and-hooks/frontend-check-output.txt#L27-L28); [`docs/lint-and-hooks/frontend-check-output.txt`, line 59](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/lint-and-hooks/frontend-check-output.txt#L59)

## Contribution

My Contribution:

In PR #124 I investigated the existing code quality process and wrote down its weaknesses.

I defined the requirement for the automated code-quality checks.

I chose to strengthen the existing Oxlint instead of adding a new linter, because this avoids a new dependency and a large code change.

I raised the Correctness rules to Error, and I added four cleanliness rules: no-console, eqeqeq, prefer-const and no-var.

I made one design tradeoff: I kept the intentional == null, because it also checks undefined, and replacing it with === null would change the behavior.

I added the npm run check command and the optional pre-commit hook.

I reviewed the implementation that Claude Code helped to write.

I checked the 22 demo assertions and the full frontend check result.

With Claude Code's assistance, I wrote the usage instructions, the verification notes and the process document.

I discussed the changes with my teammates in person.

Because the teammates were busy with other work, I merged PR #129 myself.

Teammates' Contribution:

Oskar created the original Oxlint configuration and the original lint/test/build scripts, and he later added the GitHub Actions test workflow in PR #136.

Danny is responsible for the original Jenkins pipeline and merged PR #136, he did not directly contribute to PR #129.

The Oxlint, the Vitest test suite and the Vite build were already in the project before my work, so I do not claim I built them.

AI Usage:

I used Claude Code to help implement this work.

I was the person who set the requirement, chose the approach, reviewed the implementation and checked the result.

I cannot tell exactly which part of each file was written by AI and which part by me.

Commit bff3232 has a Claude co-author line, so this commit had AI help.

## Mastery

This competency is not in the official Portfolio requirements. It is listed in the Sprint 2 planning slides:

> Code cleanliness: automate the process of ensuring code quality via linters and build hooks

Provisional questions, pending instructor confirmation.

### Q1. What linters and build hooks did you use to automate code-quality checks, and what do they check?

I strengthened the existing Oxlint configuration from 104 rules (103 warnings and 1 error) to 108 rules (1 warning and 107 errors), because a warning does not make the lint fail but an error makes the command return a non-zero exit code, so the automation can really stop the code with lint violations. The four new rules are no-console (block the unnecessary console logging but allow warn and error), eqeqeq (require strict equality, but I keep the intentional == null because it also checks undefined), prefer-const (use const for the variables that are never reassigned) and no-var (use let or const instead of var). I also added the npm run check command, which runs lint, then test, then build and stops at the first failure, and an optional pre-commit hook that checks the staged whitespace and conflict markers, runs the frontend lint only when the frontend JavaScript files or the relevant configuration files are staged, and refuses the commit when a required check fails.

### Q2. How did you verify that this automation works?

With Claude Code's assistance, I wrote a reproducible demo script and ran it in a throwaway test repository, so the real project was not changed, and 22 out of 22 demo assertions passed. The most important experiment uses the same invalid code: under the old configuration it only gives 2 warnings with exit code 0, so the invalid code still passes, but under the new configuration it gives 6 errors with exit code 1, so the invalid code is detected and rejected. I also organized the full npm run check run and checked its result: 0 lint findings, 498 tests in 54 test files passed, the build succeeded with exit code 0, and the whole check took about 17 seconds.

### Q3. How effective is it, what are its limitations, and how would you improve it?

The stricter rules and the fail-fast check are effective for the code that really goes through them, but the optional hook has a clear limit: Oxlint checks the working tree, not the staged content, so partial staging can cause a false positive or a false negative, and a teammate can also use --no-verify to skip the hook. The hook was tested only on Windows, and the team adoption is unconfirmed because I cannot confirm whether my teammates installed or used it, and PR #136 runs the tests on pull requests but it does not run the lint, so it does not solve lint enforcement. I would improve it by adding the lint to the PR-time CI, using the required status checks or the branch protection, and using a stage-accurate tool such as lint-staged, so the check matches the exact content that will be committed.
