## Tasalio conventions

These are Tasalio's recommendations. Follow them for everything you add. Where the codebase already
does something else, keep what ships, define it as it is, and tell the person what differs; don't
rename a live event without being asked (see "Changing an event").

### Event names

| Rule | Do | Don't |
|---|---|---|
| `snake_case`: lowercase letters, digits and underscores, starting with a letter, at most 50 characters | `signed_up` | `Signed Up`, `signedUp`, `signed-up` |
| Object first, then the action, in the past tense | `project_created`, `report_exported`, `subscription_started` | `create_project`, `export`, `new_subscription` |
| A name is fixed text. Anything that varies is a property | `button_clicked` with `button: "upgrade"` | `upgrade_button_clicked`, `clicked_button_42` |
| One name for one meaning, on every side of the app | `signed_up` from the browser and the server | `signup` in one, `signed_up` in the other |
| No prefix for the app, the platform or the environment | `order_paid` | `web_order_paid`, `prod_order_paid` |
| `$` names belong to the SDKs (`$pageview`, `$autocapture`) | | sending your own `$` event |

Three to six events to start with: sign-up, the activation moment, the action that means the
product delivered value, the paid action. Add one when someone has a question it answers.

### Properties

- Keys are `snake_case` too, and flat: `plan`, `seat_count`, `invoice_id`. No nested objects.
- Use the same key for the same thing on every event (`plan` everywhere, not `plan` and `tier`).
- Types stay put: a number is always a number, a boolean is `true`/`false` (not `"yes"`), an id is a
  string, a time is ISO 8601.
- Money and durations are numbers with a `unit` in the definition (`"USD"`, `"ms"`), never a
  formatted string like `"$49.00"`.
- Never a secret or something a user typed: no passwords, tokens, card numbers, request bodies,
  free text. No email unless the app already shows it to other users.

### Descriptions

One sentence, at most 100 characters, saying what happened and when it fires.
`define_event` refuses a longer one.

| Do | Don't |
|---|---|
| `Checkout succeeded and the payment was captured. One per order.` | `This event is tracked whenever a user of the application completes the checkout flow, which…` |
| `plan`: `The plan picked at sign-up: free, pro or team.` | `The plan` |

Every definition also carries `code_location` (`src/checkout/pay.ts:88`), a `role` where one fits
(`signup`, `activation`, `conversion`, `revenue`), and for each property
its `type`, `required: true` when every send carries it, and an invented `example`.

### Changing an event

- **Adding a property** is always safe. Define it in the same step.
- **A name never changes its meaning.** When the meaning changes (it now fires on payment, not on
  click), send a new name that says the difference (`checkout_completed` → `order_paid`). Never
  `_v2`, never a `version` property.
- **Renaming is a new event.** History stays under the old name. Send both for one release if the
  team's boards read the old one, then remove the old call and end the old definition's description
  with `Replaced by order_paid on 2026-09-18.`
- **Removing a call?** Say so in the definition the same way (`Removed on <date>.`), so
  `get_setup_status` reporting it as never seen is understood.

### Releases and environments

- `release` is the **git SHA of the build**, read from the host's variable, identical in the
  browser bundle, the server and the source-map upload. Never a hand-edited string, never `dev` or
  `latest`. It is what ties an error to a deploy and lets a fix be checked. A mobile app's release
  is `<version>+<build number>`, which its SDK sends by itself.
- `environment` is `production`, `staging` or `development`, nothing else. An SDK that is told
  nothing sends `production`, so set `TASALIO_ENVIRONMENT` (in a browser, the `environment`
  option) wherever that is wrong.
- One Tasalio project per product, not per environment. The same keys are used everywhere and
  `environment` tells the data apart.

### Users and sessions

- `identify(userId, traits)` right after sign-in, after sign-up, and when a signed-in session is
  restored on page load. `reset()` on sign-out.
- `userId` is the app's own stable id (the database id), as a string. Never an email, never a
  value that changes.
- Traits are few and non-secret: `plan`, `role`, `created_at`.
- **The browser visit reaches the server by itself.** The browser SDK sends `traceparent` and
  `baggage` (the device and session, never the user id) on requests to the page's own origin, and
  writes the `tsl_did` and `tsl_ses` cookies for full page loads. Every server SDK's middleware
  reads them; where a request is handled without one, call `scopeFromRequest()` at its start. An
  API on another origin goes in the client's `tracePropagationTargets` and must allow those two
  headers in its CORS configuration. Never list a third party's host.
- On the server, identify inside the request's scope, never globally: a global user leaks onto every
  other request.

### Where the calls live

- One setup per side, started once, configured only from environment variables: the framework's
  own file where the package names one, else a setup file (`src/lib/tasalio.ts`).
- Track where the thing **happened**, not where it was asked for: `order_paid` from the server's
  payment handler, not from the button's click handler.
- Event names are string literals at the call, so a search for the name finds the call.
