---
title: "Bash and development tools"
date: 2026-09-02
tags: course, bash, tools
source: Handwritten notebook, transcribed on November 30, 2026
---

**Goal:** write a bash script: `find-name <text> <dir/subdir>` — prints a list of all files that contain `<text>` to stdout.

Today we practiced using Bash and Unix commands by trying to write a script that finds files containing a given text. My group first created several .txt files, with two containing "apple" and one without it. Before Professor Osera showed us the solution, we searched for how to read files and directories in Bash and experimented with for loops, `cat`, and `grep`. At first, we were only able to successfully use a for loop to print all the filenames in the directory.

Later, we learned that `grep -l` can directly print the names of files containing the target text, and that `grep -rl` can recursively search through directories and subdirectories. We also briefly looked at commands such as `find` and discussed some Bash syntax, including brackets in if statements.

One idea I liked from today was that "development tools are onions" — our understanding of them develops in layers. We also discussed a developer tool checklist, including being comfortable with a Unix terminal, having a primary IDE, remote access tools, and Git skills.

We now formed our groups and completed some group contract rules. My partners: Oskar, Danny.
