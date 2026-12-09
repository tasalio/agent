#!/usr/bin/env bash
set -euo pipefail
mkdir -p src/app
cat > package.json <<'J'
{
  "name": "shop",
  "private": true,
  "scripts": { "dev": "next dev", "build": "next build", "start": "next start" },
  "dependencies": { "next": "16.0.0", "react": "19.2.0", "react-dom": "19.2.0" },
  "devDependencies": { "typescript": "5.9.0", "@types/react": "19.2.0", "@types/node": "24.0.0" }
}
J
cat > next.config.ts <<'J'
import type { NextConfig } from 'next';
const nextConfig: NextConfig = {};
export default nextConfig;
J
cat > tsconfig.json <<'J'
{ "compilerOptions": { "strict": true, "jsx": "preserve", "module": "esnext", "moduleResolution": "bundler", "paths": { "@/*": ["./src/*"] } } }
J
cat > src/app/layout.tsx <<'J'
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
J
cat > src/app/page.tsx <<'J'
export default function Home() {
  return <main><h1>Shop</h1><a href="/checkout">Checkout</a></main>;
}
J
printf 'node_modules\n.next\n.env*.local\n' > .gitignore
git init -q && git add -A && git -c user.name=eval -c user.email=eval@example.com commit -qm init
