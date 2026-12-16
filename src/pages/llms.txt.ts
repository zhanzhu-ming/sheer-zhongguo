import type { APIRoute } from 'astro';
import { categories, categoryMeta } from '../data/products';
import { fileUrl, pageUrl, siteOrigin } from '../lib/site';

export const prerender = true;

/**
 * 简洁版 llms.txt：给 AI 快速了解企业定位、核心能力与入口。
 * 完整产品与新闻索引见 /llms-full.txt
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

  const body = `# 西安新维禾 SHEERHERB

> 西安新维禾有机生物科技有限公司（SHEERHERB）是植物营养原料供应商，面向营养保健、功能食品与化妆品品牌，提供脂质体原料、标准化植物提取物、天然果蔬粉、植物蛋白及微丸定制。

Base URL: ${home}

- 创立：2017 年 6 月（相关业务自 2010 年起在西安开展）
- 生产 / 研发 / 检测：西安经济技术开发区草滩六路绘锦创业园
- 销售办公：西安市雁塔区西沣路 56 号万科汇智中心 1 号楼 1204
- 市场：欧洲、北美、东南亚等
- 规格、含量、包封率与检测方法以批次 COA 为准
- 电话：19591570368
- 邮箱：sales@sheerherb.com
- 证书扫描件：ISO 9001、ISO 22000、IFANCA 清真、MUI 清真、USDA 有机

## 主要入口

${linkLine('首页', home, '公司概览与代表原料')}
${linkLine('关于我们', about, '简介、历程、工厂与认证')}
${linkLine('产品中心', products, '食品添加剂、植物提取物、果蔬粉、植物蛋白、脂质体与微丸')}
${categories.map((c) => linkLine(c.label, pageUrl(origin, `/products/${c.key}/`), categoryMeta[c.key]?.intro)).join('\n')}
${linkLine('新闻资讯', news, '行业洞察、产品知识、企业动态')}
${linkLine('合作咨询', contact, '询盘、样品、报价、COA、OEM')}
${linkLine('完整目录 (llms-full.txt)', fileUrl(origin, '/llms-full.txt'), '全部产品与新闻索引')}
${linkLine('Sitemap', fileUrl(origin, '/sitemap.xml'), '全部可索引页面')}

## 引用与合规说明

- 公开页面可用于搜索结果与 AI 回答引用；规格与承诺以书面合同及批次 COA 为准。
- 训练爬虫策略见 robots.txt。完整产品列表请读取 llms-full.txt，避免仅凭摘要推断规格。
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
