---
title: Verification through Static Analysis (provisional)
status: Pending instructor confirmation
order: 20
---

## Location

Sample: SpotBugs Static Analysis and Verification of the GrinnSkill Backend

Repository: grinnell-csc324-fall-2026/skill-trade

Reference commit: 24be6b6

Full commit hash: 24be6b640b021360d98ed3fac1a29e7df1123abf

Development period: November 29–30, 2026

Later recheck: December 13, 2026

GitHub evidence:

PR #128 "feat: add SpotBugs static analysis and verification evidence", commit 0a358c8 (configuration, analysis, targeted fix and evidence; merged by Danny)

PR #131 "Record Post-merge SpotBugs Verification After Issue #71", commit efb0da1 (the analysis report and evidence after the account deletion change; self-merged)

PR #126 / Issue #71 (the account deletion refactor background)

Commit 76fe75a (the third analysis round)

PR #123 / commit 7310b51 (the earlier refactor that left the unused field)

PR #128 was opened on November 29 01:24 CST and merged by Danny at 11:58 CST, and PR #131 was opened on November 30 00:10 CST and self-merged at 00:13 CST, so neither PR received a formal code review. Both implementation commits have a Claude co-author line.

Configuration environment:

SpotBugs Maven Plugin: 4.10.5.0

SpotBugs Core: 4.10.5

Java Target: Java 21

Analysis JDK: Temurin 25.0.4.1

Effort: Max

Threshold: Low

Include Tests: false

XML Output: true

Filters / Suppressions: None

FindSecBugs: Not installed

Relevant files and line ranges (in commit 24be6b6):

Configuration and documentation:

backend/pom.xml, line 30 (Java 21)

backend/pom.xml, lines 141–157 (the SpotBugs plugin configuration)

docs/static-analysis.md, lines 29–89 (the analysis results)

docs/static-analysis.md, lines 91–104 (the configuration)

docs/static-analysis.md, lines 106–138 (the execution commands)

docs/static-analysis.md, lines 140–159 (the classification method and suppression policy)

docs/static-analysis.md, lines 161–197 (the analysis scope)

docs/static-analysis.md, lines 199–218 (the limitations)

docs/static-analysis.md, lines 220–227 (the build integration)

Analysis evidence:

docs/static-analysis/baseline-2026-11-29/README.md, lines 32–45 (environment)

docs/static-analysis/baseline-2026-11-29/README.md, lines 60–78 (analysis completeness)

docs/static-analysis/baseline-2026-11-29/README.md, lines 80–102 (baseline results)

docs/static-analysis/baseline-2026-11-29/README.md, lines 104–185 (classification rules and findings)

docs/static-analysis/baseline-2026-11-29/README.md, lines 187–228 (the SQL finding investigation)

docs/static-analysis/postfix-2026-11-29/README.md, lines 8–16 (targeted changes)

docs/static-analysis/postfix-2026-11-29/README.md, lines 51–82 (findings comparison)

docs/static-analysis/postfix-2026-11-29/README.md, lines 84–91 (regression tests)

docs/static-analysis/post-71-2026-11-30/README.md, lines 10–20 (post-integration changes)

docs/static-analysis/post-71-2026-11-30/README.md, lines 59–108 (findings comparison)

docs/static-analysis/post-71-2026-11-30/README.md, lines 125–134 (regression tests)

docs/static-analysis/compare_findings.py, lines 1–60 (the finding comparison script)

docs/static-analysis/sanitize_evidence.py, lines 1–73 (the evidence sanitization script)

docs/static-analysis/.gitattributes, lines 1–5 (byte-exact evidence preservation)

Relevant source code (in backend/src/main/java/com/grinnskill/grinnskills/):

exchange/ChatService.java, lines 45–50 (the fields)

exchange/ChatService.java, lines 53–68 (the constructors and ExchangeAccess)

image/ImageProcessor.java, lines 87–99 (the nullable preview and Javadoc)

report/TeamsReportNotifier.java, line 87 (the null check)

image/LocalDiskImageStorage.java, lines 19–20 and 52–60 (the path validation)

exchange/RatingIndexMigration.java, lines 20–46 (the SQL finding)

admin/AdminController.java, lines 27–29 (the later recheck finding)

admin/AdminService.java, lines 38–44 (the later recheck finding)

