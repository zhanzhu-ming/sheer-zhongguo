import type { APIRoute } from 'astro';
import { allNews, newsCategories } from '../data/news';
import { allProducts, categories } from '../data/products';
import { escapeXml, fileUrl, pageUrl, siteOrigin } from '../lib/site';

export const prerender = true;

type SitemapEntry = {
  path: string;
  changefreq: 'weekly' | 'monthly' | 'yearly';
  priority: string;
  lastmod?: string;
  image?: { loc: string; title: string };
};

const latestNews = allNews[0]?.date;

const staticPages: SitemapEntry[] = [
  { path: '/', changefreq: 'weekly', priority: '1.0', lastmod: latestNews },
  { path: '/products/', changefreq: 'weekly', priority: '0.9' },
  { path: '/about/', changefreq: 'monthly', priority: '0.8' },
  { path: '/contact/', changefreq: 'monthly', priority: '0.7' },
  { path: '/news/', changefreq: 'weekly', priority: '0.8', lastmod: latestNews },
  { path: '/sitemap/', changefreq: 'weekly', priority: '0.3' },
];

export const GET: APIRoute = ({ site }) => {
  const origin = siteOrigin(site);

  const entries: SitemapEntry[] = [
    ...staticPages,
    ...categories.map((category) => ({
      path: `/products/${category.key}/`,
      changefreq: 'weekly' as const,
      priority: '0.85',
    })),
    ...allProducts.map((product) => ({
      path: `/products/${product.slug}/`,
      changefreq: 'monthly' as const,
      priority: '0.7',
      image: { loc: fileUrl(origin, product.image), title: product.title },
    })),
    ...newsCategories
      .filter((category) => category.key !== 'all')
      .map((category) => ({
        path: `/news/${category.key}/`,
        changefreq: 'weekly' as const,
        priority: '0.65',
        lastmod: latestNews,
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
      const image = entry.image
        ? `\n    <image:image>\n      <image:loc>${escapeXml(entry.image.loc)}</image:loc>\n      <image:title>${escapeXml(entry.image.title)}</image:title>\n    </image:image>`
        : '';
      return `  <url>\n    <loc>${loc}</loc>${lastmod}\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>${image}\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
