import { defineMiddleware } from 'astro:middleware';
import { typografHtml } from './lib/typograf';

const BASE_PREFIX = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');

function prefixSinglePath(rest: string): string {
  const normalized = `/${rest}`;
  if (normalized === BASE_PREFIX || normalized.startsWith(`${BASE_PREFIX}/`)) {
    return normalized;
  }
  if (rest === '') {
    return `${BASE_PREFIX}/`;
  }
  return `${BASE_PREFIX}/${rest}`;
}

function prefixRootPaths(html: string): string {
  if (!BASE_PREFIX) return html;
  return html
    .replace(
      /(?<=[\s])(href|src|action|poster)="\/(?!\/)([^"]*)"/g,
      (_full, attr: string, rest: string) => `${attr}="${prefixSinglePath(rest)}"`
    )
    .replace(
      /(?<=[\s])srcset="([^"]*)"/g,
      (_full, value: string) => {
        const rewritten = value
          .split(',')
          .map((part) =>
            part.replace(/^(\s*)\/(?!\/)(\S*)/, (_m, lead: string, rest: string) => `${lead}${prefixSinglePath(rest)}`)
          )
          .join(',');
        return `srcset="${rewritten}"`;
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
