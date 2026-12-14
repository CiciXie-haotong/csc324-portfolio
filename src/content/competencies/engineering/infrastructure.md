---
title: Infrastructure
status: Pending instructor confirmation
order: 10
---

## Location

Official prompt (CSC 324 Portfolio requirements):

> Infrastructure.

Repository: grinnell-csc324-fall-2026/skill-trade

Reference commit: 24be6b6

Sample: Development Tools and Email Infrastructure

Main development period: September 28 – October 16, 2026

Main PRs: #39, #65

Related PR: #16

Related Issue: #32

Core code files, all in backend/src/main/java/com/grinnskill/grinnskills/email/:

EmailSender.java, lines 1–19 (the email sending interface)

ConsoleEmailSender.java, lines 1–35 (the local development email sender)

ConsoleEmailSender.java, lines 21–29 (the console mode warning at startup)

ResendEmailSender.java, lines 1–149 (the Resend email service implementation)

ResendEmailSender.java, lines 44–45 (timeout configuration)

ResendEmailSender.java, lines 55–57 (email service setup)

ResendEmailSender.java, lines 75–96 (the email sending operation)

ResendEmailSender.java, lines 119–124 (the check when required configuration is missing)

Configuration file, backend/src/main/resources/application.properties:

lines 44–51 (the email service configuration)

line 48 (email provider)

line 49 (sender address)

line 50 (API key from environment variable)

line 51 (Resend base URL)

I only list the environment variable names and the code position here, I do not publish the real API key.

Documentation, README.md:

lines 173–243 (the complete Login Emails part)

lines 178–188 (default local Console Mode)

lines 190–219 (Resend deployment configuration)

lines 194–196 (domain verification and DNS)

lines 205–208 (environment variables)

line 210 (refuse to start when configuration is missing)

