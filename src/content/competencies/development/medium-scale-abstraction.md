---
title: Medium-scale Abstraction
status: Pending instructor confirmation
order: 10
---

## Location

Official prompt (CSC 324 Portfolio requirements):

> Medium-scale abstraction: Choose a part of the project that you (co-)wrote that employs medium-scale abstraction.

Repository: grinnell-csc324-fall-2026/skill-trade (backend)

Files:

backend/src/main/java/com/grinnskill/grinnskills/exchange/ExchangeAccess.java, lines 1–156 (the class itself, and the permission methods requireUser, findForParticipant, lockForParticipant, statusForParticipant, requireActive, requireChatOpen, requireRatable, requirePending, requireCanAnswer, requireCanWithdraw)

backend/src/test/java/com/grinnskill/grinnskills/exchange/ExchangeAccessTests.java, lines 1–270 (unit tests for the abstraction)

Related PRs:

PR #123 "Refactor #79: Centralize exchange and rating permission checks" (main refactor, +722 / -116)

PR #126 "Fix #71: Safe account deletion and anonymization" (later extension, added deleted account check)

Code locations to check on the portfolio page:

ExchangeAccess.requireUser and ExchangeAccess.findForParticipant (the login check and participant check)

ExchangeAccess.requireActive / requireChatOpen / requireRatable (the status check)

The filter(user -> !user.isDeleted()) line (the later added deleted account check)

Because the GrinnSkill source code is private, I do not display the code excerpts on the page, only the file links and line numbers remain.

### Displayed evidence

<div class="evidence-gallery">
<figure class="evidence-figure"><a href="images/daybook/2026-11-23.jpg" target="_blank" rel="noopener"><img src="images/daybook/2026-11-23-sm.jpg" alt="Handwritten notebook page, November 23, 2026" width="960"></a><figcaption>Handwritten notebook page, November 23, 2026 · <a href="#/daybook#entry-2026-11-23-exchange-access-review-process">Daybook entry</a> · <a href="images/daybook/2026-11-23.jpg" target="_blank" rel="noopener">Full size</a></figcaption></figure>
<figure class="evidence-figure"><a href="images/daybook/2026-11-29.jpg" target="_blank" rel="noopener"><img src="images/daybook/2026-11-29-sm.jpg" alt="Handwritten notebook page, November 29, 2026" width="960"></a><figcaption>Handwritten notebook page, November 29, 2026 · <a href="#/daybook#entry-2026-11-29-account-deletion-rating-bug">Daybook entry</a> · <a href="images/daybook/2026-11-29.jpg" target="_blank" rel="noopener">Full size</a></figcaption></figure>
</div>

### Evidence references

