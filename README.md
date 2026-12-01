# 西安新维禾 SheerHerb 官网

## 技术栈

- Astro 6
- Cloudflare Workers（`@astrojs/cloudflare`）
- SheerDDS 询盘管理系统（浏览器端脚本接入）

## 询盘接入方式

本项目当前采用 **SheerDDS 脚本接入**，不再通过 Supabase 保存网站询盘。

全站脚本位于 `src/layouts/BaseLayout.astro` 的 `</body>` 之前：

```html
<script
  src="https://admin.sheerdds.com/intake.js"
  data-site="SH-13042953216"
  async
></script>
```

联系表单位于 `src/components/ContactFormSection.astro`。表单保留字段名称、`id="inquiry-form"` 和原有页面样式，交由 SheerDDS 脚本识别和回传。

### 在 SheerDDS 后台完成设置

1. 在站点设置中选择「脚本接入」。
2. 确认「表单回传」开关已开启。
3. 保存更改。
4. 部署本项目后，打开网站联系页面提交一条测试询盘。
5. 在 SheerDDS 后台检查是否出现该条回传记录，并完成字段识别/映射。

> 注意：脚本是否成功识别并回传表单，必须以 SheerDDS 后台实际收到测试记录为准。若后台未收到记录，不要把表单视为已接通。

## 部署

```bash
npm install
npm run build
npx wrangler deploy
```

也可以执行：

```bash
npm run deploy
```

本项目使用 Cloudflare Workers，不要作为纯静态 Pages 网站部署。

## 表单字段

- `name`：姓名（必填）
- `email`：邮箱（必填）
- `phone`：电话 / WhatsApp
- `product`：产品（必填）
- `company`：公司
- `intent`：询盘意向
- `quantity`：订购数量
- `message`：留言
- `consent`：联系同意

## 关于旧 Supabase 配置

当前网站前端不再调用 `/api/contact`，该 API 路由已移除，代码不再向 Supabase `inquiries` 表写入询盘。原 Supabase 项目和历史数据不会因本次代码修改而自动删除。

确认 SheerDDS 后台稳定收到测试询盘后，可以再从 Cloudflare Worker 设置中移除旧的 `SUPABASE_URL`、`SUPABASE_SECRET_KEY` 等绑定。不要删除 Supabase 项目或历史数据，除非确认不再需要它们。
