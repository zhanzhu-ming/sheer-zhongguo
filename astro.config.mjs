import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://www.sheerherb.cn',
  output: 'server',
  adapter: vercel(),
});
