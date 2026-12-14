---
title: Testing Infrastructure
status: Pending instructor confirmation
order: 20
---

## Location

Official prompt (CSC 324 Portfolio requirements):

> Testing infrastructure: Identify relevant components from your development infrastructure (IDE, build, etc.) that you use to test your project.

Repository: grinnell-csc324-fall-2026/skill-trade

Reference commit: 24be6b6

Main test files:

backend/src/test/java/com/grinnskill/grinnskills/auth/AuthConcurrencyTests.java (5 concurrency test methods and the helper that starts several requests at the same time; lines 1–195: test methods lines 75–150, helpers lines 152–194)

backend/src/test/java/com/grinnskill/grinnskills/auth/AuthConcurrencyRepeatableReadTests.java (inherits the 5 tests and runs them again under REPEATABLE READ; lines 1–16)

backend/src/test/java/com/grinnskill/grinnskills/auth/AuthServiceTests.java (lines 1–582)

backend/src/test/java/com/grinnskill/grinnskills/auth/AuthControllerTests.java (lines 1–448)

backend/src/test/java/com/grinnskill/grinnskills/auth/AuthExceptionHandlerTests.java (lines 1–105)

backend/src/test/java/com/grinnskill/grinnskills/auth/LoginCodeTests.java (lines 1–88)

backend/src/test/java/com/grinnskill/grinnskills/auth/LoginCodeRepositoryTests.java (lines 1–116)

backend/src/test/java/com/grinnskill/grinnskills/auth/SessionCookieTests.java (lines 1–68)

The code under test:

backend/src/main/java/com/grinnskill/grinnskills/auth/AuthService.java (the login logic, the code verification, the row lock, and the READ_COMMITTED setting; lines 1–263, READ_COMMITTED line 39, row lock lines 104 and 164)

Infrastructure and process files:

backend/mvnw (Maven wrapper, run backend tests with ./mvnw test; lines 1–295)

backend/src/test/resources/application.properties (H2 test configuration; lines 1–34, H2 line 4)

frontend/package.json (the check script runs lint, test and build in order; line 13)

docs/security-audit.md (the original security audit that listed the login concurrency problems; lines 305–311 problems confirmed before the fix, lines 320 and 364 isolation fault injection)

docs/code-quality-process.md (the testing and code quality process document; line 65 no PR checks, line 97 gap G1)

Related PRs and commits:

PR #118 "Fix #76: Harden login verification and session security"

PR #124 "Docs #81: Improve code quality and PR review process"

PR #126 "Fix #71: Safe account deletion and anonymization" (reused the same concurrency test pattern)

PR #129 "Strengthen Frontend Linting and Add Optional Pre-commit Checks"

Commit 7e6c588 (Sep 29, H2 as the in-memory test database, and MySQL for development)

Fault injection evidence (2026-12-05, separate scratch copies, run by Claude Code under my instruction; the project repo was not changed):

AuthConcurrencyTests (normal code): 25/25 runs passed.

AuthConcurrencyRepeatableReadTests (normal code): 25/25 runs passed.

AuthConcurrencyRepeatableReadTests with READ_COMMITTED removed: 5/25 passed, 20 failures. This number belongs to the REPEATABLE READ test variant, not to both test classes.

AuthConcurrencyTests with the verifyCode row lock removed: 15/25 passed, 10 failures.

### Displayed evidence

<div class="evidence-gallery">
<figure class="evidence-figure"><a href="images/daybook/2026-11-22.jpg" target="_blank" rel="noopener"><img src="images/daybook/2026-11-22-sm.jpg" alt="Handwritten notebook page, November 22, 2026" width="960"></a><figcaption>Handwritten notebook page, November 22, 2026 · <a href="#/daybook#entry-2026-11-22-login-security">Daybook entry</a> · <a href="images/daybook/2026-11-22.jpg" target="_blank" rel="noopener">Full size</a></figcaption></figure>
<figure class="evidence-figure"><a href="images/daybook/2026-12-05.jpg" target="_blank" rel="noopener"><img src="images/daybook/2026-12-05-sm.jpg" alt="Handwritten notebook page, December 5, 2026" width="960"></a><figcaption>Handwritten notebook page, December 5, 2026 · <a href="#/daybook#entry-2026-12-05">Daybook entry</a> · <a href="images/daybook/2026-12-05.jpg" target="_blank" rel="noopener">Full size</a></figcaption></figure>
</div>