lines 212–219 (Danny's EmailQueue)

lines 221–239 (Windows PowerShell local test steps)

lines 240–243 (send limits when the domain is not verified)

Documentation, backend/scrips/DEPLOYMENT.md (the folder name in the repo is really scrips, not scripts):

lines 19–30 (server directory structure, Danny)

line 26 (app.env configuration position: the original app.env directory entry, Danny; the later login email settings addition, mine)

lines 62–76 (Login Emails deployment notes, mine)

Commits, issues and PRs:

Sep 28, 8e75d99 / PR #16 (console email sender)

Oct 7, Issue #32 (add real email delivery for login verification)

Oct 12, 6319b78 / PR #39 (Resend integration)

Oct 15 (Central Time), 5710b11 / PR #65 (console warning, README, deployment documentation)

Oct 29, af2c1d1 (Danny added EmailQueue)

Oct 12, 59ab119 (Danny's deployment runner)

Nov 16, 5052b59 (Danny's Jenkins deployment infrastructure)

Teams evidence: T10 (Oct 12, domain verification problem and PR #39 review request), T12 (Oct 16, production email configuration and contact Danny), T13 (Oct 25, Danny's deployment and reverse proxy update), T21 (Nov 15, SSH and server troubleshooting), T24 (Nov 16, Browser DevTools and deployment problem diagnosis).

Local supporting evidence:

verification of the infrastructure investigation and extra facts

the evidence excerpts

my personal memory and the historical chat summary

Evidence limitation: the domain purchase, the DNS configuration, the domain verification and the real email test come from my personal experience and the historical chat summary, not all of them can be verified from GitHub alone.

### Displayed evidence

<div class="evidence-gallery">
<figure class="evidence-figure"><a href="images/daybook/2026-09-02.jpg" target="_blank" rel="noopener"><img src="images/daybook/2026-09-02-sm.jpg" alt="Handwritten notebook page, September 2, 2026" width="960"></a><figcaption>Handwritten notebook page, September 2, 2026 · <a href="#/daybook#entry-2026-09-02-bash-development-tools">Daybook entry</a> · <a href="images/daybook/2026-09-02.jpg" target="_blank" rel="noopener">Full size</a></figcaption></figure>
<figure class="evidence-figure"><a href="images/daybook/2026-09-21.jpg" target="_blank" rel="noopener"><img src="images/daybook/2026-09-21-sm.jpg" alt="Handwritten notebook page, September 21, 2026" width="960"></a><figcaption>Handwritten notebook page, September 21, 2026 · <a href="#/daybook#entry-2026-09-21-server-tools-architecture-sql-prep">Daybook entry</a> · <a href="images/daybook/2026-09-21.jpg" target="_blank" rel="noopener">Full size</a></figcaption></figure>
<figure class="evidence-figure"><a href="images/daybook/2026-10-12.jpg" target="_blank" rel="noopener"><img src="images/daybook/2026-10-12-sm.jpg" alt="Handwritten notebook page, October 12, 2026" width="960"></a><figcaption>Handwritten notebook page, October 12, 2026 · <a href="#/daybook#entry-2026-10-12-resend-email">Daybook entry</a> · <a href="images/daybook/2026-10-12.jpg" target="_blank" rel="noopener">Full size</a></figcaption></figure>
</div>

### Evidence references

- Repository: [`grinnell-csc324-fall-2026/skill-trade`](https://github.com/grinnell-csc324-fall-2026/skill-trade) (private course repository; GitHub links need course-organization access). File links are pinned to commit `24be6b6` (`main`, November 30, 2026).
- [`backend/src/main/java/com/grinnskill/grinnskills/email/EmailSender.java`, lines 1–19](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/email/EmailSender.java#L1-L19) — email sending interface
- [`backend/src/main/java/com/grinnskill/grinnskills/email/ConsoleEmailSender.java`, lines 1–35](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/email/ConsoleEmailSender.java#L1-L35) — console (local development) sender; [`backend/src/main/java/com/grinnskill/grinnskills/email/ConsoleEmailSender.java`, lines 21–29](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/email/ConsoleEmailSender.java#L21-L29) — startup warning
- [`backend/src/main/java/com/grinnskill/grinnskills/email/ResendEmailSender.java`, lines 1–149](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/email/ResendEmailSender.java#L1-L149) — Resend sender; [`backend/src/main/java/com/grinnskill/grinnskills/email/ResendEmailSender.java`, lines 44–45](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/email/ResendEmailSender.java#L44-L45) timeouts; [`backend/src/main/java/com/grinnskill/grinnskills/email/ResendEmailSender.java`, lines 55–57](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/email/ResendEmailSender.java#L55-L57) settings; [`backend/src/main/java/com/grinnskill/grinnskills/email/ResendEmailSender.java`, lines 75–96](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/email/ResendEmailSender.java#L75-L96) sending method; [`backend/src/main/java/com/grinnskill/grinnskills/email/ResendEmailSender.java`, lines 119–124](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/email/ResendEmailSender.java#L119-L124) missing-setting check
- [`backend/src/main/resources/application.properties`, lines 44–51](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/resources/application.properties#L44-L51) — email provider, sender address, API key and base URL read from environment variables (no real values in the file)
- [`README.md`, lines 173–243](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/README.md#L173-L243) — Login emails: local console mode (178–188), Resend deployment (190–219; lines 212–219 on `EmailQueue` written by Danny), Windows PowerShell local test (221–239), unverified-domain limit (240–243)
- [`backend/scrips/DEPLOYMENT.md`, lines 19–30](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/scrips/DEPLOYMENT.md#L19-L30) — server layout, written by Danny; [`backend/scrips/DEPLOYMENT.md`, line 26](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/scrips/DEPLOYMENT.md#L26) — `app.env` entry (Danny’s line; “login email settings” added by me in `5710b11`); [`backend/scrips/DEPLOYMENT.md`, lines 62–76](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/scrips/DEPLOYMENT.md#L62-L76) — Login emails deployment notes, written by me
- [Commit `8e75d99`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/8e75d99) “Add development email sender” — CiciXie-haotong (me), 2026-09-28; `Co-Authored-By: Claude` line: yes; part of [PR #16](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/16) “Add email verification login backend” — opened by CiciXie-haotong (me), merged 2026-09-29
- [Issue #32](https://github.com/grinnell-csc324-fall-2026/skill-trade/issues/32) “Add real email delivery for login verification” — opened by CiciXie-haotong (me), 2026-10-07; closed 2026-10-12
- [PR #39](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/39) “Add Resend email delivery for login verification codes” — opened by CiciXie-haotong (me); approved by Dannywen1213dup (Danny); merged by lblancha528 (Oskar), 2026-10-12; [Commit `6319b78`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/6319b78) “Add Resend email delivery for login verification codes” — CiciXie-haotong (me), 2026-10-12; `Co-Authored-By: Claude` line: yes
- [PR #65](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/65) “Document chat photos, notifications, and email setup; warn in console mode” — opened and merged by CiciXie-haotong (me), 2026-10-15 (Central Time); [Commit `5710b11`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/5710b11) “Document chat photos, notifications, and email setup; warn in console mode” — CiciXie-haotong (me), 2026-10-15; `Co-Authored-By: Claude` line: yes
- Teammates’ infrastructure: [Commit `c51707c`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/c51707c) “Add Spring Boot backend” — YifanWen (Danny), 2026-09-28; `Co-Authored-By: Claude` line: no (includes the Maven wrapper); [Commit `1977794`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/1977794) “Add React + Vite frontend scaffold” — lblancha528 (Oskar), 2026-09-28; `Co-Authored-By: Claude` line: yes; [Commit `59ab119`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/59ab119) “Run deploy on the server’s self-hosted runner” — YifanWen (Danny), 2026-10-12; `Co-Authored-By: Claude` line: yes; [Commit `af2c1d1`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/af2c1d1) “Send login code emails through a rate-limited background queue” — YifanWen (Danny), 2026-10-29; `Co-Authored-By: Claude` line: yes; [Commit `5052b59`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/5052b59) “Use Jenkins as the sole deployment pipeline” — YifanWen (Danny), 2026-11-16; `Co-Authored-By: Claude` line: no
- Teams group chat (private; not published): October 12 (T10), October 16 (T12), October 25 (T13), November 15 (T21), November 16 (T24)
- Not in the repository: the domain purchase, DNS configuration, Resend domain verification and the real email test are recorded only in my recollection and in summaries of my earlier ChatGPT conversations, kept locally. No API keys, DNS values or server settings are published.
- Generative AI tools: Claude Code — 30 of my 48 non-merge commits on `main` at reference commit `24be6b6` have a `Co-Authored-By: Claude` line; ChatGPT — domain, DNS and Resend setup guidance (no repository record).
- Not used here: SpotBugs (PR #128) is reserved for Advanced Static Analysis Verification and PR #129 for Advanced Code Cleanliness.
- [Daybook: Oct 12 Resend email](#/daybook#entry-2026-10-12-resend-email)
- [Daybook: Sep 2 notebook notes (Bash, developer tools)](#/daybook#entry-2026-09-02-bash-development-tools)
- [Daybook: Sep 21 notebook notes (SSH, sudo, apt, tmux)](#/daybook#entry-2026-09-21-server-tools-architecture-sql-prep)
- `EmailSender`, `ConsoleEmailSender` and `ResendEmailSender`, the email properties, and the README email lines other than 212–219 were committed by CiciXie-haotong (`8e75d99`, `6319b78`, `5710b11`); lblancha528 (`553f25f`) later reformatted some README lines. Git blame shows the committer, not who wrote each line.

## Contribution

My contribution:

On Sep 28 I created the EmailSender interface and the ConsoleEmailSender implementation, so the login code can print the generated verification code to the backend log during local development, instead of sending a real email.

I created Issue #32 to plan the real email delivery, and I integrated Resend in PR #39.

I used environment variables to configure the provider, the sender address and the API key, so the real key is not written in the code.

I bought a domain by myself (about 2 US dollars) and configured the DNS records for domain verification, with ChatGPT's guide.

I verified the domain in Resend, configured the sender address, and tested a real verification code email to my Grinnell Outlook inbox, then finished a real login with it.

For local development, I used PowerShell to start the frontend and backend, and I tested the function in the browser.

I wrote the email configuration and local test part in the README.

I wrote the Login Emails deployment notes in DEPLOYMENT.md lines 62–76.

In PR #65 I added the console mode startup warning, so a developer can see clearly when the app is still in console mode.

I used Browser DevTools to check the API response during debugging, and I joined the server troubleshooting with SSH.

Teammate contribution:

Danny configured the Maven Wrapper, reviewed and approved PR #39, and set up the GitHub Actions and later the Jenkins deployment infrastructure.

Danny is responsible for the server, the reverse proxy and the deployment infrastructure, and he wrote the server directory part in DEPLOYMENT.md.

Danny added the EmailQueue on Oct 29.

Oskar configured the frontend npm/Vite development environment, merged PR #39, and later adjusted the README format.

I use the infrastructure that Danny and Oskar built, but I do not claim I built it.

AI usage:

I used Claude Code to help with code implementation, debugging, testing and development documentation. The commits 6319b78 and 5710b11 both have a Claude co-author line, so these two commits had AI help.

I used ChatGPT for the domain purchase guide, the DNS configuration guide, the Resend verification guide and the email configuration troubleshooting. This part is from my personal memory and the historical chat summary, not from GitHub commits.

Claude's report says 30 of my 48 non-merge commits on main at reference commit 24be6b6 have a Claude co-author line. This is only a supporting number, not a claim that AI wrote 62.5% of the code.

Evidence limitations:

The domain purchase, the DNS configuration and the Resend dashboard verification have no complete GitHub record.

The real email test success comes from the historical chat summary and my memory.

I cannot confirm who finally configured the production app.env in October. I remember I did some server configuration myself, but the Teams record also shows I asked Danny for production configuration, so I do not claim all production configuration as my own work.

The old backend process problem on Oct 16 has no complete repository evidence.

The old API key has been revoked or changed, this is from my personal confirmation.

I cannot measure exactly how much development time these tools saved.

## Mastery

### What development tools did you use through process to help write code and automate the build/deployment process?

To write and manage code, I used VS Code to edit files, PowerShell to run commands and start the frontend and backend, Claude Code to help with coding and debugging, Git and GitHub for version control, pull requests and issue tracking, and Browser DevTools to check the network requests and API responses. To build and test the project locally, I used the Maven Wrapper for the backend and npm with Vite for the frontend, and I started both sides and tested the function in the browser. For the automatic build and deployment, Danny set up the GitHub Actions and later the Jenkins pipeline, and my own part in this infrastructure is the email deployment configuration: I wrote the README email setup part and the DEPLOYMENT.md Login Emails notes, and I added the console mode startup warning in PR #65, so the team has repeatable configuration steps to follow.

### What is one specific problem (e.g., debugging and issue) that you encountered while writing code and how did your tools help or hinder your ability to address that problem?

One specific problem I met is the email domain verification limit in Resend: the Java code can call Resend already, but before the sending domain is verified, Resend only allows sending to the account owner's own email, so I still cannot send the verification code to other Grinnell students, not to every Grinnell address. To solve this, I first asked Professor Osera about the school mail server, then I bought a cheap domain myself (about 2 dollars) on Porkbun, used ChatGPT to guide the DNS records, and finished the Resend domain verification and the sender address setup. After that, a real verification code email successfully arrived in my Grinnell Outlook inbox and I finished a real login, and this problem also shows how tools can hinder and help at the same time: Resend hindered me by the verification limit, but the provider configuration and the console mode still let me keep developing locally, and the README and deployment notes I wrote give the team repeatable steps to set up the same thing.
