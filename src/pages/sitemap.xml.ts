import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const SITE = 'https://metarics.nandanvarma.com';

/** Static sitemap: every public page, matching the no-trailing-slash canonical URLs. */
export const GET: APIRoute = async () => {
  const events = await getCollection('events');
  const posts = await getCollection('posts');
  const paths = [
    '/',
    '/about',
    '/timeline',
    '/events',
    '/blog',
    ...events.map((event) => `/events/${event.id}`),
    ...posts.map((post) => `/blog/${post.id}`),
  ];
  const urls = paths
    .map((path) => `  <url><loc>${new URL(path, SITE).href}</loc></url>`)
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
