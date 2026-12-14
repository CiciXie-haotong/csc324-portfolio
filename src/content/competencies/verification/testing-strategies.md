---
title: Testing Strategies
status: Pending instructor confirmation
order: 10
---

## Location

Official prompt (CSC 324 Portfolio requirements):

> Testing strategies: Identify a component of your project that you were responsible for testing.

Repository: grinnell-csc324-fall-2026/skill-trade

Backend test files (commit 24be6b6):

backend/src/test/java/com/grinnskill/grinnskills/exchange/ExchangeControllerTests.java, lines 873–1296 (rating API integration tests)

backend/src/test/java/com/grinnskill/grinnskills/exchange/ExchangeConcurrencyTests.java, lines 237–336 (rating concurrency tests)

backend/src/test/java/com/grinnskill/grinnskills/exchange/ExchangeConcurrencyTests.java, lines 363–379 (the atOnce helper for concurrency)

Backend code I tested or fixed:

backend/src/main/java/com/grinnskill/grinnskills/exchange/RatingRepository.java, line 31 (the fixed average rating query)

Frontend test file:

frontend/src/components/exchange/EndControls.test.jsx, lines 118–233 (rating component tests)

Review document:

docs/rating-integration-review.md (I wrote it, it records the testing process and the limitations)

Related PRs and commits:

PR #110 "Strengthen rating eligibility and security tests", commit df380a4 (rating validation, permission, fractional rating tests)

PR #127 "Fix post rating averages and strengthen rating integration tests", commit ea290c4 (rating integration, regression, concurrency, frontend tests)

Coverage and test execution evidence:

JaCoCo backend coverage report, 2026-11-30, commit 24be6b6

Vitest frontend coverage report, 2026-11-30

Re-run of the rating regression test on 2026-12-05, in a separate scratch copy, the project repo was not changed

Test execution results I can cite:

PR #110 backend: 548 passed

PR #127 backend, before fix: 690/691

PR #127 backend, after fix: 691/691

PR #127 frontend: 498/498

Dec 5 ExchangeControllerTests: 78/78

Dec 5 ExchangeConcurrencyTests: 60/60

Dec 5 EndControls.test.jsx: 17/17

Dec 5 rating regression, before fix: 19/20

Dec 5 rating regression, after fix: 20/20

These numbers come from different runs and different scopes, so I do not add them together as one total.

### Displayed evidence

<div class="evidence-gallery">
<figure class="evidence-figure"><a href="images/daybook/2026-11-15.jpg" target="_blank" rel="noopener"><img src="images/daybook/2026-11-15-sm.jpg" alt="Handwritten notebook page, November 15, 2026" width="960"></a><figcaption>Handwritten notebook page, November 15, 2026 · <a href="#/daybook#entry-2026-11-15-rating-tests">Daybook entry</a> · <a href="images/daybook/2026-11-15.jpg" target="_blank" rel="noopener">Full size</a></figcaption></figure>
<figure class="evidence-figure"><a href="images/daybook/2026-11-29.jpg" target="_blank" rel="noopener"><img src="images/daybook/2026-11-29-sm.jpg" alt="Handwritten notebook page, November 29, 2026" width="960"></a><figcaption>Handwritten notebook page, November 29, 2026 · <a href="#/daybook#entry-2026-11-29-account-deletion-rating-bug">Daybook entry</a> · <a href="images/daybook/2026-11-29.jpg" target="_blank" rel="noopener">Full size</a></figcaption></figure>
<figure class="evidence-figure"><a href="images/daybook/2026-12-05.jpg" target="_blank" rel="noopener"><img src="images/daybook/2026-12-05-sm.jpg" alt="Handwritten notebook page, December 5, 2026" width="960"></a><figcaption>Handwritten notebook page, December 5, 2026 · <a href="#/daybook#entry-2026-12-05">Daybook entry</a> · <a href="images/daybook/2026-12-05.jpg" target="_blank" rel="noopener">Full size</a></figcaption></figure>
</div>

### Evidence references

