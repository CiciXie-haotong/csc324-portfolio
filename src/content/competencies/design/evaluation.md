---
title: Evaluation
summary: I ran three usability sessions with the GrinnSkill MVP on November 16 and recorded anonymized difficulty ratings, observations, and suggestions.
status: Partial Evidence
order: 25
---

## Overview

The official requirement (Sprint 2 planning slides) is:

> *Evaluation: plan to run user studies next week with your MVP to get feedback on how to improve the product.*

On **November 16, 2026** I ran usability sessions with **3 participants** (P1–P3) on the GrinnSkill MVP. I used the same 4 tasks with each person and recorded 1–5 difficulty ratings, observations, and suggestions.

**Status: Partial Evidence.** I personally conducted all three sessions, and the results are recorded in an anonymized write-up that I committed on November 29. The evidence is limited: there were only three participants, and my original handwritten or phone notes from November 16 were not saved in the repository, so the write-up, written later, is the main record.

## Process

### Team context

User studies were planned for Sprint 2. In my Sprint 2 plan (PR [#83](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/83)) I was assigned to "help conduct user studies". **Oskar** prepared the interview guide with 4 tasks and a 1–5 difficulty scale (committed November 13). He also ran the team's first post-MVP interviews with two students. His interviews led to issues #85–#94 and to his PRs #97, #99, #103, and #105. **That chain is Oskar's work.**

### My sessions (November 16)

I used Oskar's 4 tasks with three participants:

1. Find a service
2. Search and filter
3. Send an offer
4. Locate exchanges and chat

Each participant rated each task from 1 (easiest) to 5 (hardest):

| Task | P1 | P2 | P3 | Mean |
| --- | ---: | ---: | ---: | ---: |
| Find a service | 1 | 2 | 3 | 2.00 |
| Search and filter | 1 | 2 | 2 | 1.67 |
| Send an offer | 3 | 2 | 1 | 2.00 |
| Locate exchanges/chat | 2 | 3 | 2 | 2.33 |
| **Participant mean** | 1.75 | 2.25 | 2.00 | **2.00** |

Main observations:

- P1 and P2 understood login quickly and used the filters successfully.
- P1 found a category confusing: cat care was listed under "Digital Services".
- P1 found it inconvenient to create a post before sending an offer.
- P3 found that searching "cat" did not find posts about a "kitten".
- One collective note (not tied to one participant): a new message showed up in the chat sidebar, but not in the open chat window until the page was refreshed.

The group also suggested: a latest-message preview in the chat sidebar, rating changes, user blocking, and synonym search.

## My Contributions

- I ran the three sessions and recorded the ratings and observations.
- On the same day, I merged PR [#113](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/113). It fixes chat polling that could get stuck when a request never finished, which matches the chat refresh problem noted in the sessions. It adds a 15-second timeout, automatic recovery, and regression tests. The records do not show whether the study caused this fix.
- I added **latest-message previews** to the exchange sidebar in PR [#115](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/115). The same suggestion appears in the study notes. Oskar had also filed it as issue #111 at 09:40 that morning, and my code was committed at 17:28 the same day.
- Later, I wrote the anonymized study package (sessions, ratings CSV, findings matrix) in PR [#130](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/130).

Other changes after the study were made by teammates:

- Danny added rating changes (PR #120).
- Oskar added new pet-care tags and renamed the category (PR #122).

Two-way ratings (Danny, PR #109) were written **before** my sessions, so the study did not cause them.

## Evidence

| What | Link |
| --- | --- |
| Session notes, ratings, and findings matrix (anonymized) | [PR #130](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/130), `docs/formal-evaluation/` |
| Chat polling fix + regression tests (same day as the study) | [PR #113](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/113), commit [`2a9db81`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/2a9db81) |
| Chat message previews | [PR #115](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/115), commit [`d6c384d`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/d6c384d) |
| Suggestion recorded before my code | Issue [#111](https://github.com/grinnell-csc324-fall-2026/skill-trade/issues/111) (filed by Oskar) |
| Oskar's interview guide | `docs/GrinnSkill Post-MVP User Study.md` (Oskar) |

**Note:** I do **not** use the "Sprint 2.1 MVP User Study" section of the Post-MVP study document as evidence, because that section says it contains fictional planning notes.

> 🔒 Links to `grinnell-csc324-fall-2026/skill-trade` point to a **private course repository**. They need access to the course GitHub organization.

### Missing evidence

- My original notes from November 16 (paper or phone). The repository write-up was made 13 days later.

### Daybook entries

- [Sep 18 (notebook): evaluation and assessment playbooks](#/daybook#entry-2026-09-18-evaluation-product-pitches)
- [Nov 9: Oskar's post-MVP interviews and the issues from them](#/daybook#entry-2026-11-09-linked-posts)
- [Nov 16: my usability sessions and the chat changes that day](#/daybook#entry-2026-11-16-usability-sessions)

## Reflection

The user study showed that the main tasks were generally manageable, with an overall average difficulty rating of 2.00 out of 5. However, the sessions also revealed problems with categories, search, and chat usability. These findings helped identify areas that needed improvement. If I conducted another study, I would record task completion, completion time, and participant feedback more systematically.

## Lessons Learned

- Write up the study on the same day, while the notes are fresh.
- Link each product change to the issue or observation that caused it. Then it is clear what the study changed.
- Keep participant data anonymous from the beginning.

## AI Use

While working on GrinnSkill, I used Claude (through Claude Code) as a programming assistant. 31 of my 51 GrinnSkill commits include a `Co-Authored-By: Claude` line. I also used Claude Code to collect evidence from my GitHub records and draft this page, and I reviewed and modified it. Claude Code also helped me organize the study write-up in PR #130. All ratings and observations come from my session records, not from AI.
