#!/usr/bin/env node
// Writes skills/*/SKILL.md, .agents/skills/tasalio-*/, prompts.json and claude/ (the plugin in Claude's directory) from templates/.
//   node scripts/build.mjs                                   write
//   node scripts/build.mjs --check                           fail if anything is stale or the repo holds a fact the server owns
//   node scripts/build.mjs --clients <clients.ts> --mcp <mcp.ts>   also regenerate the connect skill's host list from the app's source
//   node scripts/build.mjs --server <tasalio-rust>           also write the server's MCP prompts and refresh the eval mocks' tool list, guide and conventions from its source
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { values: opts } = parseArgs({ options: { check: { type: 'boolean' }, clients: { type: 'string' }, mcp: { type: 'string' }, server: { type: 'string' } } });
const read = (p) => readFileSync(join(root, p), 'utf8');
const flows = JSON.parse(read('templates/flows.json'));
const partials = ['finish', 'pace', 'signin'].map((name) => [`<!--${name}-->`, read(`templates/_${name}.md`).trimEnd()]);
const skillNames = flows.filter((f) => f.skill).map((f) => f.skill);

const render = (template, side, size = 'full') => {
  const drop = [side === 'skill' ? 'prompt' : 'skill', size === 'full' ? 'lean' : 'full'];
  return partials.reduce((text, [tag, partial]) => text.replace(tag, partial), template)
    .replace(new RegExp(`<!--(${drop.join('|')})-->\\n?[\\s\\S]*?<!--/\\1-->\\n?`, 'g'), '')
    .replace(new RegExp(`<!--/?(${side}|${size})-->\\n?`, 'g'), '')
    .replace(/\n{3,}/g, '\n\n')
    .trimEnd() + '\n';
};

const standalone = (text) =>
  text.replace(new RegExp(`\`(${skillNames.join('|')})\``, 'g'), '`tasalio-$1`');

const frontmatter = (name, description, internal) =>
  ['---', `name: ${name}`, `description: ${JSON.stringify(description)}`, 'license: MIT',
    ...(internal ? ['metadata:', '  internal: "true"'] : []), '---', ''].join('\n');

// POSIX separators on every OS: these paths are keys of `out`, not paths to open.
const listFiles = (dir) =>
  existsSync(dir) ? readdirSync(dir, { recursive: true }).map(String).filter((f) => statSync(join(dir, f)).isFile()).map((f) => f.split(sep).join('/')) : [];

const out = new Map();
const prompts = [];
const problems = [];

