# Did the fix work

<!--prompt-->
Check whether the fix for Tasalio issue {issue_id} shipped and held.

<!--/prompt-->
<!--skill-->
Read-only on Tasalio, except starting the fix check in step 4, unless the person asks for more.
<!--/skill-->
<!--prompt-->
Read-only on Tasalio unless the person asks for more.
<!--/prompt-->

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
investigate again<!--skill--> with the `debug-error` skill<!--/skill-->.

<!--finish-->
