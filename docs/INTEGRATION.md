# 集成说明：核心产品资料 + sameAs / 作者审核

## 1. 核心 20 个产品技术资料

文件：`src/data/coreProductEnrichment.ts`

### 产品清单

| 分类 | 产品 |
|------|------|
| 脂质体 | 脂质体维生素C、谷胱甘肽、姜黄素、NAD+、铁、镁、辅酶Q10 |
| 植物提取物 | 白藜芦醇、芹菜素、姜黄素、EGCG、绿原酸、迷迭香酸、芒果苷、葡萄籽OPC、灵芝提取物 |
| 植物蛋白 | 豌豆蛋白、大米蛋白 |
| 食品添加剂 | 甜菜根红、藻蓝蛋白 |

### 接入 `products.ts`

在 `identities` 定义之后、`baseDetail` 之前增加：

```ts
import { coreProductEnrichment } from './coreProductEnrichment';

// 合并到 identities（enrichment 在前，现有 identities 可覆盖）
const identitiesMerged: Record<string, Partial<Product>> = {
  ...coreProductEnrichment,
  ...identities,
};
```

并将 `baseDetail` 内：

```ts
...identities[partial.slug],
```

改为：

```ts
...identitiesMerged[partial.slug],
```

若希望 **enrichment 覆盖旧 identities**，则对调展开顺序：

```ts
const identitiesMerged = { ...identities, ...coreProductEnrichment };
```

### 字段说明

每条补强尽量覆盖：概述、别名、CAS/分子式、外观、粒度、来源、检测方法、溶解性、检测指标列表、理化性质、包装、工艺、储存、保质期、应用领域。  
**所有放行数据仍以批次 COA 与书面合同为准**；文案避免医疗功效与未经验证的吸收率倍数。

---

## 2. 企业 sameAs、作者与审核人

### `src/lib/site.ts`

- `SITE.sameAs`：官方站点与社交/行业平台 URL 列表（请替换为真实可访问链接）
- `SITE.editorial`：作者名、审核人名与职位

### `src/lib/seo.ts`

- `organizationNode()` 输出 `sameAs`
- `authorPersonNode()` / `reviewerPersonNode()` 供 Article 使用
- `articleNode()` 使用 `author` + `reviewedBy`

### 新闻页

`src/pages/news/[slug].astro`：

- jsonLd 注入作者与审核人节点
- 页面展示「作者 · 审核」一行

### 建议补充的真实 sameAs（需你方确认后写入）

- 英文官网 `https://sheerherb.com/`
- LinkedIn / Facebook 公司页（若有）
- 阿里巴巴国际站或其它 B2B 官方主页
- 行业协会或展会参展商页面（稳定 URL）

虚假或失效链接会损害可信度，请只保留可公开验证的地址。
