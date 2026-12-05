# Ben Sharpe's portfolio site

Personal portfolio for Ben Sharpe, a final-year CS (Artificial Intelligence) student at
Heriot-Watt, positioned as an **AI Engineer**. Primary readers are graduate recruiters, often
non-technical: everything must make sense to anyone, with depth underneath for engineers.

Ben is not a web developer and relies on Claude to build and maintain this site. Deliver every
change as a pull request, explain it in plain English, and let the Cloudflare preview link do the
showing.

## Stack

- **Astro + TypeScript (strictest)**, static output. No UI framework yet; add one (e.g. Preact)
  only inside a component that needs it, as an island.
- **Cloudflare Workers (static assets)** via Workers Builds: `main` deploys to production and
  every PR gets a preview URL comment. Config in `wrangler.jsonc` (Worker name `bensharpe`); response
  headers in `public/_headers`. Not Cloudflare Pages (legacy). Setup steps: `docs/cloudflare-setup.md`.
- Fonts are self-hosted via `@fontsource` (IBM Plex Sans / Mono, Latin subset).

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Local dev server at http://localhost:4321 |
| `npm run build` | Build the static site into `dist/` |
| `npm run check` | Type and template check (`astro check`) |
| `npm run check:privacy` | Fail on secrets, phone numbers, private files, forbidden names |
| `npm run check:links` | Fail on broken internal links (run after build) |
| `npm run verify` | All of the above, in CI order |
| `node scripts/social-cards.mjs` | Remake the link-preview pictures in `public/social/` (name, outcome line and the three `stats`). Run after changing a project's title, outcome or stats, or adding a project, then bump `SOCIAL_VERSION` in `BaseLayout.astro` so apps drop their cached copy |

CI (`.github/workflows/ci.yml`) runs all of these plus Lighthouse (`lighthouserc.json`:
performance ≥ 90, accessibility ≥ 95, best practices ≥ 95). Don't merge on red.

## Structure

- `src/styles/tokens.css`: **the Graphite design tokens**. All colours, type sizes, spacing,
  radii and motion come from here. Never hard-code a value a token covers.
- `src/styles/global.css`: fonts, reset, shared utility classes (`.container`, `.eyebrow`, `.mono`, `.lead`).
- `src/layouts/BaseLayout.astro`: page shell (meta tags, header, footer, skip link).
- `src/components/`: `Button`, `Chip`, `ProjectIndex` (list + live
  preview panel), `CvEntry` (one CV entry as a card), `EmailLink` (assembles the email in the browser), header/footer.
- `src/components/previews/`: one animated preview per project, picked by `preview.kind` in the
  project's Markdown. CSS-only; they rest on their finished state and play once when a row is
  hovered (nothing moves while the visitor is idle). Reveal with wipes, not fades, so text keeps
  full contrast.
- `src/data/profile.ts`: the CV, word for word from Ben's PDF (minus phone number and the
  "pushing back" bullet), plus contact links. The CV page and footer read it.
- `src/content/pages/about.md`: the About page's words, all in the frontmatter (claim heading, intro, quick `facts` beside it, labelled `parts` on a shaded band with `**bold**` key phrases and an optional `path` picture, `now` as big numbered cards, then a "Next" card like a project page's; no button row, the footer card has the actions). From Ben's own answers (2026-12-05); don't rewrite them unasked.
- Pages: `/` (home + index), `/about/`, `/cv/` (design agreed with Ben 2026-12-05, mockup "D": opening with
  name + Download PDF button only (Ben removed the contact links), a shaded band of three figures from the CV,
  then a short sticky sidebar (jump links + skills; it must fit on one screen, Ben disliked a tall one) beside
  every entry as a card (Ben liked the cards; plain text in a right column "floated awkwardly"), then a "Next"
  card. Work experience comes first. Earlier rejected: a white sheet (jarring), a spaced-out timeline (too long),
  a PDF-style dark sheet (looked like another site)). A CV entry
  can link to its project page (`project` in `profile.ts`, shown under the bullets; Collinson has one). "Download
  PDF" serves `public/Ben-Sharpe-CV.pdf`, Ben's own CV with the phone number removed. Check any
  new copy of that PDF for a phone number by hand: the privacy check doesn't read PDFs.
- GitHub: Ben allowed links on 2026-12-03 (was banned before). Footer links his profile and this site's own repo; a project page
  can link its public repo via `links` (only Order Planner has one). The coursework code stays private
  (university rules unclear) and the Collinson system has no repo.
- `src/content/projects/*.md|mdx`: **one file per project**, schema in `src/content.config.ts`.
  `status: live | coming-soon | draft`. Adding a project means adding a file; the index scales.
  A `live` project gets a page at `/work/<file name>/` from `src/pages/work/[slug].astro`, in the
  frame in `docs/design-language.md`: opening (title, one line saying what it is (`intro`, else `outcome`), `client` ("Built for" line, every project has one), optional `links` buttons and big `stats`); a shaded band with the overview picture under `leadTitle` (default "How it works"); the demo ("See it work"
  heading via the demo's `head` slot, then the interactive box; each demo kind in `DEMOS` names its `Overview` and `Demo` components), an optional write-up (MDX body;
  `src/components/project/` has `Flow` and `Cards`), then "How it's built" (`build` field, `HowBuilt.astro`: a closed panel of
  technical facts for engineers, optional chart), then "Behind the project" (`role` field, `MyPart.astro`:
  personal, first person: role/job title as on the CV + one line of context, up to five labelled
  passages on how Ben worked, why it went well and what he learnt, then Skills chips + Tech chips
  from `tags`), then `note`. Every new project should fill in `role`. Ben wanted this section to give
  a sense of him, so it may carry more words than the rest of the page. Vary sentence openings:
  Ben dislikes every passage starting with "I". Ben rejected the heading "My part" (he worked solo).
