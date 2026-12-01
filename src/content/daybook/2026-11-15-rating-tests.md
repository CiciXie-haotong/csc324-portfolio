---
title: "Rating tests: invalid inputs and impersonation"
date: 2026-11-15
tags: testing, grinnskill
source: Compiled on November 30, 2026 from PR #110
---

I wrote more tests for the rating rules ([#110](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/110)). They check that:

- you can only rate an exchange you were part of, and only after it is completed
- request fields cannot be used to rate as someone else
- invalid exchange IDs, deleted users, and malformed ratings are rejected, and nothing is saved
- two ratings sent at the same time cannot create a duplicate

The PR also fixed one problem: a rating like 4.5 was silently turned into 4 by the JSON library. I fixed it with one setting (`accept-float-as-int=false`), and my test `aFractionalRatingIsRejected` checks it. Because the setting affects every integer field in the app, I asked Danny to review it. After this PR the backend suite had 548 passing tests.
