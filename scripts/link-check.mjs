#!/usr/bin/env node
/**
 * Link check: fails if any page in the built site links to a page or file that
 * doesn't exist. Run after `npm run build` with: npm run check:links
 *
 * Checks internal links (href, src, srcset) and same-page anchors (#id).
 * External links are not fetched, so the check never fails because another site is down.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, posix } from 'node:path';

const DIST = 'dist';
if (!existsSync(DIST)) {
  console.error('No dist/ folder. Run `npm run build` first.');
  process.exit(1);
}

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const htmlFiles = walk(DIST).filter((f) => f.endsWith('.html'));

/** URL path of a built HTML file, e.g. dist/design/index.html -> /design/ */
const pagePath = (file) =>
  '/' + file.slice(DIST.length + 1).replace(/index\.html$/, '').replace(/\.html$/, '');

const idsByPage = new Map();
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  idsByPage.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}

/** The built file a site path resolves to, or null. */
function resolve(path) {
  const clean = decodeURIComponent(path.split('#')[0].split('?')[0]);
  const candidates = [
    join(DIST, clean),
    join(DIST, clean, 'index.html'),
    join(DIST, clean + '.html'),
  ];
  return candidates.find((c) => existsSync(c) && statSync(c).isFile()) ?? null;
}

const problems = [];
let checked = 0;

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const base = pagePath(file);
  const refs = [
    ...[...html.matchAll(/\s(?:href|src)="([^"]*)"/g)].map((m) => m[1]),
    ...[...html.matchAll(/\ssrcset="([^"]*)"/g)].flatMap((m) =>
      m[1].split(',').map((s) => s.trim().split(/\s+/)[0]),
    ),
  ];

  for (const raw of refs) {
    if (!raw || /^(https?:|mailto:|tel:|data:|javascript:|\/\/)/i.test(raw)) continue;
    checked++;

    const [pathPart, hash] = raw.split('#');
    const target = pathPart
      ? resolve(pathPart.startsWith('/') ? pathPart : posix.join(base.endsWith('/') ? base : posix.dirname(base) + '/', pathPart))
      : file;

    if (!target) {
      problems.push(`${file}: broken link "${raw}"`);
      continue;
    }
    if (hash && target.endsWith('.html') && !idsByPage.get(target)?.has(hash)) {
      problems.push(`${file}: link "${raw}" points to a missing #${hash}`);
    }
  }
}

if (problems.length) {
  console.error(`\nLink check FAILED (${problems.length}):\n`);
  for (const p of problems) console.error(`  ✗ ${p}`);
  process.exit(1);
}
console.log(`Link check passed (${checked} links across ${htmlFiles.length} pages).`);
