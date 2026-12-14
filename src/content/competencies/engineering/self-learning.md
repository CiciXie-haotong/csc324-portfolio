---
title: Self-Learning
status: Pending instructor confirmation
order: 20
---

## Location

Official prompt (CSC 324 Portfolio requirements):

> Self-learning. Identify a portion of your tech tutorial that you developed.

Sample: Learning and integrating Resend for GrinnSkill email verification

Repository: grinnell-csc324-fall-2026/skill-trade

Reference commit: 24be6b6

Full commit hash: 24be6b640b021360d98ed3fac1a29e7df1123abf

Development period: September–October 2026

Primary PRs: #16, #39, #65

Related issue: #32

Code evidence:

backend/src/main/java/com/grinnskill/grinnskills/email/ResendEmailSender.java:

lines 20–33 (class documentation and provider condition)

line 22 (the Resend API documentation link)

line 32 (the Resend provider selection)

lines 63–69 (the required settings and the Bearer authentication)

lines 75–96 (the HTTP POST /emails operation)

lines 87–90 (the Resend error status reporting)

Commit 6319b78, PR #39, October 12.

backend/src/main/java/com/grinnskill/grinnskills/email/ConsoleEmailSender.java:

line 18 (matchIfMissing = true)

lines 21–29 (the console mode startup warning)

lines 31–33 (the [DEV EMAIL] logging)

Commits 8e75d99, 6319b78, 5710b11, PRs #16, #39, #65.

backend/src/main/java/com/grinnskill/grinnskills/email/EmailSender.java, lines 1–19 (the email sender interface). Commit 8e75d99, PR #16.

backend/src/main/resources/application.properties:

lines 44–51 (the email configuration)

line 48 (the email provider setting)

Commit 6319b78.

Documentation and configuration:

README.md:

lines 173–243 (the complete Login emails section)

lines 178–188 (console mode)

lines 190–198 (Resend setup)

lines 190–207 (Resend configuration)

lines 221–239 (local Windows test instructions)

lines 240–243 (owner-only delivery and sender restrictions)

Main commits 6319b78, 5710b11. I wrote most of the email configuration and test part. Oskar re-organized some formatting in 553f25f, and Danny added the email queue part in af2c1d1, so I do not say the whole section is written by me alone.

backend/scrips/DEPLOYMENT.md:

lines 62–76 (server email settings)

lines 71–75 (console fallback and warning checks)

Commit 5710b11, PR #65.

Related issues and pull requests:

Issue #32 (the need for real Grinnell email verification)

PR #16 (the initial login system and the email sending interface)

PR #39 (Resend integration, closes Issue #32)

PR #65 (console warning, configuration and troubleshooting documentation)

Supporting evidence:

October 12 ChatGPT records (learning Resend, domain verification, email test)

October 16 ChatGPT records (the local old backend process troubleshooting)

October 12 Teams records (email service choice and asking the professor)

My personal answer notes and the verification report

About the sample: Professor Osera suggested using Resend in a one-on-one meeting, but the official confirmation that Resend can replace the Tech Tutorial is still pending. The Windows local paths, the raw Teams chat, the API key, the verification code and the real DNS values are not published.

### Displayed evidence

<div class="evidence-gallery">
<figure class="evidence-figure"><a href="images/daybook/2026-08-28.jpg" target="_blank" rel="noopener"><img src="images/daybook/2026-08-28-sm.jpg" alt="Handwritten notebook page, August 28, 2026" width="960"></a><figcaption>Handwritten notebook page, August 28, 2026 · <a href="#/daybook#entry-2026-08-28-introduction-self-learning">Daybook entry</a> · <a href="images/daybook/2026-08-28.jpg" target="_blank" rel="noopener">Full size</a></figcaption></figure>
<figure class="evidence-figure"><a href="images/daybook/2026-10-12.jpg" target="_blank" rel="noopener"><img src="images/daybook/2026-10-12-sm.jpg" alt="Handwritten notebook page, October 12, 2026" width="960"></a><figcaption>Handwritten notebook page, October 12, 2026 · <a href="#/daybook#entry-2026-10-12-resend-email">Daybook entry</a> · <a href="images/daybook/2026-10-12.jpg" target="_blank" rel="noopener">Full size</a></figcaption></figure>
</div>

### Evidence references

