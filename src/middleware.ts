import { defineMiddleware } from 'astro:middleware';
import { typografHtml } from './lib/typograf';

const BASE_PREFIX = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');

function prefixRootPaths(html: string): string {
  if (!BASE_PREFIX) return html;
  return html.replace(
    /\b(href|src)="\/(?!\/)([^"]*)"/g,
    (full, attr: string, rest: string) => {
      const normalized = `/${rest}`;
      if (normalized === BASE_PREFIX || normalized.startsWith(`${BASE_PREFIX}/`)) {
        return full;
      }
      if (rest === '') {
        return `${attr}="${BASE_PREFIX}/"`;
      }
      return `${attr}="${BASE_PREFIX}/${rest}"`;
    }
  );
}

export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  const contentType = response.headers.get('content-type') ?? '';
  if (!contentType.includes('text/html')) {
    return response;
  }

  const html = await response.text();
  const formatted = prefixRootPaths(typografHtml(html));

  const headers = new Headers(response.headers);
  headers.delete('content-length');

  return new Response(formatted, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
});
