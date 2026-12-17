#!/usr/bin/env bash
set -euo pipefail
export GIT_AUTHOR_NAME=Dana GIT_AUTHOR_EMAIL=dana@example.com GIT_COMMITTER_NAME=Dana GIT_COMMITTER_EMAIL=dana@example.com
git init -q -b main
mkdir -p src
cat > package.json <<'J'
{ "name": "shop", "type": "module", "scripts": { "start": "node src/server.js" }, "dependencies": { "@sentry/node": "^9.0.0", "express": "^5.0.0" } }
J
cat > src/instrument.js <<'J'
import * as Sentry from '@sentry/node';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  release: process.env.GIT_SHA,
  environment: process.env.APP_ENV,
  ignoreErrors: ['ECONNRESET'],
});
J
cat > src/server.js <<'J'
import './instrument.js';
import * as Sentry from '@sentry/node';
import express from 'express';

const app = express();
app.get('/', (req, res) => res.send('ok'));
Sentry.setupExpressErrorHandler(app);
app.listen(process.env.PORT ?? 3000);
J
git add -A && git commit -qm 'Shop'
