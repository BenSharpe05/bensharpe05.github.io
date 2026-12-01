#!/usr/bin/env node
/**
 * Privacy check: fails if anything private is about to be published.
 *
 * Scans every file tracked by git (and the built site in dist/, if present) for:
 *  - private file types (solution exports, zips, env files)
 *  - things that look like secrets (API keys, tokens)
 *  - phone numbers (the web CV must not include one)
 *  - names that must never appear on the site
 *
 * Run with: npm run check:privacy
 * If this fails on something that is genuinely fine, add the exact path to ALLOW_FILES
 * with a comment saying why. Never loosen a rule to get a change through.
 */
import { execSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';

/** Words that must never appear anywhere in the repo or on the site. */
const FORBIDDEN_WORDS = [
  // The interview behind the Order Planner project is described only as
  // "a 3-hour case exercise for an AI engineering interview".
  'accenture',
];

/** File types that must never be committed. */
const FORBIDDEN_EXTENSIONS = ['.zip', '.msapp', '.pfx', '.pem', '.key', '.env', '.pt', '.ckpt', '.safetensors'];

const SECRET_PATTERNS = [
  { name: 'Azure / API subscription key header', re: /ocp-apim-subscription-key/i },
  { name: 'key assigned in code', re: /\b(api[_-]?key|secret|token|password)\b["']?\s*[:=]\s*["'][A-Za-z0-9_\-+/]{16,}["']/i },
  { name: '32-character hex key (Azure style)', re: /(?<![A-Fa-f0-9])[a-f0-9]{32}(?![A-Fa-f0-9])/ },
  { name: 'OpenAI-style key', re: /\bsk-[A-Za-z0-9_-]{20,}/ },
  { name: 'Google API key', re: /\bAIza[0-9A-Za-z_-]{35}\b/ },
  { name: 'GitHub token', re: /\bgh[pousr]_[A-Za-z0-9]{36,}\b/ },
  { name: 'private key block', re: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
];

const PHONE_PATTERNS = [
  { name: 'UK mobile number', re: /(?:\+44\s?\(?0?\)?\s?7\d{3}|\b07\d{3})[\s-]?\d{3}[\s-]?\d{3}\b/ },
  { name: 'UK landline number', re: /(?:\+44\s?\(?0?\)?\s?[1-3]\d{2,3}|\b0[1-3]\d{2,3})[\s-]\d{3}[\s-]?\d{3,4}\b/ },
];

/** Files allowed to break a rule, with the reason. Keep this short. */
const ALLOW_FILES = new Set([
  'scripts/privacy-check.mjs', // this file lists the rules themselves
  'CLAUDE.md', // describes the rules in words
]);

const TEXT_EXTENSIONS = new Set([
  '.astro', '.ts', '.tsx', '.js', '.mjs', '.cjs', '.jsx', '.json', '.md', '.mdx', '.css',
  '.html', '.svg', '.txt', '.yml', '.yaml', '.toml', '.xml', '.csv', '',
]);

function trackedFiles() {
  const out = execSync('git ls-files -co --exclude-standard', { encoding: 'utf8' });
  return out.split('\n').filter(Boolean).filter((f) => existsSync(f));
}

function walk(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const problems = [];
const files = [...trackedFiles(), ...walk('dist')];

for (const file of files) {
  const ext = extname(file).toLowerCase();
  const base = file.split('/').pop() ?? '';

  if (FORBIDDEN_EXTENSIONS.includes(ext) || base.startsWith('.env')) {
    problems.push(`${file}: private file type "${ext || base}" must not be committed`);
    continue;
  }
  if (ALLOW_FILES.has(file) || !TEXT_EXTENSIONS.has(ext) || file === 'package-lock.json') continue;

  const lines = readFileSync(file, 'utf8').split('\n');
  lines.forEach((line, i) => {
    const where = `${file}:${i + 1}`;
    const lower = line.toLowerCase();
    for (const word of FORBIDDEN_WORDS) {
      if (lower.includes(word)) problems.push(`${where}: forbidden name "${word}"`);
    }
    for (const { name, re } of [...SECRET_PATTERNS, ...PHONE_PATTERNS]) {
      if (re.test(line)) problems.push(`${where}: looks like a ${name}`);
    }
  });
}

if (problems.length) {
  console.error(`\nPrivacy check FAILED (${problems.length} problem${problems.length > 1 ? 's' : ''}):\n`);
  for (const p of problems) console.error(`  ✗ ${p}`);
  console.error('\nRemove the private content. See CLAUDE.md, "Privacy rules".\n');
  process.exit(1);
}
console.log(`Privacy check passed (${files.length} files scanned).`);
