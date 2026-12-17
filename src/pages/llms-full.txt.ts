import type { APIRoute } from 'astro';
import { allNews } from '../data/news';
import { allProducts, categories, categoryMeta } from '../data/products';
import { fileUrl, pageUrl, siteOrigin } from '../lib/site';

export const prerender = true;

/**
 * 完整版 llms-full.txt：产品与新闻全量索引，供需要详细目录的 AI / 工具使用。
 * 简洁企业说明见 /llms.txt
 */
function linkLine(title: string, href: string, note?: string) {
  return note ? `- [${title}](${href}): ${note}` : `- [${title}](${href})`;
}

export const GET: APIRoute = ({ site }) => {
  const origin = siteOrigin(site);
  const home = pageUrl(origin, '/');
  const about = pageUrl(origin, '/about/');
  const products = pageUrl(origin, '/products/');
  const news = pageUrl(origin, '/news/');
  const contact = pageUrl(origin, '/contact/');

  const productSections = categories
    .map((category) => {
      const items = allProducts.filter((product) => product.category === category.key);
      const lines = items.map((product) => {
        const note = [product.enName, product.spec].filter(Boolean).join(' · ');
        return linkLine(product.title, pageUrl(origin, `/products/${product.slug}/`), note);
      });
      return `## ${category.label}\n\n${lines.join('\n')}`;
    })
    .join('\n\n');

  const newsLines = allNews.map((article) =>
    linkLine(
      article.title,
      pageUrl(origin, `/news/${article.slug}/`),
      `${article.date} · ${article.categoryLabel}`,
    ),
  );

  const body = `# 西安新维禾 SHEERHERB — 完整目录

> 本文件为产品与新闻全量索引。企业简介与核心入口见 ${fileUrl(origin, '/llms.txt')}。

Base URL: ${home}

公司创立于 2017 年 6 月，相关业务自 2010 年起在西安开展。生产、研发与检测基地位于西安经济技术开发区草滩六路绘锦创业园，销售办公位于西安市雁塔区西沣路 56 号万科汇智中心 1 号楼 1204。网站内容与业务介绍面向中国大陆客户。规格、含量、包封率与检测方法以批次 COA 为准；报价、样品、定制规格和技术文件请通过合作咨询页提交。

- 电话：19591570368
- 邮箱：sales@sheerherb.com
- 证书扫描件：ISO 9001、ISO 22000、IFANCA 清真、MUI 清真、USDA 有机

## 主要页面

${linkLine('首页', home, '公司概览、产品服务与代表原料')}
${linkLine('关于我们', about, '公司简介、发展历程、工厂与认证')}
${linkLine('产品中心', products, '食品添加剂、植物提取物、果蔬粉、脂质体与微丸')}
${categories.map((category) => linkLine(category.label, pageUrl(origin, `/products/${category.key}/`), categoryMeta[category.key]?.intro)).join('\n')}
${linkLine('中文采购知识中心', pageUrl(origin, '/knowledge/'), '植物原料选型、质量检测、COA 审核与供应商评估')}
${linkLine('新闻资讯', news, '行业洞察、产品知识与企业动态')}
${linkLine('合作咨询', contact, '询盘、样品、报价、COA 与 OEM 定制')}
${linkLine('网站地图', pageUrl(origin, '/sitemap/'), '全部页面入口')}
${linkLine('简洁说明 (llms.txt)', fileUrl(origin, '/llms.txt'), 'AI 快速了解企业')}

${productSections}

## 新闻资讯

${newsLines.join('\n')}

## 中国市场采购与技术知识\n\n${linkLine('采购知识中心', pageUrl(origin, '/knowledge/'), '供应商评估、规格选型、质量检测与 COA 审核')}\n\n## Optional

${linkLine('Sitemap', fileUrl(origin, '/sitemap.xml'), '全部可索引页面')}
${linkLine('工厂实景', `${about}#factory`, '绘锦创业园生产与检测基地')}
${linkLine('认证资质', `${about}#certs`, 'ISO、清真与有机证书扫描件')}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
