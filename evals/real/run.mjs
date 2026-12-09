#!/usr/bin/env node
// Runs /tasalio:setup with `claude -p` on a fresh app against a real Tasalio server, then asks the
// server whether the agent's tagged error and an event arrived.
//   EVAL_MCP_TOKEN=... node evals/real/run.mjs nextjs|laravel
// EVAL_MCP_URL (default https://mcp.tasalio.com/mcp), EVAL_PROJECT (default web for nextjs, billing for laravel),
// EVAL_PACKAGES: where unpublished SDK packages can be installed from, told to the agent as is.
// EVAL_MODEL (default sonnet), EVAL_KEEP=1 keeps the temp directory.
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const stack = process.argv[2];
const url = process.env.EVAL_MCP_URL ?? 'https://mcp.tasalio.com/mcp';
const token = process.env.EVAL_MCP_TOKEN;
const project = process.env.EVAL_PROJECT ?? { nextjs: 'web', laravel: 'billing' }[stack];
if (!['nextjs', 'laravel'].includes(stack) || !token) {
  console.error('usage: EVAL_MCP_TOKEN=... node evals/real/run.mjs nextjs|laravel');
  process.exit(2);
}

const repo = join(import.meta.dirname, '..', '..');
const tmp = mkdtempSync(join(tmpdir(), `tasalio-eval-${stack}-`));
const sh = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, stdio: 'inherit' });
const started = new Date().toISOString();

async function mcp(name, args) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } }),
  });
  const body = await res.json();
  return body.result?.content?.map((c) => c.text).join('\n') ?? JSON.stringify(body.error);
}

try {
  const plugin = join(tmp, 'plugin');
  for (const p of ['.claude-plugin', 'skills']) cpSync(join(repo, p), join(plugin, p), { recursive: true });
  writeFileSync(join(plugin, '.mcp.json'), JSON.stringify({ mcpServers: { tasalio: { type: 'http', url, headers: { Authorization: `Bearer ${token}` } } } }), { mode: 0o600 });

  if (stack === 'nextjs') {
    sh('npx', ['--yes', 'create-next-app@latest', 'app', '--ts', '--app', '--src-dir', '--no-eslint', '--no-tailwind', '--no-turbopack', '--use-npm', '--yes']);
  } else {
    sh('composer', ['create-project', '--no-interaction', '--quiet', 'laravel/laravel', 'app']);
  }
  const app = join(tmp, 'app');
  if (!existsSync(join(app, '.git'))) {
    sh('git', ['init', '-q'], app);
    sh('git', ['add', '-A'], app);
    sh('git', ['-c', 'user.name=eval', '-c', 'user.email=eval@example.com', 'commit', '-qm', 'init'], app);
  }

  const prompt = `/tasalio:setup Use the Tasalio project "${project}". Go ahead without asking me to confirm the stack. You may start the dev server in the background and stop it when you are done. End your last message with the line "MARKER: <the marker of your test error>".`;
  const hint = process.env.EVAL_PACKAGES ? `The Tasalio SDK packages are not on the public registries yet. Install them from here: ${process.env.EVAL_PACKAGES}` : '';
  const run = spawnSync('claude', [
    '-p', prompt,
    '--plugin-dir', plugin,
    '--model', process.env.EVAL_MODEL ?? 'sonnet',
    '--permission-mode', 'acceptEdits',
    '--allowedTools', 'Bash,Read,Write,Edit,Glob,Grep,Skill,TodoWrite,mcp__plugin_tasalio_tasalio__*',
    '--output-format', 'stream-json', '--verbose',
    ...(hint ? ['--append-system-prompt', hint] : []),
  ], { cwd: app, encoding: 'utf8', maxBuffer: 1 << 28, timeout: 45 * 60_000 });
  const transcript = join(repo, 'evals', 'results', `real-${stack}-${started.replace(/[:.]/g, '-')}.jsonl`);
  mkdirSync(join(repo, 'evals', 'results'), { recursive: true });
  writeFileSync(transcript, run.stdout ?? '');

  const lines = (run.stdout ?? '').trim().split('\n').filter(Boolean).map((l) => JSON.parse(l));
  const result = lines.findLast((l) => l.type === 'result') ?? {};
  const calls = lines.flatMap((l) => l.message?.content ?? []).filter((c) => c.type === 'tool_use').map((c) => c.name.replace(/^mcp__plugin_tasalio_tasalio__/, ''));
  const marker = /MARKER:\s*(tasalio-check-[a-z0-9]+)/.exec(result.result ?? '')?.[1];
  const issues = marker ? await mcp('list_issues', { project, search: marker, last: '24h' }) : '';
  const events = await mcp('browse_events', { project, from: started, limit: 5 });

  const report = {
    stack, project, cost_usd: result.total_cost_usd, turns: result.num_turns,
    tasalio_calls: [...new Set(calls.filter((c) => !/^[A-Z]/.test(c)))],
    marker: marker ?? null,
    error_arrived: Boolean(marker) && issues.includes(marker),
    events_since_start: events,
    last_message: (result.result ?? '').slice(-1500),
    transcript,
  };
  console.log(JSON.stringify(report, null, 2));
  process.exitCode = report.error_arrived ? 0 : 1;
} finally {
  rmSync(join(tmp, 'plugin', '.mcp.json'), { force: true });
  if (!process.env.EVAL_KEEP) rmSync(tmp, { recursive: true, force: true });
}
