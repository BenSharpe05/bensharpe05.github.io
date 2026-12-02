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

function card({ brand, eyebrow, title, line }) {
  return `<!doctype html><html><head><style>
  @font-face { font-family: Plex; font-weight: 400; src: url(${font('ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff2')}); }
  @font-face { font-family: Plex; font-weight: 500; src: url(${font('ibm-plex-sans/files/ibm-plex-sans-latin-500-normal.woff2')}); }
  @font-face { font-family: Plex; font-weight: 600; src: url(${font('ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff2')}); }
  @font-face { font-family: PlexMono; font-weight: 400; src: url(${font('ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2')}); }
  * { margin: 0; box-sizing: border-box; }
  body {
    width: 1200px; height: 630px; padding: 72px 80px;
    display: flex; flex-direction: column; justify-content: space-between;
    background: #0c0e11; color: #eceef1; font-family: Plex;
    background-image: radial-gradient(#252a31 1.5px, transparent 1.6px);
    background-size: 28px 28px; background-position: 14px 14px;
  }
  .brand { display: flex; align-items: center; gap: 18px; font-size: 30px; font-weight: 500; }
  .tile { display: grid; place-items: center; width: 56px; height: 56px; border-radius: 12px;
    background: #eceef1; color: #0c0e11; font-size: 24px; font-weight: 600; letter-spacing: .02em; }
  .eyebrow { font: 400 22px PlexMono; letter-spacing: .12em; text-transform: uppercase; color: #8b939e; margin-bottom: 20px; }
  h1 { font-size: 76px; line-height: 1.05; letter-spacing: -.025em; font-weight: 500; max-width: 1040px; text-wrap: balance; }
  p.line { margin-top: 24px; font-size: 32px; line-height: 1.3; color: #8b939e; max-width: 1040px; text-wrap: balance; }
  .text { background: #0c0e11; box-shadow: 0 0 40px 30px #0c0e11; }
  </style></head><body>
  <div class="brand"><span class="tile">BS</span>${esc(brand)}</div>
  <div class="text">
    <p class="eyebrow">${esc(eyebrow)}</p>
    <h1>${esc(title)}</h1>
    <p class="line">${esc(line)}</p>
  </div>
  </body></html>`;
}

const cards = [
  {
    file: 'home',
    brand: 'Portfolio',
    eyebrow: 'AI Engineer · Edinburgh',
    title: 'Ben Sharpe',
    line: 'I build AI systems that real businesses run on every day.',
  },
];
const dir = join(root, 'src/content/projects');
for (const name of readdirSync(dir)) {
  const p = frontmatter(join(dir, name));
  if (p.status !== 'live') continue;
  cards.push({ file: name.replace(/\.mdx?$/, ''), brand: 'Ben Sharpe · AI Engineer', eyebrow: `${p.type} · ${p.year}`, title: p.title, line: p.outcome });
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