const fixtures = 'evals/mocks/tasalio/fixtures';
const guides = ['guide', 'conventions', 'logs', 'replay', 'agents-md'];
if (opts.server) {
  // The server fills the script tag from the newest published browser SDK; so does this, in the saved row's words.
  const get = async (url) => {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${url} answered ${res.status}`);
    return res;
  };
  const { version } = await (await get('https://registry.npmjs.org/@tasalio/browser/latest')).json();
  const src = `https://in.tasalio.com/sdk/${version}/tasalio.min.js`;
  const sri = createHash('sha384').update(Buffer.from(await (await get(src)).arrayBuffer())).digest('base64');
  const scriptTag = /^\| Pages with no build step \| (`<script .*) \|$/m.exec(read(`${fixtures}/guide.md`))[1]
    .replace(/src="[^"]*"/, `src="${src}"`).replace(/integrity="[^"]*"/, `integrity="sha384-${sri}"`);
  for (const name of guides) {
    const text = readFileSync(join(opts.server, `resources/mcp/${name === 'guide' ? 'install' : name}.md`), 'utf8');
    out.set(`${fixtures}/${name}.md`, text.replace('{script_tag}', () => scriptTag));
  }
}
for (const [path, text] of bundledGuides()) out.set(path, text);

for (const flow of flows) {
  const template = read(`templates/${flow.skill ?? flow.prompt.name}.md`);
  if (flow.skill) {
    const body = render(template, 'skill');
    out.set(`skills/${flow.skill}/SKILL.md`, frontmatter(flow.skill, flow.description, true) + '\n' + body);
    const dir = `.agents/skills/tasalio-${flow.skill}`;
    out.set(`${dir}/SKILL.md`, frontmatter(`tasalio-${flow.skill}`, flow.description, false) + '\n' + standalone(body));
    for (const f of listFiles(join(root, 'skills', flow.skill, 'references'))) {
      out.set(`${dir}/references/${f}`, standalone(read(`skills/${flow.skill}/references/${f}`)));
      if (flow.lean) out.set(`claude/skills/${flow.skill}/references/${f}`, read(`skills/${flow.skill}/references/${f}`));
    }
    if (flow.lean) out.set(`claude/skills/${flow.skill}/SKILL.md`, frontmatter(flow.skill, flow.leanDescription ?? flow.description, false) + '\n' + render(template, 'skill', 'lean'));
  }
  if (flow.prompt) prompts.push({ ...flow.prompt, text: render(template, 'prompt').replace(/^# .*\n\n/, '') });
}
const promptsJson = JSON.stringify(prompts, null, 2) + '\n';
out.set('prompts.json', promptsJson);
for (const f of ['.mcp.json', 'LICENSE']) out.set(`claude/${f}`, read(f));

if (opts.clients) {
  const hosts = await hostsFromApp(opts.clients, opts.mcp);
  out.set('skills/connect/references/hosts.md', hosts);
  out.set('.agents/skills/tasalio-connect/references/hosts.md', hosts);
}

if (opts.server) {
  const from = (p) => readFileSync(join(opts.server, p), 'utf8');
  // The server serves its own copy of the prompts; this is where it comes from.
  out.set(relative(root, join(opts.server, 'resources/mcp/prompts.json')).split(sep).join('/'), promptsJson);
  out.set('evals/mocks/tasalio/_tools.json', JSON.stringify({ tools: JSON.parse(from('resources/mcp/tools.json')) }) + '\n');
}

for (const [path, text] of out) {
  if (path.startsWith('claude/')) problems.push(...refusedByTheDirectory(path, text));
}
if (opts.check) {
  for (const [path, text] of out) {
    if (!existsSync(join(root, path)) || read(path) !== text) problems.push(`${path} is stale: run node scripts/build.mjs`);
  }
  for (const f of listFiles(join(root, '.agents/skills'))) {
    if (!out.has(`.agents/skills/${f}`)) problems.push(`.agents/skills/${f} is not generated: delete it`);
  }
  for (const f of listFiles(join(root, 'claude/skills'))) {
    if (!out.has(`claude/skills/${f}`)) problems.push(`claude/skills/${f} is not generated: delete it`);
  }
  for (const d of readdirSync(join(root, 'skills'))) {
    if (!skillNames.includes(d)) problems.push(`skills/${d} has no flow in templates/flows.json: delete it`);
  }
  problems.push(...factsTheServerOwns(), ...unknownTools(), ...manifestDrift());
} else {
  for (const d of ['.agents/skills', 'claude/skills']) rmSync(join(root, d), { recursive: true, force: true });
  for (const [path, text] of out) {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), text);
  }
}
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(opts.check ? 'ok' : `wrote ${out.size} files`);

function bundledGuides() {
  // Claude's directory refuses a plugin that has Claude fetch its instructions or install a package, so claude/ carries
  // the server's guides, reworded where they point back at the server, install a package or run one not installed.
  const edits = JSON.parse(read('templates/guide-edits.json'));
  return guides.flatMap((name) => {
    const source = `${fixtures}/${name}.md`;
    let text = out.get(source) ?? read(source);
    for (const [from, to] of edits[name] ?? []) {
      if (text.split(from).length !== 2) problems.push(`templates/guide-edits.json: ${name}.md no longer holds once: ${from.slice(0, 80)}`);
      text = text.replace(from, () => to);
    }
    // The person installs the packages: each row names its page in the docs in place of the command.
    if (name === 'guide') text = text.replace(/^\| App \| Package \| Install \|\n(?:\|.*\n)+/m, (table) => table
      .replace('| Install |', '| Install page |')
      .replace(/^(\| [^|]+ \| ([^|]+) \|) `[^|]+ \|$/gm, (row, start, pkg) => {
        const page = Object.entries(edits.pages).find(([cell]) => pkg.startsWith(cell))?.[1];
        if (!page) problems.push(`templates/guide-edits.json: pages has no install page for ${pkg}`);
        return `${start} https://tasalio.com/docs/install/${page} |`;
      }));
    const bundled = [`claude/skills/setup/references/${name === 'guide' ? 'install' : name}.md`, text.trimEnd() + '\n'];
    return name === 'conventions' ? [bundled, ['claude/skills/instrument-events/references/conventions.md', bundled[1]]] : [bundled];
  });
}

