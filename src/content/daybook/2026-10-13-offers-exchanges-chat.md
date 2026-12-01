---
title: "Offers, exchanges, and chat"
date: 2026-10-13
tags: grinnskill, backend, frontend
source: Compiled on November 30, 2026 from PRs #56, #57, and #58
---

I built the backend for offers and exchanges ([#56](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/56)), the exchange chat ([#57](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/57)), and then the frontend for both ([#58](https://github.com/grinnell-csc324-fall-2026/skill-trade/pull/58)).

How an exchange works:

- an offer starts as PENDING
- the post owner can accept it (this creates an ACTIVE exchange) or decline it, and the sender can withdraw it
- an exchange ends only when both people agree to Complete or Cancel
- only COMPLETED exchanges can be rated later

Two people can click at the same time, so I used row locks and unique keys, and conflicting actions return 409. People who are not in the exchange get 404, so they can't tell that it exists. Each chat belongs to one exchange. New messages are loaded by polling with `?after=`, and the chat becomes read-only after the exchange ends.

With these three PRs, a user could go from a post to an offer, an exchange, and a chat.
