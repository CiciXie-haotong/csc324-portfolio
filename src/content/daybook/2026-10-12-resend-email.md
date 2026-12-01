---
title: "Real email delivery with Resend"
date: 2026-10-12
tags: grinnskill, backend, authentication
source: Compiled on November 30, 2026 from PRs #39, #46, and #54 and commit 0d18b80
---

I connected the login flow to Resend, so login codes go to real `@grinnell.edu` inboxes ([#39](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/39), closes #32). `AuthService` already used the `EmailSender` interface from my Sep 28 design, so I added `ResendEmailSender` as a second implementation and chose the provider with an environment variable. Development and tests still use the console sender.

Things I had to handle:

- the app refuses to start in Resend mode without an API key
- codes and the API key are never written to the logs
- if sending fails, the request returns 503 and the code is not saved

The same day I moved the MySQL username and password into environment variables ([#46](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/46)) and used the real login session for post ownership checks ([#54](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/54)). I also uploaded my hand-drawn category icons ([`0d18b80`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/0d18b80)). Danny set up the deployment workflow on the same day (#44, #45).
