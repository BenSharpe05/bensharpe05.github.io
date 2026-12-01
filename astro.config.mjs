// @ts-check
import { defineConfig } from 'astro/config';

// The public address of the site, used for canonical links and social cards.
// Change this to the custom domain (e.g. https://bensharpe.dev) at launch.
// Until launch it's the free workers.dev address (update once Cloudflare shows the real one).
const SITE = process.env.SITE_URL ?? 'https://bensharpe.workers.dev';

export default defineConfig({
  site: SITE,
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
  // Start loading a page when the visitor hovers its link, so clicks feel instant.
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
});