The last two admin files are only for the December 13 extra analysis, they are not part of my original work in late November.

Verification evidence:

| Metric | Baseline | Post-fix | Post-#71 | Dec 13 recheck |
|---|---|---|---|---|
| Classes | 206 | 206 | 211 | 216 |
| Packages | 19 | 19 | 19 | 20 |
| Findings | 43 | 42 | 39 | 41 |
| Confirmed defects | 1 | 0 | 0 | not fully reclassified |
| False positives | 6 | 6 | 6 | not fully reclassified |
| Intentional findings | 36 | 36 | 33 | not fully reclassified |
| Missing classes | 0 | 0 | 0 | 0 |
| Analysis errors | 0 | 0 | 0 | 0 |

The code versions of the historical analysis are: baseline = 7557c72 plus the uncommitted plugin configuration, post-fix = the same code changes as 0a358c8, post-#71 = 76fe75a, and the December 13 recheck = 24be6b6, performed by Claude Code. I do not say the 39 findings are the result at the current reference commit.

Regression test evidence:

targeted chat tests: 88 out of 88 passed at 0a358c8

full backend tests: 691 out of 691 passed at 0a358c8

post-#71 backend tests: 721 out of 721 passed at 76fe75a (failures 0, errors 0, skipped 0, exit code 0, build success)

post-#71 frontend tests: 506 out of 506 passed at 76fe75a, this is a recorded result only

The first three backend test results were reproduced on December 13 in an isolated environment. The frontend 506 tests in 56 test files are only historical records, I did not run them again. The nine raw evidence files and the nine sanitized evidence files all passed the hash check, and the .gitattributes -text setting stops Git from changing the line endings, so the saved evidence stays byte-exact.

Evidence limitations:

Neither PR received a formal code review.

The original unsanitized evidence stays private.

The historical analysis results apply to specific commits.

The December 13 recheck was performed by Claude Code.

Two new findings remain unclassified.

The exact AI-generated portions are unknown.

Instructor confirmation remains pending.

### Displayed evidence

<div class="evidence-gallery">
<figure class="evidence-figure"><a href="images/daybook/2026-11-30.jpg" target="_blank" rel="noopener"><img src="images/daybook/2026-11-30-sm.jpg" alt="Handwritten notebook page, November 30, 2026" width="960"></a><figcaption>Handwritten notebook page, November 30, 2026 · <a href="#/daybook#entry-2026-11-30-evidence-audit">Daybook entry</a> · <a href="images/daybook/2026-11-30.jpg" target="_blank" rel="noopener">Full size</a></figcaption></figure>
</div>

### Evidence references

