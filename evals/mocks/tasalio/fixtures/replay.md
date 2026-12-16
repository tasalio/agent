## 11. Session replay

A recording of what a visitor saw and did: the page rebuilt from its DOM and the changes to it,
never video. It is the browser SDK's `replay()` integration, opt-in. **Ask the person before you
turn it on**, and say what it records: page text is shown by default, inputs are masked, passwords
always.

```js
import { init } from '@tasalio/browser';
import { replay } from '@tasalio/browser/replay';

init({ key, integrations: [replay()] });
```

The script tag takes `data-replay` instead. A framework package brings its own: `replay` from
`@tasalio/nextjs/replay`, `@tasalio/sveltekit/replay`, `@tasalio/react-router/replay` or
`@tasalio/tanstack-start/replay`, in the `integrations` of that package's browser `init`; in Nuxt,
`replay: true` in `runtimeConfig.public.tasalio`; in Astro, `tasalio({ replay: true })` in
`astro.config`. Browsers only: React Native and Flutter do not record.

- Keep `replay()` bare. What it records is the project's settings, which it reads on each page
  load: set them with `update_project_settings` (`replay`), and a person can change them in the project's settings
  without a deploy. An option passed to `replay()` in code wins over the setting, so pass one only
  when the person asks for it to be fixed in code.
- By default every session is recorded, and a session that hits an error also sends the 60 seconds
  before it, across page loads in the same tab. `update_project_settings` with `replay: {sampleRate: 0.1}` records a
  tenth; `sampleRate: 0` records only sessions with an error or one of the `triggerEvents` (event
  names, such as `checkout_started`); `onErrorSampleRate: 0` stops recording on errors.
- `excludedPages` (paths, `*` as a wildcard) are never recorded; recording resumes on the next page.
  `maskAllText: true` masks every word.
- Nothing is recorded under `persistence: 'memory'`, with `cookielessMode: 'always'`, while
  consent is pending, or after `optOut()`.
- Mark what must never be seen in the code itself: `class="tsl-block"` hides an element (a payment
  form, a medical or financial screen, anything with personal data), `tsl-mask` masks its text.
  Inputs are always masked.
- Rage clicks and dead clicks are counted in each recording.
- A recording links from the issue it happened in: `get_issue` gives the link when one is stored,
  and `get_setup_status` says whether recordings are arriving.
- `update_project_settings` with `replay: {enabled: false}` refuses recordings for the project, as the switch in its
  settings does; the SDK then stops.
