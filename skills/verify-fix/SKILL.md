---
name: verify-fix
description: "Check whether a shipped fix for a Tasalio issue held: whether the release with the fix is out, whether the error came back, and what the fix check says. Use after a deploy, or when asked \"did the fix work\" or \"is this still happening\"."
license: MIT
metadata:
  internal: "true"
---

# Did the fix work

Read-only on Tasalio, except starting the fix check in step 4, unless the person asks for more.

1. `get_issue` with the id or the Tasalio URL: status, last seen, the release it was resolved in,
   and any linked pull request.
2. Find the fix: the linked pull request's merge commit, or ask. `list_releases` for the releases
   since. A release contains the fix when `git merge-base --is-ancestor <fix commit> <release>`
   succeeds; if a release is not a commit here, compare dates.
3. Not shipped yet: say so, and stop.
4. Shipped: `get_alert` with the issue id reads the fix check. If none was started, start one with
   `check_fix` (pass the release that carries the fix when you know it).
5. `list_issue_occurrences`: any occurrence on the fix release or later, and on which environment.

Report one of: it came back (with the release and how often), no recurrence in N sessions, or not
enough evidence yet (and when there will be). Never say "fixed". If it came back, offer to
investigate again with the `debug-error` skill.

## Before you finish

Read your own diff once (`git diff`, and `git status` for new files), then check:

- No key value sits in source, a committed file, a client bundle or this conversation. Secrets live
  only in the build or host environment. You checked one was set without printing it.
- Each side has one Tasalio init, and any init that was there before is unchanged.
- Each `track()` call you added or renamed has its `define_event` in the same change.
- No `catch` you added or touched swallows an error without capturing or rethrowing it.
- A server route, job or worker you added keeps the request's trace and log context, as the guide
  describes.
- Test routes, thrown test errors and markers you added are gone, or you said why one stays.
- You changed nothing in Tasalio (issue status, settings, alerts, monitors) beyond what this flow
  says to and the person asked for.

Say in one line what you checked. If you changed no code, say that instead.
