# Vercel 迁移与修复记录

本压缩包以收到的 `sheer-zhongguo-main.zip` 为基础修改，保留原有页面、产品资料、新闻内容、图片、Supabase schema 和 SEO 页面结构。

## 本次修改

1. 确认并保留 `@astrojs/vercel` Adapter；项目已经是 Astro + Vercel 结构，因此没有添加不必要的 `vercel.json`。
2. 将 `package.json` 的 Node.js 最低版本声明为 `>=22.19.0`，与锁文件中 `undici@8.14.0` 的 Node 引擎要求一致。
3. 修正 `package-lock.json` 根依赖元数据：`@supabase/supabase-js` 的范围同步为 `^2.120.0`，与 `package.json` 一致；锁文件中实际锁定版本仍为 `2.120.0`。
4. 调整 `src/pages/api/contact.ts` 的环境变量读取：Vercel Node.js Function 优先从运行时 `process.env` 读取；本地 `astro dev` 才回退到 `import.meta.env`，避免将生产构建时的密钥值作为首选来源。
5. 更新 README 的 Node.js 版本、安装命令和 Vercel 配置说明。
6. 删除 ZIP 中遗留的 `.wrangler/` 本地缓存目录；该目录不是网站源码，也不应进入部署包。

## Vercel 部署设置

- Framework Preset：`Astro`
- Node.js：`22.x`，版本至少 `22.19.0`
- Build Command：`npm run build`
- Output Directory：保持自动检测，不要手动指定 `dist`
- Environment Variables：
  - `SUPABASE_URL`
  - `SUPABASE_SECRET_KEY`（新版 `sb_secret_...`）或 `SUPABASE_SERVICE_ROLE_KEY`（旧版 `service_role` JWT）
- Production 和 Preview 环境都要设置所需变量；修改变量后重新部署。
- 在 Supabase SQL Editor 执行 `supabase/schema.sql`。

## 重要说明

- Astro 官方 Vercel Adapter 已负责生成 Vercel 部署产物，通常不需要额外 `vercel.json`。
- 询盘 API 除写入 Supabase 外，还会转发到 SheerDDS 询盘后台；该外部接口也必须在部署后实测。
- 本次执行环境无法连接 npm registry（DNS 返回 `EAI_AGAIN`），因此未能完成 `npm ci` 和 `npm run build`。JSON、锁文件一致性和源码静态检查已完成，但最终构建与线上询盘测试仍需在可联网的本地环境或 Vercel 中执行。
- 不要把真实 Supabase Secret Key 写入仓库或 `.env.example`。
