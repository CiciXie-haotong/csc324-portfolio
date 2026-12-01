---
title: Design
summary: My needfinding interviews, a tested card-grid prototype with hand-drawn category icons, and icons that shipped in GrinnSkill.
status: Ready for Review
order: 20
---

## Overview

The Design competency is about understanding users and shaping the product before and while it is built. I could not find an official written description of it in the course materials I have, so this page shows my design work in the order it happened: needfinding, prototyping and testing, then design work that reached the real product.

GrinnSkill is a skill-exchange web app for Grinnell students. Students post what they can offer ("Have") and what they need ("Need"), send offers, and chat inside an exchange.

**Status: Ready for Review.**

## Process

### 1. Needfinding (September 15)

The team wrote one shared needfinding document. Each of us interviewed or observed different people. I committed the shared document to the repository, and I wrote **my own interview section** ("Cici's Interviews"). In it I listed what services students wanted. I also made a table that turns each concern into a user need: reliability, package security, privacy, pet safety, account security, food safety, and quality.

My main insight was that **trust and safety are central design problems** for a student skill exchange.

### 2. Prototyping and testing (September 22)

Each team member answered one prototyping question. My question was: *"Can users find what they are looking for with the search features?"*

I built **Prototype 2**, a card-grid home page with:

- seven hand-drawn category icons;
- a Supply/Demand toggle;
- a search bar.

I tested it with **3 participants**, who are anonymized here. The results:

| Check | Result |
| --- | --- |
| Understood what the category icons meant | 3 of 3 |
| Found a baking post without using search | 3 of 3 |
| Found a game post by using search | 3 of 3 |
| "How easy were the icons to use?" (1–10) | 10, 8, 9 (mean 9) |
| Preferred filters over search | 2 of 3 |
| Found the "Errands" icon confusing | 2 of 3 |

From these results I wrote **9 design recommendations**. Examples: add text labels under icons, add a "Clear Filters" button, highlight the active filter, and say in the search box what it searches.

### 3. Icons in the real product (October–November)

I drew the category icons by hand and uploaded them to the repository on October 12 (commit [`0d18b80`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/0d18b80)). Oskar then built the green navigation bar with my icons as category filters. He converted them to white versions with a script and made their lines thicker. In November I drew a new cat icon, and Oskar's PR [#122](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/122) used it to replace the make-up icon. The GrinnSkill README credits me for the category drawings.

## My Contributions

**My work:**

- the "Cici's Interviews" section of the needfinding document, which I committed for the team ([`976740d`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/976740d));
- Prototype 2, its evaluation with 3 participants, and the 9 recommendations ([`f4eaaef`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/f4eaaef), `docs/prototyping/Prototyping.md`);
- the hand-drawn category icons ([`0d18b80`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/0d18b80)) and the cat icon ([`9e93e34`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/9e93e34)).

**Teammates' work (not claimed):**

- Danny and Oskar did their own needfinding interviews.
- The swipe, search, and listing prototype sketches answer Danny's and Oskar's questions. I uploaded those images, but I did not draw all of them.
- Oskar turned my icons into the navigation design.

Later design work based on user testing is on my [Evaluation](#/competencies/design/evaluation) page.

## Evidence

Two of my hand-drawn category icons (food & cooking, and tutoring). These are my own drawings:

![Hand-drawn food and cooking category icon](images/category-icon-food.png)

![Hand-drawn tutoring category icon](images/category-icon-tutoring.png)

| What | Link |
| --- | --- |
| Needfinding and ideation document (my interview section) | [`976740d`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/976740d) |
| Prototyping document and evaluation | [`f4eaaef`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/f4eaaef) |
| Category icon uploads | [`0d18b80`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/0d18b80), [`9e93e34`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/9e93e34) |
| Cat icon used in the product | [PR #122](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/122) (Oskar's PR) |

I did not copy the prototype screenshots here because some of them show real student names.

> 🔒 Links to `grinnell-csc324-fall-2026/skill-trade` point to a **private course repository**. They need access to the course GitHub organization.

### Daybook entries

- [Sep 9 (notebook): human-centered design and interaction design principles](#/daybook#entry-2026-09-09-project-introduction-hcd)
- [Sep 11 (notebook): needfinding, the observation lab, and ideation methods](#/daybook#entry-2026-09-11-needfinding-ideation)
- [Sep 16 (notebook): prototyping](#/daybook#entry-2026-09-16-prototyping)
- [Oct 12: I uploaded the hand-drawn category icons](#/daybook#entry-2026-10-12-resend-email)

My Sep 16 notes say that "a prototype should have only enough detail to answer the current research question." My Prototype 2 (Sep 22) was built around one question: can users find what they are looking for with the search features?

## Reflection

The prototype test gave clear, useful results even with only three people. Everyone understood the icons, but two of three were confused by one icon, and two of three preferred filters. This suggests that icons should have clear text labels and that filters should be easy to find. Trust and safety were also important considerations in our needfinding process and remained relevant to features such as exchange permissions and private chat.

## Lessons Learned

- Even a small test with three people can find real problems, if the tasks are specific.
- I should record how many people I interviewed and anonymize them from the start. Our team documents used real names, which makes them harder to share.

## AI Use

While working on GrinnSkill, I used Claude (through Claude Code) as a programming assistant. 31 of my 51 GrinnSkill commits include a `Co-Authored-By: Claude` line. I also used Claude Code to collect evidence from my GitHub records and draft this page, and I reviewed and modified it. The icon drawings are my own hand-drawn work.
