import type { NewsArticle, NewsCategory } from '../data/news';
import type { Product } from '../data/products';
import { fileUrl, pageUrl, SITE, SITE_ORIGIN } from './site';

export type Breadcrumb = { name: string; path: string };

export type PageType = 'WebPage' | 'CollectionPage' | 'AboutPage' | 'ContactPage' | 'ItemPage';

export function canonicalPath(pathname: string) {
  return pageUrl(SITE_ORIGIN, pathname);
}

export function assetUrl(path: string) {
  if (/^https?:\/\//i.test(path)) return path;
  return fileUrl(SITE_ORIGIN, path);
}

export function socialImage(path?: string) {
  const fallback = SITE.defaultImage;
  if (!path) return assetUrl(fallback);
  if (path.endsWith('.svg')) return assetUrl(fallback);
  return assetUrl(path);
}

/**
 * 截断文本。默认 155 字符，适配 Google 元描述展示长度（约 150–160）。
 * 原默认 120 过短，是审计「元描述过短」的主要原因之一。
 */
export function clip(text: string, max = 155) {
  const value = text.replace(/\s+/g, ' ').trim();
  if (value.length <= max) return value;
  return `${value.slice(0, max - 1)}…`;
}

export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function organizationNode() {
  return {
    '@type': ['Organization', 'Manufacturer'],
    '@id': `${SITE_ORIGIN}/#organization`,
    name: SITE.legalName,
    alternateName: [SITE.brand, SITE.shortName, '新维禾'],
    url: pageUrl(SITE_ORIGIN, '/'),
    logo: {
      '@type': 'ImageObject',
      url: assetUrl(SITE.logo),
    },
    image: assetUrl(SITE.defaultImage),
    email: SITE.email,
    telephone: SITE.phoneIntl,
    foundingDate: SITE.foundingDate,
    brand: { '@type': 'Brand', name: SITE.brand },
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.office.street,
      addressLocality: SITE.office.locality,
      addressRegion: SITE.office.region,
      addressCountry: SITE.office.country,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE.phoneIntl,
      email: SITE.email,
      contactType: 'sales',
      availableLanguage: ['zh-CN', 'en'],
    },
  };
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_ORIGIN}/#website`,
    url: pageUrl(SITE_ORIGIN, '/'),
    name: SITE.name,
    alternateName: SITE.brand,
    inLanguage: 'zh-CN',
    description: SITE.description,
    publisher: { '@id': `${SITE_ORIGIN}/#organization` },
  };
}

export function webPageNode(opts: {
  url: string;
  title: string;
  description: string;
  type?: PageType;
  image?: string;
}) {
  const node: Record<string, unknown> = {
    '@type': opts.type ?? 'WebPage',
    '@id': `${opts.url}#webpage`,
    url: opts.url,
    name: opts.title,
    description: opts.description,
    inLanguage: 'zh-CN',
    isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
    about: { '@id': `${SITE_ORIGIN}/#organization` },
    publisher: { '@id': `${SITE_ORIGIN}/#organization` },
  };
  if (opts.image) {
    node.primaryImageOfPage = {
      '@type': 'ImageObject',
      url: socialImage(opts.image),
    };
  }
  return node;
}

export function breadcrumbNode(items: Breadcrumb[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: pageUrl(SITE_ORIGIN, item.path),
    })),
  };
}

export function itemListNode(items: { name: string; path: string }[]) {
  return {
    '@type': 'ItemList',
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: pageUrl(SITE_ORIGIN, item.path),
    })),
  };
}

export function productNode(product: Product) {
  const url = pageUrl(SITE_ORIGIN, `/products/${product.slug}/`);
  const properties = [
    { name: '规格', value: product.spec },
    { name: '英文品名', value: product.enName },
    { name: '提取来源', value: product.source },
    { name: '检测方式', value: product.testMethod },
    { name: 'CAS', value: product.cas },
  ].filter((item) => item.value && item.value !== '不适用（多组分原料，无单一化学单体）');

  return {
    '@type': 'Product',
    '@id': `${url}#product`,
    name: product.title,
    alternateName: product.enName,
    description: product.overview || productTitle(product),
    image: assetUrl(product.image),
    sku: product.slug,
    category: product.categoryLabel,
    brand: { '@type': 'Brand', name: SITE.brand },
    manufacturer: { '@id': `${SITE_ORIGIN}/#organization` },
    material: product.source,
    additionalProperty: properties.map((item) => ({
      '@type': 'PropertyValue',
      name: item.name,
      value: item.value,
    })),
    url,
  };
}

