import type { APIRoute } from 'astro';
import { LESSONS } from '@/data/curriculum';

const SITE = 'https://promptpandadaily.github.io';

const STATIC_ROUTES = [
  '/',
  '/tracks/',
  '/local-ai-lab/',
  '/projects/',
  '/playground/',
  '/output-decoder/',
  '/glossary/',
  '/terminal-reference/',
  '/languages/',
  '/careers/',
  '/repos/',
  '/library/',
  '/research/',
  '/dashboard/',
  '/courses/foundations-mastery/',
  '/courses/python-mastery/',
  '/courses/javascript-mastery/',
  '/courses/sql-mastery/',
  '/courses/math-mastery/',
  '/courses/fullstack-system-design/',
  '/courses/prompt-engineering-mastery/',
  '/courses/ai-engineering-mastery/',
  '/courses/ml-mlops-mastery/',
  '/courses/cybersecurity-mastery/',
  '/courses/fde-mastery/',
  '/courses/free-video-mastery/',
  '/courses/systems-languages/',
];

export const GET: APIRoute = () => {
  const today = new Date().toISOString().slice(0, 10);
  const urls = [
    ...STATIC_ROUTES,
    ...LESSONS.map((l) => `/tracks/${l.slug}/`),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map((route) => {
    const priority = route === '/' ? '1.0' : route.startsWith('/courses/') || route === '/tracks/' ? '0.9' : '0.8';
    return `  <url>
    <loc>${SITE}${route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
  </url>`;
  })
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
