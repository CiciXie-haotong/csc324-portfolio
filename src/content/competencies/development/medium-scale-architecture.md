---
title: Medium-scale Architecture
status: Pending instructor confirmation
order: 20
---

## Location

Official prompt (CSC 324 Portfolio requirements):

> Medium-scale architecture: Choose one of the components of your project that you (co-)designed according to its architecture, e.g., front-end versus back-end.

Repository: grinnell-csc324-fall-2026/skill-trade

Main files I want to show:

backend/src/main/java/com/grinnskill/grinnskills/auth/AuthController.java (79 lines)

backend/src/main/java/com/grinnskill/grinnskills/auth/AuthService.java (263 lines)

backend/src/main/java/com/grinnskill/grinnskills/email/EmailSender.java (19 lines)

backend/src/main/java/com/grinnskill/grinnskills/email/ConsoleEmailSender.java (35 lines)

backend/src/main/java/com/grinnskill/grinnskills/email/ResendEmailSender.java (149 lines)

backend/src/main/java/com/grinnskill/grinnskills/user/User.java (User entity, data model)

backend/src/main/java/com/grinnskill/grinnskills/user/UserRepository.java (user data access)

backend/src/main/java/com/grinnskill/grinnskills/auth/LoginCode.java (LoginCode entity, data model)

backend/src/main/java/com/grinnskill/grinnskills/auth/LoginCodeRepository.java (login code data access)

frontend/src/api/auth.js login API module (the client side that calls /api/auth/...)

backend/src/main/resources/application.properties (database and email configuration)

backend/pom.xml (the dependencies: Spring Web MVC, Spring Data JPA, MySQL, H2, etc.)

The original Sep 28 handwritten notebook page with the login architecture and login flow is now published in the Daybook and displayed on this page. The two AI-recreated SVG diagrams stay as evidence links, but they are not directly embedded on the page.

Related PRs:

PR #16 "Add email verification login backend" (merged 2026-09-30)

PR #39 "Add Resend email delivery for login verification codes" (merged 2026-10-12)

PR #46 "Read MySQL credentials from environment variables" (merged 2026-10-12)

PR #119 "Persist email-code logins with Redis-backed Sa-Token cookies" (by Danny, merged 2026-11-23)

About the diagram: the Sep 28 picture shows my early design, not the final system. At that time the database was H2, email was console only, and session was HttpSession. Then the project changed step by step:

Sep 28 — H2, ConsoleEmailSender, HttpSession.

Sep 29 — moved development to MySQL, but kept H2 for automated tests.

Oct 12 — added ResendEmailSender for real email.

Nov 23 — Danny replaced the session with Redis-backed Sa-Token.

### Displayed evidence

<div class="evidence-gallery">
<figure class="evidence-figure"><a href="images/daybook/2026-09-28.jpg" target="_blank" rel="noopener"><img src="images/daybook/2026-09-28-sm.jpg" alt="Handwritten notebook page, September 28, 2026" width="960"></a><figcaption>Handwritten notebook page, September 28, 2026 · <a href="#/daybook#entry-2026-09-28-architecture-decomposition">Daybook entry</a> · <a href="images/daybook/2026-09-28.jpg" target="_blank" rel="noopener">Full size</a></figcaption></figure>
</div>

### Evidence references

