/** Canonical origin from astro.config.mjs `site`. */
export const SITE_ORIGIN = 'https://www.sheerherb.cn';

export const SITE = {
  origin: SITE_ORIGIN,
  name: '西安新维禾 SHEERHERB',
  legalName: '西安新维禾有机生物科技有限公司',
  brand: 'SHEERHERB',
  shortName: '西安新维禾',
  tagline: '植物提取物、脂质体与天然营养原料',
  description:
    '西安新维禾（SHEERHERB）面向中国大陆营养健康、功能食品及化妆品产业客户，提供脂质体原料、天然植物提取物、果蔬粉及植物蛋白等原料与定制开发服务。产品规格、检测指标与适用范围以正式技术资料及批次 COA 为准。',
  defaultTitle: '西安新维禾｜植物提取物、脂质体原料与天然营养原料供应商',
  defaultImage: '/images/hero-home.jpg',
  logo: '/images/brand/logo.png',
  email: 'sales@sheerherb.com',
  phone: '19591570368',
  phoneIntl: '+86-19591570368',
  foundingDate: '2017-06',
  icp: '陕ICP备18012816号-3',
  keywords:
    '脂质体原料,植物提取物,果蔬粉,植物蛋白,天然色素,脂质体维生素C,西安新维禾,SHEERHERB',
  office: {
    street: '雁塔区西沣路56号万科汇智中心1号楼1204',
    locality: '西安市',
    region: '陕西省',
    country: 'CN',
  },
  factory: {
    street: '经济技术开发区草滩六路绘锦创业园',
    locality: '西安市',
    region: '陕西省',
    country: 'CN',
  },
} as const;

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
