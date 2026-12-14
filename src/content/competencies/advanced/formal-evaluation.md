---
title: Formal Evaluation (provisional)
status: Pending instructor confirmation
order: 30
---

## Location

Study information:

Project: GrinnSkill

Study: Formal User Evaluation

Date: December 12, 2026

Location: Burling Library, Grinnell College

Participants: 3 Grinnell students

Format: individual, in-person usability testing

Duration: about 20–30 minutes for each participant

System: the live deployed GrinnSkill website

Since Dec 14, the anonymized 18-page questionnaire PDF is published on this page, with an embedded viewer, Open Full PDF and Download PDF links. But the task results and summary CSVs, the SUS response and score CSVs, the findings matrix, the statistics script, and the study procedure, limitation and notification-check documents still stay in a local evidence folder and are not published.

PDF page mapping:

Consent and Background: P1 page 1, P2 page 7, P3 page 13

Task Evaluation: P1 pages 2–3, P2 pages 8–9, P3 pages 14–15

System Usability Scale: P1 page 4, P2 page 10, P3 page 16

Overall Feedback: P1 pages 5–6, P2 pages 11–12, P3 pages 17–18

<div class="pdf-evidence">
<p class="pdf-evidence__title">Anonymized questionnaire PDF</p>
<p class="pdf-evidence__meta">Study date: December 12, 2026 · 18 pages · 3 participants (P1 pages 1–6, P2 pages 7–12, P3 pages 13–18) · 8.1 MB</p>
<p class="pdf-evidence__links"><a href="evidence/formal-evaluation-anonymized.pdf" target="_blank" rel="noopener">Open Full PDF</a> <a href="evidence/formal-evaluation-anonymized.pdf" download="grinnskill-formal-evaluation-anonymized.pdf">Download PDF</a></p>
<details class="pdf-evidence__viewer">
<summary>Show the PDF on this page</summary>
<iframe src="evidence/formal-evaluation-anonymized.pdf" title="GrinnSkill formal evaluation questionnaires (anonymized), 18 pages" loading="lazy"></iframe>
<p class="pdf-evidence__fallback">If the PDF does not display here (some mobile browsers do not show embedded PDFs), use <a href="evidence/formal-evaluation-anonymized.pdf" target="_blank" rel="noopener">Open Full PDF</a>.</p>
</details>
</div>

Study preparation screenshots:

posts used for evaluation.png (I prepared the named posts before the study)

posts published by interviewees.png (the posts the participants published during the study; I took this screenshot after the study)

The public permission from the participants only covers the anonymized questionnaire, not the screenshots, so I keep these two screenshots as private local evidence.

Related repository evidence:

Repository: grinnell-csc324-fall-2026/skill-trade

Reference commit: 24be6b6

frontend/src/components/layout/NavBar.jsx, lines 116–128 (the Have/Need toggle)

frontend/src/components/layout/NavBar.jsx, lines 255–262 (the notification badge)

frontend/src/notifications/NotificationsProvider.jsx, line 22 (the 30-second polling interval)

frontend/src/components/postForm/PostForm.jsx, line 90 (tutorial help)

frontend/src/pages/CreatePostPage.jsx, line 21 (the post creation tutorial event)

PR #61 and PR #62 (the notification features I built)

### Evidence references

