---
title: Process
status: Pending instructor confirmation
order: 30
---

## Location

Official prompt (CSC 324 Portfolio requirements):

> Process.

Sample: Sprint Planning, Retrospectives, and Iterative Development

Repository: grinnell-csc324-fall-2026/skill-trade

Reference commit: 24be6b6

Full commit hash: 24be6b640b021360d98ed3fac1a29e7df1123abf

Development period: September–December 2026

Primary PRs: #31, #83

Related issues: #72–#82

Supporting PRs: #124, #136

Sprint planning documents:

docs/sprints/sprint-1-1.md, lines 1–20 (each member's progress, to-do items, and next steps; written by Oskar)

docs/sprints/sprint-1-2.md, lines 1–41 (Sprint 1.2 plan)

docs/sprints/sprint-1-2.md, lines 36–40 (the CI task and its assignee)

docs/sprints/sprint-1-2.md, lines 42–58 (the retrospective)

docs/sprints/sprint-1-2.md, line 54 (split large tasks and set up automated tests early)

docs/sprints/sprint-1-3.md, lines 9–41 (task assignment)

docs/sprints/sprint-1-3.md, lines 51–71 (the retrospective)

docs/sprints/sprint-1-3.md, lines 67–71 (the later process improvements)

docs/sprints/sprint-1-retrospective.md, lines 9–34 (the summary of each sub-sprint)

docs/sprints/sprint-1-retrospective.md, lines 57–61 (backlog changes)

docs/sprints/sprint-1-retrospective.md, lines 63–70 (team process changes)

docs/sprints/sprint-2-plan.md, lines 3–5 (sprint goals)

docs/sprints/sprint-2-plan.md, lines 7–31 (each member's task assignment)

docs/sprints/sprint-2-plan.md, lines 33–58 (the sub-sprint schedules and tasks)

docs/sprints/sprint-2-plan.md, lines 60–66 (competencies)

docs/sprints/sprint-2-plan.md, lines 74–84 (backlog and team process)

docs/backlog.md, lines 1–7 (test suite and CI rule)

Commits for the planning documents:

Sprint 1.1: d27ae36, October 5

Sprint 1.2: c33d4d0, 99f0b6d, October 7 and 28

Sprint 1.3: 67b10fe, October 28

Sprint 1 Retrospective: 8206888, 16d9257, 980ec9c, October 28

Sprint 2 Plan: adddba0, November 2

Sprint 2 Plan restoration: cf3a8ed, PR #83, November 2

Backlog: c33d4d0, PR #31, October 7

The planning documents after Sprint 1.1 have me as the repository author, but the content comes from the team discussion, not only from me.

Sprint 2 time range: November 2–29, and it is divided into three sub-sprints.

GitHub issues and priority management: on November 2 I created, assigned and set the Priority for 11 issues (#72–#82). The Priority is the repository issue field, not the priority labels, and not the Project Board priority field. The high priority issues are #72, #73, #74, #75, #76, #77, #78, and the medium priority issues are #79, #80, #81, #82. As of December 13, only #77 and #81 are still open.

Supporting evidence, PR #124 (commit 27de490, merged November 26):

CONTRIBUTING.md, lines 105–109 (review rule, pending team agreement)

docs/code-quality-process.md, lines 60–68 (existing automated checks)

docs/code-quality-process.md, lines 70–72 (branch protection status)

docs/code-quality-process.md, lines 119–142 (proposed improvements)

docs/code-quality-process.md, lines 166–171 (needs team agreement)

.github/pull_request_template.md, lines 1–41 (the PR template and checklist)

The two key phrases in this PR are "Recommended (pending team agreement)" and "Proposed improvements (not adopted yet)", so this PR shows the problems and the suggestions, not that all teammates already adopted the rules.

Supporting evidence, PR #136 (commit ca217fb, by Oskar, merged December 7):

.github/workflows/tests.yml (runs the tests on pull requests and push to main)

PR #136 is later than the reference commit 24be6b6, so the PR-time CI was introduced in PR #136, which was merged on December 7.

Supporting records: Teams T2 (September 6, the fixed Monday meeting), Teams T15 (November 2, I shared the Sprint 2 Plan), the GitHub API/GraphQL records for the issues, reviews and PR statistics, my personal answer notes and the verification report. The raw Teams chat, private screenshots and local file paths are not published.

### Displayed evidence

<div class="evidence-gallery">
<figure class="evidence-figure"><a href="images/daybook/2026-10-07.jpg" target="_blank" rel="noopener"><img src="images/daybook/2026-10-07-sm.jpg" alt="Handwritten notebook page, October 7, 2026" width="960"></a><figcaption>Handwritten notebook page, October 7, 2026 · <a href="#/daybook#entry-2026-10-07-sprint-1-2-plan">Daybook entry</a> · <a href="images/daybook/2026-10-07.jpg" target="_blank" rel="noopener">Full size</a></figcaption></figure>
<figure class="evidence-figure"><a href="images/daybook/2026-10-28.jpg" target="_blank" rel="noopener"><img src="images/daybook/2026-10-28-sm.jpg" alt="Handwritten notebook page, October 28, 2026" width="960"></a><figcaption>Handwritten notebook page, October 28, 2026 · <a href="#/daybook#entry-2026-10-28-sprint-2-planning">Daybook entry</a> · <a href="images/daybook/2026-10-28.jpg" target="_blank" rel="noopener">Full size</a></figcaption></figure>
<figure class="evidence-figure"><a href="images/daybook/2026-11-02.jpg" target="_blank" rel="noopener"><img src="images/daybook/2026-11-02-sm.jpg" alt="Handwritten notebook page, November 2, 2026" width="960"></a><figcaption>Handwritten notebook page, November 2, 2026 · <a href="#/daybook#entry-2026-11-02-sprint-2-plan">Daybook entry</a> · <a href="images/daybook/2026-11-02.jpg" target="_blank" rel="noopener">Full size</a></figcaption></figure>
</div>

### Evidence references

- Repository: [`grinnell-csc324-fall-2026/skill-trade`](https://github.com/grinnell-csc324-fall-2026/skill-trade) (private course repository; GitHub links need course-organization access). File links are pinned to commit `24be6b6`; PR #136 is later and linked separately.
- [`docs/sprints/sprint-1-1.md`, lines 1–20](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/sprints/sprint-1-1.md#L1-L20)
- [`docs/sprints/sprint-1-2.md`, lines 1–41](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/sprints/sprint-1-2.md#L1-L41)
- [`docs/sprints/sprint-1-2.md`, lines 36–40](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/sprints/sprint-1-2.md#L36-L40)
- [`docs/sprints/sprint-1-2.md`, lines 42–58](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/sprints/sprint-1-2.md#L42-L58)
- [`docs/sprints/sprint-1-2.md`, line 54](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/sprints/sprint-1-2.md#L54)
- [`docs/sprints/sprint-1-3.md`, lines 9–41](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/sprints/sprint-1-3.md#L9-L41)
- [`docs/sprints/sprint-1-3.md`, lines 51–71](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/sprints/sprint-1-3.md#L51-L71)
- [`docs/sprints/sprint-1-3.md`, lines 67–71](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/sprints/sprint-1-3.md#L67-L71)
- [`docs/sprints/sprint-1-retrospective.md`, lines 9–34](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/sprints/sprint-1-retrospective.md#L9-L34)
- [`docs/sprints/sprint-1-retrospective.md`, lines 57–61](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/sprints/sprint-1-retrospective.md#L57-L61)
- [`docs/sprints/sprint-1-retrospective.md`, lines 63–70](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/sprints/sprint-1-retrospective.md#L63-L70)
- [`docs/sprints/sprint-2-plan.md`, lines 3–5](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/sprints/sprint-2-plan.md#L3-L5)
- [`docs/sprints/sprint-2-plan.md`, lines 7–31](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/sprints/sprint-2-plan.md#L7-L31)
- [`docs/sprints/sprint-2-plan.md`, lines 33–58](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/sprints/sprint-2-plan.md#L33-L58)
- [`docs/sprints/sprint-2-plan.md`, lines 60–66](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/sprints/sprint-2-plan.md#L60-L66)
- [`docs/sprints/sprint-2-plan.md`, lines 74–84](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/sprints/sprint-2-plan.md#L74-L84)
- [`docs/backlog.md`, lines 1–7](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/backlog.md#L1-L7)
- [`CONTRIBUTING.md`, lines 105–109](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/CONTRIBUTING.md#L105-L109)
- [`docs/code-quality-process.md`, lines 60–68](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/code-quality-process.md#L60-L68)
- [`docs/code-quality-process.md`, lines 70–72](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/code-quality-process.md#L70-L72)
- [`docs/code-quality-process.md`, lines 119–142](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/code-quality-process.md#L119-L142)
- [`docs/code-quality-process.md`, lines 166–171](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/code-quality-process.md#L166-L171)
- [`.github/pull_request_template.md`, lines 1–41](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/.github/pull_request_template.md#L1-L41)
- [PR #31](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/31) “Add backlog and Sprint 1.2 planning docs”
- [PR #83](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/83) “Restore Sprint 2 Plan documentation”
- [PR #124](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/124) “Docs #81: Improve code quality and PR review process”
- [PR #136](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/136) “Test coverage: measure it, show it on GitHub (Actions) and in VS Code” — [`.github/workflows/tests.yml` at commit `ca217fb`](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/ca217fb/.github/workflows/tests.yml)
- Issues: [#72](https://github.com/grinnell-csc324-fall-2026/skill-trade/issues/72), [#73](https://github.com/grinnell-csc324-fall-2026/skill-trade/issues/73), [#74](https://github.com/grinnell-csc324-fall-2026/skill-trade/issues/74), [#75](https://github.com/grinnell-csc324-fall-2026/skill-trade/issues/75), [#76](https://github.com/grinnell-csc324-fall-2026/skill-trade/issues/76), [#77](https://github.com/grinnell-csc324-fall-2026/skill-trade/issues/77), [#78](https://github.com/grinnell-csc324-fall-2026/skill-trade/issues/78), [#79](https://github.com/grinnell-csc324-fall-2026/skill-trade/issues/79), [#80](https://github.com/grinnell-csc324-fall-2026/skill-trade/issues/80), [#81](https://github.com/grinnell-csc324-fall-2026/skill-trade/issues/81), [#82](https://github.com/grinnell-csc324-fall-2026/skill-trade/issues/82)
- Commits: [`d27ae36`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/d27ae36), [`c33d4d0`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/c33d4d0), [`99f0b6d`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/99f0b6d), [`67b10fe`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/67b10fe), [`8206888`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/8206888), [`16d9257`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/16d9257), [`980ec9c`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/980ec9c), [`adddba0`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/adddba0), [`cf3a8ed`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/cf3a8ed), [`27de490`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/27de490), [`ca217fb`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/ca217fb)

## Contribution

Team Contribution:

The sprint plans, the retrospective content and the task assignment were decided by the whole team in discussion, not by one person.

The team usually had a fixed two-hour Monday meeting, plus some in-class discussion when the professor gave the time, and extra meetings when needed.

The team looked at the shared project board together and communicated through Microsoft Teams during the week.

The plans and the process changes were collective work, and I was the person who wrote many of them down and kept the issue and task records.

My Contribution:

I turned the team discussion into the written Sprint 1.2 plan, the Sprint 1.3 plan and the Sprint 2 plan.

I wrote the Sprint 1 retrospective and recorded the improvement suggestions.

On November 2 I created the 11 issues #72–#82, set the assignee and the Priority for each one, and shared the Sprint 2 plan in Teams.

As a reviewer, I reviewed 9 of the 11 PRs that have a formal pre-merge review record.

I wrote the CONTRIBUTING, the PR template and the process document in PR #124.

I restored the Sprint 2 plan through PR #83.

The improvement directions in the retrospective (split large tasks into smaller issues, set a clear owner and priority, write clear acceptance criteria, review and test before merge, communicate earlier, leave more time for integration) were the team's collective decisions, and I was the person who wrote them down.

Teammates' Contribution:

Oskar wrote the Sprint 1.1 record, created many GitHub issues (52 of 73), created many small and specific issues, did most of the project board management, and implemented the PR-time automated testing in PR #136.

Danny maintained the Jenkins pipeline, which ran after the merge to main. He was responsible for the deployment infrastructure, closed some related issues (#78, #80, #19), and did a formal review of my Resend PR (#39).

AI Usage:

I generally used GPT to help organize the team discussion into Markdown, so the plan content was from the team and the AI helped with AI-assisted organization and Markdown formatting.

Commit c33d4d0 (the Sprint 1.2 plan and the backlog) has a Claude co-author line.

Oskar's d27ae36 (the Sprint 1.1 document) also has a Claude co-author line.

The other planning commits do not have a Claude co-author line, but this alone cannot prove that no AI was used there.

## Mastery

### Q1. What software engineering practices did your group employ to manage, distribute, and execute on their work?

To manage the work, the team used sprint-based iterative development: we wrote the sprint plans, broke the work into sub-sprints, wrote retrospectives, and had a fixed two-hour Monday meeting plus in-class and extra meetings when needed. To distribute the work, we broke the large tasks into smaller GitHub issues, assigned the Sprint 2 planning issues (#72–#82) to one or more team members, set their Priority, and tracked the progress on the shared project board. To execute the work, we integrated the changes through pull requests and coordinated the ongoing work through Microsoft Teams and the team meetings.

### Q2. In your estimation, how well did your group follow through on using these processes throughout the semester?

In general the group followed the planning, the issue assignment, the project board and the pull request workflow quite well, because the team had written plans or progress records for every sprint, and the Sprint 2 planning issues have clear owners. But the planned schedule was not fully followed: as of December 13, only 9 of the 11 Sprint 2 planning issues were closed, and #76 and #78 were closed later than the planned Sprint 2.1. The formal code review and the automated checks were weaker: only 11 of the 68 merged PRs have a formal pre-merge review record, and the PR-time CI only came in PR #136, which was merged on December 7.

### Q3. What, if anything, got in the way of integrating these process into your workflow?

The first obstacle was the technical complexity and the dependencies: some tasks were more complex than we expected, some tasks needed to wait for teammates' code, and the integration and the merge conflicts added extra work. The second obstacle was the time pressure: we had other courses and exams, and near the MVP and the final presentation we sometimes prioritized feature completion and did not strictly follow the formal review process. The third obstacle was the process enforcement: many code problems were discussed in in-person discussion, so they had no formal GitHub review record, there was a lack of branch protection, there was an absence of PR-time CI during Sprint 2, and different members had different working habits, so the enforcement was not consistent.
