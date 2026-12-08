import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://www.sheerherb.cn',
  trailingSlash: 'always',
  output: 'server',
  adapter: vercel(),
});
