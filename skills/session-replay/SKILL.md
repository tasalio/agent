---
name: session-replay
description: "Add Tasalio session replay to a website with privacy agreed first: what to record, which pages and elements never to record, the project's recording settings, and the first recording checked. Use when asked for session replay, recordings, or to see what users did before an error."
license: MIT
metadata:
  internal: "true"
---

# Set up session replay

A recording shows what a person did and saw. Agree what may be recorded before you add anything.

## 1. Ask first

Before changing anything, ask:

- whether to record every session, a share of them, or only sessions that hit an error or a named
  event;
- which pages must never be recorded (checkout, account, health or admin pages);
- which elements must never be seen (payment, health, account or other personal details).

Say that inputs are masked by default.

## 2. Follow the guide

Call `get_install_guide` with `section: "replay"` and follow it: the replay integration beside the
existing browser init, and the classes that block or mask an element. Put the blocking class on
every element the person named.

Then `update_project_settings` with `replay`: enabled, and what the person chose (the sample rate,
where 0 records only sessions with an error or a trigger event; the excluded pages; the trigger
events; text masking if they asked for it).

## 3. Check

Run the site, click and type for more than five seconds, then `get_setup_status` until its session
replay check says recordings arrive. Open one with `get_replay` and confirm the blocked elements
are not in it.

End with what you installed, the settings and why, what is blocked or masked, and the link to the
recordings.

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
