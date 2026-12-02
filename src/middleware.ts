import { defineMiddleware } from 'astro:middleware';

const localePrefix = /^(zh|zh-cn|zh-hans|en)$/i;

export const onRequest = defineMiddleware((context, next) => {
  const { pathname, search } = context.url;
  const segments = pathname.split('/').filter(Boolean);
  const locale = segments[0];

  if (!locale || !localePrefix.test(locale)) {
    return next();
  }

  const rest = segments.slice(1).join('/');
  const keepSlash = pathname.endsWith('/') && rest.length > 0;
  const destination = `${rest ? `/${rest}` : '/'}${keepSlash ? '/' : ''}${search}`;
  return context.redirect(destination, 301);
});
