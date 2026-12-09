# 西安新维禾 SheerHerb 官网

## 技术栈

- Astro 6（Node.js `>=22.19.0`）
- Vercel（`@astrojs/vercel`，Node.js Serverless Runtime）
- Supabase Database（通过服务端 Supabase JS SDK 写入）
- 询盘接口：`POST /api/contact`

## 1. Supabase 数据库准备

在 Supabase Dashboard → SQL Editor 中执行 `supabase/schema.sql`，创建 `public.inquiries` 表并启用 RLS。

网站服务端使用 Supabase Secret API key（`sb_secret_...`）或旧版 `service_role` JWT 写入。服务端高权限密钥会绕过 RLS，因此：
- 只配置在 Vercel 的 Environment Variables 中；
- 绝不能使用 `PUBLIC_` 前缀；
- 绝不能写入前端脚本、HTML、仓库或 `.env.example`；
- 不要将密钥粘贴到聊天窗口或公开工单；
- 不要给 `anon` / publishable key 开放读取询盘表的策略。

## 2. Vercel 环境变量

在 Vercel Dashboard 打开本项目：

`Project → Settings → Environment Variables`

添加：

| 名称 | 值 |
|---|---|
| `SUPABASE_URL` | `https://你的项目ID.supabase.co` |
| `SUPABASE_SECRET_KEY` | Supabase 新版 `sb_secret_...` |

如果项目仍使用旧版密钥，可改为添加 `SUPABASE_SERVICE_ROLE_KEY`，值必须是旧版 `service_role` JWT。两种服务端密钥只需配置一种。`sb_publishable_...` / anon key 不是服务端高权限密钥，不能用于本接口。

生产、Preview 环境都需要配置。保存后重新部署，使新变量在运行环境生效。

Framework Preset 保持 `Astro`，Node.js 版本使用 `22.x`（至少 `22.19.0`），Build Command 使用 `npm run build`。不要手动把 Output Directory 设为 `dist`，Vercel adapter 会生成 `.vercel/output`。本项目使用 Astro 官方 Vercel Adapter，通常不需要额外添加 `vercel.json`。

## 3. 本地开发

```bash
npm ci
cp .env.example .env
```

编辑 `.env`，填入真实 `SUPABASE_URL` 和 `SUPABASE_SECRET_KEY`。`.env` 已加入 `.gitignore`，不要提交。

```bash
npm run dev
```

## 4. 构建与部署

将仓库连接到 Vercel 后会自动执行：

```bash
npm ci
npm run build
```

本地验证构建：

```bash
npm ci
npm run build
```

Astro Vercel adapter 生成 Vercel Serverless 构建产物。不要把本项目当作纯静态站点发布，否则 `/api/contact` 服务端接口不会运行。

## 5. 询盘接口字段

前端表单提交至 `POST /api/contact`，字段为：

- `name`、`email`、`product`（必填）
- `phone`、`company`、`intent`、`quantity`、`message`（选填）
- `consent`（必须同意）
- `sourcePage`（来源页面）

接口会校验必填项、邮箱格式及同意状态，再写入 `public.inquiries`。数据库错误细节只写入服务端日志，不返回给访客。

## 6. 验证

部署后通过网站“联系我们”表单提交一条测试询盘，然后在 Supabase：

`Table Editor → public.inquiries`

确认新记录出现。

## 7. 提交失败排查

页面提示「询盘暂时保存失败」表示接口已经连上 Supabase，但写入 `public.inquiries` 失败。把 Vercel 连接到 Supabase 只会注入环境变量，**不会创建询盘表**。

按下面顺序检查：

1. 打开 Supabase → SQL Editor，整段执行仓库里的 `supabase/schema.sql`。
2. 打开 Table Editor，确认存在 `public.inquiries`，且包含 `name`、`email`、`product`、`consent`、`source_page` 等字段。
3. 打开 Vercel → Settings → Environment Variables，确认：
   - `SUPABASE_URL` 为 `https://项目ID.supabase.co`（不要填 Postgres 连接串）
   - `SUPABASE_SECRET_KEY` 为 `sb_secret_...`，或 `SUPABASE_SERVICE_ROLE_KEY` 为 Legacy `service_role` JWT
   - 生产环境和 Preview 都已配置，改完变量后重新部署
4. 若 `sb_secret_` 仍被拒绝，改用 Dashboard → Project Settings → API Keys → Legacy 中的 `service_role`，填到 `SUPABASE_SERVICE_ROLE_KEY`，并删掉错误的 `SUPABASE_SECRET_KEY`。
5. 查看 Vercel → Deployments → 对应部署 → Functions 日志，搜索 `Supabase inquiry insert failed`。

## 安全说明

你上传的原 `.env.example` 将 `sb_publishable_...` 填在 `SUPABASE_SERVICE_ROLE_KEY` 字段中，名称与密钥类型不匹配。本版本已移除该值并改为占位符。请不要把 publishable key 当作 Secret Key 使用。