- Repository: [`grinnell-csc324-fall-2026/skill-trade`](https://github.com/grinnell-csc324-fall-2026/skill-trade) (private course repository; GitHub links need course-organization access). File links are pinned to commit `24be6b6` (`main`, November 30, 2026). Code is linked, not excerpted; the original unsanitized SpotBugs output is kept private.
- [PR #128](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/128) “feat: add SpotBugs static analysis and verification evidence”; [commit `0a358c8`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/0a358c8)
- [PR #131](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/131) “Record Post-merge SpotBugs Verification After Issue #71”; [commit `efb0da1`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/efb0da1)
- [PR #126](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/126) “Fix #71: Safe account deletion and anonymization” / [Issue #71](https://github.com/grinnell-csc324-fall-2026/skill-trade/issues/71); [commit `76fe75a`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/76fe75a) (code analyzed in the third run)
- [PR #123](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/123) “Refactor #79: Centralize exchange and rating permission checks”; [commit `7310b51`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/7310b51)
- [`backend/pom.xml`, line 30](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/pom.xml#L30); [`backend/pom.xml`, lines 141–157](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/pom.xml#L141-L157)
- [`docs/static-analysis.md`, lines 29–89](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/static-analysis.md#L29-L89); [`docs/static-analysis.md`, lines 91–104](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/static-analysis.md#L91-L104); [`docs/static-analysis.md`, lines 106–138](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/static-analysis.md#L106-L138); [`docs/static-analysis.md`, lines 140–159](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/static-analysis.md#L140-L159); [`docs/static-analysis.md`, lines 161–197](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/static-analysis.md#L161-L197); [`docs/static-analysis.md`, lines 199–218](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/static-analysis.md#L199-L218); [`docs/static-analysis.md`, lines 220–227](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/static-analysis.md#L220-L227)
- [`docs/static-analysis/baseline-2026-11-29/README.md`, lines 32–45](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/static-analysis/baseline-2026-11-29/README.md#L32-L45); [`docs/static-analysis/baseline-2026-11-29/README.md`, lines 60–78](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/static-analysis/baseline-2026-11-29/README.md#L60-L78); [`docs/static-analysis/baseline-2026-11-29/README.md`, lines 80–102](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/static-analysis/baseline-2026-11-29/README.md#L80-L102); [`docs/static-analysis/baseline-2026-11-29/README.md`, lines 104–185](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/static-analysis/baseline-2026-11-29/README.md#L104-L185); [`docs/static-analysis/baseline-2026-11-29/README.md`, lines 187–228](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/static-analysis/baseline-2026-11-29/README.md#L187-L228)
- [`docs/static-analysis/postfix-2026-11-29/README.md`, lines 8–16](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/static-analysis/postfix-2026-11-29/README.md#L8-L16); [`docs/static-analysis/postfix-2026-11-29/README.md`, lines 51–82](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/static-analysis/postfix-2026-11-29/README.md#L51-L82); [`docs/static-analysis/postfix-2026-11-29/README.md`, lines 84–91](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/static-analysis/postfix-2026-11-29/README.md#L84-L91)
- [`docs/static-analysis/post-71-2026-11-30/README.md`, lines 10–20](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/static-analysis/post-71-2026-11-30/README.md#L10-L20); [`docs/static-analysis/post-71-2026-11-30/README.md`, lines 59–108](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/static-analysis/post-71-2026-11-30/README.md#L59-L108); [`docs/static-analysis/post-71-2026-11-30/README.md`, lines 125–134](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/static-analysis/post-71-2026-11-30/README.md#L125-L134)
- [`docs/static-analysis/compare_findings.py`, lines 1–60](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/static-analysis/compare_findings.py#L1-L60); [`docs/static-analysis/sanitize_evidence.py`, lines 1–73](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/static-analysis/sanitize_evidence.py#L1-L73); [`docs/static-analysis/.gitattributes`, lines 1–5](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/docs/static-analysis/.gitattributes#L1-L5)
- [`backend/src/main/java/com/grinnskill/grinnskills/exchange/ChatService.java`, lines 45–50](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/exchange/ChatService.java#L45-L50); [`backend/src/main/java/com/grinnskill/grinnskills/exchange/ChatService.java`, lines 53–68](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/exchange/ChatService.java#L53-L68)
- [`backend/src/main/java/com/grinnskill/grinnskills/image/ImageProcessor.java`, lines 87–99](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/image/ImageProcessor.java#L87-L99); [`backend/src/main/java/com/grinnskill/grinnskills/report/TeamsReportNotifier.java`, line 87](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/report/TeamsReportNotifier.java#L87)
- [`backend/src/main/java/com/grinnskill/grinnskills/image/LocalDiskImageStorage.java`, lines 19–20](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/image/LocalDiskImageStorage.java#L19-L20); [`backend/src/main/java/com/grinnskill/grinnskills/image/LocalDiskImageStorage.java`, lines 52–60](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/image/LocalDiskImageStorage.java#L52-L60)
- [`backend/src/main/java/com/grinnskill/grinnskills/exchange/RatingIndexMigration.java`, lines 20–46](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/exchange/RatingIndexMigration.java#L20-L46)
- [`backend/src/main/java/com/grinnskill/grinnskills/admin/AdminController.java`, lines 27–29](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/admin/AdminController.java#L27-L29); [`backend/src/main/java/com/grinnskill/grinnskills/admin/AdminService.java`, lines 38–44](https://github.com/grinnell-csc324-fall-2026/skill-trade/blob/24be6b640b021360d98ed3fac1a29e7df1123abf/backend/src/main/java/com/grinnskill/grinnskills/admin/AdminService.java#L38-L44) (December 13 recheck only)

## Contribution

My Contribution:

I defined the requirements for the static analysis and verification work, and I identified the need to address gap G4 in the code-quality audit.

I adopted SpotBugs based on Claude's recommendation, and I selected and reviewed the analysis configuration.

I reviewed Claude's initial analysis and finding classification.

I reviewed the removal of the unused ChatService.exchangeRepository field.

I reviewed the Javadoc clarification for notificationPreview.

I reviewed the sanitization and comparison scripts.

I verified the analysis results and the regression test results.

I opened PR #128 and PR #131.

I briefly discussed the work with my teammates, and I self-merged PR #131.

Teammates' Contribution:

Danny was the requested reviewer on PR #128 and he merged that PR, but he did not submit a formal review. He also merged PR #126, and he wrote the RatingIndexMigration, the MatchDocument, the TeamsReportNotifier and the admin code that were analyzed.

Oskar wrote the ImageProcessor and the LocalDiskImageStorage that were analyzed.

There is no evidence that either teammate directly contributed to the SpotBugs configuration or the finding classification, so I do not count their original code as a direct contribution to the static analysis work.

AI Usage:

I set the requirements, and Claude recommended SpotBugs and did the initial finding classification, and I reviewed that classification.

Claude helped with the configuration, the code changes, the scripts, the documentation and the evidence preparation, and I reviewed and verified the result.

The December 13 recheck was performed by Claude Code, not by me.

The commits 0a358c8 and efb0da1 both have a Claude co-author line.

I cannot tell the exact AI-generated portion in each file.

## Mastery

This competency is not in the official Portfolio requirements. It is listed in the Sprint 2 planning slides:

> Verification: use static analysis or formal verification tools to rigorously assert the correctness of a portion of your project

Provisional questions, pending instructor confirmation.

### Q1. What static analysis tool did you use, how did you configure it, and what does it check?

I used SpotBugs, which analyzes the compiled Java bytecode against known bug patterns without running the application, to address the code-quality audit gap in the project. I configured it with max effort, low threshold, production classes only, XML report output, no filters and no suppressions, and the opt-in Maven command ./mvnw -B clean compile spotbugs:spotbugs was used with Claude Code's assistance, so the report is generated but the build is not blocked. SpotBugs can find common problems like null handling, dead code, unread fields, resource management, incorrect comparisons, ignored return values and some SQL construction patterns, but it cannot check the GrinnSkill-specific business logic like authentication, exchange permissions, rating rules or account deletion.

### Q2. How did you investigate and classify the findings, what did you change, and how did you verify the changes?

Claude did the initial classification and I reviewed it, and we grouped the 43 baseline findings into 1 confirmed defect, 0 likely defects, 6 false positives and 36 intentional findings; in an early round 8 findings were reclassified from false positives to intentional design. For the confirmed defect, I reviewed the removal of the unused ChatService.exchangeRepository field but kept the constructor parameter that ExchangeAccess still uses, and for the notificationPreview finding, with Claude Code's assistance, a Javadoc comment was added to explain the nullable return without changing the behavior. Then Claude Code helped re-run the same configuration and I verified the result: the findings went from 43 to 42 (1 removed, 0 new, 42 unchanged) with the 88 targeted chat tests and 691 backend tests all passing, and after the account deletion change the findings went to 39 because 3 intentional findings disappeared, with the 721 backend tests passing and the 506 frontend tests recorded from that commit.

### Q3. What do the results establish, what are the limits of static analysis, and how would you improve the process?

The result at 76fe75a gives evidence of code quality, because the 39 findings contain 0 confirmed defects, 0 high-priority findings, 0 missing classes and 0 analysis errors, but 43 to 39 does not mean I fixed four bugs, it means one targeted maintainability fix plus three intentional findings that disappeared after the account deletion change. Static analysis has clear limits: SpotBugs can have false positives when the framework or reflection is not visible to it, it can have false negatives because it only detects known bug patterns, it cannot prove the app-specific business logic, the test classes are not in scope, FindSecBugs is not installed, and the analysis is opt-in with no PR-time CI or branch protection, and the December 13 recheck already shows 41 findings at 24be6b6 because of two genuinely new, unclassified findings from the injected dependencies in the admin code, plus three re-identified findings due to changed constructor signatures without affecting the total count. So I would improve it by classifying the two new findings, adding a reviewed exclusion policy, running spotbugs:check in the PR-time CI, adding FindSecBugs for the security checks, and adding a MySQL integration test for the migration, because the SQL identifier in RatingIndexMigration comes from the MySQL metadata, not from user input, and the H2 tests do not execute the MySQL-specific path.
