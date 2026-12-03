# Ben Sharpe · portfolio site

The code behind **[bensharpe.ben-sharpe.workers.dev](https://bensharpe.ben-sharpe.workers.dev)**, the portfolio of Ben Sharpe, a final-year Computer Science (Artificial Intelligence) student at Heriot-Watt University, graduating in 2027.

Each project page leads with an interactive demo you can play in the browser:

- **Order-reading AI** (Collinson Ceramics): an AI that reads supplier purchase orders, flags anything it's unsure of, and feeds the staff's planning app. Try a working copy of the app.
- **Order Planner agent**: a tool-calling AI agent, replayed from real recorded runs. Its code is at [BenSharpe05/order-planner](https://github.com/BenSharpe05/order-planner).
- **English to German translation**: a Bi-LSTM vs a Transformer, with an attention heatmap built from real model weights.

All demo data is invented. The translation coursework code stays private, so only exported results are published here.

## How the site is built

- **[Astro](https://astro.build) + TypeScript (strictest)**, built to static HTML. Each demo is plain HTML, CSS and a small script, so there's no UI framework.
- **Content as data:** every project is one Markdown file in `src/content/projects/`, checked against a schema in `src/content.config.ts`. Adding a project means adding a file.
- **Design system:** all colours, type, spacing and motion come from tokens in `src/styles/tokens.css`. The unlisted `/design/` page shows every one of them.
- **Accessible and calm:** no horizontal scroll at 360px, 44px tap targets, and `prefers-reduced-motion` respected. Nothing moves until the visitor does something.
- **Hosting:** Cloudflare Workers (static assets). `main` deploys to production and every pull request gets its own preview link.
- **CI on every pull request:** type checks, a build, a broken-link check, a privacy check (no secrets, phone numbers or private files) and Lighthouse (performance ≥ 90, accessibility ≥ 95, best practices ≥ 95).

## Run it locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run verify   # everything CI checks, except Lighthouse
```

`CLAUDE.md` is the full guide to the structure and the rules the site follows.
