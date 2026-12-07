/** Canonical origin from astro.config.mjs `site`. */
export const SITE_ORIGIN = 'https://www.sheerherb.cn';

export function siteOrigin(site?: URL | undefined) {
  return site?.origin ?? SITE_ORIGIN;
}

/** Page URLs use a trailing slash to match in-site links. File URLs do not. */
export function pageUrl(origin: string, path: string) {
  const base = origin.replace(/\/+$/, '');
  if (!path || path === '/') return `${base}/`;
  const withLeading = path.startsWith('/') ? path : `/${path}`;
  return withLeading.endsWith('/') ? `${base}${withLeading}` : `${base}${withLeading}/`;
}

export function fileUrl(origin: string, path: string) {
  const base = origin.replace(/\/+$/, '');
  const withLeading = path.startsWith('/') ? path : `/${path}`;
  return `${base}${withLeading}`;
}

export function escapeXml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}
