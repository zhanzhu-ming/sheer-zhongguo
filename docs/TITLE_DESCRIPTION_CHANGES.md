# 标题与元描述加长说明

## 问题

审计指出：许多页面标题过短、元描述过短。

根因主要在 `src/lib/seo.ts`：

1. `clip()` 默认 `max = 120`，导致元描述被截得偏短。
2. `productTitle` / `newsTitle` 模板较简，部分产品只有「品名｜品类｜西安新维禾」，字符数易低于常见建议（约 30–60）。

## 本包修改（直接覆盖 `src/lib/seo.ts`）

| 函数 | 原逻辑 | 新逻辑 |
|------|--------|--------|
| `clip` | 默认 120 | 默认 **155**（贴近搜索引擎元描述展示长度） |
| `productTitle` | `品名｜品类｜西安新维禾` | `品名｜规格｜品类｜西安新维禾 SHEERHERB` |
| `productDescription` | 约 120 字内截断 | 更完整概述 + 英文名 + 询盘引导，按 155 截断 |
| `newsTitle` | `标题｜西安新维禾` | `标题｜脂质体与植物提取物观察｜西安新维禾` |
| `newsCategoryTitle` | 较短 | 补全主题与品牌 |
| `newsCategoryCopy` | 描述偏短 | 加长到更完整的一句话 |

## 部署后建议抽查

打开若干产品页与新闻页，查看：

- `<title>` 是否包含规格/品类/品牌
- `<meta name="description">` 是否明显长于原先（约 120–155 字符）
- 首页、关于、联系页若仍用 `SITE.defaultTitle` / `SITE.description`，可在 `src/lib/site.ts` 中按需微调默认文案（本包未改 site.ts，避免与现有品牌口径冲突）

## 可选：进一步加长首页默认标题

若审计仍提示首页标题短，可在 `src/lib/site.ts` 将：

```ts
defaultTitle: '西安新维禾｜脂质体原料、植物提取物与果蔬粉厂家',
```

改为例如：

```ts
defaultTitle: '西安新维禾 SHEERHERB｜脂质体原料、标准化植物提取物与果蔬粉厂家',
```

并同步略加长 `description` 字段。
