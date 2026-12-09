# Readable stack traces

<!--prompt-->
Set up releases and source maps for this app, for the Tasalio project {project}.

<!--/prompt-->
Two things make a browser stack trace point at the original code: every error carries the release
it was built from, and that build's source maps are uploaded under the same release.

## 1. See where it stands

- `get_setup_status` for the project: its release and source-map checks.
- `get_install_guide` for the project: its source-map part names the bundler plugin, the key and
  the variables. Follow it; nothing here replaces it.
- Find the bundler (Vite, webpack, Rollup, rspack, esbuild, or the framework's own) and where the
  build runs (the host, CI, or both).

Only browser code that ships minified needs source maps. A server app needs only the release.

## 2. One release, everywhere

The release is the git commit SHA of the build. The SDK and the upload must report the same
value; most hosts expose it as a variable the guide names. Never hand-type a version.

## 3. Upload on each build

- Add the bundler plugin the guide names. It uploads when its key is set and does nothing when it
  is not, so local builds keep working.
- The upload key is a secret for the build environment only: never in source, the bundle or a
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
