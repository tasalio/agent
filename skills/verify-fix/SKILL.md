---
name: verify-fix
description: "Check whether a shipped fix for a Tasalio issue held: whether the release with the fix is out and whether the error came back. Resolves the issue in that release and starts the fix check. Use after a deploy, or when asked \"did the fix work\" or \"is this still happening\"."
license: MIT
metadata:
  internal: "true"
---

# Did the fix work

It changes one issue in Tasalio: step 5 resolves it in the release that has the fix and starts the
fix check. Nothing else, unless the person asks.

No Tasalio tool answers, or one asks for sign-in? If the only one is `authenticate`, call it and give
the person the link; otherwise `/mcp` in Claude Code, or Connect on the plugin's page in a chat.
Signing in also makes an account. Never ask for a key to paste.

1. `get_issue` with the id or the Tasalio URL: status, last seen, the release it was resolved in,
   and any linked pull request.
2. Find the fix: the linked pull request's merge commit, or ask. `list_releases` for the releases
   since. A release contains the fix when `git merge-base --is-ancestor <fix commit> <release>`
   succeeds; if a release is not a commit here, compare dates.
3. Not shipped yet: say so, and stop.
4. Shipped: `list_issue_occurrences`. Any on the fix release or later means it came back: change
   nothing and report it, with the release and the environment.
5. None so far: `get_alert` with the issue id reads its latest fix check. One for this release, or
   still running: report what it says. Otherwise `update_issue` with status `resolved` and
   `resolvedInRelease` set to the release that has the fix, then `check_fix` with that release and the
   environment, usually `production`. The check watches that release and later ones; the issue itself
   reopens when the error comes back in a newer release. When this connection may only read, say so:
   connecting Tasalio again with changes allowed lets you do it.

Report one of: it came back (with the release and how often), no recurrence in N sessions, or not
enough evidence yet (and when there will be). Never say "fixed". If it came back, offer to
investigate again with the `debug-error` skill.
