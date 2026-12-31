---
name: releases-sourcemaps
description: "Make Tasalio stack traces point at the original source: the release set to the git commit everywhere, source maps uploaded on each build with the secret kept out of the bundle, and one frame checked. Use for minified or unreadable stack traces, source maps, or setting up releases."
license: MIT
---

# Readable stack traces

Two things make a stack trace point at the original code: every error carries the release it was
built from, and that build's source maps are uploaded under the same release.

No codebase open (a chat, a phone)? Do step 1, say what is missing and where it goes, and that adding
it needs a coding agent in the repository.

## 1. See where it stands

- For an unreadable trace, `explain_sourcemaps` on that issue names what is missing for each file: the
  release, the map, or a path that matches no upload. Fix that and nothing else.
- `get_setup_status` for the project: its release and source-map checks.
- The install guide, a file of this plugin: `../setup/references/install.md` from this skill's
  folder. Read it there, even where a Tasalio tool offers one. "Source maps" in step 4 names the
  bundler plugin, "Environment variables" the key and the release.
- Find the bundler (Vite, webpack, Rollup, rspack, esbuild, or the framework's own) and where the
  build runs (the host, CI, or both).

Browser and React Native code that ships minified needs source maps. A Flutter build that splits its
debug info needs its symbol files uploaded instead. A server app needs only the release.

## 2. One release, everywhere

The release is the git commit SHA of the build, or the version and build number of a mobile app. The SDK and the upload must report the same
value; most hosts expose it as a variable the guide names. Never hand-type a version.

## 3. Upload on each build

- Add the bundler plugin the guide names. It uploads when its key is set and does nothing when it
  is not, so local builds keep working.
  It comes from the command-line package, which the person installs from its page in the guide's
  table: never add it to the dependencies yourself.
- The CLI key is a secret for the build environment only: never in source, the bundle or a
  committed file. If the guide says a person creates it, say where in the handover and stop there.
- Check the key is set in a build environment without printing it:
  `[ -n "$NAME" ] && echo set || echo missing`.
- Add it to CI with the host's secret command (`gh secret set NAME` on GitHub Actions) and pass it
  to the build step only.

## 4. Check one frame

Build with the key set, run the built app, throw one error from it, and call `get_issue`: the top
in-app frame must name the original file and line. If the command-line tool the guide names can
resolve a frame locally, use it to check a built file before deploying.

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
