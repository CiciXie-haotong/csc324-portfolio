---
title: Medium-scale abstraction
summary: ExchangeAccess, one reusable class that checks every exchange, chat, and rating permission, used at 27 call sites in three services.
status: Ready for Review
order: 30
---

## Overview

The official requirement (Sprint 2 planning slides) is:

> *Medium-scale abstraction: features that give team members opportunities to write medium-scale abstractions (i.e., extensible code).*

My strongest example is **`ExchangeAccess`**, a backend class I designed and wrote in PR [#123](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/123), which closed issue #79. It puts all of the permission rules for exchanges, chat, and ratings in one place. Three services use it, including one that Danny originally wrote. Later I extended it with a one-line change, and that change protected every exchange-related endpoint at once.

**Status: Ready for Review.**

## Process

### The problem

In GrinnSkill, two students work together in an **exchange**. Many actions depend on the same questions:

1. Is the user logged in?
2. Is the user one of the two participants? If not, the user gets the **same 404** as for a missing exchange, so strangers cannot learn which exchanges exist.
3. Is the exchange in the right status for this action (for example ACTIVE for chat, COMPLETED for rating)?
4. Which participant is allowed to do this action?

Before the refactor, `ExchangeService`, `ChatService`, and `RatingService` each had their own copies of these checks. That included duplicated helper methods (`requireUser`, `exchangeNotFound`) and about seven inline "find, filter, throw" blocks. The copies were not identical. For example, the older `RatingService` code did not check for a missing (null) user. In Sprint 2 I filed issue #79, "Refactor exchange and review permission checks", to fix this.

### The design

`ExchangeAccess` is a small, package-private class. Each service creates one with the user and exchange repositories, then calls one method that matches the rule it needs. The class:

- loads the current user from the login session;
- loads the exchange **only if** the user is a participant (otherwise it throws the same "not found" error);
- checks the exchange status using new helper methods on `ExchangeStatus` (`isActive()`, `isRatable()`);
- returns the loaded objects, so the service can continue with clean code.

I also wrote `docs/exchange-permissions.md` to explain the rules for my teammates.

### How it was extended

On November 29, I implemented safe account deletion in PR [#126](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/126). Deleted accounts must not be able to use old sessions. Because all permission checks go through `ExchangeAccess`, I only needed to add **one filter line** (skip deleted users) inside it. After that, every exchange, chat, and rating endpoint rejected deleted accounts. I did not change those services. This is the main reason I think it counts as extensible code and not only a helper method.

### An earlier, smaller example: `EmailSender` (Sep 28 – Oct 12)

In my Sep 28 notebook I drew the login design with `EmailSender` as an "abstraction for sending verification codes" and `ConsoleEmailSender` as the "development implementation". I added both that same day (commit [`8e75d99`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/8e75d99)). On Oct 12 I added `ResendEmailSender` as a second implementation for real email ([PR #39](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/39)), and `AuthService` did not need to know which one is used. This example is smaller than `ExchangeAccess`, but it shows the same idea: code that can be extended without changing the code that uses it.

## My Contributions

- I wrote all 156 lines of `ExchangeAccess.java` (git blame shows no later changes by teammates).
- I moved `ExchangeService`, `ChatService`, and **Danny's `RatingService`** onto it while keeping the API behavior the same.
- I added unit tests for the class (`ExchangeAccessTests`) and API regression tests. The PR reports 23 unit tests and 5 API regression tests; the full suite passed with 659 tests.
- I wrote `docs/exchange-permissions.md`.
- I later extended it for deleted accounts (PR #126).

### A second, smaller example

In the frontend, I wrote `notificationEvents.js`, a tiny event helper. `announcingChange(promise)` wraps any API request and tells the notification badge to refresh when the request finishes, even if it fails. It has 11 call sites. Oskar's later rating code also uses it.

## Evidence

| What | Link |
| --- | --- |
| The class (on `main`) | [`ExchangeAccess.java` L8–L156](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/exchange/ExchangeAccess.java#L8-L156) |
| Refactor PR (closes #79) | [PR #123](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/123), commit [`7310b51`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/7310b51) |
| Extension for deleted accounts | [PR #126](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/126), commit [`c9775d6`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/c9775d6) |
| Design document | `docs/exchange-permissions.md` (added in PR #123) |
| Frontend helper | [`notificationEvents.js`](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/frontend/src/api/notificationEvents.js#L1-L36) |

Measured on `main` (November 30):

- **Reuse:** 27 calls to `ExchangeAccess` (ChatService 11, ExchangeService 12, RatingService 4).
- **Coverage:** JaCoCo measured **39/39 lines** and **15/16 branches** of the class as covered by tests.

> 🔒 Links to `grinnell-csc324-fall-2026/skill-trade` point to a **private course repository**. They need access to the course GitHub organization. I describe the code here instead of copying it, because the repository is private.

### Daybook entries

- [Sep 21 (notebook): comparing a single-file GPA calculator with a version split into functions](#/daybook#entry-2026-09-21-server-tools-architecture-sql-prep)
- [Sep 28 (notebook): architecture and decomposition, and my login design with the `EmailSender` abstraction](#/daybook#entry-2026-09-28-architecture-decomposition)
- [Oct 12: adding `ResendEmailSender` as a second implementation](#/daybook#entry-2026-10-12-resend-email)
- [Nov 23: the `ExchangeAccess` refactor](#/daybook#entry-2026-11-23-exchange-access-review-process)
- [Nov 29: extending `ExchangeAccess` for deleted accounts](#/daybook#entry-2026-11-29-account-deletion-rating-bug)

## Reflection

Before the refactor, similar permission checks appeared in multiple services. Moving these checks into `ExchangeAccess` made the code easier to maintain and extend. The account-deletion feature provided a concrete example of this benefit because the shared permission logic could be updated in one place. Existing API tests also helped verify that the refactor preserved the expected behavior and error responses.

## Lessons Learned

- Duplicated security checks drift apart over time. Putting them in one class makes them easier to test and to change.
- A good abstraction should make the *next* feature easier. Account deletion was the real test of this one.
- Writing a short design document can help teammates understand and use an abstraction consistently.

## AI Use

While working on GrinnSkill, I used Claude (through Claude Code) as a programming assistant. 31 of my 51 GrinnSkill commits include a `Co-Authored-By: Claude` line. I also used Claude Code to collect evidence from my GitHub records and draft this page, and I reviewed and modified it.
