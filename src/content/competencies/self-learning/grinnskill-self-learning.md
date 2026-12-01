---
title: Self-Learning
summary: My own learning goals and notes from the first month, an SQL tutorial I planned and gave, and the tools I learned and applied in GrinnSkill (JPA with MySQL, Resend, SpotBugs, Oxlint).
status: Ready for Review
order: 10
---

## Overview

Self-Learning is about learning a new tool, framework, or practice on my own and then applying it to the project. I could not find an official written description of this competency in the course materials I have, so this page uses the general meaning from the course slides, which ask what work we did for "self-learning".

My evidence has three parts:

- **My handwritten notebook (Aug 28 – Sep 28).** My learning goals, notes on the four elements of self-learning, a Bash exercise, and my SQL tutorial planning and preparation.
- **An SQL tutorial** that I planned (Sep 14), prepared and rehearsed with my tutorial partner (Sep 21), and presented (Sep 23/25).
- **Tools I learned and applied in GrinnSkill:**
  - Spring Data JPA with MySQL (and H2 for tests);
  - the Resend email API;
  - later, SpotBugs and Oxlint.

**Status: Ready for Review.** Before I found my notebook, this page was "Partial Evidence", because the only records were the project commits and my own memory of the tutorial. The notebook adds evidence written at the time: my learning goals, how I usually learn, and the planning and rehearsal of the SQL tutorial. Two gaps remain. The tutorial slides themselves were not saved, and I did not keep notes after September.

## Process

### Setting a learning goal (Aug 28)

In the first class we learned four elements of effective self-learning: technical foundations, meta-cognitive awareness, resource acquisition, and resilience. In my notebook I wrote that I had "a decent technical foundation", but did not know "how to apply what I learned to a larger complex project". I also wrote that I usually learn by searching for examples and tutorials, sometimes using AI when I'm stuck, and that I want to use these tools properly "instead of becoming too dependent on them". My goal for the course was to "become more comfortable working on larger software projects".

### Practicing with tools in class (Sep 2, Sep 21)

On Sep 2 my group tried to write a Bash script that finds files containing a given text. We searched for how to read files in Bash and experimented with for loops, `cat`, and `grep` before learning `grep -l` and `grep -rl`. On Sep 21 I connected to the course server with SSH and learned `sudo`, `apt`, and `tmux`.

### SQL tutorial (Sep 14 – Sep 25)

- **Sep 14 — planning.** We planned a 15-minute SQL tutorial with four parts: a general introduction, basic SQL operations, SQLite setup, and a short conclusion. It would explain how to create and edit tables and retrieve data.
- **Sep 21 — preparation.** I met with my tutorial partner to finish the tutorial slides. We reviewed the structure and practiced the presentation several times, including the SQL demonstration.
- **Sep 23 / Sep 25 — presentation.** My notebook lists "SQL Tutorial & Product Pitches Presentations" for these two days. It does not say which day the tutorial was.

The slides and demo files were not saved. The folder I created for the demo on Sep 21 is empty.

### Applying what I learned to GrinnSkill (Sep 28 – Nov 30)

