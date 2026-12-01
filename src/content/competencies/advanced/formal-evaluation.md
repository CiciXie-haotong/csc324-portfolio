---
title: Formal evaluation (Advanced)
summary: A planned, task-based usability study of the MVP with three participants and an anonymized findings matrix. It is a small first study, and a second round is still needed.
status: Partial Evidence
order: 60
---

## Overview

The official requirement (Sprint 2 planning slides) is:

> *Formal evaluation: run a rigorous, planned user study to evaluate your project.*

On **November 16, 2026** I ran a task-based usability study of the GrinnSkill MVP with **3 participants** (P1–P3). Each person did the same 4 tasks and rated each task's difficulty. Afterwards I wrote an anonymized study package with:

- a protocol;
- one file per session;
- a ratings CSV;
- a findings matrix that connects each finding to what happened in the code;
- a limitations section;
- a follow-up plan.

I am bringing this competency to Professor Osera **to vet**. The study is real and carefully documented, but it is small and has weaknesses I explain below. In my Sprint 2 plan I originally listed *Security* as my advanced competency, so this is a change from that plan.

**Status: Partial Evidence.** I personally conducted the three sessions, and the study write-up is complete. The limitations below are why I am asking Professor Osera to vet it. A heuristic evaluation and a follow-up study are planned improvements.

## Process

### Research question

How easy is it for a Grinnell student to do the four core GrinnSkill tasks for the first time, and where do they get stuck?

### Study design

| Part | What I did |
| --- | --- |
| Participants | 3 Grinnell students (P1–P3). No names or demographic details are recorded. |
| Tasks | The same 4 tasks for everyone: (1) find a service, (2) search and filter, (3) send an offer, (4) locate exchanges and chat |
| Plan source | The tasks and the 1–5 scale come from Oskar's interview guide, committed on **November 13**, three days before my sessions |
| Measure | Difficulty rating per task, 1 (easiest) to 5 (hardest), plus written observations |
| Analysis | Mean per task and per participant. A findings matrix with 18 rows: 7 observed findings (F1–F7), 2 collective observations (C1–C2), and 9 suggestions (S1–S9). Each row records the implementation status, PR, author, and timing compared to the study. |

### Results

| Task | P1 | P2 | P3 | Mean |
| --- | ---: | ---: | ---: | ---: |
| Find a service | 1 | 2 | 3 | 2.00 |
| Search and filter | 1 | 2 | 2 | 1.67 |
| Send an offer | 3 | 2 | 1 | 2.00 |
| Locate exchanges/chat | 2 | 3 | 2 | **2.33** (hardest) |
| Participant mean | 1.75 | 2.25 | 2.00 | **2.00** overall |

I checked that all 12 ratings match across the session files, the CSV, and the report.

### Findings