- Repository: [`grinnell-csc324-fall-2026/skill-trade`](https://github.com/grinnell-csc324-fall-2026/skill-trade) (private course repository; GitHub links need course-organization access). File links are pinned to commit `24be6b6` (`main`, November 30, 2026). The deployed commit on December 12, 2026 was not recorded, so these links show the reference commit, not a confirmed deployed version.
- [`frontend/src/components/layout/NavBar.jsx`, lines 116–128](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/frontend/src/components/layout/NavBar.jsx#L116-L128) — Have/Need toggle buttons
- [`frontend/src/components/layout/NavBar.jsx`, lines 255–262](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/frontend/src/components/layout/NavBar.jsx#L255-L262) — notification badge on the exchanges (chat) icon
- [`frontend/src/notifications/NotificationsProvider.jsx`, line 22](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/frontend/src/notifications/NotificationsProvider.jsx#L22) — `NOTIFICATION_POLL_MS = 30_000`
- [`frontend/src/components/postForm/PostForm.jsx`, line 90](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/frontend/src/components/postForm/PostForm.jsx#L90) — `<TutorialHelp chunk="CREATE_POST" />`
- [`frontend/src/pages/CreatePostPage.jsx`, line 21](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/frontend/src/pages/CreatePostPage.jsx#L21) — `emitTutorialEvent('post-created')`
- [PR #61](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/61) “Add notification counts and per-user chat read tracking” — CiciXie-haotong (me), merged 2026-10-16
- [PR #62](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/62) “Show notification badges for offers, end requests, and unread chats” — CiciXie-haotong (me), merged 2026-10-16
- [Anonymized questionnaire PDF](evidence/formal-evaluation-anonymized.pdf) (public; 18 pages; P1 pages 1–6, P2 pages 7–12, P3 pages 13–18). Participant names on pages 1, 7 and 13 and their show-through on pages 2, 8 and 14 are redacted; every page is a single flattened image, with no text layer, annotations, form fields, attachments or author metadata.
- Other study evidence, **stored locally and not yet public**: task results and summary CSVs, SUS response and score CSVs, the findings matrix, the statistics script, and the procedure, limitations and notification-check documents. Publication is pending instructor confirmation and my final approval; no public links are provided yet.
- Publication permission: all three participants agreed to public sharing of their anonymized questionnaires (author-confirmed; no separate written record). This permission does not cover the screenshots.
- Kept private, not to be published: the original handwritten questionnaires (they contain participant names) and both screenshots (they contain usernames, avatars and a personal photo).
- Historical support only, separate study and not combined with these results: [PR #130](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/130) “Add Formal Usability Evaluation and User Study Evidence” (November 16 study), CiciXie-haotong (me), merged 2026-11-30.
- Generative AI tools: ChatGPT — discussion and suggestions for the questionnaire, tasks and evaluation posts before they were designed (did not receive the completed questionnaires). Claude Code — transcription, data organization, statistics, findings organization, repository checks, anonymized PDF and privacy check.

## Contribution

My Contribution:

After the professor said heuristic evaluation does not meet the requirement, I designed a formal user study by myself. I was responsible for the research from the design to the analysis, but I used AI help in the questionnaire design and in the data analysis.

With AI help I designed the questionnaire: the background survey, six tasks, the rating questions and the open questions.

I prepared the named posts before the study and printed the questionnaire.

I recruited three friends who had not used the website deeply before.

I did three individual in-person sessions by myself.

I sat next to each participant and watched the real operations. I wrote the observation notes the following day, as retrospective recollections.

I used my own account as the designated exchange partner, so I accepted the offer, chatted and cooperated with the participant to finish the exchange. This partner role is a planned part of the study design, not extra help to the participant.

I collected three handwritten questionnaires and saved the before-and-after screenshots.

I checked the statistics, confirmed the unclear data, and analyzed the usability problems.

Teammates' Contribution:

Danny and Oskar developed GrinnSkill with me, but they did not join this December 12 study. The study design, the sessions and the analysis are my own responsibility, and I used AI assistance in some steps as described below.

AI Usage:

I discussed the questionnaire, the standardized tasks and the evaluation posts with ChatGPT for some suggestions, and then I designed and printed the questionnaire by myself before I started the sessions.

I used Claude Code to transcribe the questionnaire, organize the data, compute the statistics, organize the qualitative findings and check the related code.

I used Claude Code to make the anonymized PDF and to check the privacy.

The participants' answers, the real sessions and my own observations are real and not AI generated.

## Mastery

This competency is not in the official Portfolio requirements. It is listed in the Sprint 2 planning slides:

> Formal evaluation: run a rigorous, planned user study to evaluate your project

The three questions below are provisional and have not yet been confirmed by Professor Osera.

### Q1. How did you design and conduct your formal user study?

The goal of the study is to see whether users who have not used GrinnSkill deeply can understand and finish the core skill exchange flow. On December 12, 2026 I did three individual in-person sessions in Burling Library, each about 20–30 minutes on the live deployed website, and I prepared the named posts before the study and acted as the designated exchange partner. I used six standardized tasks (account access, finding a skill, creating a post, initiating an exchange, communication through chat, and completing the exchange), and the participants filled in the completion status (independently / with help / not completed), a 1–7 ease rating, one open feedback for each task, a 10-item SUS and 10 overall feedback questions, while I observed the real operations next to the participant and wrote the observation notes the following day as retrospective recollections.

### Q2. What were the results of your formal user study?

The self-reported result is 18 out of 18 independent completion, but I did observe one help request: P2 could not publish a post because the tutorial was not skipped, and this person asked me for help. The mean task ease rating is 6.86 out of 7 from 14 valid ratings, and creating a post has the lowest mean of 6 out of 7; P3 chose N/A for T1–T4 but still did the tasks, so these four answers are not counted in the average. The SUS score is 100, 92.5 and 100 for P1, P2 and P3, the mean is 97.5 out of 100, and together with the 30 qualitative findings the overall feedback is very positive, but the sample is small so I do not say it represents all students.

### Q3. What did you learn from the evaluation, and how would you improve the system?

The evaluation shows three main points to improve. First, post creation needs more energy and the tutorial status can block the user, because P2 could not publish a post without skipping the tutorial and asked me for help, and creating a post also got the lowest ease rating, so the future work is to simplify the post creation process and make the tutorial status and the way to exit more clear. Second, matching and feature discoverability are still problems: two participants think finding a match or starting an exchange is the hardest, and some participants gave feedback about the filter function, for example P1 wanted a Have/Need sorting and P2 wanted better filtering, but the Have/Need toggle and other filters already exist, so the future work is to improve the discoverability of these features and make the matching result more clear. Third, the notification responsiveness is not good: P2 asked for a new message reminder, and I also observed that the notification badge did not appear in time, and in the code version I checked (24be6b6) the notification polls every 30 seconds, so this may cause the delay but I have not confirmed the root cause, and I do not know the exact deployed commit on the study day. So the future work is to do a two-account test to measure the real delay, and then consider a shorter interval or real-time push.

Study Limitations:

There are several limitations in this study. The sample is only three participants and they are all my friends, so it is convenience sampling and cannot represent all Grinnell students. I am the developer and I sat next to the participants, so social desirability bias may make them give more positive ratings. The completion status is self-reported by the participants, so it may not match what I observed, and my observation notes are retrospective recollections written the following day, so there may be some recall bias. There is no precise timing data, so I cannot compare the real operation speed, and the ease ratings are close to the highest score, so there is a ceiling effect and it is hard to see small differences. P3 also opened the website before, so this is not a completely first-time contact, the tutorial was used differently by different participants so the onboarding is not uniform, and the exact deployed commit on the study day is not recorded.
