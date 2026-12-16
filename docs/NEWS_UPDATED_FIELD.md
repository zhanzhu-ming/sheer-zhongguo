# 新闻真实修改日期（updated）

当前 `NewsArticle` 仅有 `date`（发布日期）。Schema 与页面的 `dateModified` / `modifiedTime` 已支持可选字段 `updated`：

- 若文章对象存在 `updated: 'YYYY-MM-DD'`，则使用该值作为修改日期
- 否则回退为 `date`

## 在 `src/data/news.ts` 中使用

```ts
{
  slug: 'example',
  title: '……',
  date: '2026-10-13',        // 首次发布
  updated: '2026-12-10',     // 实际修订日（可选）
  // ...
}
```

无需改类型定义即可运行（代码中以 `(article as { updated?: string }).updated` 读取）。  
若希望类型更严谨，可在 `NewsArticle` 上增加：

```ts
updated?: string;
```

建议：仅在正文有实质修订时填写 `updated`，避免与发布日完全相同而失去意义。
