#!/usr/bin/env node
// Dependency-free validation for the planwright skill repo.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, basename, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const skillDir = join(root, 'skills', 'planwright');
const errors = [];
let skillVersion = '';
const fail = (m) => errors.push(m);

function walk(dir) {
  return readdirSync(dir).flatMap((n) => {
    if (n === 'node_modules' || n === '.git') return [];
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

function readYamlScalar(fm, key) {
  const m = fm.match(new RegExp(`^${key}:\\s*(.*)$`, 'm'));
  if (!m) return '';
  const first = m[1].trim();
  if (/^[>|][-+]?$/.test(first)) {
    const after = fm.slice(m.index + m[0].length);
    const lines = [];
    for (const line of after.split('\n').slice(1)) {
      if (/^\s+\S/.test(line)) lines.push(line.trim());
      else if (/^\s*$/.test(line)) lines.push('');
      else break;
    }
    return first.startsWith('>')
      ? lines.join(' ').replace(/\s+/g, ' ').trim()
      : lines.join('\n').trim();
  }
  return first.replace(/^["']|["']$/g, '');
}

// SKILL.md frontmatter
const skillPath = join(skillDir, 'SKILL.md');
if (!existsSync(skillPath)) {
  fail('missing skills/planwright/SKILL.md');
} else {
  const text = readFileSync(skillPath, 'utf8');
  const lines = text.split('\n');
  const bytes = Buffer.byteLength(text);
  if (bytes > 20000) fail(`SKILL.md is ${bytes} bytes (limit 20000, about 5000 tokens)`);
  if (lines.length >= 500) fail(`SKILL.md has ${lines.length} lines (limit 499)`);
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  if (!m) fail('SKILL.md has no frontmatter');
  else {
    const fm = m[1];
    const name = readYamlScalar(fm, 'name');
    const desc = readYamlScalar(fm, 'description');
    if (!name) fail('frontmatter: name missing');
    else {
      if (name.length > 64) fail(`frontmatter: name is ${name.length} chars (limit 64)`);
      if (/--/.test(name)) fail(`frontmatter: name "${name}" must not contain consecutive hyphens`);
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) {
        fail(`frontmatter: name "${name}" must be lowercase letters, digits and single hyphens, and must not start or end with a hyphen`);
      }
      if (name !== basename(skillDir)) fail(`frontmatter: name "${name}" must match directory "${basename(skillDir)}"`);
    }
    const compat = readYamlScalar(fm, 'compatibility');
    if (compat.length > 500) fail(`compatibility is ${compat.length} chars (limit 500)`);
    const metaBlock = fm.match(/^metadata:\s*\n((?:[ \t]+.*\n?)+)/m);
    if (metaBlock) {
      for (const line of metaBlock[1].split('\n').filter((l) => l.trim())) {
        const kv = line.trim().match(/^([\w-]+):\s*(.*)$/);
        if (kv && kv[2] && !/^(".*"|'.*')$/.test(kv[2])) fail(`metadata.${kv[1]} must be a quoted string`);
        if (kv && kv[1] === 'version') skillVersion = kv[2].replace(/^["']|["']$/g, '');
      }
    }
    if (!desc) fail('frontmatter: description missing');
    else {
      if (desc.length > 1024) fail(`description is ${desc.length} chars (limit 1024)`);
      if (/[<>]/.test(desc)) fail('description must not contain angle brackets');
    }
  }
  // referenced paths exist across all skill markdown files
  for (const md of walk(skillDir).filter((x) => x.endsWith('.md'))) {
    const mdText = readFileSync(md, 'utf8');
    const refs = new Set();
    for (const r of mdText.matchAll(/`((?:references|presets|templates)\/[A-Za-z0-9._<>-]*)`/g)) {
      refs.add(r[1]);
    }
    for (const r of refs) {
      if (r.includes('<')) continue; // placeholder like presets/<type>.md
      if (!existsSync(join(skillDir, r))) fail(`${relative(root, md)} references missing path: ${r}`);
    }
    if (/\bAskUserQuestion\b/.test(mdText)) {
      fail(`${relative(root, md)}: contains vendor-specific tool name "AskUserQuestion"`);
    }
  }
}

// orphans: every reference, preset and template file is mentioned somewhere in the skill
{
  const mdFiles = walk(skillDir).filter((x) => x.endsWith('.md'));
  const all = mdFiles.map((f) => [f, readFileSync(f, 'utf8')]);
  for (const sub of ['references', 'presets', 'templates']) {
    const d = join(skillDir, sub);
    if (!existsSync(d)) continue;
    for (const f of readdirSync(d)) {
      const rel = `${sub}/${f}`;
      const used = all.some(([p, txt]) => p !== join(d, f) && txt.includes(rel) || txt.includes(f));
      if (!used) fail(`${rel}: not referenced by SKILL.md or any other skill file`);
      if (sub === 'references' && statSync(join(d, f)).size > 6000) {
        console.warn(`warning: ${rel} is over 6000 bytes`);
      }
    }
  }
}

// agent rules block must be identical in both PLAN templates and hold nine rules
{
  const pull = (f) => {
    const p = join(skillDir, 'templates', f);
    if (!existsSync(p)) return fail(`missing templates/${f}`), '';
    const m = readFileSync(p, 'utf8').match(/## Agent rules[^\n]*\n[\s\S]*?(?=\n## )/);
    if (!m) return fail(`templates/${f}: no "## Agent rules" block`), '';
    return m[0];
  };
  const full = pull('PLAN.template.md');
  const quick = pull('PLAN.quick.template.md');
  if (full && quick && full !== quick) fail('agent rules block differs between PLAN.template.md and PLAN.quick.template.md');
  const n = (full.match(/^\d+\. /gm) || []).length;
  if (full && n !== 9) fail(`agent rules block has ${n} rules (expected 9)`);
}

// every example AGENTS.md has a Security section
for (const f of walk(join(root, 'examples')).filter((x) => basename(x) === 'AGENTS.md')) {
  if (!/^## Security$/m.test(readFileSync(f, 'utf8'))) fail(`${relative(root, f)}: missing "## Security" heading`);
}

// dangerous patterns in skill files (lines that forbid them are fine)
for (const f of walk(skillDir).filter((x) => /\.(md|mdc|sh)$/.test(x))) {
  readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
    if (/\b(never|do not|don't|must not)\b/i.test(line)) return;
    if (/curl\b.*\|\s*(ba)?sh\b/.test(line) || /\brm\s+-rf\s+\/(\s|$)/.test(line)) {
      fail(`${relative(root, f)}:${i + 1}: dangerous command pattern`);
    }
  });
}

// version consistency
{
  const cl = existsSync(join(root, 'CHANGELOG.md')) ? readFileSync(join(root, 'CHANGELOG.md'), 'utf8') : '';
  const top = cl.match(/^## \[(\d+\.\d+\.\d+)\]/m);
  if (top && skillVersion && top[1] !== skillVersion) fail(`CHANGELOG top version ${top[1]} != metadata.version ${skillVersion}`);
  const pj = join(root, '.claude-plugin', 'plugin.json');
  if (existsSync(pj)) {
    try {
      const v = JSON.parse(readFileSync(pj, 'utf8')).version;
      if (v !== skillVersion) fail(`.claude-plugin/plugin.json version ${v} != metadata.version ${skillVersion}`);
    } catch (e) {
      fail(`.claude-plugin/plugin.json is not valid JSON: ${e.message}`);
    }
  }
}

// presets headings
const presetDir = join(skillDir, 'presets');
if (existsSync(presetDir)) {
  for (const f of readdirSync(presetDir).filter((x) => x.endsWith('.md'))) {
    const t = readFileSync(join(presetDir, f), 'utf8');
    for (const h of ['## Questions', '## Suggested decisions', '## Scaffold', '## Example plan excerpt']) {
      if (!t.includes(h)) fail(`presets/${f}: missing heading "${h}"`);
    }
  }
} else fail('missing presets directory');

// leak checks
const textExt = /\.(md|mdc|mjs|yml|yaml|json|txt|sh)$/;
const checks = [
  [/[A-Za-z0-9._%+-]+@(?!users\.noreply\.github\.com)[A-Za-z0-9-]+\.[A-Za-z]{2,}/, 'email address'],
  [/\b(ghp_|gho_|github_pat_|sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|xox[baprs]-)/, 'token-like string'],
  [/(?:\/home\/[a-z0-9._-]+\/|\/Users\/[A-Za-z0-9._-]+\/|[A-Za-z]:\\Users\\[A-Za-z0-9._-]+\\)/, 'absolute home path'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'private key'],
];
for (const f of walk(root)) {
  if (!textExt.test(f) || f.endsWith('validate.mjs')) continue;
  if (relative(root, f).split('/').slice(0, 2).join('/') === 'evals/fixtures') continue; // deliberately fake data
  const t = readFileSync(f, 'utf8');
  for (const [re, label] of checks) {
    if (re.test(t)) fail(`${relative(root, f)}: possible ${label}`);
  }
}

if (errors.length) {
  console.error('Validation failed:\n- ' + errors.join('\n- '));
  process.exit(1);
}
console.log('planwright: validation passed');
