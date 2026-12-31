---
name: uptime-heartbeats
description: "Set up Tasalio uptime checks and heartbeats for an app: a check on each public health URL, a heartbeat for each scheduled job the person names, checked in by handle from the SDK's scheduler hook or the CLI, with one run proved to arrive. Use when asked for uptime monitoring, a health check, cron or scheduled job monitoring, heartbeats, a maintenance window or a public status page."
license: MIT
---

# Uptime checks and heartbeats

An uptime check asks a public address whether the app answers. A heartbeat waits for a scheduled
job to report in, and is down when a run fails, is late or never finishes.

No codebase open (a chat, a phone)? Uptime checks need none: do steps 1 and 2. Wiring a job needs a
coding agent in its repository.

## 1. Look and ask

Change nothing yet.

- `list_monitors` for the project: what is watched already. Never add a second monitor for the
  same address or job.
- Find what could be watched: a public health URL (`/health`, `/up`, `/api/health`) and every
  scheduled job (the framework's scheduler, crontab lines, CI schedules, workers that never end).
- The install guide, a file of this plugin: `../setup/references/install.md` from this skill's
  folder. Read it there, even where a Tasalio tool offers one. "Scheduled jobs" in step 7 names the
  scheduler hook for this stack and the calls for the rest. `search_docs` answers what it leaves open.

Show a short table (what, its schedule and timezone, how it would check in) and ask which to
watch. Say that step 4 makes one test heartbeat and deletes it. Skip the wait only when the person
already named the address and the jobs.

## 2. Uptime checks

`create_monitor` with kind `http` and the URL as `target` for each address the person named; kind
`tcp` with `host:port` for a port. Tasalio never requests a private address; where a firewall
guards the route, `search_docs` with "uptime user agent" has what to allow.

## 3. Heartbeats

Only the jobs the person named check in. Each has a handle, its name in Tasalio (`nightly-sync`).
Wire each one where it is scheduled, in the repository, the first way that fits:

- **A scheduler hook**, where the guide has one for this scheduler. It sends the job's own schedule
  and timezone, so the first run creates the heartbeat. It checks in only the jobs given a handle:
  give one to each named job and leave the others as they are.
- **The SDK's wrapper or check-in call** around any other job, with the schedule passed as the
  guide shows.
- **A job with no SDK** (a crontab line, a shell script): the command-line tool's `heartbeat` around
  the command, as the guide shows, with the line's own schedule as `--schedule "<cron>"`.
  In a repository with a `package.json`, the tool has to be in its dependencies: ask the person to
  add it, and never add it yourself.
- **A job that can hold no key**: `create_monitor` with kind `heartbeat`, `schedule`, `timezone`
  and `graceMinutes`; the job requests the ping URL the answer gives, read from its environment.
  That URL is a secret.

A check-in by handle needs the project's secret key where the job runs: `get_project_keys` says
how to get one. It goes in the job's environment, never in source, a crontab or your reply. A key
the person sets later is no reason to leave a job unwired.

Each environment keeps its own state under one handle: staging going quiet never fails
production, and an alert names the environment. Development and test send nothing, and must not:
a laptop's run under a real handle leaves a state that goes late and alerts.

## 4. Prove a run arrives

- Make a marker handle: `tasalio-check-` and eight random lowercase letters or digits.
- Add a temporary job that does nothing, wired the way you wired the real ones (the same hook,
  wrapper or CLI line), with the marker as its handle. Never run a real job as the test: it does
  its real work.
- Run it once the way the scheduler runs jobs, with check-ins switched on for that one run by the
  variable the guide names.
- Poll `list_monitors` every 15 seconds, for up to 2 minutes, until the marker heartbeat is
  listed. Then `get_heartbeat_runs` with its `monitorId`: quote back the run's result, duration,
  environment and release.
- Nothing after 2 minutes: the secret key is missing where the job runs, check-ins are off in
  this environment, or the job never ended. The SDK's debug option logs each check-in. Fix and
  run again; after three tries, stop and show the person what you saw.
- `delete_monitor` the marker heartbeat and remove the temporary job.

For an uptime check, `get_monitor` once its first check has run: up, or down and why.

Never say a run arrived or a check passed unless a tool showed it.

## 5. Offer a status page

When `save_status_page` is among the tools, offer a public page that shows whether the product is up.
Skip this step when the person named all they want, unless they asked for a page.

- `get_status_page` first: there may be one already, with texts the team wrote.
- Propose the address (`slug`), the title, and each monitor to show with a name customers know. Leave
  out internal jobs and hosts. Say that anyone can open a published page.
- Save after a yes, with `published` true only if the yes covers publishing. Give the link back.
- A domain of their own needs a DNS record: a person sets it on the page's settings in Tasalio.

## 6. Hand over

One line per monitor: what it watches, its schedule, how it checks in, its link. Then each
variable and where it goes in production. A heartbeat made from code appears with its first run
there: say when that is, and that `get_heartbeat_runs` with `environment` "production" shows it.

Planned downtime: `schedule_maintenance` with the window and `monitorIds`, only when the person
asks and with text they approved. `update_monitor` with `paused` silences one monitor.

## Before you finish

Read your own diff once (`git diff`, and `git status` for new files), then check:

- No secret key sits in source, a committed file or a client bundle, and you repeated none in a reply.
  Secrets live only in the build or host environment. You checked one was set without printing it.
- Each side has one Tasalio init, and any init that was there before is unchanged.
- Each `track()` call you added or renamed has its `define_event` in the same change.
- No `catch` you added or touched swallows an error without capturing or rethrowing it.
- A server route, job or worker you added keeps the request's trace and log context, as the guide
  describes.
- Test routes, thrown test errors and markers you added are gone, or you said why one stays.
- You changed nothing in Tasalio (issue status, settings, alerts, monitors) beyond what this flow
  says to and the person asked for.

Say in one line what you checked. If you changed no code, say that instead.