1. **Database (Sep 28–29).** A few days after the SQL tutorial, I set up an H2 database for local development (commit [`b207199`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/b207199)), then added the `User` entity and repository (commit [`e2290c3`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/e2290c3)) and a login-code model, all in PR [#16](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/16). The next day I moved local development to MySQL and kept H2 as an in-memory database for automated tests (commit [`7e6c588`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/7e6c588)).
2. **Email delivery (Oct 12).** I connected the login flow to Resend in PR [#39](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/39). The PR description explains what I had to understand:
   - how to switch between a console sender and Resend with environment variables;
   - why the app should refuse to start without an API key;
   - why a failed send should return 503 and roll back, so that no code is saved.
3. **Documentation (Oct 15).** I wrote an email setup section in the GrinnSkill README (commit [`5710b11`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/5710b11)).
4. **Static analysis and linting (Nov 29–30).** I learned how to configure SpotBugs (effort, threshold, reports) and Oxlint rules, and I wrote explanations of each tool in `docs/static-analysis.md` and `docs/lint-and-hooks.md`. That work is presented on my [Verification](#/competencies/advanced/verification-static-analysis) and [Code Cleanliness](#/competencies/advanced/code-cleanliness) pages.

## My Contributions

All of the work below is mine. Danny and Oskar learned other tools: Danny learned Sa-Token and Redis sessions, and Oskar learned Playwright and wrote learning notes for it. I do not claim those.

- **Learning notes.** My handwritten notebook entries from Aug 28 to Sep 28 (transcribed in the [Daybook](#/daybook)).
- **SQL tutorial.** I planned it (Sep 14), finished the slides and rehearsed it with my tutorial partner (Sep 21), and presented it (Sep 23/25).
- **Spring Data JPA + MySQL/H2 setup.** I wrote the `User` entity and repository and the login-code model. I set up the MySQL configuration (credentials from environment variables, PR [#46](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/46)) and the H2 test configuration.
- **Resend integration.** I integrated Resend in PR [#39](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/39), which closed issue #32, and documented it in the README. In Resend mode, login codes and the API key are never written to the logs.
- **Tool write-ups.** I wrote the SpotBugs and Oxlint documents (see the advanced pages).

A teammate's sprint review document (`docs/sprints/sprint-1-full-review-cn.md`, written by Danny) also says that I studied the email-service documentation to get delivery working.

## Evidence

| What | Link |
| --- | --- |
| Learning goals and the four elements of self-learning (Aug 28) | [Daybook: Introduction & Self-learning](#/daybook#entry-2026-08-28-introduction-self-learning) |
| Bash exploration (Sep 2) | [Daybook: Bash and development tools](#/daybook#entry-2026-09-02-bash-development-tools) |
| SQL tutorial planning (Sep 14) | [Daybook: SQL tutorial planning](#/daybook#entry-2026-09-14-sql-tutorial-planning-sdlc) |
| SQL tutorial preparation and rehearsal (Sep 21) | [Daybook: Sep 21](#/daybook#entry-2026-09-21-server-tools-architecture-sql-prep) |
| SQL tutorial presentation days (Sep 23/25) | [Daybook: Sep 23 and 25](#/daybook#entry-2026-09-23-sql-tutorial-product-pitches) |
| Login backend with JPA entities and repositories | [PR #16](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/16), [Daybook: Sep 29](#/daybook#entry-2026-09-29-login-backend) |
| H2 development and test configuration | [`b207199`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/b207199), [`7e6c588`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/7e6c588) |
| MySQL credentials from environment variables | [PR #46](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/46) |
| Resend email delivery | [PR #39](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/39), [Daybook: Oct 12](#/daybook#entry-2026-10-12-resend-email) |
| README email setup section | [`5710b11`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/5710b11) |
| SQL tutorial slides and demo files | Not saved |

The notebook entries are transcriptions of my handwritten notes. The original notebook photos are kept privately and are not published.

> 🔒 Links to `grinnell-csc324-fall-2026/skill-trade` point to a **private course repository**. They need access to the course GitHub organization.

## Reflection

Throughout this project, I learned new tools by applying them to actual features. For example, I learned how to work with database queries, backend services, and email delivery while implementing the login system. Working on real features also helped me understand failure cases, such as missing configuration and unsuccessful email delivery. I could improve my learning process by keeping more organized notes and saving the materials I use.

## Lessons Learned

- When I learn a new tool, I should write short notes as I go: the resources I read, the experiments I tried, and what failed.
- I should save tutorial and demo materials (for example, SQL scripts and slides) in a repository or in my portfolio, so I can show them later.

## AI Use

While working on GrinnSkill, I used Claude (through Claude Code) as a programming assistant. 31 of my 51 GrinnSkill commits include a `Co-Authored-By: Claude` line. I also used Claude Code to collect evidence from my GitHub records and draft this page, and I reviewed and modified it. The notebook entries linked here were transcribed from my handwriting with Claude Code's help.