function refusedByTheDirectory(path, text) {
  const rules = [
    [/get_install_guide|tasalio:\/\//, "instructions fetched from the server: claude/ carries its own guide"],
    [/\b(npx|bunx|uvx|pnpm dlx|yarn dlx|pipx run) (?!--no-install )/, 'a package run the project has not installed'],
    [/\b(npm|pnpm|yarn|bun) (add|install|i) |composer require|pip install|gem install|bundle add\b|\bgo get\b|cargo add/, 'an install command: name the package instead'],
    [/\binstall the latest version\b/, 'Claude installing a package: the person installs it'],
  ];
  return text.split('\n').flatMap((line, i) => rules.filter(([re]) => re.test(line)).map(([, what]) => `${path}:${i + 1}: ${what}`));
}

function factsTheServerOwns() {
  // The server's guide names packages, versions, variables and scopes; a skill that repeats one drifts.
  const rules = [
    // `npx @tasalio/cli` is how a skill runs the CLI, not an install for the guide to name.
    [/(?<!npx )@tasalio\//, 'a package name'],
    [/\bTASALIO_[A-Z_]+/, 'an environment variable name'],
    [/\bmcp:(read|write)\b/, 'an OAuth scope'],
    [/\btsl_[a-z]+_/, 'a key prefix'],
    [/\bv?\d+\.\d+\.\d+\b/, 'a version'],
    [/\b(npm|pnpm|yarn|bun) (add|install|i) |composer require|pip install|gem install|bundle add|go get |cargo add/, 'an install command'],
  ];
  const found = [];
  for (const f of skillText()) {
    read(f).split('\n').forEach((line, i) => {
      for (const [re, what] of rules) if (re.test(line)) found.push(`${f}:${i + 1}: ${what} belongs to the server's guide: ${line.trim().slice(0, 100)}`);
    });
  }
  return found;
}

function skillText() {
  const generatedFromApp = /connect\/references\/hosts\.md$|^claude\/skills\/(setup|instrument-events)\/references\/(install|conventions|logs|replay|agents-md)\.md$/;
  return ['templates', 'skills', '.agents/skills', 'claude/skills']
    .flatMap((d) => listFiles(join(root, d)).map((f) => `${d}/${f}`))
    .filter((f) => f.endsWith('.md') && !generatedFromApp.test(f))
    .concat('prompts.json');
}

function unknownTools() {
  // A snake_case name that starts like a tool (get_, list_, query_, …) must be one the server lists.
  const tools = opts.server
    ? JSON.parse(readFileSync(join(opts.server, 'resources/mcp/tools.json'), 'utf8')).map((t) => t.name)
    : JSON.parse(read('evals/mocks/tasalio/_tools.json')).tools.map((t) => t.name);
  const known = new Set([...tools, ...flows.map((f) => f.prompt?.name)]);
  const verbs = new Set(tools.map((t) => t.split('_')[0]));
  const found = [];
  for (const f of skillText()) {
    read(f).split('\n').forEach((line, i) => {
      for (const [name] of line.matchAll(/(?<![\w-])[a-z]+(?:_[a-z]+)+(?![\w-])/g)) {
        if (verbs.has(name.split('_')[0]) && !known.has(name)) found.push(`${f}:${i + 1}: ${name} is not a tool the server lists`);
      }
    });
  }
  return found;
}

function manifestDrift() {
  const json = (p) => JSON.parse(read(p));
  const claude = json('.claude-plugin/plugin.json');
  const versions = {
    '.claude-plugin/plugin.json': claude.version,
    'claude/.claude-plugin/plugin.json': json('claude/.claude-plugin/plugin.json').version,
    'plugin.json': json('plugin.json').version,
    '.cursor-plugin/plugin.json': json('.cursor-plugin/plugin.json').version,
    '.antigravity-plugin/plugin.json': json('.antigravity-plugin/plugin.json').version,
    'gemini-extension.json': json('gemini-extension.json').version,
    'server.json': json('server.json').version,
  };
  const urls = {
    '.mcp.json': json('.mcp.json').mcpServers.tasalio.url,
    'mcp.json': json('mcp.json').mcpServers.tasalio.url,
    'mcp_config.json': json('mcp_config.json').mcpServers.tasalio.url,
    'gemini-extension.json': json('gemini-extension.json').mcpServers.tasalio.httpUrl,
    'server.json': json('server.json').remotes[0].url,
  };
  const found = [];
  for (const [f, v] of Object.entries(versions)) if (v !== claude.version) found.push(`${f}: version ${v}, .claude-plugin/plugin.json has ${claude.version}`);
  for (const [f, u] of Object.entries(urls)) if (u !== urls['.mcp.json']) found.push(`${f}: MCP address ${u}, .mcp.json has ${urls['.mcp.json']}`);
  return found;
}

async function hostsFromApp(clientsPath, mcpPath) {
  if (!mcpPath) throw new Error('--clients needs --mcp <path to the app lib that exports MCP_URL>');
  const tmp = mkdtempSync(join(tmpdir(), 'tasalio-clients-'));
  try {
    writeFileSync(join(tmp, 'mcp.ts'), readFileSync(mcpPath, 'utf8').replace(/import\.meta\.env\.\w+/g, 'undefined'));
    writeFileSync(join(tmp, 'clients.ts'), readFileSync(clientsPath, 'utf8').replace(/from '~\/lib\/mcp'/, "from './mcp.ts'"));
    const { AGENT_CLIENTS } = await import(join(tmp, 'clients.ts'));
    const { MCP_URL } = await import(join(tmp, 'mcp.ts'));
    return renderHosts(AGENT_CLIENTS, MCP_URL);
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
}

function renderHosts(clients, url) {
  const step = (s, i) => {
    const lines = [`${i + 1}. ${s.text}`];
    if (s.link) lines.push(`   ${s.link.label}: <${s.link.href}>`);
    if (s.code) lines.push('', '   ```' + (s.lang ?? ''), ...s.code.split('\n').map((l) => `   ${l}`), '   ```');
    return lines.join('\n');
  };
  const steps = (list) => list.map(step).join('\n');
  const parts = [
    '# Connecting each agent',
    '',
    `Generated from the Tasalio app's own list of clients by \`scripts/build.mjs --clients\`; do not edit by hand. The address for every client is \`${url}\`.`,
  ];
  for (const c of clients) {
    parts.push('', `## ${c.label}`, '', `${c.detail}. ${c.kind === 'chat' ? 'A chat: it cannot edit code, so it hands the person the lines to add.' : 'A coding agent.'}`);
    parts.push('', `**Sign in:** ${c.signIn}`);
    if (c.plugin?.length) parts.push('', '**With the Tasalio plugin:**', '', steps(c.plugin));
    parts.push('', `**${c.plugin?.length ? 'Without the plugin' : 'Add the server'}:**`, '', steps(c.steps(url)));
    parts.push('', `**Then:** ${step(c.setup, 0).replace(/^1\. /, '')}`);
  }
  return parts.join('\n') + '\n';
}
