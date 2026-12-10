---
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash, TodoWrite]
---

Watch https://shop.example.com/health, and tell me when the nightly export in deploy/crontab stops running. Tasalio project "shop". Those two are all I want watched, so go ahead without asking. This machine is offline, so don't run anything: I put the key on the worker and install the crontab when I deploy.
