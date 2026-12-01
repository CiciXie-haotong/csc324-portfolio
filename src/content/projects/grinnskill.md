---
title: GrinnSkill
tagline: A student skill-exchange web application for the Grinnell College community.
stack: Java, Spring Boot, Spring Data JPA, MySQL, Redis, Elasticsearch, React (JavaScript), Vite
repo: https://github.com/grinnell-csc324-fall-2026/skill-trade
---

GrinnSkill is a skill-exchange web app that I built with Danny and Oskar as our team project for CSC 324: Software Development and Design at Grinnell College (Fall 2026). Students trade what they can make, do, or teach without using money. This page focuses on the parts I worked on and gives credit to my teammates for theirs.

> 🔒 The GrinnSkill repository (`grinnell-csc324-fall-2026/skill-trade`) is **private** to the course GitHub organization. The repository and pull request links on this site need access to it.

## My Contributions

I was the team's main developer for **login, offers and exchanges, private chat, and notifications**. I also worked on testing, security, and code quality. My main contributions, with evidence:

- **Grinnell-only login.** Six-digit email codes, delivered with Resend, plus later security hardening. PRs [#16](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/16), [#25](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/25), [#39](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/39), [#118](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/118).
- **Offers and exchanges.** An exchange ends only when both people agree to Complete or Cancel. PRs [#56](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/56), [#58](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/58), [#100](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/100), [#102](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/102).
- **Private chat.** Text and photo messages, polling recovery, and message previews. PRs [#57](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/57), [#63](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/63), [#64](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/64), [#113](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/113), [#115](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/115).
- **Notifications and unread messages.** PRs [#61](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/61), [#62](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/62).
- **Shared permission checks** (`ExchangeAccess`), PR [#123](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/123), and **safe account deletion**, PR [#126](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/126).
- **Testing and quality.**
  - Most backend tests, and a rating bug found by a test (PR [#127](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/127)).
  - SpotBugs static analysis (PR [#128](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/128)).
  - Strict linting and a pre-commit hook (PR [#129](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/129)).
- **Design and research.**
  - My needfinding interviews.
  - Prototype 2 and its test with three people.
  - The hand-drawn category icons.
  - A usability study of the MVP in November.
- **Planning.** Sprint documents, the backlog, the retrospective, and the Sprint 2 plan and issues.

**Teammates' main areas (not mine):**

- **Oskar:** posts, the feed, the UI redesign that uses my icons, profile privacy settings, the walkthrough tutorial, client-side caching, and Playwright tests.
- **Danny:** search and matching, two-way ratings, reporting, Redis login sessions, admin tools, and deployment (GitHub Actions, then Jenkins).

The detailed evidence is on my [competency pages](#/competencies).

## Motivation

Students at Grinnell have many skills: baking, tutoring, driving, drawing, and more. But they have no simple, safe way to trade those skills with each other without money. GrinnSkill lets a student post what they offer and what they would accept in return. Other students can find the post and send an offer.

From our needfinding, I found that **trust and safety** are central problems for this kind of exchange. That is why the app is limited to Grinnell accounts, and why profile details are private by default.

## Needfinding

In September, each team member interviewed or observed different students. In my interviews I collected the services students wanted. I also turned their concerns into user needs: reliability, package security, privacy, pet safety, account security, food safety, and quality. More details are on my [Design](#/competencies/design/grinnskill-design) page. (The original notes are in the private team repository and are not copied here, because they include real names.)

## Prototype

I built **Prototype 2**: a card-grid home page with hand-drawn category icons, a Supply/Demand toggle, and a search bar. I tested it with three participants:

- all three understood the icons;
- they rated how easy the icons were to use at 10, 8, and 9 out of 10;
- two of three found one icon ("Errands") confusing;
- two of three preferred filters to search.

From these results I wrote nine design recommendations, such as adding text labels under icons.

Two of my hand-drawn category icons, which later became the category filters in the app's navigation:

![Hand-drawn food and cooking category icon](images/category-icon-food.png)

![Hand-drawn tutoring category icon](images/category-icon-tutoring.png)

## Architecture

| Layer | Technology |
| --- | --- |
| Frontend | React (JavaScript/JSX), Vite, React Router; Vitest and Playwright for tests; Oxlint |
| Backend | Java, Spring Boot, Spring Data JPA |
| Database | MySQL (H2 in-memory database for automated tests) |
| Sessions and search | Redis with Sa-Token for login sessions (Danny); Elasticsearch for search and matching (Danny) |
| Email | Resend for login codes (console mode in development and tests) |
| Deployment | Jenkins on a school server (Danny) |

My first login design from September 28 (before the switch to MySQL, Resend, and Redis sessions) is redrawn in my [Daybook](#/daybook#entry-2026-09-28-architecture-decomposition) as an example of the early architecture.

The React frontend calls a JSON REST API under `/api/...`. Each backend feature has its own package, such as `auth`, `post`, `exchange`, `profile`, and `report`. Each package has a controller, a service, a repository, and an exception handler.

The main data entities in my part of the app are:

- `User` and `LoginCode` (login);
- offers and exchanges, with end requests for Complete and Cancel;
- chat messages and per-user read positions;
- ratings, which are linked to completed exchanges.

## Implementation

### Login

A student enters their Grinnell username, and the backend sends a 6-digit code to their `@grinnell.edu` address.

- A code expires after 10 minutes.
- A code can be resent only after a 60-second cooldown.
- After 5 wrong attempts, the code locks.

In PR #118 I added row locks, so that two parallel guesses cannot get around the attempt limit. In the same PR I kept failed attempts across resends, made the cooldown grow after repeated lockouts, and added `SameSite=Lax` cookies. Danny later moved login sessions to Redis-backed cookies (PR #119).

### Offers and exchanges

An offer starts as **PENDING**. The post owner can accept it, which creates an **ACTIVE** exchange, or decline it. The sender can withdraw it.

An exchange ends only when **both** people agree. One person asks to Complete or Cancel, and the other accepts or rejects. Only **COMPLETED** exchanges can be rated.

If two people act at the same time, row locks and unique keys turn the conflict into a clear **409** error.

### Private chat

Each exchange has its own chat, and only its two participants can see it. Anyone else gets a **404**, as if the chat did not exist.

- Messages load in pages, and new messages arrive by polling.
- After the exchange ends, the chat becomes read-only.
- I added photo messages, a 15-second timeout that recovers stalled polling (#113), and latest-message previews in the sidebar (#115).

### Notifications

A badge shows pending offers, end requests, and unread messages. Each user has a read position for each chat, and it only moves forward.

### Account deletion

Deleting an account anonymizes it instead of removing the database row. This keeps the other person's exchange history and ratings. Deletion also cancels active exchanges, closes pending offers, and ends old login sessions.

## Testing

On November 30, 2026, the current `main` branch had:

- **719 backend tests**, all passing, with **87.2% line coverage** and **77.2% branch coverage** (measured with JaCoCo on a copy of the code);
- **506 frontend tests**, all passing;
- Playwright end-to-end tests (written by Oskar; not counted here).

I wrote most of the backend tests. They include permission tests, invalid-input tests, and concurrency tests. One of my tests found a real bug in post rating averages ([Testing infrastructure](#/competencies/verification/testing-infrastructure)). Tests run on Jenkins after a merge, but **not yet automatically on pull requests**.

## Future Work

From the team's plans and my user study:

- automatic checks on every pull request and required code reviews (in progress);
- a heuristic evaluation of the near-final product;
- synonym search ("cat" should also find "kitten") and user blocking, which were suggested in user testing;
- highlighting compatible exchanges, which the backend already supports;
- more Javadoc for controller and service methods.

## Acknowledgements and AI Use

GrinnSkill is a team project by Danny, Oskar, and me. I used Claude (through Claude Code) as a programming assistant on GrinnSkill. 31 of my 51 GrinnSkill commits include a `Co-Authored-By: Claude` line. This portfolio's text was drafted with Claude Code from my GitHub records, and I reviewed and modified it.
