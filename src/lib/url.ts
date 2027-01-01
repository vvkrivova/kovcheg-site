const BASE_PREFIX = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');

const STATIC_FILE_EXT_RE = /\.[a-z0-9]{2,5}$/i;
const SAFE_EXTERNAL_PROTO_RE = /^https:\/\//i;
const DANGEROUS_PROTO_RE = /^(?:javascript|data|vbscript|file):/i;
const BARE_DOMAIN_RE = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}(?:\/[^\s]*)?$/i;

export function normalizeInternalPath(path: string): string {
  const trimmed = path.trim();
  if (!trimmed) return '/';
  if (
    trimmed.startsWith('#') ||
    trimmed.startsWith('mailto:') ||
    trimmed.startsWith('tel:') ||
    /^https?:\/\//i.test(trimmed)
  ) {
    return trimmed;
  }

  const hashIdx = trimmed.indexOf('#');
  const beforeHash = hashIdx === -1 ? trimmed : trimmed.slice(0, hashIdx);
  const hash = hashIdx === -1 ? '' : trimmed.slice(hashIdx);

  const queryIdx = beforeHash.indexOf('?');
  const pathname = queryIdx === -1 ? beforeHash : beforeHash.slice(0, queryIdx);
  const query = queryIdx === -1 ? '' : beforeHash.slice(queryIdx);

  let cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  if (cleanPath !== '/' && !cleanPath.endsWith('/') && !STATIC_FILE_EXT_RE.test(cleanPath)) {
    cleanPath = `${cleanPath}/`;
  }

  return `${cleanPath}${query}${hash}`;
}

export function withBase(path: string): string {
  const normalized = normalizeInternalPath(path);
  if (!BASE_PREFIX || !normalized.startsWith('/')) return normalized;
  if (normalized === BASE_PREFIX || normalized.startsWith(`${BASE_PREFIX}/`)) {
    return normalized;
  }
  return normalized === '/' ? `${BASE_PREFIX}/` : `${BASE_PREFIX}${normalized}`;
}

export function sanitizeHref(
  raw: string | undefined | null,
  fallback = '/contacts/',
): { href: string; isExternal: boolean } {
  const fallbackHref = normalizeInternalPath(fallback);
  const value = (raw ?? '').trim();
  if (!value) {
    return { href: fallbackHref, isExternal: false };
  }
  if (DANGEROUS_PROTO_RE.test(value) || value.startsWith('//')) {
    return { href: fallbackHref, isExternal: false };
  }
  if (SAFE_EXTERNAL_PROTO_RE.test(value)) {
    return { href: value, isExternal: true };
  }
  if (value.startsWith('/')) {
    return { href: normalizeInternalPath(value), isExternal: false };
  }
  if (BARE_DOMAIN_RE.test(value)) {
    return { href: `https://${value}`, isExternal: true };
  }
  return { href: fallbackHref, isExternal: false };
}

export function sanitizeExternalUrl(raw: string | undefined | null): string | null {
  const value = (raw ?? '').trim();
  if (!value || DANGEROUS_PROTO_RE.test(value) || value.startsWith('//')) return null;
  if (SAFE_EXTERNAL_PROTO_RE.test(value)) return value;
  if (BARE_DOMAIN_RE.test(value)) return `https://${value}`;
  return null;
}
