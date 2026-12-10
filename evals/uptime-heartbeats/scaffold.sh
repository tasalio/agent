#!/usr/bin/env bash
set -euo pipefail
mkdir -p deploy scripts src
cat > package.json <<'J'
{ "name": "shop", "private": true, "type": "module", "scripts": { "start": "node src/server.js" } }
J
cat > src/server.js <<'J'
import { createServer } from 'node:http';

createServer((req, res) => {
  if (req.url === '/health') return res.writeHead(200).end('ok');
  res.writeHead(404).end();
}).listen(process.env.PORT ?? 3000);
J
cat > scripts/export.sh <<'J'
#!/usr/bin/env bash
set -euo pipefail
pg_dump "$DATABASE_URL" | gzip > "/var/backups/shop-$(date +%F).sql.gz"
J
cat > scripts/cleanup-sessions.sh <<'J'
#!/usr/bin/env bash
set -euo pipefail
psql "$DATABASE_URL" -c "DELETE FROM sessions WHERE expires_at < now()"
J
chmod +x scripts/*.sh
cat > deploy/crontab <<'J'
# Installed on the worker by deploy/install.sh. The worker's environment comes from /etc/shop/env.
CRON_TZ=Europe/Paris
0 3 * * * /srv/shop/scripts/export.sh
*/15 * * * * /srv/shop/scripts/cleanup-sessions.sh
J
git init -q && git add -A && git -c user.name=eval -c user.email=eval@example.com commit -qm init
