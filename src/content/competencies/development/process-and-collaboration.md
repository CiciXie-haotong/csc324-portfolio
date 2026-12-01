---
title: Process and Collaboration
summary: Sprint planning, filing and assigning issues, and pull requests for all my code. Peer review of my own pull requests is the part still missing.
status: Partial Evidence
order: 35
---

## Overview

The official requirement (Sprint 2 planning slides) is:

> *Process and Collaboration: file issues for all work, assign issues to teammates, use pull requests for all work, set up a system for code review of pull requests.*

I did a lot of the team's planning work: sprint documents, the backlog, the Sprint 1 retrospective, the Sprint 2 plan, and the issues for Sprint 2. All of my application code went through pull requests. I also set up a written PR review process (a PR template and contributing guide).

But my own pull requests were **almost never reviewed by a teammate before merging**. That is an important gap.

**Status: Partial Evidence.**

## Process

### Planning

| Date | What I did | Evidence |
| --- | --- | --- |
| Sep 28 | Filed the first backlog issues (#8–#15) for the post and backend work | GitHub issues |
| Oct 7 | Wrote the backlog and Sprint 1.2 plan | [PR #31](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/31) |
| Oct 28 | Wrote the Sprint 1.3 document and the Sprint 1 retrospective | commits [`67b10fe`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/67b10fe), [`8206888`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/8206888) |
| Nov 2 | Wrote the Sprint 2 plan, filed issues #72–#82, and assigned them to teammates | [PR #83](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/83) |
| Nov 23 | Wrote the PR template, `CONTRIBUTING.md`, and `docs/code-quality-process.md` (issue #81) | [PR #124](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/124) |

On November 2, my Sprint 2 plan commit was lost when `main` was force-pushed. I restored it in PR #83.

### Pull requests and reviews

- I opened **33 pull requests**. 32 are merged and 1 (#135) is open.
- I reviewed **11 of my teammates' pull requests**. The most useful reviews:
  - [#114](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/114) (Oskar's report feature): I noted that the backend, not the frontend, decides which user is reported. I suggested:
    - backend tests for chat reports (participants can report each other, non-participants get 404, a wrong user id gets 400);
    - making the Teams feedback request asynchronous;
    - checking the layout on small screens.
  - [#122](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/122) (new category and tags): I checked that renaming tags keeps existing posts connected to their original tag IDs.
  - [#18](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/18) (post pages): I checked that the routing and API fit my login frontend.

## My Contributions

What went well:

- I wrote most of the team's sprint planning and retrospective documents.
- I filed 21 issues and assigned Sprint 2 work to teammates.
- I used pull requests for all of my application code.
- In Sprint 2, my PRs started to reference issues, like "Fix #76", "Refactor #79", "Docs #81", and "Fix #71".
- I wrote the PR template with a testing and review checklist.

What could be improved (from the GitHub data):

- Only **1 of my 32 merged PRs** (#39) got a teammate review before merging.
- **17** of them were merged by me, and 24 were merged within 5 minutes of opening.
- Some approvals did not work as a check before merging. On #97 and #122, my approval was submitted a few seconds *after* the PR was merged. On #125, I approved with no comment and then merged it myself.
- Some documents and images were committed straight to `main` instead of through a PR.
- The team did not use issue labels or priorities, even though the Sprint 2 slides asked for priority/severity values.

## Evidence

| What | Link |
| --- | --- |
| Sprint 2 plan and issues | [PR #83](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/83), issues #72–#82 |
| Review process documents | [PR #124](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/124) |
| Example reviews | [#114](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/114), [#122](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/122), [#18](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/18) |
| Issue closed with a verification comment | Issue #72 |

> 🔒 Links to `grinnell-csc324-fall-2026/skill-trade` point to a **private course repository**. They need access to the course GitHub organization.

### Remaining work (through finals week)

1. From now on, every PR I open (starting with #135) gets a real review from Danny or Oskar **before** it is merged. I will not merge my own PRs.
2. Propose turning on branch protection for `main` (one required approval) to the team.
3. Propose priority labels and add them to the open issues.
4. Use "Closes #N" in every PR.

### Daybook entries

- [Sep 2 (notebook): forming our group and writing our group contract](#/daybook#entry-2026-09-02-bash-development-tools)
- [Sep 14 (notebook): the software development lifecycle, Agile, and Scrum](#/daybook#entry-2026-09-14-sql-tutorial-planning-sdlc)
- [Oct 7: the backlog and Sprint 1.2 plan](#/daybook#entry-2026-10-07-sprint-1-2-plan)
- [Oct 28: the Sprint 1 retrospective and Sprint 2 planning](#/daybook#entry-2026-10-28-sprint-2-planning)
- [Nov 2: the Sprint 2 plan and issues #72–#82](#/daybook#entry-2026-11-02-sprint-2-plan)
- [Nov 23: the PR template and review process](#/daybook#entry-2026-11-23-exchange-access-review-process)

## Reflection

Throughout the semester, I contributed to project planning, issue tracking, implementation, and pull requests. However, our review process was not always consistent. Some of my pull requests were merged without a formal peer review. In November, I helped document a clearer review process. Moving forward, I want to make peer review a more consistent part of our development workflow.

## Lessons Learned

- A documented development process is more effective when the team follows it consistently.
- Reviewing changes before merging can help identify problems earlier.
- Smaller pull requests and clear descriptions can make code review easier.

## AI Use

While working on GrinnSkill, I used Claude (through Claude Code) as a programming assistant. 31 of my 51 GrinnSkill commits include a `Co-Authored-By: Claude` line. I also used Claude Code to collect evidence from my GitHub records and draft this page, and I reviewed and modified it. The statistics on this page come from the GitHub API.
