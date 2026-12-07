import type { APIRoute } from 'astro';
import { fileUrl, siteOrigin } from '../lib/site';

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const origin = siteOrigin(site);
  const body = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    '',
    `Sitemap: ${fileUrl(origin, '/sitemap.xml')}`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
