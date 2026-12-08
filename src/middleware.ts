import { defineMiddleware } from 'astro:middleware';

const localePrefix = /^(zh|zh-cn|zh-hans|en)$/i;
const productCategoryKeys = new Set([
  'food-additive',
  'botanical-extract',
  'fruit-veg-powder',
  'plant-protein',
  'liposome-pellet',
]);
const newsCategoryKeys = new Set(['insight', 'knowledge', 'company']);

export const onRequest = defineMiddleware((context, next) => {
  const { pathname, search, searchParams } = context.url;
  const segments = pathname.split('/').filter(Boolean);

  if (pathname === '/products/' || pathname === '/products') {
    const cat = searchParams.get('cat') || '';
    if (productCategoryKeys.has(cat)) {
      return context.redirect(`/products/${cat}/`, 301);
    }
  }

  if (pathname === '/news/' || pathname === '/news') {
    const cat = searchParams.get('cat') || '';
    if (newsCategoryKeys.has(cat)) {
      return context.redirect(`/news/${cat}/`, 301);
    }
  }

  const locale = segments[0];
  if (!locale || !localePrefix.test(locale)) {
    return next();
  }

  const rest = segments.slice(1).join('/');
  const keepSlash = pathname.endsWith('/') && rest.length > 0;
  const destination = `${rest ? `/${rest}` : '/'}${keepSlash ? '/' : ''}${search}`;
  return context.redirect(destination, 301);
});
