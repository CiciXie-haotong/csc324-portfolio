---
title: "Architecture & decomposition, and my GrinnSkill login design"
date: 2026-09-28
tags: course, architecture, grinnskill, backend
source: Handwritten notebook, transcribed on November 30, 2026
---

**1. Architecture & Decomposition**

Today we discussed how software architecture occurs at different scales, from a single file to a multi-module program and finally to a system containing multiple programs. When decomposing software, we should consider not only what features are needed, but also how components interact, who owns the idea (my handwriting is unclear here; it may say "data"), and which parts are responsible for computation versus external effects.

**GrinnSkill Login Architecture**

I drew two diagrams for the GrinnSkill login in my notebook. They are redrawn below. They show my **early development design** from this day, not the final architecture. Later, development moved from H2 to MySQL (H2 stayed for tests), real email went through Resend, and Danny added Redis-backed login sessions.

![Early GrinnSkill login architecture: React Client → (HTTP/JSON) → AuthController → AuthService. AuthService uses UserRepository and LoginCodeRepository, which both use the H2 Database, and uses EmailSender, implemented by ConsoleEmailSender.](images/login-architecture-2026-09-28.svg)

![Early GrinnSkill login flow: enter Grinnell username → POST /api/auth/request-code → generate 6-digit code → store LoginCode in H2 → ConsoleEmailSender → enter verification code → POST /api/auth/verify-code → valid? No: error. Yes: find/create user → create HttpSession → logged in.](images/login-flow-2026-09-28.svg)

Component notes from my diagram:

- **AuthController** → HTTP requests/responses and sessions
- **AuthService** → login and verification logic
- **UserRepository** → access user data
- **LoginCodeRepository** → store/retrieve temporary verification codes
- **H2 Database** → local development database
- **EmailSender** → abstraction for sending verification codes
- **ConsoleEmailSender** → development implementation of email delivery
