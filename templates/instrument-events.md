# Track a feature

<!--prompt-->
Add product analytics events to this app for: {feature}. Tasalio project {project}.

<!--/prompt-->
A few well-named events, each defined in Tasalio's tracking plan as it is added, beat many vague
ones.

No codebase open (a chat, a phone)? Do steps 1 and 2, and say that adding the events needs a coding
agent in the repository.

## 1. Read what exists

<!--full-->
- `get_install_guide` with `section: "conventions"`: naming, properties, identity, how an event
  changes. It is the rule.
<!--/full-->
<!--lean-->
- `references/conventions.md`: naming, properties, identity, how an event changes. It is the rule.
<!--/lean-->
- `get_schema` for the project: the events already sent, their roles and descriptions, and the
  team's notes.
- The app's Tasalio setup file. If there is none, set Tasalio up first<!--skill--> (the `setup`
  skill)<!--/skill-->.

## 2. Propose a plan

Three to six events unless the person named them. For each: the name (snake_case, object then
past-tense action: `signed_up`, `project_created`, `report_exported`), when it fires, its
properties (flat, small, never secret, never free text a user typed), and its role where one fits
(signup, activation, conversion, revenue).

Reuse an existing event when it means the same thing. Never rename a live event: a new meaning is
a new name.

Show the plan as a short table and wait for a yes, unless the person already named the events.

## 3. Add each event and define it in the same step

For each event:

1. Add the `track()` call through the app's existing Tasalio setup, at the point the thing has
   happened (after the save succeeds, not on the button click). Server-side when the server is the
   one that knows.
2. Call `define_event` at once, always with a one-sentence `description`; then the role,
   `code_location` (file and line), and each property with its type, `required` where every send has it, and an invented
   example.
3. A property that means the same on every event (`plan`, `team_size`) is defined once, with
   `define_property` and no event.

## 4. Check it

Run the flow so each event sends, then `get_setup_status` for the project. Its tracking plan check
reports defined events that never arrived and sends missing a required property. Fix and send
again until it is clean.

When the events make a funnel, `query_funnel` shows it, and `list_dropoff_replays` the recordings
of the people who left at a step.

End with a table: event, where it fires, properties, and whether it arrived.

<!--finish-->
