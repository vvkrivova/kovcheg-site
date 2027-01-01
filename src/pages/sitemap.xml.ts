import type { APIRoute } from 'astro';
import { SPECIALISTS } from '../data/team';

const STATIC_ROUTES = [
  '/',
  '/rehab/',
  '/detox/',
  '/consultations/',
  '/relapse/',
  '/drug-test/',
  '/business/',
  '/relatives/',
  '/prices/',
  '/team/',
  '/about/',
  '/legal/',
  '/reviews/',
  '/faq/',
  '/vacancies/',
  '/contacts/',
];

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = ({ site }) => {
  const siteOrigin = site ?? new URL('https://kovcheg-samara.ru');
  const basePrefix = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');

  const routes = [
    ...STATIC_ROUTES,
    ...SPECIALISTS.map((sp) => `/team/${sp.slug}/`),
  ];

  const urls = routes
    .map((route) => {
      const loc = new URL(`${basePrefix}${route}`, siteOrigin).toString();
      return `  <url>\n    <loc>${escapeXml(loc)}</loc>\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