export function articleNode(article: NewsArticle) {
  const url = pageUrl(SITE_ORIGIN, `/news/${article.slug}/`);
  return {
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: article.title,
    description: article.excerpt,
    image: socialImage(article.image),
    datePublished: article.date,
    dateModified: article.date,
    inLanguage: 'zh-CN',
    articleSection: article.categoryLabel,
    author: { '@id': `${SITE_ORIGIN}/#organization` },
    publisher: { '@id': `${SITE_ORIGIN}/#organization` },
    mainEntityOfPage: { '@id': `${url}#webpage` },
    url,
  };
}

export function buildJsonLd(nodes: object[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': [organizationNode(), websiteNode(), ...nodes],
  };
}

/**
 * 产品页标题：目标 30–60 字符，包含品名、规格要点、品类、品牌。
 * 原模板偏短，易被审计工具标记为「标题过短」。
 */
export function productTitle(product: Product) {
  const parts = [product.title];
  if (product.spec) parts.push(product.spec);
  parts.push(product.categoryLabel);
  parts.push('西安新维禾 SHEERHERB');
  return parts.join('｜');
}

/**
 * 产品元描述：目标约 120–155 字符，含规格、用途提示、询盘引导。
 */
export function productDescription(product: Product) {
  const overview = (product.overview || `${product.title}，规格 ${product.spec || '以批次 COA 为准'}`)
    .replace(/具体指标以批次 COA 为准。?/g, '')
    .trim();
  const ended = overview.endsWith('。') ? overview : `${overview}。`;
  const specBit =
    product.spec && !overview.includes(product.spec) ? `规格 ${product.spec}。` : '';
  const enBit = product.enName ? `${product.enName}。` : '';
  return clip(
    `${ended}${specBit}${enBit}西安新维禾（SHEERHERB）供应，可询盘样品、报价与批次 COA、TDS 文件。`,
  );
}

/**
 * 新闻标题：保证品牌与主题完整。
 */
export function newsTitle(article: NewsArticle) {
  return `${article.title}｜脂质体与植物提取物观察｜西安新维禾`;
}

export function newsCategoryTitle(label: string) {
  return `${label}｜脂质体原料与植物提取物资讯｜西安新维禾 SHEERHERB`;
}

export const newsCategoryCopy: Record<
  NewsCategory,
  { description: string; keywords: string; intro: string }
> = {
  insight: {
    description:
      '西安新维禾行业洞察：脂质体原料、标准化植物提取物市场趋势与政策口径，帮助品牌把询盘写成可核对的规格与文件要求。',
    keywords: '脂质体市场,植物提取物行业,NMN政策,原料询盘,西安新维禾,SHEERHERB',
    intro: '行业观察与政策口径，用来判断询盘怎么写。',
  },
  knowledge: {
    description:
      '西安新维禾产品知识：脂质体维生素C、谷胱甘肽、粉末与液体形态、包封率、粒径与吸收，按规格与检测方法拆开说明，便于选型与合同约定。',
    keywords: '脂质体维生素C,包封率,脂质体谷胱甘肽,粉末脂质体,原料选型,西安新维禾',
    intro: '产品选型、规格拆分与检测方法说明。',
  },
  company: {
    description:
      '西安新维禾企业动态：工厂、ISO/清真/有机认证与对外交流。规格、含量与包封率仍以书面确认和批次 COA 为准。',
    keywords: '西安新维禾,SHEERHERB,植物提取物工厂,企业动态,脂质体原料',
    intro: '工厂、认证与对外交流。交付仍看书面规格和批次 COA。',
  },
};
