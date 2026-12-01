---
title: Feature Development on GrinnSkill
summary: The GrinnSkill features I built (login, offers and exchanges, chat, notifications, account deletion), with links to each pull request.
status: Supporting Evidence
order: 39
---

## Overview

This page lists the features I built for GrinnSkill. It is **supporting evidence**, not one official competency. The Sprint 2 slides ask about progress on the "basic development and verification competencies", and I have not yet confirmed their exact names from Sprint 1. I will ask Professor Osera which competency this work should support. The competencies with official Sprint 2 wording are on their own pages:

- [Medium-scale abstraction](#/competencies/development/medium-scale-abstraction)
- [Process and Collaboration](#/competencies/development/process-and-collaboration)
- [Testing strategies](#/competencies/verification/testing-strategies)
- [Testing infrastructure](#/competencies/verification/testing-infrastructure)

### Context

GrinnSkill uses:

- **Backend:** Java with Spring Boot, Spring Data JPA, and MySQL (H2 in tests).
- **Frontend:** React (JavaScript/JSX) built with Vite.

I was the team's main developer for **login, offers and exchanges, chat, and notifications**. Oskar mainly built the posts, feed, UI redesign, tutorial, caching, and Playwright tests. Danny mainly built search, ratings, reporting, Redis sessions, and deployment.

## Process

I usually built a feature in two PRs: first the backend with its tests, then the frontend. Each PR description explains the rules, the API, and how I tested it. Early in the semester I merged quickly and often merged my own PRs. In Sprint 2 my PRs started to reference the issue they fixed. (See [Process and Collaboration](#/competencies/development/process-and-collaboration) for an honest look at reviews.)

## My Contributions

| Feature | What I built | Pull requests |
| --- | --- | --- |
| Grinnell email login | A Grinnell username is turned into an `@grinnell.edu` address. The backend sends a 6-digit code that expires after 10 minutes, with a 60-second resend cooldown and a 5-attempt limit. The user account is created on first login. | [#16](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/16) (backend), [#25](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/25) (frontend) |
| Real email delivery | Resend integration; console mode for development and tests | [#39](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/39) |
| Login security | Row locks so parallel guesses cannot bypass the attempt limit; failed attempts are kept across resends; growing resend cooldowns; `SameSite=Lax` cookies; no SQL details in errors | [#118](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/118) (Fix #76) |
| Offers and exchanges | An offer starts as PENDING. The post owner accepts (this creates an ACTIVE exchange) or declines, and the sender can withdraw. An exchange ends only when **both** people agree to Complete or Cancel. Non-participants get 404. Simultaneous actions are handled with row locks and return 409. | [#56](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/56), [#58](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/58), [#100](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/100), [#102](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/102) |
| Private chat | One chat per exchange, readable only by its two participants. Messages load in pages with polling (`?after=`); the chat becomes read-only after the exchange ends. Includes photo messages, polling recovery, and latest-message previews. | [#57](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/57), [#63](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/63), [#64](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/64), [#113](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/113), [#115](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/115) |
| Notifications and unread messages | Counts of pending offers, end requests, and unread messages; a per-user read position that only moves forward | [#61](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/61), [#62](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/62) |
| Permission refactor | `ExchangeAccess` (see [Medium-scale abstraction](#/competencies/development/medium-scale-abstraction)) | [#123](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/123) (#79) |
| Account deletion | Anonymizes the account instead of deleting the database row, which keeps exchange history. Cancels active exchanges, closes pending offers, and ends old sessions. | [#126](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/126) (Fix #71) |
| Pending-request red dot | Shows a dot for pending exchange requests | [#135](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/135) (**open, not merged yet**) |

## Evidence

All of the pull requests above are linked in the table. Each one contains its tests and a description of how I tested it.

> 🔒 Links to `grinnell-csc324-fall-2026/skill-trade` point to a **private course repository**. They need access to the course GitHub organization.

I have not added screenshots of the app yet. The screenshots I took in November show other students' names and posts, so I will take new ones with test accounts.

### Daybook entries

- [Sep 28 (notebook): my early login architecture and login flow diagrams](#/daybook#entry-2026-09-28-architecture-decomposition)
- [Sep 29: login backend](#/daybook#entry-2026-09-29-login-backend)
- [Oct 5: login frontend](#/daybook#entry-2026-10-05-sprint-1-1-login-frontend)
- [Oct 12: real email delivery](#/daybook#entry-2026-10-12-resend-email)
- [Oct 13: offers, exchanges, and chat](#/daybook#entry-2026-10-13-offers-exchanges-chat)
- [Oct 15: notifications and photo messages](#/daybook#entry-2026-10-15-notifications-photo-messages)
- [Nov 9: offers need linked posts](#/daybook#entry-2026-11-09-linked-posts)
- [Nov 22: login security hardening](#/daybook#entry-2026-11-22-login-security)
- [Nov 29: account deletion](#/daybook#entry-2026-11-29-account-deletion-rating-bug)

## Reflection

The exchange feature involved several important technical challenges, including concurrent actions, permission checks, and agreement between two users. Database constraints and transaction-related mechanisms helped protect the consistency of the exchange process. Building and testing the backend also provided a clearer foundation for frontend integration.

## Lessons Learned

- Think about two users acting at the same time early, not after bugs appear.
- Smaller PRs are easier for teammates to review. Some of my PRs added more than 2,000 lines, which made a real review hard.

## AI Use

While working on GrinnSkill, I used Claude (through Claude Code) as a programming assistant. 31 of my 51 GrinnSkill commits include a `Co-Authored-By: Claude` line. I also used Claude Code to collect evidence from my GitHub records and draft this page, and I reviewed and modified it.
