// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// The public address of the site, used for canonical links, the sitemap and link previews.
// Preview copies on workers.dev point their canonical links here, so search engines
// list only bensharpe.dev.
const SITE = process.env.SITE_URL ?? 'https://bensharpe.dev';

export default defineConfig({
  site: SITE,
  // MDX lets a project's write-up place components (diagrams, cards) between paragraphs.
  integrations: [mdx()],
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
