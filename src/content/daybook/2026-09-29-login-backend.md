---
title: "Login backend: from my diagram to code"
date: 2026-09-29
tags: grinnskill, backend, database
source: Compiled on November 30, 2026 from PR #16 and its commits
---

I started the login backend from my Sep 28 design ([#16](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/16)). I added the `User` entity and repository ([`e2290c3`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/e2290c3)), the `LoginCode` model, the `EmailSender` interface with a `ConsoleEmailSender` ([`8e75d99`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/8e75d99)), `AuthService`, and the auth API. A login code has 6 digits, expires after 10 minutes, has a 60-second resend cooldown, and allows 5 attempts.

One thing changed from my diagram. I moved local development from H2 to MySQL and kept H2 as an in-memory database for automated tests ([`7e6c588`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/7e6c588)). When the PR was merged, it had 102 passing backend tests.

On Sep 28 I also filed our first backlog issues (#8–#15) for the post and backend work.
