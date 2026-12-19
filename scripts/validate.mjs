#!/usr/bin/env node
// Dependency-free validation for the planwright skill repo.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, basename, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const skillDir = join(root, 'skills', 'planwright');
const errors = [];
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
  if (lines.length >= 500) fail(`SKILL.md has ${lines.length} lines (limit 499)`);
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  if (!m) fail('SKILL.md has no frontmatter');
  else {
    const fm = m[1];
    const name = readYamlScalar(fm, 'name');
    const desc = readYamlScalar(fm, 'description');
    if (!name) fail('frontmatter: name missing');
    else {
      if (name.length > 64 || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) fail(`frontmatter: invalid name "${name}"`);
      if (name !== basename(skillDir)) fail(`frontmatter: name "${name}" must match directory "${basename(skillDir)}"`);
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
