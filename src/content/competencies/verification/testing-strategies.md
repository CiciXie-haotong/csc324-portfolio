---
title: Testing strategies
summary: 719 backend tests with 87.2% line and 77.2% branch coverage overall; the backend classes I wrote are about 98% line-covered.
status: Ready for Review
order: 40
---

## Overview

The official requirement (Sprint 2 planning slides) is:

> *Testing strategies: get as close to 100% code coverage as possible.*

I wrote most of GrinnSkill's backend tests and many frontend tests. I measured coverage on the current `main` branch (commit `24be6b6`) on **November 30, 2026**:

| Measure | Backend (whole project) | Backend (classes I mostly wrote) | Frontend (whole project) | Frontend (files I mostly wrote) |
| --- | ---: | ---: | ---: | ---: |
| Tests | **719 passed**, 0 failed, 0 skipped | — | **506 passed** (56 files) | — |
| Line coverage | **87.2%** (2163/2480) | about **98.1%** (54 classes) | 88.3% | about 98.9% (21 files) |
| Branch coverage | **77.2%** (654/847) | about **91.1%** | 77.5% | about 88.6% |

These numbers come from **one measured run** of the audited build. They are not part of an automatic or enforced coverage process, because the project does not measure coverage on its own yet (see "How I measured coverage" below).

This is **not 100%**. The two weakest backend packages are `match` (40.7% line) and `report` (40.4% line), which my teammates wrote.

**Status: Ready for Review.**

## Process

My usual pattern was to write tests in the same pull request as the feature. I tested four kinds of cases:

1. **Normal cases.** Send an offer, accept it, chat, then complete the exchange.
2. **Boundary cases.**
   - A username of 64 characters is accepted and 65 is rejected.
   - The fifth wrong code is still "invalid code", and only then does the account lock (`fifthWrongCodeIsStillInvalidCodeThenLocksOut`).
   - A resend inside the cooldown is rejected with 429.
   - The cooldown stops growing at its maximum.
3. **Invalid input.** Fractional ratings like 4.5, empty messages, invalid exchange IDs, malformed requests.
4. **Unauthorized access and errors.**
   - A stranger reading or writing a chat gets 404.
   - A logged-out user gets 401.
   - Rating an exchange that is not completed is rejected.
   - A deleted account cannot use an old session.
   - Two users acting at the same time get 409 instead of a duplicate.

I also wrote **concurrency tests**. They start two requests at once, for example two ratings or two verification attempts, and check that the database rules still hold.

### How I measured coverage

The GrinnSkill repository does **not** have a coverage tool configured yet. To measure it, I ran the tests on a separate copy of `main` with JaCoCo (backend) and Vitest's coverage option (frontend), added only on the command line. The "classes I mostly wrote" numbers use git blame. A class counts as mine if I wrote most of its lines. These are estimates.

## My Contributions

- I wrote about **62%** of the backend test methods (329 of 533 test declarations by git blame) and about **38%** of the frontend ones (178 of 472).
- Main backend test classes I wrote:
  - `ExchangeControllerTests` (offers, exchanges, ratings);
  - `ExchangeConcurrencyTests`;
  - `ExchangeAccessTests`;
  - `ChatControllerTests` and `ChatImageControllerTests`;
  - `NotificationControllerTests`;
  - most authentication tests (`AuthServiceTests`, `AuthControllerTests`, `AuthConcurrencyTests`, `LoginCodeTests`);
  - the `AccountDeletion*Tests` classes.
- Rating security tests in PR [#110](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/110): impersonation through request fields, pending completion, deleted users, malformed ratings, and a concurrency test for duplicate ratings.
- Rating integration tests in PR [#127](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/127).

Teammates' testing work (not claimed):

- Oskar set up Vitest and wrote the Playwright end-to-end tests.
- Danny wrote the Redis test stand-in and tests for his own features (for example the email queue and token login tests).

## Evidence

| What | Link |
| --- | --- |
| Rating eligibility and security tests | [PR #110](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/110) |
| Authentication concurrency tests | [PR #118](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/118) |
| Permission unit and API tests | [PR #123](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/123) |
| Account deletion tests (integration, regression, concurrency) | [PR #126](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/126) |
| Rating integration tests | [PR #127](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/127) |
| Main exchange test file | [`ExchangeControllerTests.java`](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/test/java/com/grinnskill/grinnskills/exchange/ExchangeControllerTests.java) |

The coverage numbers come from my own run on November 30 (see "How I measured coverage" above). Some project documents say "721 backend tests"; my clean run counted **719**, so I use 719.

> 🔒 Links to `grinnell-csc324-fall-2026/skill-trade` point to a **private course repository**. They need access to the course GitHub organization.

### Remaining work

- Add JaCoCo to `backend/pom.xml` through a reviewed team PR, so anyone can reproduce the coverage report.
- Add tests for the low-coverage `match` and `report` packages, together with Danny.

### Daybook entries

- [Nov 15: rating tests for invalid inputs, impersonation, and concurrency](#/daybook#entry-2026-11-15-rating-tests)
- [Nov 22: authentication concurrency tests](#/daybook#entry-2026-11-22-login-security)
- [Nov 29: account deletion and rating integration tests](#/daybook#entry-2026-11-29-account-deletion-rating-bug)

## Reflection

The coverage results show both the strengths and limitations of our testing. The backend reached 87.2% line coverage and 77.2% branch coverage in the measured run. However, coverage only shows which parts of the code were executed. It does not guarantee that every behavior was tested correctly. Permission checks, invalid inputs, and concurrent operations are important cases to test because failures in these areas can affect data consistency and security.

## Lessons Learned

- Add the coverage tool at the start of the project, not at the end. Then coverage can be checked in every PR.
- Line coverage and branch coverage tell different stories. I should report both.

## AI Use

While working on GrinnSkill, I used Claude (through Claude Code) as a programming assistant. 31 of my 51 GrinnSkill commits include a `Co-Authored-By: Claude` line. I also used Claude Code to collect evidence from my GitHub records and draft this page, and I reviewed and modified it. The coverage numbers come from real test runs on November 30.
