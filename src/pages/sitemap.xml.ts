/**
 * sitemap.xml: the list of public pages, so search engines find every one.
 * Project pages come from the content files, so new projects appear here
 * automatically. The design reference and 404 page are left out on purpose.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  const projects = await getCollection('projects', ({ data }) => data.status === 'live');
  const paths = ['/', '/about/', '/cv/', ...projects.map((p) => `/work/${p.id}/`)];
  const urls = paths.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