- Repository: [`grinnell-csc324-fall-2026/skill-trade`](https://github.com/grinnell-csc324-fall-2026/skill-trade) (private course repository; GitHub links need course-organization access). File links are pinned to commit `24be6b6` (`main`, November 30, 2026).
- [`backend/src/main/java/com/grinnskill/grinnskills/exchange/ExchangeAccess.java`, lines 43–156](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/exchange/ExchangeAccess.java#L43-L156) (file has 156 lines) — class `ExchangeAccess`; git blame at `24be6b6`: CiciXie-haotong (me) 156/156 lines
- [`backend/src/main/java/com/grinnskill/grinnskills/exchange/ChatService.java`, line 49](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/exchange/ChatService.java#L49) — first reference to `ExchangeAccess` (5 references in the file)
- [`backend/src/main/java/com/grinnskill/grinnskills/exchange/DeletedAccountExchanges.java`, line 28](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/exchange/DeletedAccountExchanges.java#L28) — mentions `ExchangeAccess` only in a code comment
- [`backend/src/main/java/com/grinnskill/grinnskills/exchange/ExchangeService.java`, line 39](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/exchange/ExchangeService.java#L39) — first reference to `ExchangeAccess` (8 references in the file)
- [`backend/src/main/java/com/grinnskill/grinnskills/exchange/RatingService.java`, line 18](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/exchange/RatingService.java#L18) — first reference to `ExchangeAccess` (4 references in the file)
- [`backend/src/main/java/com/grinnskill/grinnskills/exchange/dto/ExchangeResponse.java`, line 111](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/exchange/dto/ExchangeResponse.java#L111) — mentions `ExchangeAccess` only in a code comment
- [`backend/src/test/java/com/grinnskill/grinnskills/exchange/ExchangeAccessTests.java`, lines 1–270](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/test/java/com/grinnskill/grinnskills/exchange/ExchangeAccessTests.java#L1-L270) — 17 `@Test` methods; git blame at `24be6b6`: CiciXie-haotong (me) 270/270 lines
- [`docs/exchange-permissions.md`, lines 1–107](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/exchange-permissions.md#L1-L107)
- [PR #123](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/123) “Refactor #79: Centralize exchange and rating permission checks” — opened by CiciXie-haotong (me), merged 2026-11-23
- [PR #126](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/126) “Fix #71: Safe account deletion and anonymization” — opened by CiciXie-haotong (me), merged 2026-11-29
- [Issue #79](https://github.com/grinnell-csc324-fall-2026/skill-trade/issues/79) “Refactor exchange and review permission checks” — opened by CiciXie-haotong (me), closed
- [Issue #71](https://github.com/grinnell-csc324-fall-2026/skill-trade/issues/71) “Can't delete accounts” — opened by lblancha528 (Oskar), closed
- [Daybook: Sep 28 notebook notes on architecture and decomposition](#/daybook#entry-2026-09-28-architecture-decomposition)
- [Commit `7310b51`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/7310b51) “refactor: centralize exchange and rating permission checks” — CiciXie-haotong (me), 2026-11-23; `Co-Authored-By: Claude` line: no
- [Commit `c9775d6`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/c9775d6) “fix: implement safe account deletion and anonymization” — CiciXie-haotong (me), 2026-11-29; `Co-Authored-By: Claude` line: no

## Contribution

My contribution:

I wrote the ExchangeAccess class in PR #123. I moved the repeated login check, participant check and status check from ExchangeService, ChatService and RatingService into this one class.

I added isActive() and isRatable() to ExchangeStatus, so the status rules live in one place.

I refactored the three services to call ExchangeAccess instead of doing their own checks.

I wrote the 23 unit tests in ExchangeAccessTests and 5 API regression tests.

I wrote docs/exchange-permissions.md.

In PR #126, I extended ExchangeAccess with the deleted account check (filter(user -> !user.isDeleted())), so the account deletion feature can reuse the same abstraction. The other parts of the account deletion feature (anonymization, hiding posts, session invalidation) were also part of my work on PR #126, and I used AI help there too.

Teammate contribution and collaboration:

Danny worked on the RatingService part before my refactor. The rating logic and the original checks were written by him. In PR #123 I moved the shared permission check out of RatingService into ExchangeAccess, and changed his inline partner lookup to call the existing exchange.partnerOf(...) method. This was an equivalent refactor, so his rating business logic is still the same.

PR #123 was merged by Oskar (lblancha528), and PR #126 was merged by Danny (Dannywen1213dup). PR #123 requested Oskar and Danny as reviewers, and PR #126 requested only Oskar, but neither PR had a formal GitHub Review submitted and there were no conversation comments on the PR pages. There was informal discussion, but I cannot confirm whether the in-person discussion counted as a complete code review.

I talked with Danny offline about the RatingService part, to make sure the rating behavior did not change after I moved the checks into ExchangeAccess. This was a face-to-face discussion, so it is not in the Teams record.

I also discussed the refactor with the whole group offline, to explain why we centralize the permission checks and to ask if anyone disagreed with the direction.

AI usage:

I used Claude to help me read the old permission code and to check if I missed any check when moving code into ExchangeAccess.

Claude also helped me write some of the unit test cases, but I ran them myself and fixed the failing ones.

The main design decision (which checks go into ExchangeAccess and which stay in the services) I made myself after reading the code and after the offline discussion with the group.

I did not let AI write the whole class. Sometimes I wrote the methods and then asked AI to review, and sometimes after AI wrote something, I checked and tried to understand it, then modified it.

## Mastery

### What functionality does your code sample abstract away?

ExchangeAccess abstracts away the permission logic of the exchange feature. Before, every service needed to know how to check "is the user logged in", "is the user a participant", and "is the exchange status allowed". Now these checks are in one class, and the services just call methods like requireUser, findForParticipant and requireActive. The class also gives one place to choose between a normal read, a read with row lock, and a status-only read.

### How does it mechanical achieve abstraction?

It uses a Java class with methods, the UserRepository and ExchangeRepository interfaces, and an ExchangeException with a Reason. Each method does the check inside, and then it either returns a result or throws the exception, while some void methods just return normally when the check passes. The status rules are also put inside the ExchangeStatus enum with isActive() and isRatable(), and the require... methods turn the boolean into a proper error message. For changes, lockForParticipant uses findByIdForUpdate; the lock only stays until the transaction ends, so the service that calls it still needs a transaction boundary like @Transactional.

### What purpose does this abstraction serve in your larger program?

First, it removes duplication, because three services used to have almost the same permission code. Second, it keeps the security rule consistent: a stranger gets "Exchange not found" instead of "not allowed", so they cannot tell if an exchange exists. Third, it makes extension easier for the current-user check: when we added safe account deletion in PR #126, the deleted-user filter was added only in requireUser, and the existing requireUser calls in ChatService and ExchangeService got the new rule without changing those service files. The partner-deleted case is different and needed a small extra check in RatingService, because the shared requireUser only checks the current user.