- `src/components/demos/`: one interactive demo per project, picked by `demo.kind` (add new kinds to
  `DEMOS` in `[slug].astro`). A demo opens with a concept picture of the idea (it plays once when
  scrolled into view, and on hover/tap), then the input alone with a play button; the run plays only
  on a click. `AgentReplay` replays the Order Planner's real recorded runs
  (`src/data/order-planner/*.json`, copied from the public order-planner repo). The Collinson page
  (`demos/collinson/`) has its own design, as Ben asked: a five-step system overview (email to app), a whole
  sample PO extracted field by field, and "Try the app", a working copy of the Loading Planner showing only its main Planner Overview screen
  with the sample order already in (no waiting overlay: Ben agreed a locked box hid the app from skimmers) and ONE task: check the quantity the AI was only 64% sure of and save the right
  number (the "safe AI" story; no hand-off animation, Ben found it unnecessary) (Ben dropped the other screens and the other tasks as too much like homework,
  and rejected a still Excel "before and after" picture as underplaying the app) (`src/data/collinson/sample.ts`; invented data only). `ConceptFlow` is the three-box
  concept picture (Order Planner uses it). The translation page (`demos/translation/`) has its own design too:
  a two-lane overview (Bi-LSTM vs Transformer, each with its BLEU bar), "See it work" = an attention
  heatmap written word by word from real weights (`src/data/translation/attention.json`, exported
  from a retrain of Ben's x-large Bi-LSTM; the export holds only words and weights), and "What the
  score missed" (one example from the error analysis; results in `src/data/translation/results.ts`).
- `src/pages/design.astro`: `/design/` reference page showing every token and component
  (noindex, unlinked). Update it when the design system changes.

## Design rules (Graphite)

- **Read `docs/design-language.md` first.** Core rule (Ben, 2026-12-04): every project page has the
  same frame (opening, shaded overview band, demo, reading column, shaded "Behind the project" band,
  next project); only the middle (overview picture and demo) is unique per project.

- **Clarity first (Ben's rule):** every page must be understood at a glance by a skimming recruiter,
  even at the cost of detail. One plain sentence of what it is, the result visible without a click,
  very little text. No multi-section write-ups unless Ben asks.
- Dark only, mono palette, no accent colour: the work supplies the colour.
- Sections are set apart by space (`--s-8`), not full-width rules (Ben found section/rule/section repetitive,
  2026-12-04). Rules stay only inside lists and tables.
- Smallest text is `--t-xs` (12px). Chips use the body font (skills aren't code). Pills only for things
  you choose (tabs, chips, tags); every action, the back link included, is a rectangle button.
- Demos rest on their finished result shown quietly (grey text, faint squares), never empty boxes;
  the play button replays it bright.
- No dot grid or background texture: Ben tried the cursor dot grid and a dot texture and rejected both
  (2026-12-02). Keep backgrounds plain.
- `--dim` is decoration only. Text uses `--fg` or `--muted` (both pass WCAG AA on `--bg`).
- Motion throughout, but every movement has a job. Text never waits for an animation.
  Effects scale down on touch/phones. Honour `prefers-reduced-motion` (tokens zero the durations;
  canvas/JS effects must check it too).
- No horizontal scroll at 360px width. Tap targets ≥ 44px.
- Design references: plan https://claude.ai/artifact/7eNooTd3SizNwDF4S9Z2WC,
  moodboard (draft 4) https://claude.ai/artifact/8NZmw9oa6FFtRJt6wgmV6t.

## Privacy rules (the privacy check enforces most of these)

- **Never commit** the Collinson Power Platform solution export or anything from it (it holds an
  API key), the Collinson screenshots (real supplier/product/PO data), or the f20nl coursework
  code or model checkpoints. `*.zip` is git-ignored for this reason.
- Collinson Ceramics may be named. Never show real purchase orders, suppliers, products or PO
  numbers; demos use invented data. Don't mention pushing back on the owner's "run it all on an
  LLM" idea.
- Order Planner: describe it only as "a 3-hour case exercise for an AI engineering interview".
  Never name the company that set the exercise. Travis Perkins may be named as the anchor company,
  with a note that data is invented and there is no affiliation.
- f20nl translation project: publish exported results only (e.g. attention weights), never code.
  Ben wrote all the code; the analysis was joint with his partner. Ben chose (2026-12-01) not to
  show a credit line on the page.
- No phone number anywhere (the web CV omits it). Email is shown but obfuscated from bots.

## Launch (done 2026-12-05)

- The site lives at **https://bensharpe.dev** (bought on Cloudflare Registrar, auto-renew on). Both
  `bensharpe.dev` and `www.bensharpe.dev` are custom domains on the `bensharpe` Worker (Production only).
  `SITE` in `astro.config.mjs` is the domain; the old address `bensharpe.ben-sharpe.workers.dev` 301-forwards to it
  via `worker/index.js` (the only server code; `run_worker_first`). Keep `workers_dev: true`: turning it
  off broke PR preview links (`<id>-bensharpe.ben-sharpe.workers.dev`) despite `preview_urls: true`.
- Search engines are allowed (`public/robots.txt`, no `X-Robots-Tag`), and Lighthouse's SEO score is
  a required check. Pages that must stay out of search pass `noindex` to `BaseLayout`
  (`/design/`, the 404 page) and are left out of `src/pages/sitemap.xml.ts`.
