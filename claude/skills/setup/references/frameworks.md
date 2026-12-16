# Finding the stack

Detection and verification only. The install guide (`get_install_guide`) says what to install and
where; never take code from here or from memory.

Check in this order and stop at the first match per side. A repo can need several sides (a browser
front end, a mobile app and a server), and a monorepo needs one pass per app: read the workspace file
(`pnpm-workspace.yaml`, `package.json` `workspaces`, `turbo.json`, `nx.json`, a `go.work`, a Cargo
workspace) and ask which apps to set up when there is more than one.

Package manager: `packageManager` in `package.json` first, then the lockfile (`pnpm-lock.yaml`,
`yarn.lock`, `bun.lock`/`bun.lockb`, `package-lock.json`). Use that one; never mix.

## JavaScript and TypeScript

| Stack | Signals | Notes | Verify through |
|---|---|---|---|
| Next.js | `next` in dependencies, `next.config.*` | App Router when `app/` (or `src/app/`) has `layout.*`; Pages Router when `pages/_app.*`. Both can exist: the App Router wins for new code. Browser and server are both in play | A route handler or server action that throws, and a client component button that throws |
| TanStack Start | `@tanstack/react-start` or `@tanstack/solid-start` in dependencies | Server functions and the client share one app | A server function that throws, and a route component that throws |
| Nuxt | `nuxt`, `nuxt.config.*` | Browser and Nitro server | A `server/api` route that throws |
| SvelteKit | `@sveltejs/kit`, `svelte.config.*` | Browser and server hooks | A `+server.ts` endpoint that throws |
| Astro | `astro`, `astro.config.*` | Mostly static: browser side, plus server endpoints only with an adapter | A page script that throws |
| React Router / Remix | `react-router` with `@react-router/dev`, or `@remix-run/*` | Framework mode has a server; library mode is a browser app | A loader that throws |
| Vite app | `vite` and a front-end library, no meta-framework above | Browser only | A button that throws |
| Plain pages | HTML files and no bundler | Browser only; the guide has a script tag | A page that throws on load |
| Node server | `express`, `fastify`, `@nestjs/core`, `hono`, `koa` | Server only | A route that throws |
| Workers and edge | `wrangler.toml`/`wrangler.jsonc`, or an edge runtime export | Short-lived: data must flush before the response ends | A request that throws |
| Script, CLI or job | A `bin` entry, a queue consumer, a cron entry | Must flush before exit | A run that throws |

## Mobile

| Stack | Signals | Notes | Verify through |
|---|---|---|---|
| Flutter | `flutter:` with `sdk: flutter` in `pubspec.yaml` | One app for iOS, Android and the rest; the release is the version and build number | A button that throws, run in debug on a simulator |
| Expo | `expo` in dependencies, `app.json` or `app.config.*` | Checked before React Native: Expo apps have both | A button that throws, in a development build |
| React Native | `react-native` in dependencies, `ios/` and `android/` folders | Hermes stack traces need the bundle's source map uploaded | A button that throws |

## PHP

| Stack | Signals | Notes | Verify through |
|---|---|---|---|
| Laravel | `laravel/framework` in `composer.json`, an `artisan` file | Queues and the scheduler count as their own sides when present | A route in `routes/web.php` that throws, hit with `php artisan serve` running |
| Symfony | `symfony/framework-bundle`, `bin/console` | Messenger workers count as their own side when present | A controller route that throws, with `symfony serve` or `php -S` on `public/` |
| WordPress | `wp-config.php`, `wp-content/` | A plugin or `mu-plugins` file, never a core file | A page that throws |
| Plain PHP | `composer.json` without a framework, or PHP files only | One front controller is the entry | A script path that throws |

## Python, Ruby, Go, Rust

| Stack | Signals | Notes | Verify through |
|---|---|---|---|
| Django | `django` in `pyproject.toml`/`requirements*.txt`, `manage.py` | Celery counts as its own side when present | A view that throws, with `manage.py runserver` |
| FastAPI / Flask | `fastapi`, `flask` | ASGI or WSGI app object is the entry | A route that throws |
| Plain Python | Scripts, workers | Must flush before exit | A run that throws |
| Rails | `rails` in `Gemfile`, `config/application.rb` | Sidekiq or Active Job counts as its own side | A controller action that throws, with `bin/rails server` |
| Sinatra / Rack | `sinatra` or a `config.ru` | | A route that throws |
| Go | `go.mod`; `net/http`, `gin`, `echo`, `chi`, `fiber` imports | The module path is the in-app prefix | A handler that panics or returns an error the middleware reports |
| Rust | `Cargo.toml`; `axum`, `actix-web`, `rocket` | Panics and returned errors are separate paths | A handler that returns an error, and one that panics |

## Anything else

A language the guide has no package for: the guide says what to do (often the wire contract, or a
Sentry SDK pointed at Tasalio). Ask before writing a client by hand.

## Where it deploys

Read `vercel.json`, `netlify.toml`, `fly.toml`, `render.yaml`, `railway.json`, `Procfile`,
`Dockerfile`, `.github/workflows/`. The handover names the exact command for that host; the guide
has the table.