- Repository: [`grinnell-csc324-fall-2026/skill-trade`](https://github.com/grinnell-csc324-fall-2026/skill-trade) (private course repository; GitHub links need course-organization access). File links are pinned to commit `24be6b6` (`main`, November 30, 2026).
- Component under test: rating. Production code (git blame at `24be6b6`):
- [Commit `7310b51`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/7310b51) “refactor: centralize exchange and rating permission checks” (PR #123) — CiciXie-haotong (me), 2026-11-23; `Co-Authored-By: Claude` line: no
- The original post-average query was added in commit `fe206b5` (lblancha528, Oskar, 2026-11-09, PR #104).
  - [`backend/src/main/java/com/grinnskill/grinnskills/exchange/RatingService.java`, lines 1–88](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/exchange/RatingService.java#L1-L88): Danny 68/88 lines, CiciXie-haotong (me) 20/88
  - [`backend/src/main/java/com/grinnskill/grinnskills/exchange/Rating.java`, lines 1–85](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/exchange/Rating.java#L1-L85): Danny 85/85 lines
  - [`backend/src/main/java/com/grinnskill/grinnskills/exchange/RatingController.java`, lines 1–38](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/exchange/RatingController.java#L1-L38): Danny 38/38 lines
  - [`backend/src/main/java/com/grinnskill/grinnskills/exchange/RatingRepository.java`, lines 25–33](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/exchange/RatingRepository.java#L25-L33) — post-average query; line 31 is the PR #127 fix; file blame: Danny 20/39, Oskar 12/39, CiciXie-haotong (me) 7/39
  - [`backend/src/main/java/com/grinnskill/grinnskills/exchange/PostRatingsFromExchanges.java`, lines 1–44](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/exchange/PostRatingsFromExchanges.java#L1-L44): Oskar 44/44 lines
  - [`frontend/src/components/exchange/RatingStars.jsx`, lines 1–74](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/frontend/src/components/exchange/RatingStars.jsx#L1-L74): Danny 72/74 lines, Oskar 2/74
- Test code:
  - [`backend/src/test/java/com/grinnskill/grinnskills/exchange/ExchangeControllerTests.java`, lines 873–1296](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/test/java/com/grinnskill/grinnskills/exchange/ExchangeControllerTests.java#L873-L1296) — nested class `Ratings`, 20 API integration tests (Spring Boot, MockMvc, H2): 12 by CiciXie-haotong (me; 6 in PR #110, 6 in PR #127), 7 by Danny, 1 by Oskar
  - [`backend/src/test/java/com/grinnskill/grinnskills/exchange/ExchangeControllerTests.java`, lines 1303–1420](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/test/java/com/grinnskill/grinnskills/exchange/ExchangeControllerTests.java#L1303-L1420) — nested class `SharedPermissionChecks` (PR #123); rating-related tests at lines 1307, 1332, and 1393
  - [`backend/src/test/java/com/grinnskill/grinnskills/exchange/ExchangeConcurrencyTests.java`, lines 237–336](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/test/java/com/grinnskill/grinnskills/exchange/ExchangeConcurrencyTests.java#L237-L336) — 5 rating concurrency tests, each repeated 5 times, H2 at REPEATABLE READ: 4 by CiciXie-haotong (me; 1 in PR #110, 3 in PR #127), 1 by Danny
  - [`backend/src/test/java/com/grinnskill/grinnskills/exchange/ExchangeConcurrencyTests.java`, lines 363–379](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/test/java/com/grinnskill/grinnskills/exchange/ExchangeConcurrencyTests.java#L363-L379) — `atOnce` helper (extended to any number of calls in PR #127)
  - [`frontend/src/components/exchange/EndControls.test.jsx`, lines 118–232](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/frontend/src/components/exchange/EndControls.test.jsx#L118-L232) — `once completed` rating tests (Vitest, Testing Library, jsdom; API module mocked): 5 by CiciXie-haotong (me, PR #127), 4 by Danny; one more Danny rating test follows at line 234 (cancelled exchange shows no rating)
- [`docs/rating-integration-review.md`, lines 1–151](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/rating-integration-review.md#L1-L151) — written by CiciXie-haotong (me) in PR #127
- **JaCoCo backend coverage report** — November 30, 2026, run on `main` at `24be6b6` (JaCoCo added on the Maven command line; not configured in `backend/pom.xml`): `Rating` line 15/15, branch 4/4; `RatingController` line 5/5 (no branches); `PostRatingsFromExchanges` line 10/10, branch 6/6; `RatingService` line 24/27 (88.9%), branch 10/10 (lines 73, 75, 86 not covered); `RatingIndexMigration` line 7/21 (33.3%), branch 1/18; `RatingRepository` is an interface (no lines measured). Whole backend: line 2163/2480 (87.2%), branch 654/847 (77.2%)
- **Vitest frontend coverage report** — November 30, 2026, same commit (per-file totals only): `EndControls.jsx` line 37/37, branch 40/43 (93.0%); `RatingStars.jsx` line 20/21, branch 20/21. Whole frontend: line 3019/3418 (88.3%), branch 3663/4724 (77.5%)
- Test execution records: PR #110 description — backend 548 passed; PR #127 description and `docs/rating-integration-review.md` — backend 691/691 (690/691 before the fix), frontend 498/498; December 5, 2026 re-runs at `24be6b6` in a separate scratch copy — `ExchangeControllerTests` 78/78, `ExchangeConcurrencyTests` 60/60, `EndControls.test.jsx` 17/17; December 5 before/after run of the `Ratings` tests — before the fix (production code at `f294085`) 19/20 with `expected:<5.0> but was:<3.5>`, after the fix 20/20
- [PR #110](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/110) “Strengthen rating eligibility and security tests” — opened by CiciXie-haotong (me), merged by Danny, merged 2026-11-16 (commit `df380a4`)
- [PR #123](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/123) “Refactor #79: Centralize exchange and rating permission checks” — opened by CiciXie-haotong (me), merged by Oskar, merged 2026-11-23 (commit `7310b51`)
- [PR #127](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/127) “Fix post rating averages and strengthen rating integration tests” — opened and merged by CiciXie-haotong (me), merged 2026-11-29 (commit `ea290c4`)
- Teammates’ rating work (not claimed): [PR #84](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/84), [PR #104](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/104), [PR #109](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/109), [PR #120](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/120) — PR #84, #109, #120 by Danny (rating feature, two-way ratings, three-change limit); PR #104 by Oskar (post star ratings and the original post-average query)

## Contribution

My testing and bug-fixing contributions:

In PR #110 I added 7 new test cases: 6 API tests and 1 concurrency test. They cover rating validation, rating permission, and the fractional rating problem.

In PR #127 I added 14 new test cases: 6 API tests, 3 concurrency tests, and 5 frontend tests.

In PR #123 I also added rating-related checks to the shared permission tests: one test checks that the participant check happens before the status or rating check, one test checks that the exchange status is checked before the star value, and one test checks that the ratingEligible flag in the response follows the same status rules as the services.

So for this main sample (PR #110 and PR #127), I wrote 21 new tests in total.

I fixed the fractional rating bug. Before the fix, a rating like 4.5 was silently turned into 4. I fixed it with the JSON configuration accept-float-as-int=false.

I fixed the post average rating query in RatingRepository.java line 31. Before the fix, the average also counted the rating that the post owner gave to the other person. After the fix, the query only counts ratings that the post owner received.

I extended the atOnce helper in ExchangeConcurrencyTests, so it can now run any number of concurrent calls, not only two.

I wrote docs/rating-integration-review.md to record what I tested and what I found.

Teammate contributions:

Danny wrote the Rating entity, the RatingController, most of the RatingService, and RatingStars.jsx. He also wrote the original 7 API tests, 1 concurrency test, and 5 frontend tests for rating.

Oskar wrote the post average rating feature and the original query, and he wrote 1 post average API test.

I did the follow-up testing, the bug fixing, the concurrency verification, and the frontend rating interaction testing.

AI usage and my verification process:

The commits for PR #110 and PR #127 both have a Co-Authored-By: Claude line, so these tests had AI help.

I used Claude to help me read the rating code and to suggest some test scenarios, for example the boundary of the fourth rating change and the invalid input like 4.5 and null.

I decided the main test directions myself: I wanted to test the real business rule from the spec, not just copy the current implementation. For the average rating bug, I first wrote the test with the expected value 5.0 from the product rule, and the test failed, then I fixed the query.

I checked the main test inputs, expected values and assertions myself. I also ran the tests myself and fixed the failing ones.

To prove the regression test can really catch the bug, on Dec 5 I used Claude Code to run the new test against the version before the fix in a separate scratch copy. It failed with expected 5.0 but was 3.5. After the fix it passes. This shows the test can find the bug, not only pass after the code is already correct. The project repo was not changed in this experiment.

About the PR process: PR #127 I merged myself, and PR #110 was merged by Danny. There was no formal GitHub review on either PR. We discussed the rating behavior offline in the group, but I do not describe the merge as a formal code review.

## Mastery

### According to code coverage tools, what aspects of this component are covered with tests?

From the JaCoCo report on 2026-11-30 (commit 24be6b6), the rating part is well covered. Rating has 100% line coverage (15/15) and 100% branch coverage (4/4), RatingController has 100% line coverage (5/5), and PostRatingsFromExchanges has 100% line and branch coverage. RatingService has 88.9% line coverage (24/27) but 100% branch coverage, and on the frontend EndControls.jsx has 100% line coverage and 93.0% branch coverage. These covered code match the real functions: creating and revising a rating, the rating eligibility and permission checks, the post average rating calculation, and the frontend rating submission and error handling. These numbers come from the whole test suite, not only my new tests.

### What kinds of tests are they?

The tests are several kinds at the same time, because test level, test purpose and test technique are different dimensions. For test level, ExchangeControllerTests are API integration tests (Spring, MockMvc, H2), and EndControls.test.jsx are frontend component tests (Vitest, Testing Library, jsdom, with the backend mocked), not full end-to-end tests. For test purpose, many are regression tests, especially aPostsAverageLeavesOutTheRatingItsAuthorGave, and some are security and permission tests like aParticipantSeesOnlyTheirOwnRatingAndOutsidersSeeNone. For test technique, I used boundary value testing for the rating range (1 and 5 valid, 0 and 6 invalid) and for the third and fourth rating change, invalid input testing for 4.5, null and malformed JSON, and concurrency testing like aBurstOfChangesUsesExactlyTheThreeAllowed.

### For code that is not covered by tests, why did you not cover them?

There are three main uncovered parts. First, RatingService has 88.9% line coverage, and the uncovered lines are the defensive exception path for a duplicate initial rating (around lines 73–75 and 86). In my concurrency tests, the exchange row lock makes the second request go to the revise path instead of the duplicate-create exception, and I did not build a special test to force that database exception, because at that time I focused on the normal flow and the real concurrent behavior. Second, RatingIndexMigration has only 33.3% line coverage (7/21), because the migration logic after line 23 only runs on MySQL and our automated tests use H2; this is a real test environment limitation, and this component is mainly Danny's code. Third, on the frontend, EndControls.jsx has 3 uncovered branches and RatingStars.jsx has 1 uncovered line and 1 branch, but the report I have only gives file-level numbers, so I cannot say exactly which branches they are. I did not set a branch coverage target at that time; I tested the real user interaction and the business rules first, and I noticed these gaps only later when I looked at the coverage report. There is also no isolated unit test only for Rating.revise and no full end-to-end rating test, but Rating.revise is still checked through other test levels. I know coverage tools have limits: 100% coverage only means the code was executed, not that all inputs and orders are correct, and RatingRepository is an interface so JaCoCo does not record its JPQL query, though the API integration test still verifies the query behavior.
