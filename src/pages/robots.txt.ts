import type { APIRoute } from 'astro';

const PRODUCTION_HOSTS = new Set(['kovcheg-samara.ru', 'www.kovcheg-samara.ru']);

export const GET: APIRoute = ({ site }) => {
  const siteOrigin = site ?? new URL('https://kovcheg-samara.ru');
  const basePrefix = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  const noindexEnv = String(import.meta.env.ASTRO_NOINDEX ?? '').toLowerCase();
  const isNoindex =
    noindexEnv === '1' ||
    noindexEnv === 'true' ||
    !PRODUCTION_HOSTS.has(siteOrigin.hostname.toLowerCase());

  const sitemapUrl = new URL(`${basePrefix}/sitemap.xml`, siteOrigin).toString();
  const body = isNoindex
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
