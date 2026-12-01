---
title: Testing infrastructure
summary: A test I wrote found a real bug in how post rating averages were calculated; I fixed it, and the failure can be reproduced on the commit before the fix.
status: Ready for Review
order: 45
---

## Overview

The official requirement (Sprint 2 planning slides) is:

> *Testing infrastructure: get testing infrastructure up early enough that you catch and fix a bug caught by your test suite.*

I set up the backend test database (H2) at the start of backend development in **September**. In **November**, a test I wrote during a rating review caught a real bug: a post's average rating also counted ratings that the post's **author** gave to other people. I fixed the bug in the same PR, [#127](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/127).

**Status: Ready for Review.**

## Process

### Setting up the test infrastructure (September)

- **Sep 28:** I added the H2 database to the backend (commit [`b207199`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/b207199)).
- **Sep 29:** I set up separate test properties, so that automated tests use a clean in-memory H2 database while development uses MySQL (commit [`7e6c588`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/7e6c588), PR [#16](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/16)). The first login PR already had 102 passing backend tests.
- Later, teammates added more infrastructure. Oskar set up Vitest and Playwright for the frontend, and Danny added a Redis stand-in for tests. After merges, the school's Jenkins server runs the tests. That setup is Danny's and is not stored in the repository.

### The bug that a test caught (November 29)

1. **What changed.** In PR #120, Danny made ratings two-way: both people in a completed exchange can rate each other.
2. **What I tested.** I did a rating integration review after that change (Sprint 2.3). I wrote a test with a clear expectation: *a post's average should only include ratings that the post's owner received.* The test is `aPostsAverageLeavesOutTheRatingItsAuthorGave`.
3. **What failed.** The test failed: **expected 5.0, but was 3.5**. The database query `RatingRepository.summariesByPost` averaged every rating on the exchange, including the rating the post author gave to the other person.
4. **The fix.** I changed the query to count only ratings received by the post owner. After that, the full backend suite passed (691/691 at that time).

### Proof that the test fails before the fix

The fix and the test are in the **same commit** ([`ea290c4`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/ea290c4)), so git history alone does not show the failing state. To check, on November 30 I ran the new test against the commit **just before** the fix (`ea290c4^`). It failed with exactly `expected:<5.0> but was:<3.5>`. On the current `main` it passes. My review document (`docs/rating-integration-review.md`) also records "690 / 691 before the fix".

## My Contributions

- H2 test database setup (Sep 28–29).
- The rating integration review, the test that found the bug, and the fix (PR #127).
- A second, smaller example in PR [#110](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/110): my test `aFractionalRatingIsRejected` checks that a rating like 4.5 is rejected. The JSON library was silently turning 4.5 into 4. I fixed it with one configuration line (`accept-float-as-int=false`). If I remove that line, the test fails (expected 400, got 200). The PR does not say the test failed *first*, so this is weaker evidence.

Not claimed: in PRs #113, #118, and #126 I wrote **regression tests for bugs that were already known**. Those tests protect the fixes, but they did not *discover* the bugs.

## Evidence

| What | Link |
| --- | --- |
| Bug fix + tests | [PR #127](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/127), commit [`ea290c4`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/ea290c4) |
| The test (on `main`) | [`ExchangeControllerTests.java` L1246](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/test/java/com/grinnskill/grinnskills/exchange/ExchangeControllerTests.java#L1246) |
| Review write-up | `docs/rating-integration-review.md` (added in PR #127) |
| H2 test setup | [`b207199`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/b207199), [`7e6c588`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/7e6c588) |
| Second example | [PR #110](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/110) |
| Change that introduced the bug | PR #120 (Danny) |

Reproduction result on the commit before the fix (November 30):

```
ExchangeControllerTests.aPostsAverageLeavesOutTheRatingItsAuthorGave
JSON path "$.averageRating" expected:<5.0> but was:<3.5>
Tests run: 78, Failures: 1
```

> 🔒 Links to `grinnell-csc324-fall-2026/skill-trade` point to a **private course repository**. They need access to the course GitHub organization.

### Limitations

- The test infrastructure was ready in September, but this bug was caught late in the semester (November 29).
- Tests do not run automatically on pull requests. Jenkins runs them only after a merge to `main`.

### Daybook entries

- [Sep 29: H2 as the in-memory test database](#/daybook#entry-2026-09-29-login-backend)
- [Oct 7: our plan for a basic test suite and build CI](#/daybook#entry-2026-10-07-sprint-1-2-plan)
- [Nov 29: the rating-average bug found by a test](#/daybook#entry-2026-11-29-account-deletion-rating-bug)

## Reflection

The rating-average bug demonstrated the value of testing a feature against a clear specification. A regression test checked that the displayed average included only ratings received by the post owner. The test reproduced the incorrect result on the version before the fix and passed after the correction. This provided concrete evidence that the test could detect the bug. In future work, I would like to record the failing test separately from the fix so that the development history shows the process more clearly.

## Lessons Learned

- Write tests based on the expected behavior rather than simply copying the current implementation.
- Recording a failing regression test separately can make the bug-fixing process easier to demonstrate.
- When a shared feature changes, test the other components that depend on it.

## AI Use

While working on GrinnSkill, I used Claude (through Claude Code) as a programming assistant. 31 of my 51 GrinnSkill commits include a `Co-Authored-By: Claude` line. I also used Claude Code to collect evidence from my GitHub records and draft this page, and I reviewed and modified it. The reproduction run on November 30 was done with Claude Code's help.
