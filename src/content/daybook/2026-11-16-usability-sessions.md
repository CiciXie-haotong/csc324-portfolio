---
title: "Usability sessions and chat fixes"
date: 2026-11-16
tags: grinnskill, evaluation, frontend
source: Compiled on November 30, 2026 from my anonymized session records (PR #130) and PRs #113, #114, and #115
---

I ran usability sessions with three participants (P1–P3). Each person did the same four tasks: find a service, search and filter, send an offer, and find exchanges and chat. They rated each task from 1 (easy) to 5 (hard). The overall average was 2.00, and finding exchanges and chat was the hardest (2.33).

Some things I noted: one category was confusing (cat care under Digital Services), searching "cat" did not find "kitten", and a new message showed in the sidebar but not in the open chat until the page was refreshed.

The same day I merged a fix for chat polling that could get stuck ([#113](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/113)) and added latest-message previews to the exchange sidebar ([#115](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/115)). I also reviewed Oskar's report feature ([#114](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/114)) and suggested more backend tests for chat reports.

In my Sep 18 notes I wrote that an assessment playbook should include research questions, steps, and question order. For these sessions I used the task list from Oskar's interview guide, but I only wrote our full protocol later, on Nov 29 ([#130](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/130)).
