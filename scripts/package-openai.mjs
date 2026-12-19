#!/usr/bin/env node
// Writes the ZIP that OpenAI's plugin directory takes: the manifest, the skills, the icon, and
// mcp.json with the OAuth endpoints the upload asks for, read from the server's own metadata.
// They stay out of the repo's mcp.json: the Agent Plugins schema allows no extensions on a server,
// and Copilot CLI skips a server that has one.
//   node scripts/package-openai.mjs [out.zip]
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const root = join(import.meta.dirname, '..');
const out = resolve(process.argv[2] ?? 'tasalio-openai.zip');
const mcp = JSON.parse(readFileSync(join(root, 'mcp.json'), 'utf8'));
const server = mcp.mcpServers.tasalio;
const metaUrl = new URL('/.well-known/oauth-authorization-server', server.url);
const res = await fetch(metaUrl);
if (!res.ok) throw new Error(`${metaUrl} answered ${res.status}`);
const meta = await res.json();
const missing = ['authorization_endpoint', 'token_endpoint', 'client_id_metadata_document_supported', 'scopes_supported'].filter((k) => !meta[k]);
if (missing.length) throw new Error(`${metaUrl} lacks ${missing.join(', ')}`);
server.extensions = {
  'com.openai': {
    auth: {
      type: 'oauth',
      authorizationUrl: meta.authorization_endpoint,
      tokenUrl: meta.token_endpoint,
      client: { mode: 'cimd' },
      baseScopes: meta.scopes_supported,
    },
  },
};

const tmp = mkdtempSync(join(tmpdir(), 'tasalio-openai-'));
try {
  for (const p of ['plugin.json', 'skills', 'assets', 'LICENSE']) cpSync(join(root, p), join(tmp, p), { recursive: true });
  // It sets up a Claude Code routine.
  rmSync(join(tmp, 'skills/fix-new-errors'), { recursive: true });
  writeFileSync(join(tmp, 'mcp.json'), JSON.stringify(mcp, null, 2) + '\n');
  rmSync(out, { force: true });
  execFileSync('zip', ['-qrX', out, '.'], { cwd: tmp });
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
console.log(out);