### Evidence references

- Repository: [`grinnell-csc324-fall-2026/skill-trade`](https://github.com/grinnell-csc324-fall-2026/skill-trade) (private course repository; GitHub links need course-organization access). File links are pinned to commit `24be6b6` (`main`, November 30, 2026).
- Test code (git blame at `24be6b6`):
- [Commit `bff3232`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/bff3232) (PR #129) — CiciXie-haotong (me), 2026-11-29; `Co-Authored-By: Claude` line: yes
  - [`backend/src/test/java/com/grinnskill/grinnskills/auth/AuthConcurrencyTests.java`, lines 1–195](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/test/java/com/grinnskill/grinnskills/auth/AuthConcurrencyTests.java#L1-L195) — test methods 75–150 (5 tests, each `@RepeatedTest(5)`), helpers 152–194; CiciXie-haotong (me) 193/195 lines, Danny 2/195
  - [`backend/src/test/java/com/grinnskill/grinnskills/auth/AuthConcurrencyRepeatableReadTests.java`, lines 1–16](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/test/java/com/grinnskill/grinnskills/auth/AuthConcurrencyRepeatableReadTests.java#L1-L16) — `@SpringBootTest(properties = "spring.datasource.hikari.transaction-isolation=TRANSACTION_REPEATABLE_READ")` (line 14); CiciXie-haotong (me) 16/16 lines
  - [`backend/src/test/java/com/grinnskill/grinnskills/auth/AuthServiceTests.java`, lines 1–582](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/test/java/com/grinnskill/grinnskills/auth/AuthServiceTests.java#L1-L582): CiciXie-haotong (me) 582/582 lines
  - [`backend/src/test/java/com/grinnskill/grinnskills/auth/AuthControllerTests.java`, lines 1–448](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/test/java/com/grinnskill/grinnskills/auth/AuthControllerTests.java#L1-L448): CiciXie-haotong (me) 331/448 lines, Danny 117/448 (not changed by PR #118)
  - [`backend/src/test/java/com/grinnskill/grinnskills/auth/AuthExceptionHandlerTests.java`, lines 1–105](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/test/java/com/grinnskill/grinnskills/auth/AuthExceptionHandlerTests.java#L1-L105): CiciXie-haotong (me) 103/105 lines, Danny 2/105
  - [`backend/src/test/java/com/grinnskill/grinnskills/auth/LoginCodeTests.java`, lines 1–88](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/test/java/com/grinnskill/grinnskills/auth/LoginCodeTests.java#L1-L88): CiciXie-haotong (me) 88/88 lines
  - [`backend/src/test/java/com/grinnskill/grinnskills/auth/LoginCodeRepositoryTests.java`, lines 1–116](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/test/java/com/grinnskill/grinnskills/auth/LoginCodeRepositoryTests.java#L1-L116): CiciXie-haotong (me) 104/116 lines, Danny 12/116
  - [`backend/src/test/java/com/grinnskill/grinnskills/auth/SessionCookieTests.java`, lines 1–68](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/test/java/com/grinnskill/grinnskills/auth/SessionCookieTests.java#L1-L68): CiciXie-haotong (me) 63/68 lines, Danny 5/68
  - [`backend/src/test/java/com/grinnskill/grinnskills/profile/AccountDeletionConcurrencyRepeatableReadTests.java`, lines 1–14](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/test/java/com/grinnskill/grinnskills/profile/AccountDeletionConcurrencyRepeatableReadTests.java#L1-L14) — the same REPEATABLE READ pattern reused in PR #126
- Code under test: [`backend/src/main/java/com/grinnskill/grinnskills/auth/AuthService.java`, lines 1–263](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/auth/AuthService.java#L1-L263) — `@Transactional(isolation = Isolation.READ_COMMITTED, …)` line 39; `findByEmailForUpdate` (row lock) lines 104 and 164
- Infrastructure:
  - [`backend/mvnw`, lines 1–295](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/mvnw#L1-L295) — Maven wrapper (`./mvnw test`), from Danny’s backend scaffold (commit `c51707c`)
  - [`backend/src/test/resources/application.properties`, lines 1–34](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/test/resources/application.properties#L1-L34) — H2 in-memory test database (line 4); created by CiciXie-haotong (me) in commit `7e6c588` (PR #16); file blame: CiciXie-haotong (me) 17/34 lines, Danny 7 (+6 as `wenyifan`), Oskar 4
  - [`frontend/package.json`, lines 11–13](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/frontend/package.json#L11-L13) — `test` (`vitest run`, Oskar) line 11; `check` (`npm run lint && npm test && npm run build`, CiciXie-haotong (me), PR #129) line 13
  - [`backend/src/test/java/com/grinnskill/grinnskills/support/RedisTestSupport.java`, lines 1–46](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/test/java/com/grinnskill/grinnskills/support/RedisTestSupport.java#L1-L46) — Redis test stand-in (jedis-mock), Danny, PR #119
  - [`backend/scrips/DEPLOYMENT.md`, lines 7–14](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/scrips/DEPLOYMENT.md#L7-L14) — Jenkins `GrinnSkills-Auto-Main` / `GrinnSkills-CD` runs the backend and frontend tests after a change reaches `main` (Danny). The Jenkins configuration is not in the repository and could not be checked directly; the latest repository record is [PR #133](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/133) (Danny, merged 2026-11-30): Jenkins builds #42 and #43 failed in the tests.
- Documents:
  - [`docs/security-audit.md`, lines 1–297](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/security-audit.md#L1-L297) — the original static security audit, committed by Danny (commit `775d4b1`, 2026-11-15, PR #109; `Co-Authored-By: Claude` line: yes); item 1 (concurrent requests bypass the code attempt limit) at line 40
  - [`docs/security-audit.md`, lines 298–387](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/security-audit.md#L298-L387) — my Issue #76 investigation and fixes (commit `9a90d86`, PR #118): problems confirmed by tests before the fix, lines 305–311; isolation fault injection, lines 320 and 364; lock revert, line 363. [Issue #76](https://github.com/grinnell-csc324-fall-2026/skill-trade/issues/76) “Review authentication and exchange security” was opened by CiciXie-haotong (me) on 2026-11-02
  - [`docs/code-quality-process.md`, lines 60–69](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/code-quality-process.md#L60-L69) — “What runs automatically”: nothing on pull requests (line 65); gap G1 (line 97); written by CiciXie-haotong (me), PR #124
- Fault injection, December 5, 2026 (separate scratch copies of `24be6b6`, H2 only; the project repository was not changed): `AuthConcurrencyTests` unchanged 25/25 passed; `AuthConcurrencyRepeatableReadTests` unchanged 25/25 passed; `AuthConcurrencyRepeatableReadTests` with `isolation = Isolation.READ_COMMITTED` removed from `AuthService` line 39: 5/25 passed, 20 failed; `AuthConcurrencyTests` with `verifyCode`’s `findByEmailForUpdate` (line 164) replaced by `findByEmail`: 15/25 passed, 10 failed
- [PR #118](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/118) “Fix #76: Harden login verification and session security” — opened and merged by CiciXie-haotong (me), 2026-11-23 (UTC); commit [`9a90d86`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/9a90d86), merge commit [`d140531`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/d140531); no GitHub review
- [PR #124](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/124) “Docs #81: Improve code quality and PR review process” — opened and merged by CiciXie-haotong (me), 2026-11-26 (commit `27de490`)
- [PR #126](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/126) “Fix #71: Safe account deletion and anonymization” — opened by CiciXie-haotong (me), merged by Danny, 2026-11-29 (commit `c9775d6`)
- [PR #129](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/129) “Strengthen Frontend Linting and Add Optional Pre-commit Checks” — opened and merged by CiciXie-haotong (me), 2026-11-29 (commit `bff3232`)
- [PR #16](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/16) “Add email verification login backend” — contains commit [`7e6c588`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/7e6c588) (2026-09-29)
- Teammates’ testing infrastructure (not claimed): [PR #125](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/125) Playwright end-to-end tests (Oskar); [PR #136](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/136) “Test coverage: measure it, show it on GitHub (Actions) and in VS Code” (Oskar) — merged 2026-12-07 by Dannywen1213dup (Danny), after the reference commit `24be6b6`

## Contribution

My contribution:

In September I set up the H2 in-memory test database (commit 7e6c588), so the backend tests do not need a real MySQL database. This is the base of the one-command test run.

In PR #118 I added 22 new test methods for login security: AuthConcurrencyTests (5), AuthExceptionHandlerTests (5), AuthServiceTests (8), LoginCodeTests (2), LoginCodeRepositoryTests (1), and SessionCookieTests (1).

I created AuthConcurrencyRepeatableReadTests, which inherits the 5 concurrency tests and runs them again under a different transaction isolation level. So the same 5 tests are reused and run in two environments, 25 runs each, 50 runs in total.

In PR #126 I reused the same concurrency test pattern for the account deletion tests.

In PR #124 I wrote docs/code-quality-process.md, which records how we run tests and also records the problem that we do not have PR-level CI yet.

In PR #129 I added npm run check, which runs lint, test and build in one command and stops at the first failure.

Teammate contribution:

Danny set up the first Maven/JUnit test configuration in the project, and he set up Jenkins, which runs the tests after a merge to main. Jenkins is his work, I do not claim it.

Danny also added the Redis test stand-in for session tests.

Oskar set up Vitest for the frontend and wrote the Playwright end-to-end tests.

Oskar opened PR #136 for GitHub Actions PR-level CI, and Danny merged it on December 7, 2026, so now we have PR-level CI after the reference commit.

AI usage:

Commit 7e6c588 has a Co-Authored-By: Claude line. The PR #118, #124 and #126 commits do not have this line, but this does not mean I never used AI there.

I used Claude to help me design the concurrency test setup, especially how to start several threads at the same time and how to repeat the same test five times.

The Dec 5 fault injection experiment was run by Claude Code under my instruction, in separate scratch copies. I read the result table and checked that the pass and fail counts match the expected behavior.

I decided the test direction myself: I wanted to test the real security rule from the audit, for example "at most 5 wrong codes" and "resend limit", not only test the happy path.

## Mastery

### How have you automated your tests so that they both take "1-click" to run and run automatically as part of build validation.

For the local part, in the backend folder one command ./mvnw test runs all the backend tests, and the tests use the H2 in-memory database, so I do not need to set up MySQL by hand. On the frontend, one command npm run check runs lint, then test, then build, and if one step fails the next step does not run. For the automatic build validation part, Danny's Jenkins job runs the backend and frontend tests after a change is merged to main. I want to be honest about the limit: at the November 30 snapshot we did not have a merged PR-level CI yet, so the tests run automatically after merge, not before merge; but later Oskar's PR #136 for GitHub Actions was merged on December 7, 2026, so after that we had PR-level CI.

### Describe a specific occurrence in which your testing infrastructure saved you and/or your team work?

The best example is the login concurrency problem in PR #118. The login system had race conditions: when 8 wrong-code requests arrive at the same time, the old code checked all 8 instead of stopping at 5; when several correct-code requests arrive together, sometimes it returned HTTP 500; and when 4 resend requests arrive together, all 4 sent email. These problems are very hard to find with normal one-request-at-a-time tests, because a single request passes in both the broken and the fixed version. With the concurrency test infrastructure, I can start many requests at the same time, and the test infrastructure does two separate things: running the same test five times raises the chance to catch a race condition, and running it again under REPEATABLE READ checks whether the READ_COMMITTED setting that AuthService sets explicitly really takes effect. We also did a fault injection check on Dec 5, run by Claude Code under my instruction in separate scratch copies: the normal AuthConcurrencyTests and the normal AuthConcurrencyRepeatableReadTests both passed 25/25 runs; in the REPEATABLE READ test class with READ_COMMITTED removed, only 5/25 passed; and in AuthConcurrencyTests with the verifyCode row lock removed, 15/25 passed. One limit is that these experiments run on H2, not real MySQL, so this does not fully prove all the lock behavior in real MySQL, but it still shows the test infrastructure can really catch the problem and saves us from manually sending many requests and checking the database by hand every time we change the login code.
