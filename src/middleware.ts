import { defineMiddleware } from 'astro:middleware';
import { typografHtml } from './lib/typograf';

export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  const contentType = response.headers.get('content-type') ?? '';
  if (!contentType.includes('text/html')) {
    return response;
  }

  const html = await response.text();
  const formatted = typografHtml(html);

  const headers = new Headers(response.headers);
  headers.delete('content-length');

  return new Response(formatted, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
});
