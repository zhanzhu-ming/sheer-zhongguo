import type { APIRoute } from 'astro';
import { allNews } from '../data/news';
import { allProducts } from '../data/products';
import { escapeXml, pageUrl, siteOrigin } from '../lib/site';

export const prerender = true;

type SitemapEntry = {
  path: string;
  changefreq: 'weekly' | 'monthly' | 'yearly';
  priority: string;
  lastmod?: string;
};

const staticPages: SitemapEntry[] = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/products/', changefreq: 'weekly', priority: '0.9' },
  { path: '/about/', changefreq: 'monthly', priority: '0.8' },
  { path: '/contact/', changefreq: 'monthly', priority: '0.8' },
  { path: '/news/', changefreq: 'weekly', priority: '0.7' },
];

export const GET: APIRoute = ({ site }) => {
  const origin = siteOrigin(site);

  const entries: SitemapEntry[] = [
    ...staticPages,
    ...allProducts.map((product) => ({
      path: `/products/${product.slug}/`,
      changefreq: 'monthly' as const,
      priority: '0.7',
    })),
    ...allNews.map((article) => ({
      path: `/news/${article.slug}/`,
      changefreq: 'yearly' as const,
      priority: '0.6',
      lastmod: article.date,
    })),
  ];

  const urls = entries
    .map((entry) => {
      const loc = escapeXml(pageUrl(origin, entry.path));
      const lastmod = entry.lastmod ? `\n    <lastmod>${escapeXml(entry.lastmod)}</lastmod>` : '';
      return `  <url>\n    <loc>${loc}</loc>${lastmod}\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
