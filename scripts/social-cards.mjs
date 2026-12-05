/**
 * Makes the link-preview pictures (1200×630 PNG) that LinkedIn, Teams, WhatsApp
 * and email apps show when someone shares a link to the site.
 * One for the home page and one per live project, saved to public/social/.
 *
 * Run after changing a project's title or outcome line:
 *   node scripts/social-cards.mjs
 * Needs Playwright with Chromium (pre-installed in Claude's cloud sessions).
 * The PNGs are committed, so the normal build doesn't need a browser.
 */
import { mkdtempSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const root = new URL('..', import.meta.url).pathname;
const font = (f) => `file://${join(root, 'node_modules/@fontsource', f)}`;

/** Reads the simple `key: value` lines at the top of a project file. */
function frontmatter(file) {
  const text = readFileSync(file, 'utf8').split('---')[1] ?? '';
  const get = (k) => text.match(new RegExp(`^${k}:\\s*(.+)$`, 'm'))?.[1].trim().replace(/^["']|["']$/g, '');
  return { title: get('title'), outcome: get('outcome'), type: get('type'), year: get('year'), status: get('status') };
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

function card({ brand, eyebrow, title, line, stats }) {
  // Long titles get a smaller size so the picture never needs a third line.
  const size = title.length <= 20 ? 104 : 80;
  return `<!doctype html><html><head><style>
  @font-face { font-family: Plex; font-weight: 400; src: url(${font('ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff2')}); }
  @font-face { font-family: Plex; font-weight: 500; src: url(${font('ibm-plex-sans/files/ibm-plex-sans-latin-500-normal.woff2')}); }
  @font-face { font-family: Plex; font-weight: 600; src: url(${font('ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff2')}); }
  @font-face { font-family: PlexMono; font-weight: 400; src: url(${font('ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2')}); }
  * { margin: 0; box-sizing: border-box; }
  body {
    width: 1200px; height: 630px; padding: 56px 64px;
    display: flex; flex-direction: column; gap: 32px;
    background: #0c0e11; color: #eceef1; font-family: Plex;
  }
  .top { display: flex; align-items: center; justify-content: space-between; }
  .brand { display: flex; align-items: center; gap: 18px; font-size: 30px; font-weight: 500; }
  .tile { display: grid; place-items: center; width: 56px; height: 56px; border-radius: 12px;
    background: #eceef1; color: #0c0e11; font-size: 24px; font-weight: 600; letter-spacing: .02em; }
  .eyebrow { font: 400 22px PlexMono; letter-spacing: .12em; text-transform: uppercase; color: #8b939e; }
  .text { flex: 1; display: flex; flex-direction: column; justify-content: center; }
  h1 { font-size: ${size}px; line-height: 1.02; letter-spacing: -.03em; font-weight: 500; text-wrap: balance; }
  p.line { margin-top: 20px; font-size: 34px; line-height: 1.25; color: #a3aab4; text-wrap: balance; }
  .stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); background: #16191e; border-radius: 20px; }
  .stat { padding: 28px 32px; }
  .stat + .stat { border-left: 1px solid #262a31; }
  .stat b { display: block; font-size: 50px; line-height: 1; font-weight: 500; letter-spacing: -.02em; white-space: nowrap; }
  .stat small { display: block; margin-top: 12px; font-size: 22px; line-height: 1.25; color: #a3aab4; }
  </style></head><body>
  <div class="top"><div class="brand"><span class="tile">BS</span>${esc(brand)}</div><p class="eyebrow">${esc(eyebrow)}</p></div>
  <div class="text">
    <h1>${esc(title)}</h1>
    <p class="line">${esc(line)}</p>
  </div>
  <div class="stats">${stats
    .slice(0, 3)
    .map((s) => `<div class="stat"><b>${esc(s.value)}</b><small>${esc(s.label)}</small></div>`)
    .join('')}</div>
  </body></html>`;
}

/** Reads a project's `stats:` list ({ value: "…", label: "…" } lines). */
function stats(file) {
  const text = readFileSync(file, 'utf8').split('---')[1] ?? '';
  const block = text.split(/^stats:\s*$/m)[1] ?? '';
  return [...block.matchAll(/^\s+- \{ value: "([^"]+)", label: "([^"]+)" \}/gm)].map((m) => ({ value: m[1], label: m[2] }));
}

const cards = [
  {
    file: 'home',
    brand: 'Portfolio',
    eyebrow: 'AI Engineer · Edinburgh',
    title: 'Ben Sharpe',
    line: 'My AI system saves a tile business 10 hours of admin a week.',
    // The same three figures as the top of the CV page.
    stats: [
      { value: '~10 hours', label: 'freed up per week at Collinson Ceramics' },
      { value: '15+', label: 'daily users of the system' },
      { value: 'Expected First', label: 'BSc Computer Science (AI), 2027' },
    ],
  },
];
const dir = join(root, 'src/content/projects');
for (const name of readdirSync(dir)) {
  const p = frontmatter(join(dir, name));
  if (p.status !== 'live') continue;
  cards.push({
    file: name.replace(/\.mdx?$/, ''),
    brand: 'Ben Sharpe · AI Engineer',
    eyebrow: `${p.type} · ${p.year}`,
    title: p.title,
    line: p.outcome,
    stats: stats(join(dir, name)),
  });
}

const tmp = mkdtempSync(join(tmpdir(), 'social-'));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const c of cards) {
  // A real file (not setContent), so the page may load the local font files.
  const html = join(tmp, `${c.file}.html`);
  writeFileSync(html, card(c));
  await page.goto(`file://${html}`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(root, 'public/social', `${c.file}.png`) });
  console.log(`public/social/${c.file}.png`);
}
await browser.close();