| ID | Finding | What happened after |
| --- | --- | --- |
| F1, F2, F4, F6 | Login, filters, post creation, and reading posts were easy (positive) | No change needed |
| F3 | Cat care was listed under "Digital Services", which was confusing (P1) | Oskar added pet tags under a renamed "Everyday Life & Care" category (PR #122, Nov 23) |
| F5 | Having to create a post before sending an offer is inconvenient (P1) | Not changed. I added this rule myself in PR #100 before the study, and it is a product decision to revisit. |
| F7 | Searching "cat" does not find "kitten" (P3) | Not implemented (synonym search) |
| C1 | A new message showed in the sidebar but not in the open chat until refresh My PR [#113](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/113) fixed stalled chat polling the same day. It matches this symptom, but the records do not show that the study caused it, and it was not re-tested with participants. |
| S2 | Allow changing a rating | Danny implemented it (PR #120, Nov 23) |
| S4 | Show the latest message in the chat sidebar I added message previews in PR [#115](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/115) the same day. Oskar had recorded the same suggestion as issue #111 that morning. |
| S3, S5, S6, S7, S9 | Blocking users, synonyms, a dating category, retracting messages, confirming stars before submitting | Not implemented |

Two-way ratings (S1) were already written by Danny before the study, so the study did not cause them.

## My Contributions

- I ran the three sessions and recorded the ratings and observations.
- I wrote the full study package in PR [#130](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/130): protocol, session files, CSV files, findings matrix, report, limitations, and follow-up plan.
- On the same day, I merged two changes that match study observations: #113 (chat polling) and #115 (message previews).

**Not mine:**

- the interview guide and its tasks (Oskar);
- Oskar's earlier post-MVP interviews and the changes from them;
- rating changes (Danny);
- category changes (Oskar).

## Evidence

| What | Link |
| --- | --- |
| Study package (protocol, sessions, ratings, findings matrix, follow-up plan) | [PR #130](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/130), commit [`9dea900`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/9dea900), folder `docs/formal-evaluation/` |
| Changes I made after the study | [PR #113](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/113), [PR #115](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/115) |
| Suggestion timestamp | Issue [#111](https://github.com/grinnell-csc324-fall-2026/skill-trade/issues/111) |

I do **not** use the "Sprint 2.1 MVP User Study" section in `docs/GrinnSkill Post-MVP User Study.md` as evidence. That section says it contains **fictional** planning notes, and its numbers are different from my real data.

> 🔒 Links to `grinnell-csc324-fall-2026/skill-trade` point to a **private course repository**. They need access to the course GitHub organization. Only anonymized results are shown on this page.

### Limitations

1. **Small sample.** Only 3 participants.
2. **One measure.** Only difficulty ratings. I did not record task success or failure, completion time, or a standard score like SUS.
3. **Protocol written afterwards.** The tasks were planned in advance (Oskar's guide), but `protocol.md` was written on November 29, and the exact wording I used was not recorded.
4. **Written up late.** I committed the study 13 days after the sessions, with AI help. My original notes are not in the repository.
5. **Uneven notes.** P1 has 6 observations, P2 has 3, and P3 has 1.
6. **No second round.** I have not tested whether the changes made the tasks easier.
7. **Researcher bias.** I am also a developer of the features being tested.
8. **Not reviewed.** I merged PR #130 myself, without a teammate review.
9. This is the **same study** I use for the basic Evaluation competency.

### Planned improvements

1. Find and add my original November 16 notes, if they still exist.
2. **Heuristic evaluation** (the new course activity), not done yet:
   - use a heuristic worksheet based on Nielsen's heuristics;
   - have one potential user use the near-final product for 10–15 minutes and fill in the worksheet;
   - combine the results with Danny's and Oskar's and turn them into issues.
3. **Second round (P4+)**, if time allows: run the same 4 tasks and add task success and completion time, so I can compare with the first round.
4. Ask a teammate to review the study documents.

### Daybook entries

- [Sep 18 (notebook): evaluation and assessment playbooks](#/daybook#entry-2026-09-18-evaluation-product-pitches)
- [Nov 16: my usability sessions](#/daybook#entry-2026-11-16-usability-sessions)
- [Nov 29: writing up the study (PR #130)](#/daybook#entry-2026-11-29-static-analysis-and-linting)

My Sep 18 notes say an assessment playbook should include "the research questions, prototypes, experiment steps, question order, possible follow-ups, and prototype boundaries", so that different teams can run the same evaluation and get similar results. My study used the same four tasks and rating scale for every participant, but its written protocol was only completed on Nov 29, after the sessions. This is one of the limitations listed above.

## Reflection

Creating the findings matrix helped distinguish changes that existed before the study from changes made afterward. The study identified difficulties with locating exchanges and chat, as well as problems with categories and search. However, the small sample size and limited measurements restrict the conclusions I can draw. A heuristic evaluation and another round of user testing could provide stronger evidence and help evaluate whether later improvements are effective.

## Lessons Learned

- Prepare the study protocol and task descriptions before conducting the sessions.
- Record multiple measures, including task completion, time, and difficulty.
- Write up each session promptly and preserve anonymized original notes.
- A follow-up study can help determine whether product changes improved the user experience.

## AI Use

While working on GrinnSkill, I used Claude (through Claude Code) as a programming assistant. 31 of my 51 GrinnSkill commits include a `Co-Authored-By: Claude` line. I also used Claude Code to collect evidence from my GitHub records and draft this page, and I reviewed and modified it. Claude Code helped me organize and write the study documents in PR #130 (commit `9dea900` includes the co-author line). The ratings and observations come from my sessions, not from AI.
