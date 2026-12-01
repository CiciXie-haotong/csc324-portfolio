---
title: "Login security hardening"
date: 2026-11-22
tags: security, authentication, testing
source: Compiled on November 30, 2026 from PR #118 (Fix #76) and my comment on issue #72
---

For issue #76 I reviewed login and session security and made several changes ([#118](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/118)):

- row locks, so two verification attempts at the same time cannot get around the 5-attempt limit
- failed attempts are kept when a new code is sent, and the resend cooldown grows after repeated lockouts
- `SameSite=Lax` on session cookies
- error responses no longer show SQL details

The PR also lists what is still not done: per-IP rate limiting, full CSRF protection, and testing the locks on real MySQL (our tests use H2).

Earlier that evening I closed issue #72 (review eligibility) with a comment listing what I had checked.
