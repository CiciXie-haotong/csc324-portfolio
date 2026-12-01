---
title: "Static analysis and linting"
date: 2026-11-29
tags: verification, quality
source: Compiled on November 30, 2026 from PRs #128, #129, #130, and #131
---

I set up SpotBugs for the backend at its strictest settings ([#128](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/128)). The first run reported 43 findings in 206 classes. I went through all of them: 1 was a real defect (an unused field in `ChatService`, which I removed), 6 were false positives, and 36 were intentional design. After my account-deletion change I ran it again ([#131](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/131), Nov 30): 39 findings in 211 classes. Three findings disappeared because of that rewrite, not because I fixed them.

I also made the frontend linter stricter. Oxlint rule violations now fail instead of only warning. I added `npm run check` (lint, tests, build) and an optional pre-commit hook ([#129](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/129)). The hook only runs if a developer turns it on, and nothing checks PRs automatically yet.

Late that night I also wrote up my Nov 16 study as a formal evaluation package ([#130](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/130)). Sprint 2.3 ended on Nov 29.
