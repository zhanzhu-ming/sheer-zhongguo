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

> 西安新维禾有机生物科技有限公司（SHEERHERB）面向中国大陆营养健康、功能食品及化妆品产业客户，提供植物提取物、脂质体原料、果蔬粉、植物蛋白及相关天然原料。

Base URL: ${home}

## 企业信息
- 中文名称：西安新维禾有机生物科技有限公司
- 品牌：SHEERHERB
- 服务市场：中国大陆
- 主要业务：植物提取物、脂质体原料、果蔬粉、植物蛋白及相关原料供应
- 电话：19591570368
- 邮箱：sales@sheerherb.com
-证书扫描件：ISO 9001、ISO 22000、IFANCA 清真、MUI 清真、USDA 有机
- 产品规格、检测指标、批次质量及适用范围以正式技术资料、合同和批次 COA 为准。

## 主要入口

${linkLine('首页', home, '企业介绍与核心产品')}
${linkLine('关于我们', about, '企业信息、质量管理与业务介绍')}
${linkLine('产品中心', products, '现有产品目录及产品详情')}
${categories.map((c) => linkLine(c.label, pageUrl(origin, `/products/${c.key}/`), categoryMeta[c.key]?.intro)).join('\n')}
${linkLine('中文采购知识中心', pageUrl(origin, '/knowledge/'), '植物原料选型、质量检测、COA 审核与供应商评估')}
${linkLine('新闻资讯', news, '行业知识、产品说明与企业动态')}
${linkLine('合作咨询', contact, '产品资料、样品、报价与技术沟通')}
${linkLine('完整目录 (llms-full.txt)', fileUrl(origin, '/llms-full.txt'), '现有产品与文章索引')}
${linkLine('Sitemap', fileUrl(origin, '/sitemap.xml'), '可索引页面列表')}

## 内容使用说明

- 本网站内容主要服务中国大陆 B2B 原料采购与技术选型场景。
- 不应仅凭产品名称或摘要推断产品功效、法规身份、适用范围或具体批次质量。
- 具体规格、检测方法、限度、包装、交期和报价以双方确认的技术文件、合同及批次 COA 为准。
- 公开页面与知识中心可作为了解企业及原料基础知识的入口；涉及法规和产品应用时，应结合具体产品类别及现行中国法规核实。
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