- Repository: [`grinnell-csc324-fall-2026/skill-trade`](https://github.com/grinnell-csc324-fall-2026/skill-trade) (private course repository; GitHub links need course-organization access). File links are pinned to commit `24be6b6`.
- [`backend/src/main/java/com/grinnskill/grinnskills/email/ResendEmailSender.java`, lines 20–33](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/email/ResendEmailSender.java#L20-L33)
- [`backend/src/main/java/com/grinnskill/grinnskills/email/ResendEmailSender.java`, lines 63–69](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/email/ResendEmailSender.java#L63-L69)
- [`backend/src/main/java/com/grinnskill/grinnskills/email/ResendEmailSender.java`, lines 75–96](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/email/ResendEmailSender.java#L75-L96)
- [`backend/src/main/java/com/grinnskill/grinnskills/email/ResendEmailSender.java`, lines 87–90](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/email/ResendEmailSender.java#L87-L90)
- [`backend/src/main/java/com/grinnskill/grinnskills/email/ConsoleEmailSender.java`, line 18](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/email/ConsoleEmailSender.java#L18)
- [`backend/src/main/java/com/grinnskill/grinnskills/email/ConsoleEmailSender.java`, lines 21–29](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/email/ConsoleEmailSender.java#L21-L29)
- [`backend/src/main/java/com/grinnskill/grinnskills/email/ConsoleEmailSender.java`, lines 31–33](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/email/ConsoleEmailSender.java#L31-L33)
- [`backend/src/main/java/com/grinnskill/grinnskills/email/EmailSender.java`, lines 1–19](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/email/EmailSender.java#L1-L19)
- [`backend/src/main/resources/application.properties`, lines 44–51](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/resources/application.properties#L44-L51)
- [`README.md`, lines 173–243](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/README.md#L173-L243)
- [`backend/scrips/DEPLOYMENT.md`, lines 62–76](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/scrips/DEPLOYMENT.md#L62-L76)
- [Issue #32](https://github.com/grinnell-csc324-fall-2026/skill-trade/issues/32) “Add real email delivery for login verification”
- [PR #16](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/16) “Add email verification login backend”
- [PR #39](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/39) “Add Resend email delivery for login verification codes”
- [PR #65](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/65) “Document chat photos, notifications, and email setup; warn in console mode”
- [Commit `8e75d99`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/8e75d99), [Commit `6319b78`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/6319b78), [Commit `5710b11`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/5710b11)

## Contribution

My Contribution:

I needed real email verification for GrinnSkill login, but the first ConsoleEmailSender only printed the verification code to the backend log, so a normal user cannot receive the code by email.

Before this work I already knew some basic SMTP, DNS and API knowledge, but I still needed to learn how to use a third-party email service in a real project.

ChatGPT recommended Resend to me, and I already knew before the development that it needs domain verification. I also asked Professor Osera about the school email server, but the school server was not used in the end.

I learned the Resend API, the Bearer authentication, the domain verification, and how to integrate the service into the Spring Boot backend, with ChatGPT, Claude Code, the official Resend documentation and some YouTube videos.

I created Issue #32, built the initial EmailSender interface and ConsoleEmailSender, and then learned and integrated the ResendEmailSender.

I bought and verified my own sending domain, used environment variables to configure the service, and finished a real email sending test.

On October 16 I troubleshot a stale local Java process on my own Windows computer, and after I stopped the old process and restarted the backend with the Resend settings, I received the real email and finished the login.

I wrote the email configuration and test instructions in the README and the troubleshooting notes in DEPLOYMENT.md, so other developers can use the same steps.

Teammates' Contribution:

Danny reviewed and approved PR #39, later implemented the EmailQueue, and is responsible for the deployment server work. Oskar merged PR #39 and re-organized some README formatting. I do not claim Danny's EmailQueue or the full production email configuration as my own work. The October 16 local debugging is my own Windows computer experience, and it is a different thing from Danny's server.

AI Usage:

ChatGPT recommended Resend, helped me learn the email service and the related concepts, guided the DNS configuration and the domain verification, and helped me with the October 16 troubleshooting.

Claude Code helped me with the email service code implementation.

The commits 8e75d99, 6319b78 and 5710b11 have a Claude co-author line, so these commits had AI help. This record shows AI joined the development process, but it cannot tell which line of code was written by which side.

## Mastery

### Q1. Describe the technology that the tutorial addresses and how it fits into your project.

Resend is a third-party email service that sends transactional email through an HTTP API, and the request uses an API key (Bearer authentication) to authenticate the API request and authorize the access to the email service. GrinnSkill needs it because the login flow must send a verification code to a real @grinnell.edu email, and printing the code to the backend log is not enough for a normal user. I integrated it through the EmailSender interface in the Spring Boot backend, so the app can switch between the console sender and the Resend sender by environment variables, and sending to general recipients needs the sending domain to pass the DNS verification first.

### Q2. Evaluate how useful the tool was in your work. What were its strengths and weaknesses, especially in comparison with other tools you have used.

Resend was very useful for the real user login, because after the domain verification the users can really receive the verification code by email, and I do not need to maintain my own mail server. Compared with the ConsoleEmailSender, the console mode is simple to set up and good for local development and debugging, but it cannot send a real email, so it only works for development and testing. The weakness of Resend is the configuration overhead: it needs an API key, a verified domain and the correct environment variables, and it depends on an external service with API restrictions, but this is still the right choice for the real user login.

### Q3. Identify one particular sticking point to using this technology that you would want your team to know about when adopting the tool and how you resolved it.

On October 16, I set the Resend environment variables and expected a real email, but I still got no real verification code, and the log showed the [DEV EMAIL] console output, so the app was still using the console mode. I used ChatGPT to help me check the startup log and the port, and I found that an old Java backend process (PID 36524, port 8080) was still running, so the new environment variables in the new terminal were not applied to this old process; after I stopped the old process and restarted the backend with the Resend settings, the real email arrived and the login worked. The advice I want my team to know is: when you change the environment variables, do not trust the settings only, check the real running process, the target port, the startup log and the active email provider, and if you see [DEV EMAIL] the app is still in console mode, then restart the backend and verify with a real email and a real login.
