---
title: "Account deletion and a bug found by a test"
date: 2026-11-29
tags: grinnskill, testing
source: Compiled on November 30, 2026 from PRs #126 (Fix #71) and #127
---

For issue #71 I implemented account deletion ([#126](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/126)). Deleting the user row failed because of foreign keys, and it would also remove exchange history for the other person. So the account is anonymized instead: personal information is removed, posts are hidden, active exchanges are cancelled, pending offers are closed, and old sessions stop working. Because the permission checks were already in `ExchangeAccess`, I added one filter line there to block deleted accounts on every exchange, chat, and rating endpoint.

I also did a rating integration review after Danny's two-way ratings ([#127](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/127)). My test `aPostsAverageLeavesOutTheRatingItsAuthorGave` showed that a post's average also counted ratings that the post's author gave to others (expected 5.0, but was 3.5). I fixed the query.

This bug showed the value of testing a feature against a clear specification. In future work, I would like to record the failing test separately from the fix.
