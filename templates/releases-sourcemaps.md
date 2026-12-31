# Readable stack traces

<!--prompt-->
Set up releases and source maps for this app, for the Tasalio project {project}.

<!--/prompt-->
Two things make a stack trace point at the original code: every error carries the release it was
built from, and that build's source maps are uploaded under the same release.

No codebase open (a chat, a phone)? Do step 1, say what is missing and where it goes, and that adding
it needs a coding agent in the repository.

## 1. See where it stands

- For an unreadable trace, `explain_sourcemaps` on that issue names what is missing for each file: the
  release, the map, or a path that matches no upload. Fix that and nothing else.
- `get_setup_status` for the project: its release and source-map checks.
<!--full-->
- `get_install_guide` for the project: its source-map part names the bundler plugin, the key and
  the variables. Follow it; nothing here replaces it.
<!--/full-->
<!--lean-->
- The install guide, a file of this plugin: `../setup/references/install.md` from this skill's
  folder. Read it there, even where a Tasalio tool offers one. "Source maps" in step 4 names the
  bundler plugin, "Environment variables" the key and the release.
<!--/lean-->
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
<!--lean-->
  It comes from the command-line package, which the person installs from its page in the guide's
  table: never add it to the dependencies yourself.
<!--/lean-->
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

<!--finish-->
