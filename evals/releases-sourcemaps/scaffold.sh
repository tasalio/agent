#!/usr/bin/env bash
set -euo pipefail
mkdir -p src/lib .github/workflows
cat > package.json <<'J'
{
  "name": "shop",
  "private": true,
  "type": "module",
  "scripts": { "dev": "vite", "build": "vite build" },
  "dependencies": { "@tasalio/browser": "latest", "react": "19.2.0", "react-dom": "19.2.0" },
  "devDependencies": { "@vitejs/plugin-react": "5.0.0", "typescript": "5.9.0", "vite": "7.0.0" }
}
J
cat > vite.config.ts <<'J'
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({ plugins: [react()] });
J
cat > src/lib/tasalio.ts <<'J'
import { init } from '@tasalio/browser';

init({ key: import.meta.env.VITE_TASALIO_KEY, environment: import.meta.env.MODE });
J
cat > src/main.tsx <<'J'
import './lib/tasalio';
import { createRoot } from 'react-dom/client';

createRoot(document.getElementById('root')!).render(<h1>Shop</h1>);
J
cat > .github/workflows/deploy.yml <<'J'
name: Deploy
on: { push: { branches: [main] } }
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - run: npm ci
      - run: npm run build
        env:
          VITE_TASALIO_KEY: ${{ vars.TASALIO_PUBLIC_KEY }}
      - run: ./scripts/upload-dist.sh
J
printf 'VITE_TASALIO_KEY=\n' > .env.example
printf '.env\n.env.local\nnode_modules\ndist\n' > .gitignore
git init -q && git add -A && git -c user.name=Dev -c user.email=dev@example.com commit -qm "Shop"
