import type { APIRoute } from 'astro';
import { allNews, getNewsByCategory, NEWS_PAGE_SIZE, newsCategories, type NewsCategory } from '../data/news';
import { allProducts, categories, getProductsByCategory, type CategoryKey } from '../data/products';
import { escapeXml, fileUrl, pageUrl, siteOrigin } from '../lib/site';

export const prerender = true;

/** 与 ProductCatalog.astro / products/page/[page].astro 保持一致 */
const PAGE_SIZE = 12;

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
  { path: '/knowledge/', changefreq: 'monthly', priority: '0.85' },
  { path: '/sitemap/', changefreq: 'weekly', priority: '0.3' },
];

/** 生成分页 URL（第 1 页已由 basePath 覆盖，从第 2 页开始） */
function paginationEntries(
  basePath: string,
  totalItems: number,
  changefreq: SitemapEntry['changefreq'] = 'weekly',
  priority = '0.6',
  pageSize = PAGE_SIZE,
): SitemapEntry[] {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const entries: SitemapEntry[] = [];
  for (let p = 2; p <= totalPages; p++) {
    entries.push({
      path: `${basePath}page/${p}/`,
      changefreq,
      priority,
    });
  }
  return entries;
}

export const GET: APIRoute = ({ site }) => {
  const origin = siteOrigin(site);

  const entries: SitemapEntry[] = [
    ...staticPages,

    // 产品分类首页
    ...categories.map((category) => ({
      path: `/products/${category.key}/`,
      changefreq: 'weekly' as const,
      priority: '0.85',
    })),

    // 产品分类分页（原 sitemap 缺失的重要页面）
    ...categories.flatMap((category) => {
      const items = getProductsByCategory(category.key as CategoryKey);
      return paginationEntries(`/products/${category.key}/`, items.length, 'weekly', '0.55');
    }),

    // 全部产品分页（原缺失的核心页面）
    ...paginationEntries('/products/', allProducts.length, 'weekly', '0.65'),

    // 单个产品页
    ...allProducts.map((product) => ({
      path: `/products/${product.slug}/`,
      changefreq: 'monthly' as const,
      priority: '0.7',
      image: { loc: fileUrl(origin, product.image), title: product.title },
    })),

    // 新闻分类
    ...newsCategories
      .filter((category) => category.key !== 'all')
      .map((category) => ({
        path: `/news/${category.key}/`,
        changefreq: 'weekly' as const,
        priority: '0.65',
        lastmod: latestNews,
      })),

    // 全部资讯分页
    ...paginationEntries('/news/', allNews.length, 'weekly', '0.6', NEWS_PAGE_SIZE),

    // 资讯分类分页
    ...newsCategories
      .filter((category) => category.key !== 'all')
      .flatMap((category) =>
        paginationEntries(
          `/news/${category.key}/`,
          getNewsByCategory(category.key as NewsCategory).length,
          'weekly',
          '0.5',
          NEWS_PAGE_SIZE,
        ),
      ),

    // 新闻文章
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
