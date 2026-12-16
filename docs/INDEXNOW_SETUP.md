# IndexNow 快速设置指南（Astro + Vercel）

IndexNow 可主动通知 Bing、Yandex、Seznam、Naver 等引擎「URL 已更新」，加速收录。**Google 不参与 IndexNow**。

## 1. 密钥文件（本包已生成）

```
public/b39fc44a47de61369810d0677462e02e.txt
```

内容仅为密钥本身。部署后必须可公开访问：

https://www.sheerherb.cn/b39fc44a47de61369810d0677462e02e.txt

若你想自己换密钥：

```bash
openssl rand -hex 16
# 把结果同时写入 public/<key>.txt 和 Vercel 环境变量 INDEXNOW_KEY
```

## 2. 环境变量

Vercel → Project → Settings → Environment Variables：

| 名称 | 值 |
|------|-----|
| `INDEXNOW_KEY` | `b39fc44a47de61369810d0677462e02e` |

生产与 Preview 都勾选。保存后重新部署。

## 3. API 路由

本包提供 `src/pages/api/indexnow.ts`。

部署后测试：

```bash
# 查看用法
curl "https://www.sheerherb.cn/api/indexnow"

# 单条
curl "https://www.sheerherb.cn/api/indexnow?url=https://www.sheerherb.cn/"

# 批量
curl -X POST https://www.sheerherb.cn/api/indexnow \
  -H "Content-Type: application/json" \
  -d '{"urls":["https://www.sheerherb.cn/","https://www.sheerherb.cn/products/","https://www.sheerherb.cn/about/"]}'
```

成功时返回 `"ok": true` 及各端点状态码（200/202 为正常）。

## 4. 自动提交建议

### 方式 A：部署后手动/脚本提交核心 URL

从 sitemap 提取 URL，分批 POST 到 `/api/indexnow`（每次最多约 1 万条）。

示例（本地）：

```bash
# 取首页 + 产品中心 + 关于 + 最新新闻
curl -X POST https://www.sheerherb.cn/api/indexnow \
  -H "Content-Type: application/json" \
  -d '{"urls":[
    "https://www.sheerherb.cn/",
    "https://www.sheerherb.cn/products/",
    "https://www.sheerherb.cn/about/",
    "https://www.sheerherb.cn/contact/",
    "https://www.sheerherb.cn/news/"
  ]}'
```

### 方式 B：内容更新时主动推送

发布新新闻或新产品后调用：

```js
await fetch('/api/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ url: 'https://www.sheerherb.cn/news/your-slug/' }),
});
```

### 方式 C：GitHub Action / 定时任务

用 cron 或 Deploy Hook 在部署成功后读取 sitemap.xml 并分批推送。

## 5. 验证清单

1. 打开 https://www.sheerherb.cn/b39fc44a47de61369810d0677462e02e.txt 确认返回密钥。
2. 调用 API 返回 ok。
3. Bing Webmaster Tools → IndexNow 或 URL 提交中查看是否有提交记录（可能有延迟）。

## 注意

- 密钥文件与环境变量必须一致。
- 不要把密钥写进前端代码或仓库公开文档以外的位置。
- 频繁重复提交同一批 URL 没有额外收益，建议只在新增/重大更新时推送。
