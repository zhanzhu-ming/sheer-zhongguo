# 西安新维禾 SheerHerb 官网

## 技术栈

- Astro 6
- Cloudflare Workers（`@astrojs/cloudflare`）
- Supabase Database（通过服务端 Supabase JS SDK 写入）
- 询盘接口：`POST /api/contact`

## 1. Supabase 数据库准备

在 Supabase Dashboard → SQL Editor 中执行 `supabase/schema.sql`，创建 `public.inquiries` 表并启用 RLS。

网站服务端使用 Supabase Secret API key（`sb_secret_...`）或旧版 `service_role` JWT 写入。服务端高权限密钥会绕过 RLS，因此：
- 只配置在 Cloudflare Worker 的 Secret 中；
- 绝不能使用 `PUBLIC_` 前缀；
- 绝不能写入前端脚本、HTML、仓库或 `.env.example`；
- 不要将密钥粘贴到聊天窗口或公开工单；
- 不要给 `anon` / publishable key 开放读取询盘表的策略。

## 2. Cloudflare Workers 配置

在 Cloudflare Dashboard 打开部署此站点的 Worker：

`Workers & Pages → 选择 Worker → Settings → Variables and Secrets`

添加：

| 名称 | 类型 | 值 |
|---|---|---|
| `SUPABASE_URL` | Variable | `https://你的项目ID.supabase.co` |
| `SUPABASE_SECRET_KEY` | Secret | Supabase 新版 `sb_secret_...` |

如果项目仍使用旧版密钥，可改为添加 `SUPABASE_SERVICE_ROLE_KEY`（Secret），值必须是旧版 `service_role` JWT。两种服务端密钥只需配置一种。`sb_publishable_...` / anon key 不是服务端高权限密钥，不能用于本接口。

保存后重新部署 Worker，使新绑定在运行环境生效。

## 3. 本地开发

```bash
npm install
cp .env.example .dev.vars
```

编辑 `.dev.vars`，填入真实 `SUPABASE_URL` 和 `SUPABASE_SECRET_KEY`。`.dev.vars` 已加入 `.gitignore`，不要提交。

```bash
npm run dev
```

## 4. 构建与部署

```bash
npm install
npm run build
npx wrangler deploy
```

也可以执行：

```bash
npm run deploy
```

请在 Cloudflare Worker 的构建/部署设置中使用与项目一致的 Node.js 版本和依赖安装方式。Astro Cloudflare adapter 生成 Worker 构建产物；不要将本项目当作纯静态 Pages 网站发布，否则 `/api/contact` 服务端接口不会运行。

## 5. 询盘接口字段

前端表单提交至 `POST /api/contact`，字段为：

- `name`、`email`、`product`（必填）
- `phone`、`company`、`intent`、`quantity`、`message`（选填）
- `consent`（必须同意）
- `sourcePage`（来源页面）

接口会校验必填项、邮箱格式及同意状态，再写入 `public.inquiries`。数据库错误细节只写入 Worker 日志，不返回给访客。

## 6. 验证

部署后通过网站“联系我们”表单提交一条测试询盘，然后在 Supabase：

`Table Editor → public.inquiries`

确认新记录出现。若失败，先查看 Cloudflare Worker → Logs 中的服务端日志，再核对变量名称、密钥类型、SQL 表结构及 Worker 是否重新部署。

## 安全说明

你上传的原 `.env.example` 将 `sb_publishable_...` 填在 `SUPABASE_SERVICE_ROLE_KEY` 字段中，名称与密钥类型不匹配。本版本已移除该值并改为占位符。请不要把 publishable key 当作 Secret Key 使用。