- Repository: [`grinnell-csc324-fall-2026/skill-trade`](https://github.com/grinnell-csc324-fall-2026/skill-trade) (private course repository; GitHub links need course-organization access). File links are pinned to commit `24be6b6` (`main`, November 30, 2026).
- [PR #16](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/16) “Add email verification login backend” — opened by CiciXie-haotong (me), merged 2026-09-30
- [PR #46](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/46) “Read MySQL credentials from environment variables” — opened by CiciXie-haotong (me), merged 2026-10-12 (commit `e1f4f1e`; restored the environment-variable database settings first added in commit `7e6c588`)
- [`backend/src/main/java/com/grinnskill/grinnskills/auth/AuthController.java`, lines 1–79](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/auth/AuthController.java#L1-L79); git blame at `24be6b6`: CiciXie-haotong (me) 61/79 lines, Danny 18/79 lines
- [`backend/src/main/java/com/grinnskill/grinnskills/auth/AuthService.java`, lines 1–263](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/auth/AuthService.java#L1-L263); git blame at `24be6b6`: CiciXie-haotong (me) 242/263 lines, Danny 20/263 lines, Oskar 1/263 lines
- [`backend/src/main/java/com/grinnskill/grinnskills/user/UserRepository.java`, lines 1–57](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/user/UserRepository.java#L1-L57); git blame at `24be6b6`: CiciXie-haotong (me) 49/57 lines, Danny 8/57 lines
- [`backend/src/main/java/com/grinnskill/grinnskills/auth/LoginCodeRepository.java`, lines 1–31](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/auth/LoginCodeRepository.java#L1-L31); git blame at `24be6b6`: CiciXie-haotong (me) 24/31 lines, Danny 7/31 lines
- [`backend/src/main/java/com/grinnskill/grinnskills/user/User.java`, lines 1–103](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/user/User.java#L1-L103); git blame at `24be6b6`: CiciXie-haotong (me) 87/103 lines, Oskar 16/103 lines
- [`backend/src/main/java/com/grinnskill/grinnskills/auth/LoginCode.java`, lines 1–103](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/auth/LoginCode.java#L1-L103); git blame at `24be6b6`: CiciXie-haotong (me) 103/103 lines
- [`frontend/src/api/auth.js`, lines 1–51](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/frontend/src/api/auth.js#L1-L51) — created by lblancha528 (Oskar) in [PR #18](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/18) (commit `109612a`); `requestCode`, `verifyCode`, `logout` added by CiciXie-haotong (me) in [PR #25](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/25) (commit `bab6585`); git blame at `24be6b6`: Oskar 30/51 lines, CiciXie-haotong (me) 21/51 lines
- [`backend/src/main/resources/application.properties`, lines 1–57](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/resources/application.properties#L1-L57) — database lines 3–15, email lines 44–51; git blame at `24be6b6`: CiciXie-haotong (me) 28/57 lines, Danny 9/57, `wenyifan` 10/57, Oskar 10/57
- [`backend/pom.xml`, lines 1–161](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/pom.xml#L1-L161) — `spring-boot-starter-webmvc` (line 59), `spring-boot-starter-data-jpa` (55), `mysql-connector-j` (73), `h2` (84, test scope); Sa-Token/Redis dependencies (lines 41–51) added by Danny in PR #119; git blame at `24be6b6`: Danny 124/161 lines, CiciXie-haotong (me) 33/161, `wenyifan` 4/161
- [`backend/src/main/java/com/grinnskill/grinnskills/email/EmailSender.java`, lines 1–19](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/email/EmailSender.java#L1-L19); git blame at `24be6b6`: CiciXie-haotong (me) 18/19 lines, Oskar 1/19 lines
- [`backend/src/main/java/com/grinnskill/grinnskills/email/ConsoleEmailSender.java`, lines 1–35](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/email/ConsoleEmailSender.java#L1-L35); git blame at `24be6b6`: CiciXie-haotong (me) 35/35 lines
- [`backend/src/main/java/com/grinnskill/grinnskills/email/ResendEmailSender.java`, lines 1–149](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/email/ResendEmailSender.java#L1-L149) — added in PR #39; git blame at `24be6b6`: CiciXie-haotong (me) 148/149 lines, Danny 1/149 lines
- Diagrams (portfolio repository [`CiciXie-haotong/csc324-portfolio`](https://github.com/CiciXie-haotong/csc324-portfolio), not the GrinnSkill repository): [`public/images/login-architecture-2026-09-28.svg`](images/login-architecture-2026-09-28.svg) and [`public/images/login-flow-2026-09-28.svg`](images/login-flow-2026-09-28.svg) — **AI-assisted recreations** (redrawn with Claude Code) of my original handwritten Sep 28 drawings; the original handwritten drawings are not published yet
- [Daybook: Sep 28 handwritten notebook page](#/daybook#entry-2026-09-28-architecture-decomposition)
- Later changes by teammates (not part of the original design): [PR #119](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/119) “Persist email-code logins with Redis-backed Sa-Token cookies” — opened by Dannywen1213dup (Danny), merged 2026-11-23
- [Commit `b207199`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/b207199) “Configure H2 database for local development” — CiciXie-haotong (me), 2026-09-28; `Co-Authored-By: Claude` line: yes
- [Commit `e2290c3`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/e2290c3) “Add User entity and repository” — CiciXie-haotong (me), 2026-09-28; `Co-Authored-By: Claude` line: yes
- [Commit `8e75d99`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/8e75d99) “Add development email sender” — CiciXie-haotong (me), 2026-09-28; `Co-Authored-By: Claude` line: yes
- [Commit `7e6c588`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/7e6c588) “Migrate local database configuration to MySQL” — CiciXie-haotong (me), 2026-09-29; `Co-Authored-By: Claude` line: yes
- PR #16 commits: `e2290c3`, `6c980d5` (LoginCode, LoginCodeRepository), `8e75d99`, `b56dc01` (AuthService), `485e8ec` (AuthController, AuthExceptionHandler), `7e6c588` — all CiciXie-haotong (me), Sep 28–29; `Co-Authored-By: Claude` line: yes (all six)
- [Commit `e1f4f1e`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/e1f4f1e) “Read MySQL credentials from environment variables” (PR #46) — CiciXie-haotong (me), 2026-10-12; `Co-Authored-By: Claude` line: no
- [Commit `bab6585`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/bab6585) “Add login frontend flow” (PR #25) — CiciXie-haotong (me), 2026-10-05; `Co-Authored-By: Claude` line: yes
- [PR #39](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/39) “Add Resend email delivery for login verification codes” — opened by CiciXie-haotong (me), merged 2026-10-12

## Contribution

My contribution:

I designed the early login architecture on Sep 28 in my notebook, and I drew the architecture and flow pictures. The pictures show React client, AuthController, AuthService, UserRepository, LoginCodeRepository, H2 database, EmailSender, and ConsoleEmailSender. The original handwritten picture is on the Sep 28 notebook page, and it is now displayed on this page. The two SVG files are AI recreations of my drawing, and they are kept as links only.

I wrote AuthController, AuthService, UserRepository, LoginCodeRepository, User, and LoginCode in PR #16.

I created the EmailSender interface and the ConsoleEmailSender implementation (commit 8e75d99, Sep 28), so that the email sending is separated from the login logic.

On Oct 12 I added ResendEmailSender as the second implementation of EmailSender in PR #39. AuthService only knows the interface, it does not know which sender is used.

I set up H2 for local development (commit b207199, Sep 28). One day later I moved local development to MySQL (commit 7e6c588, Sep 29, PR #16), and I kept H2 only as the in-memory database for automated tests.

Teammate contribution:

Oskar created the login API module frontend/src/api/auth.js in PR #18, and in PR #25 I added the requestCode, verifyCode, and logout functions to it, so this frontend file is partly his work and partly mine.

Danny wrote the Redis-backed Sa-Token session in PR #119. So the session storage in the final architecture is his work, not mine. My Sep 28 design used simple HttpSession, and later Danny replaced it.

Danny also set up the deployment (Jenkins). This is not part of my login architecture sample.

The Elasticsearch part for search is also Danny's area. I do not claim it.

AI usage:

I used Claude Code to help me redraw the Sep 28 notebook diagrams into SVG files, because my original drawing is hand-drawn and not clean. The content of the diagram is from my notebook, the redrawing is AI help. These two SVG files stay in the evidence references as links, but they are not directly embedded on the page.

I used Claude Code as a coding assistant when writing AuthService and the repositories. For this sample, commit b207199 and 7e6c588 both have the Co-Authored-By: Claude line, so these two database configuration commits had AI help.

The architecture decision (split into controller, service, repository, and the EmailSender interface) I made myself after reading the course materials. The AI helped me with the code details and the redraw, not with the design idea.

## Mastery

### What architectural pattern does your program employ?

The backend uses a layered pattern, the usual Spring Boot way: controller, service, and repository as the main layers. Error handling is a small support component that uses exception handlers, not a full layer by itself. The frontend is a React single-page app that calls the backend through a JSON REST API under /api/.... So in a high level, the program is client-server: React frontend on one side, Spring Boot backend and MySQL database on the other side.

### What components result from this pattern in your program?

For my login sample, the components are: the React login pages in the frontend; AuthController for HTTP request and response; AuthService for the login and verification logic; UserRepository and LoginCodeRepository for data access; the User and LoginCode entities for the database; and EmailSender with ConsoleEmailSender / ResendEmailSender for email delivery. There is also the session layer: originally HttpSession, later Danny's Redis-backed Sa-Token session.

### What technologies and/or libraries make-up each of the components?

Frontend uses React, Vite and React Router, and calls the API by fetch. The controller and service use Java and Spring Boot with Spring Web MVC. The repository uses Spring Data JPA with Hibernate. The database is MySQL for development and production, and H2 in-memory for automated tests (mysql-connector-j and h2 are both in pom.xml). The email abstraction is plain Java interface with two implementations, and the real sending uses the Resend HTTP API. Session in the final system is Sa-Token with Redis (sa-token-spring-boot4-starter, sa-token-redis-template, spring-boot-starter-data-redis, this part is Danny's).
