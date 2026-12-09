#!/usr/bin/env bash
set -euo pipefail
mkdir -p src/lib src/app/reports
cat > package.json <<'J'
{ "name": "shop", "private": true, "dependencies": { "next": "16.0.0", "react": "19.2.0" } }
J
cat > src/lib/tasalio.ts <<'J'
import { init, track, identify, reset, captureException } from '@tasalio/browser';

init({
  key: process.env.NEXT_PUBLIC_TASALIO_KEY!,
  release: process.env.NEXT_PUBLIC_TASALIO_RELEASE,
});

export { track, identify, reset, captureException };
J
cat > src/app/reports/ExportButton.tsx <<'J'
'use client';

export function ExportButton({ reportId }: { reportId: string }) {
  async function exportReport(format: 'csv' | 'pdf') {
    const res = await fetch(`/api/reports/${reportId}/export?format=${format}`, { method: 'POST' });
    if (!res.ok) throw new Error('Export failed');
    window.location.href = (await res.json()).url;
  }
  return (
    <>
      <button onClick={() => exportReport('csv')}>Export CSV</button>
      <button onClick={() => exportReport('pdf')}>Export PDF</button>
    </>
  );
}
J
git init -q && git add -A && git -c user.name=eval -c user.email=eval@example.com commit -qm init
