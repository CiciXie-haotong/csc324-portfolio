---
title: Verification (Advanced) — Static Analysis with SpotBugs
summary: I ran SpotBugs at maximum effort on the whole backend, classified all 43 findings, fixed the one real defect, and re-checked the results after later changes.
status: Ready for Review
order: 50
---

## Overview

The official requirement (Sprint 2 planning slides) is:

> *Verification: use static analysis or formal verification tools to rigorously assert the correctness of a portion of your project.*

I used **SpotBugs**, a static analysis tool for Java, on the GrinnSkill backend. I configured it to be as strict as possible:

- effort **Max**, threshold **Low** (report even low-priority findings);
- no exclude filters;
- no `@SuppressFBWarnings` annotations anywhere.

I ran it three times. I classified **every** finding as one of: confirmed defect, false positive, or intentional design. I fixed the one confirmed defect, and I compared the findings between runs one by one.

**Status: Ready for Review.**

## Process

### Setup

I added the `spotbugs-maven-plugin` (version 4.10.5.0) to `backend/pom.xml` in PR [#128](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/128). It is **opt-in**: it is not bound to a Maven build phase, so it never fails a normal build, and it does not run in CI. To run it, use:

`./mvnw -B clean compile spotbugs:spotbugs`

### The three runs

| Run | Date | Classes analyzed | Findings | What changed before this run |
| --- | --- | ---: | ---: | --- |
| Baseline | Nov 29 | 206 | **43** | — |
| After my fix | Nov 29 | 206 | **42** | I fixed the one confirmed defect |
| After account deletion (#71) | Nov 30 | **211** | **39** | My account-deletion PR #126 rewrote `AccountService` and added 5 classes |

All three runs reported **0 missing classes** and **0 analysis errors**.

**Important:** 43 → 39 does **not** mean four bugs were fixed.

- **43 → 42:** one real defect fixed on purpose (below).
- **42 → 39:** three findings disappeared as a **side effect** of the account-deletion rewrite. They were "intentional design" findings about injected services in `AccountService`. The new code no longer has those fields, so SpotBugs stopped reporting them. I did not change that code because of SpotBugs.

### Classification of the 43 baseline findings

| Classification | Count | Examples |
| --- | ---: | --- |
| Confirmed defect | **1** | `ChatService` kept an `exchangeRepository` field that was never read (unread field). |
| False positive | **6** | Five "unread fields" in `MatchDocument` that Spring Data reads through reflection. A possible null in `LocalDiskImageStorage` that cannot happen after path normalization. |
| Intentional design / accepted | **36** | Spring-injected services stored in fields, and records/DTOs/entities that expose mutable objects. Also constructors that throw, one switch without a default, one method that returns null on purpose, and one SQL string in a migration that is built only from constants. |
| Suppressed | **0** | — |

After the account-deletion change, the remaining **39** findings are: 0 confirmed defects, 6 false positives, and 33 intentional design.

### The fix

The confirmed defect was a dead field in `ChatService`. I removed the field and its assignment (two lines) in commit [`0a358c8`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/0a358c8). The behavior did not change, so I did not add a new test. The full backend suite still passed after the change.

## My Contributions

All SpotBugs work is mine:

- the plugin configuration;
- the three runs;
- the classification of all 43 findings;
- the fix;
- two small Python scripts: one compares findings between runs by their SpotBugs instance hash, and one removes local file paths and my username from the reports before they are committed;
- the documentation in `docs/static-analysis.md`.

PR #128 was merged by Danny. PR #131 (the re-run after #71) was merged by me without a review.

## Evidence

| What | Link |
| --- | --- |
| Plugin configuration, fix, documentation, baseline + after-fix reports | [PR #128](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/128), commit [`0a358c8`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/0a358c8) |
| Re-run after account deletion (documents and reports only, no code change) | [PR #131](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/131), commit [`efb0da1`](https://github.com/grinnell-csc324-fall-2026/skill-trade/commit/efb0da1) |
| Account-deletion rewrite that removed 3 findings as a side effect | [PR #126](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/126) |
| Full explanation and classification table | `docs/static-analysis.md` and `docs/static-analysis/` in the repository |

I checked these counts again on November 30 by reading the XML reports directly. Both the committed (cleaned) reports and my local original reports give **43, 42, 39** findings and **206, 206, 211** classes. One comparison file in the repository still labels the three side-effect removals as "FIXED". The main document correctly calls them a side effect, and I plan to correct the file.

> 🔒 Links to `grinnell-csc324-fall-2026/skill-trade` point to a **private course repository**. They need access to the course GitHub organization.

### Limitations

- SpotBugs is **pattern-based static analysis, not formal verification**. It is not a proof. "No findings" does not mean "no bugs".
- It cannot check GrinnSkill's own rules, like "only participants can read a chat" or "you can only rate a completed exchange". Those rules are checked by my tests (see [Testing strategies](#/competencies/verification/testing-strategies)). The two tools complement each other: SpotBugs looks for general Java mistakes in all 211 classes, and the tests check app-specific behavior.
- Only one real defect was found, and it was low-severity (a dead field).
- SpotBugs is not run automatically. It is not in CI or Jenkins and does not fail builds. Running it in CI would first need an exclude filter for the 39 accepted findings.
- All runs were done on one machine (Windows 11, Java 25) on November 29–30.

### Daybook entries

- [Nov 29: SpotBugs setup, classification, and re-run](#/daybook#entry-2026-11-29-static-analysis-and-linting)
- [Nov 30: re-checking the SpotBugs results](#/daybook#entry-2026-11-30-evidence-audit)

## Reflection

The most useful part was not the one fix. It was having to explain every finding. For each one I had to decide whether it was a real problem, a tool mistake, or a deliberate choice, and write down why. I also learned to be careful with numbers. Without comparing findings one by one, it would be easy to say "4 bugs fixed", which is not true.

## Lessons Learned

- Static analysis and tests answer different questions. I need both.
- Re-running the tool after other changes helps catch new findings and keeps the record accurate.
- Remove private local paths before committing tool output.

## AI Use

While working on GrinnSkill, I used Claude (through Claude Code) as a programming assistant. 31 of my 51 GrinnSkill commits include a `Co-Authored-By: Claude` line. I also used Claude Code to collect evidence from my GitHub records and draft this page, and I reviewed and modified it. The SpotBugs commits (`0a358c8`, `efb0da1`) include the co-author line; Claude helped with the scripts and documentation. The counts on this page come from the actual SpotBugs XML reports.
