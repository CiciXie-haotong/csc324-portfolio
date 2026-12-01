---
title: "ExchangeAccess and a clearer review process"
date: 2026-11-23
tags: grinnskill, refactoring, process
source: Compiled on November 30, 2026 from PRs #123 and #124 and my reviews on #119, #120, and #122
---

For issue #79 I moved the permission checks for exchanges, chat, and ratings into one class, `ExchangeAccess` ([#123](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/123)). Before, `ExchangeService`, `ChatService`, and `RatingService` each had their own version of "is the user logged in, are they a participant, is the exchange in the right status". `RatingService` was Danny's code, and I moved it onto the same checks. It is the same question of "which part is responsible for what" that I wrote about in my Sep 28 notes on decomposition.

For issue #81 I wrote a PR template, `CONTRIBUTING.md`, and a review of our code-quality process ([#124](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/124)). I also reviewed Danny's [#119](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/119) and [#120](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/120) and Oskar's [#122](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/122).

Moving these checks into `ExchangeAccess` made the code easier to maintain and extend. Existing API tests also helped verify that the refactor preserved the expected behavior and error responses.
