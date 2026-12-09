# Proving it works

The bar: an error thrown by the real app, through its own init, seen in Tasalio and quoted back.
A standalone script proves the key works, not that the app reports.

## The marker

Make one marker per run: `tasalio-check-` and eight random lowercase letters or digits. Put it in
the error message and in one property of the test event, so you find your own data and not someone
else's.

## The trigger

Add the smallest temporary trigger the stack allows (`frameworks.md`, last column):

- A server route or command that throws `Error("<marker>")` (or the language's equivalent).
- For browser code, a button or a query flag that throws on click or load, plus one tracked action.

Run the app the way the team runs it in development. Hit the server trigger with `curl`. For the
browser, use a browser tool if you have one; otherwise ask the person to open the page once and
say when they have.

## Polling

1. Every 15 seconds, for up to 2 minutes: `list_issues` with the project and the marker as the
   search.
2. When it shows up: `get_issue`. Quote back in two or three lines: the title, the in-app file and
   line it threw in, the release and the environment, and the steps before it if any.
3. Browser code that ships minified: if the frames are not the original files, say so and offer
   the `tasalio-releases-sourcemaps` flow.
4. Then `get_setup_status`. Work down it until events, identified users and errors are ok and the
   tracking plan check has no missing required property.
5. Nothing after 2 minutes: `get_setup_status` names the gap (no data, wrong key, wrong host, a
   filter dropped it). Fix and try again; after three tries, stop and show the person what you saw.

## Cleanup

Remove the trigger and the marker before the handover. Leave the test issue in Tasalio; the person
can resolve it.

Never say data arrived unless a tool showed it.
