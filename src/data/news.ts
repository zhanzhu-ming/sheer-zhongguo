export type NewsCategory = 'insight' | 'knowledge' | 'company';

export type NewsBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'figure'; src: string; alt: string; caption?: string }
  | {
      type: 'table';
      caption: string;
      headers: string[];
      rows: string[][];
      note?: string;
    };

export type NewsLink = {
  title: string;
  href: string;
};

export type NewsArticle = {
  slug: string;
  title: string;
  excerpt: string;
  category: NewsCategory;
  categoryLabel: string;
  date: string;
  image: string;
  imageAlt: string;
  inquiryProduct: string;
  inquiryIntent: string;
  related: NewsLink[];
  blocks: NewsBlock[];
};

export const newsCategories: { key: NewsCategory | 'all'; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'insight', label: '行业洞察' },
  { key: 'knowledge', label: '产品知识' },
  { key: 'company', label: '企业动态' },
];

const articles: NewsArticle[] = [

  {
    slug: 'multi-component-pellet',
    title: '多组分微丸：如何在同一微丸体系中实现活性成分的分区释放？',
    excerpt:
      '多组分与分区释放显著提高工艺与检测复杂度。只有目标明确且方法可执行时，才值得立项。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-13',
    image: '/images/news/infographic-verify-layers.svg',
    imageAlt: '多组分微丸分区释放（配图占位）',
    inquiryProduct: '脂质体与微丸',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '同一微丸体系中安排多种活性物或不同释放行为，需要处方、包衣与释放方法同步设计。复杂度高于单组分缓释。立项前应确认：释放点是否可测、批间是否可控、成本是否可被终端产品吸收。',
      },
      {
        type: 'p',
        text: '新维禾按约定微丸规格沟通。本文为复杂度与立项边界说明。',
      },
    ],
  },
  {
    slug: 'pellet-vs-tablet-capsule',
    title: '微丸剂型 vs. 片剂与胶囊：膳食补充剂开发中的剂型选择逻辑',
    excerpt:
      '微丸、片剂与胶囊服务不同的释放与填充目标。按成分性质与用户体验选择，而不是追剂型潮流。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-13',
    image: '/images/news/infographic-capability-steps.svg',
    imageAlt: '微丸片剂胶囊选择逻辑（配图占位）',
    inquiryProduct: '脂质体与微丸',
    inquiryIntent: '合作咨询',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '片剂与胶囊是膳食补充剂主流剂型；微丸更多用于需要释放设计或内容物隔离的场景。选择逻辑应包括：成分稳定性、目标释放、吞咽体验、生产成本与检测能力。无释放需求时，常规剂型通常更高效。',
      },
      {
        type: 'p',
        text: '新维禾提供微丸与相关原料规格支持。剂型决策由客户产品团队完成。本文为选择逻辑说明。',
      },
    ],
  },
  {
    slug: 'pellet-coating-material',
    title: '微丸包衣材料的选择：pH依赖型 vs. 时间依赖型释放机制',
    excerpt:
      'pH 依赖与时间依赖包衣对应不同释放逻辑。选择应匹配目标释放部位与体外方法。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-12',
    image: '/images/news/infographic-verify-layers.svg',
    imageAlt: '微丸包衣释放机制选择（配图占位）',
    inquiryProduct: '脂质体与微丸',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: 'pH 依赖型包衣常用于肠道定位释放讨论；时间依赖型更强调时滞与持续释放曲线。两者对介质、方法与批间控制的要求不同。采购与研发应先固定目标释放行为，再选包衣策略，并写进可测限度。',
      },
      {
        type: 'p',
        text: '新维禾按约定释放相关规格沟通。本文为机制选择提示。',
      },
    ],
  },
  {
    slug: 'pellet-fill-weight-uniformity',
    title: '微丸填充胶囊的装量差异与均匀度控制要点',
    excerpt:
      '微丸填充的装量与均匀度受粒径、流动性与设备参数影响。需在灌装验证中设定控制项。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-12',
    image: '/images/news/infographic-verify-metrics.svg',
    imageAlt: '微丸填充装量均匀度（配图占位）',
    inquiryProduct: '脂质体与微丸',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '微丸进入胶囊线后，装量差异与含量均匀度成为质量焦点。粒径分布、流动性、设备转速与真空参数都会影响结果。原料侧应提供约定的粒径与流动相关信息；灌装侧需做工艺验证。',
      },
      {
        type: 'p',
        text: '新维禾按微丸规格供货。灌装验证由客户完成。本文为控制要点提示。',
      },
    ],
  },
  {
    slug: 'enteric-pellet-stomach-sensitive',
    title: '肠溶微丸在胃酸敏感成分保护中的应用逻辑',
    excerpt:
      '肠溶设计用于减少胃中释放。是否采用应基于成分胃酸敏感性与可验证的释放数据。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-11',
    image: '/images/news/infographic-verify-layers.svg',
    imageAlt: '肠溶微丸保护胃酸敏感成分（配图占位）',
    inquiryProduct: '脂质体与微丸',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '对胃酸环境不稳定或刺激性较强的成分，肠溶微丸是常见保护路径之一。应用逻辑是：体外释放在酸性介质中受限、在肠道介质中释放，并在批间保持。无数据支持的“肠溶”标签没有采购价值。',
      },
      {
        type: 'p',
        text: '新维禾按约定释放规格沟通。本文为应用逻辑说明。',
      },
    ],
  },
  {
    slug: 'year-end-extract-selection',
    title: '年终原料选品清单：从标准化植提到脂质体，采购可优先锁定的规格方向',
    excerpt:
      '年终选品宜优先规格清晰、文件齐全、用途与市场匹配的方向，避免只追新名词。',
    category: 'insight',
    categoryLabel: '行业洞察',
    date: '2026-10-11',
    image: '/images/news/infographic-capability-steps.svg',
    imageAlt: '年终原料选品方向（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '索取报价',
    related: [
      { title: '植物提取物', href: '/products/' },
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '年终到次年规划期，采购更有效的动作是锁定可执行规格：标准化植提的方法与含量、脂质体的形态与包封率是否进合同、果蔬粉与蛋白的应用痛点是否已验证。清单应服务配方与市场，而不是堆砌趋势词。',
      },
      {
        type: 'ul',
        items: [
          '按用途与市场过滤品类。',
          '优先可写进合同的规格。',
          '样品评价项与大货对齐。',
          '文件清单随订单确认。',
        ],
      },
      {
        type: 'p',
        text: '新维禾可按选品清单提供规格与样品沟通。本文为选品原则。',
      },
    ],
  },
  {
    slug: 'b2b-extract-inquiry-checklist-2026',
    title: '2026 B2B 植提与营养原料询盘清单：写清这几项，回复质量会明显提高',
    excerpt:
      '询盘写清用途、市场、规格方法、形态与文件需求，是获得可执行报价的最短路径。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-10',
    image: '/images/news/infographic-us-questions.svg',
    imageAlt: 'B2B询盘清单（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '索取报价',
    related: [
      { title: '合作咨询', href: '/contact/' },
      { title: '植物提取物', href: '/products/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '无效询盘的共同特征是信息不足：只有品名、没有用途与方法。有效询盘建议包含：目标成分与含量方法、用途与收货国、粉末/液体或其他形态、样品量、文件清单、预计用量与时间。信息越完整，规格与交期回复越准确。',
      },
      {
        type: 'table',
        caption: '询盘最小字段',
        headers: ['字段', '示例'],
        rows: [
          ['成分与规格', '含量 + 方法'],
          ['用途市场', '食品/补充剂 + 国家'],
          ['形态', '粉末/液体'],
          ['文件', 'COA/TDS/SDS/声明'],
        ],
        note: '可按项目增减。',
      },
      {
        type: 'p',
        text: '欢迎通过联系页提交完整询盘。本文为沟通效率提示。',
      },
    ],
  },
  {
    slug: 'quality-first-supplier-criteria',
    title: '原料供应商筛选：质量体系、文件能力与交期，哪一项不该妥协',
    excerpt:
      '价格可谈，规格真实性、文件完整性与基本交期承诺不应长期妥协。',
    category: 'insight',
    categoryLabel: '行业洞察',
    date: '2026-10-10',
    image: '/images/news/infographic-capability-steps.svg',
    imageAlt: '供应商筛选不可妥协项（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '合作咨询',
    related: [
      { title: '关于我们', href: '/about/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '筛选供应商时，价格是变量，质量体系是否支撑放行、文件是否按订单提供、交期是否可计划，是合作底线。任何一项长期缺失，都会在客户审核或上市后变成更大成本。',
      },
      {
        type: 'p',
        text: '新维禾以规格、文件与可沟通交期参与合作评估。本文为筛选原则。',
      },
    ],
  },
  {
    slug: 'sample-pass-but-bulk-fail',
    title: '为什么样品合格大货却出问题？规格冻结与变更控制缺一不可',
    excerpt:
      '样品与大货差异，多来自规格未冻结或中途变更未受控。流程补齐比反复换商更有效。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-09',
    image: '/images/news/infographic-misread.svg',
    imageAlt: '样品与大货差异原因（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '样品合格而大货异常，常见原因包括：样品与大货不是同一规格版本、检测方法中途变更、工艺调整未通知、或评价项与放行项不一致。预防手段是规格冻结与变更控制，而不是只增加抽样次数。',
      },
      {
        type: 'ul',
        items: [
          '样品评价记录固化为规格。',
          '变更必须书面确认。',
          'COA 方法与合同一致。',
        ],
      },
      {
        type: 'p',
        text: '新维禾按冻结规格放行。本文为差异预防说明。',
      },
    ],
  },
  {
    slug: 'docs-language-version-control',
    title: '多语言技术文件与版本控制：出口项目如何避免文件混乱',
    excerpt:
      '多语言不是简单翻译。版本号、品名与规格条款必须跨语言一致。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-09',
    image: '/images/news/infographic-us-questions.svg',
    imageAlt: '多语言文件版本控制（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '出口项目常需要中英或其他语言文件。混乱来自：翻译与原文版本不一致、品名不统一、旧版 SDS 与新版规格并存。管理要点是单一规格版本源、翻译受控、订单引用版本号。',
      },
      {
        type: 'p',
        text: '新维禾按订单约定语言与版本提供文件。本文为版本控制提示。',
      },
    ],
  },
  {
    slug: 'contact-and-next-step',
    title: '如何开始合作：从询盘、样品到首单的建议路径',
    excerpt:
      '合作路径建议：完整询盘 → 规格澄清 → 样品评估 → 规格冻结 → 订单与放行文件。',
    category: 'company',
    categoryLabel: '企业动态',
    date: '2026-10-08',
    image: '/images/news/infographic-capability-steps.svg',
    imageAlt: '从询盘到首单路径（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '合作咨询',
    related: [
      { title: '合作咨询', href: '/contact/' },
      { title: '关于我们', href: '/about/' },
      { title: '产品目录', href: '/products/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '与新维禾合作的建议路径是：通过联系页提交用途、市场与目标规格；双方澄清可供应范围；安排样品与评价；书面冻结规格；下单并按批次提供约定文件。清晰的路径比反复试探更节省时间。',
      },
      {
        type: 'ul',
        items: [
          '一次写清关键询盘字段。',
          '样品结论用于冻结规格。',
          '订单引用规格版本。',
          '特殊文件需求提前声明。',
        ],
      },
      {
        type: 'p',
        text: '欢迎访问合作咨询页面开始沟通。本文为合作路径说明。',
      },
    ],
  },


  {
    slug: 'liposome-tcm-tonic',
    title: '脂质体技术在中式滋补原料升级中的潜在应用场景',
    excerpt:
      '中式滋补原料升级可讨论载体技术，但必须先解决原料身份、规格与市场路径，再谈脂质体化。',
    category: 'insight',
    categoryLabel: '行业洞察',
    date: '2026-10-19',
    image: '/images/news/infographic-liposome-logic.svg',
    imageAlt: '脂质体与中式滋补原料升级边界（配图占位）',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '合作咨询',
    related: [
      { title: '植物提取物', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '中式滋补原料在现代剂型中常遇到溶解、气味与稳定性问题，脂质体等载体技术因此进入讨论。潜在场景应建立在：原料可合法用于目标产品、规格可检测可合同化、客户能接受成本与文件要求。技术升级不能绕过合规与规格。',
      },
      {
        type: 'p',
        text: '新维禾按具体原料与规格评估可行性。本文为场景观察，不构成准入或功效承诺。',
      },
    ],
  },
  {
    slug: 'liposomal-nmn-delivery-key',
    title: 'NMN脂质体：热潮之下，原料稳定性与包埋工艺才是交付关键',
    excerpt:
      'NMN 热度高，但交付关键仍是身份、稳定性与可执行工艺规格。脂质体不替代准入。',
    category: 'insight',
    categoryLabel: '行业洞察',
    date: '2026-10-19',
    image: '/images/news/infographic-nmn-policy.svg',
    imageAlt: 'NMN脂质体交付关键（配图占位）',
    inquiryProduct: '脂质体 NAD+',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '脂质体 NAD+', href: '/products/liposomal-nad/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: 'NMN 相关询盘往往先问脂质体，再问能不能卖。正确顺序相反：先确认目的市场身份与用途，再讨论是否做脂质体粉末、如何约定含量与稳定性相关指标。包埋工艺服务的是可交付的稳定规格，不是营销热度本身。',
      },
      {
        type: 'p',
        text: '新维禾目录以可沟通的脂质体规格为准。政策敏感成分需单独写明市场。本文与既有 NMN 政策文口径一致。',
      },
    ],
  },
  {
    slug: 'delivery-tech-over-content-only',
    title: '为什么越来越多的功能食品品牌开始关注“递送技术”而非仅看成分含量',
    excerpt:
      '含量仍重要，但稳定、分散与可执行剂型正在成为同等关键的采购问题。递送技术是对应用痛点的回应。',
    category: 'insight',
    categoryLabel: '行业洞察',
    date: '2026-10-18',
    image: '/images/news/infographic-watershed.svg',
    imageAlt: '从含量到递送技术的采购转向（配图占位）',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '合作咨询',
    related: [
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '当多数供应商都能提供相近含量时，品牌差异转向：货架上是否稳定、消费者是否喝得下/吞得下、工艺是否放得大。递送技术（脂质体、微丸等）因此从概念进入询盘，但其价值仍要用规格与验证说话。',
      },
      {
        type: 'p',
        text: '新维禾同时提供含量型原料与载体型规格沟通。本文为采购趋势观察。',
      },
    ],
  },
  {
    slug: 'custom-liposome-delivery-list',
    title: '定制脂质体原料：从配方匹配到法规文件支持的完整交付清单',
    excerpt:
      '定制不是改个名字。交付清单应覆盖目标规格、样品评价、文件与放行标准。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-18',
    image: '/images/news/infographic-capability-steps.svg',
    imageAlt: '定制脂质体交付清单（配图占位）',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '合作咨询',
    related: [
      { title: '合作咨询', href: '/contact/' },
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '定制脂质体项目建议按清单推进：目标活性物与含量方法、形态、是否约定包封率、用途与市场、样品评价项、文件清单、起订与交期假设。缺项越多，定制越容易停在样品阶段。',
      },
      {
        type: 'ul',
        items: [
          '规格目标书面化。',
          '样品与大货标准对齐。',
          '文件按市场列出。',
          '变更走确认流程。',
        ],
      },
      {
        type: 'p',
        text: '新维禾按项目评估定制可行性。本文为交付清单说明。',
      },
    ],
  },
  {
    slug: 'liposome-batch-traceability',
    title: '脂质体原料的批次稳定性：我们如何用全批次可追溯体系回应客户审计',
    excerpt:
      '批次稳定性靠工艺窗口与放行标准；可追溯靠批号与记录。审计看的是两者是否同时成立。',
    category: 'company',
    categoryLabel: '企业动态',
    date: '2026-10-17',
    image: '/images/news/infographic-capability-steps.svg',
    imageAlt: '脂质体批次稳定与追溯（配图占位）',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '合作咨询',
    related: [
      { title: '关于我们', href: '/about/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '客户审计脂质体供应商时，常问两件事：批间如何保持约定指标，以及出问题如何追溯。回应方式是：明确的规格与检验、受控的生产记录、以及批号贯穿的发货文件，而不是口头保证“很稳定”。',
      },
      {
        type: 'p',
        text: '新维禾以批次文件与质量体系配合审计沟通。本文为审计回应说明。',
      },
    ],
  },
  {
    slug: 'magnesium-glycinate-choice',
    title: '甘氨酸镁、甘氨酸镁螯合物与苏糖酸镁：镁原料如何选择？',
    excerpt:
      '不同镁盐在含量、口感与应用上不同。按元素镁目标、剂型与耐受性选择，并写清规格名称。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-17',
    image: '/images/news/infographic-verify-metrics.svg',
    imageAlt: '镁原料选型（配图占位）',
    inquiryProduct: '食品添加剂',
    inquiryIntent: '索取报价',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '镁强化有多种盐型可选。甘氨酸镁、苏糖酸镁等在元素镁比例、溶解与口感叙事上不同，不能只按“镁”下单。询盘应写明盐型、元素镁目标、剂型与市场，避免同名不同规。',
      },
      {
        type: 'p',
        text: '新维禾按具体规格沟通。本文为选型提示。',
      },
    ],
  },
  {
    slug: 'vitamin-mineral-compatibility',
    title: '维生素与矿物质复配：营养强化剂配方中的相容性问题',
    excerpt:
      '维生素与矿物质复配需考虑氧化还原、吸潮与色泽变化。试验顺序比一次性全上更重要。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-16',
    image: '/images/news/infographic-verify-metrics.svg',
    imageAlt: '维生素矿物质复配相容性（配图占位）',
    inquiryProduct: '食品添加剂',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '营养强化剂复配中，矿物质可能催化维生素降解，吸湿性原料可能加速结块。相容性验证应覆盖加速条件与真实包装，并固定检测方法。原料合格不等于复配体系稳定。',
      },
      {
        type: 'p',
        text: '新维禾提供单料规格。复配验证由客户完成。本文为相容性提示。',
      },
    ],
  },
  {
    slug: 'natural-vs-synthetic-color',
    title: '天然色素与合成色素：食品饮料品牌如何平衡色泽与配方需求？',
    excerpt:
      '天然与合成色素在稳定性、成本与标签叙事上不同。按产品定位与工艺窗口选择，而不是道德化对立。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-16',
    image: '/images/news/infographic-cagr.svg',
    imageAlt: '天然与合成色素选择平衡（配图占位）',
    inquiryProduct: '食品添加剂',
    inquiryIntent: '索取报价',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '合成色素通常在色强度与部分稳定性上更可控；天然色素服务清洁标签与天然叙事，但更依赖 pH、光热与金属离子管理。品牌应基于目标色泽、成本与标签策略做选择，并在真实饮料体系中验证。',
      },
      {
        type: 'p',
        text: '新维禾按食品色素相关规格沟通。本文为平衡选择说明。',
      },
    ],
  },
  {
    slug: 'sweetener-blend-balance',
    title: '甜味剂复配技术：如何在甜度、余味与成本之间取得平衡？',
    excerpt:
      '复配甜味剂是为了平衡甜感与成本。比例需试验，法规限量需先核对。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-15',
    image: '/images/news/infographic-verify-metrics.svg',
    imageAlt: '甜味剂复配平衡（配图占位）',
    inquiryProduct: '食品添加剂',
    inquiryIntent: '索取报价',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '单一高倍甜味剂容易带来后苦或甜感不自然，复配是常见解决路径。平衡点取决于产品基质、温度与目标人群。开发顺序应是：法规允许与限量 → 甜感目标 → 小试复配 → 成本核算。',
      },
      {
        type: 'p',
        text: '新维禾按单料规格供货。复配方案由客户设计。本文为复配原则提示。',
      },
    ],
  },
  {
    slug: 'food-grade-lutein',
    title: '食品级叶黄素原料：含量、稳定性与应用剂型如何选择？',
    excerpt:
      '叶黄素规格要写清含量与来源形态，并考虑光热稳定性与剂型（油悬/粉末等）。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-15',
    image: '/images/news/news-extract-formulation.jpg',
    imageAlt: '食品级叶黄素选型（配图占位）',
    inquiryProduct: '食品添加剂',
    inquiryIntent: '索取报价',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '食品级叶黄素在护眼与着色相关产品中被讨论。采购应明确：含量与方法、是否酯化形式、粉末或油状、以及目标食品体系的光热条件。稳定性管理与规格选择同等重要。',
      },
      {
        type: 'p',
        text: '新维禾按可供应规格沟通。本文为选型提示。',
      },
    ],
  },
  {
    slug: 'gsh-coq10-procurement-qc',
    title: '谷胱甘肽粉与辅酶Q10粉：高价值营养原料的采购质量指标',
    excerpt:
      '高价值原料更要盯含量方法、杂质与储存。价格异常低时优先核实规格与文件。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-14',
    image: '/images/news/infographic-verify-metrics.svg',
    imageAlt: '谷胱甘肽与Q10采购质量指标（配图占位）',
    inquiryProduct: '食品添加剂',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '谷胱甘肽与辅酶Q10单价高，规格争议也更常见。采购质量指标应覆盖：含量与方法、关键杂质或相关物质、水分、微生物，以及包装储存要求。样品与大货方法必须一致。',
      },
      {
        type: 'p',
        text: '新维禾按书面规格与 COA 沟通。本文为采购质控提示。',
      },
    ],
  },
  {
    slug: 'additive-export-reg-label',
    title: '食品添加剂出口国际市场：不同国家的法规、标签与技术文件要求',
    excerpt:
      '出口添加剂要按目的国准备命名、限度与文件，不能用一份通用资料打天下。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-14',
    image: '/images/news/infographic-us-questions.svg',
    imageAlt: '食品添加剂出口法规与文件（配图占位）',
    inquiryProduct: '食品添加剂',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '合作咨询', href: '/contact/' },
      { title: '产品目录', href: '/products/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '不同国家对食品添加剂的允许清单、命名、纯度与标签要求不同。出口项目应在询盘阶段写明收货国与用途，再匹配规格与文件清单。临时拼凑翻译资料容易在清关或客户审核失败。',
      },
      {
        type: 'p',
        text: '新维禾按约定规格与文件范围配合。合规判断由客户按目的国确认。本文为出口准备提示。',
      },
    ],
  },


  {
    slug: 'liposomal-vitamin-d3',
    title: '脂质体维生素D3：脂溶性营养素的递送与配方开发思路',
    excerpt:
      '维生素D3脂溶特性使载体与剂型选择更关键。脂质体路径用于讨论稳定与分散，仍需按用途与市场写清规格。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-25',
    image: '/images/news/infographic-liposome-logic.svg',
    imageAlt: '脂质体维生素D3开发思路（配图占位）',
    inquiryProduct: '脂质体与微丸',
    inquiryIntent: '索取报价',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '维生素D3作为脂溶性营养素，在配方中常遇到分散、氧化与剂型适配问题。脂质体化是可选的递送讨论路径之一，核心仍是：目标含量与方法、粉末或液体形态、目的市场文件，以及样品阶段的分散与稳定性评价。',
      },
      {
        type: 'ul',
        items: [
          '写清目标含量单位与检测方法。',
          '明确成品剂型与储存条件。',
          '包封率是否进合同单独约定。',
        ],
      },
      {
        type: 'p',
        text: '新维禾按可供应规格沟通。本文为开发思路提示。',
      },
    ],
  },
  {
    slug: 'liposomal-vitamin-b12',
    title: '脂质体维生素B12：从原料稳定性到终端剂型的开发考量',
    excerpt:
      'B12 对光与工艺条件敏感时，剂型与包装策略与是否脂质体化同样重要。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-25',
    image: '/images/news/infographic-liposome-logic.svg',
    imageAlt: '脂质体维生素B12开发考量（配图占位）',
    inquiryProduct: '脂质体与微丸',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '维生素B12在低剂量下仍对稳定性与均匀度敏感。脂质体路径可纳入讨论，但开发仍要覆盖：含量方法、避光包装、终端剂型中的均匀分散，以及目的市场文件。',
      },
      {
        type: 'p',
        text: '新维禾按约定规格沟通。本文为开发考量说明。',
      },
    ],
  },
  {
    slug: 'liposomal-folate-vs-folic',
    title: '脂质体叶酸与普通叶酸：原料形态、稳定性和应用场景比较',
    excerpt:
      '叶酸形态与稳定性需求决定是否讨论脂质体化。比较应基于规格与剂型，而不是名称。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-24',
    image: '/images/news/infographic-verify-metrics.svg',
    imageAlt: '脂质体叶酸与普通叶酸比较（配图占位）',
    inquiryProduct: '脂质体与微丸',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '普通叶酸与脂质体叶酸在成本、工艺复杂度和文件要求上不同。若普通形态已能满足剂型稳定与均匀度，不一定需要上载体；若存在明确的稳定或分散痛点，再评估脂质体规格。',
      },
      {
        type: 'p',
        text: '新维禾按可供应规格沟通。本文为比较原则说明。',
      },
    ],
  },
  {
    slug: 'liposomal-berberine',
    title: '脂质体小檗碱：传统活性成分的现代递送技术探索',
    excerpt:
      '小檗碱的溶解与应用限制促使递送技术被讨论。是否脂质体化仍取决于用途、市场与可验证规格。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-24',
    image: '/images/news/infographic-liposome-logic.svg',
    imageAlt: '脂质体小檗碱递送讨论（配图占位）',
    inquiryProduct: '脂质体与微丸',
    inquiryIntent: '索取报价',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '小檗碱在传统应用与现代配方中都被讨论，溶解与口感等问题推动载体技术探索。脂质体是可选路径之一，但成分身份、目的市场与规格方法必须先于营销叙事确定。',
      },
      {
        type: 'p',
        text: '新维禾按项目可行性沟通。本文为探索性说明，不构成功效承诺。',
      },
    ],
  },
  {
    slug: 'liposomal-iron',
    title: '脂质体铁：如何兼顾矿物质含量、分散性与终端产品体验？',
    excerpt:
      '铁强化常面临金属味、刺激性与分散问题。脂质体化是可选方案，需与含量和感官目标一起评估。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-23',
    image: '/images/news/infographic-liposome-logic.svg',
    imageAlt: '脂质体铁含量分散与体验（配图占位）',
    inquiryProduct: '脂质体与微丸',
    inquiryIntent: '索取报价',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '铁原料在营养强化中常见，但也带来金属味、色泽与胃肠道耐受等体验问题。脂质体铁作为可选路径，应同时约定铁含量（或元素铁折算）、分散表现与包装储存，并用真实剂型做感官评估。',
      },
      {
        type: 'p',
        text: '新维禾按可供应规格沟通。本文为兼顾含量与体验的提示。',
      },
    ],
  },
  {
    slug: 'liposome-90-encapsulation',
    title: '脂质体包埋率做到90%以上，对配方开发到底意味着什么？',
    excerpt:
      '高包埋率数字必须绑定方法。对配方的意义是可讨论的包裹效率，不是自动的人体功效结论。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-23',
    image: '/images/news/infographic-verify-metrics.svg',
    imageAlt: '高包埋率对配方的含义（配图占位）',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '包埋率（包封率）达到较高区间，意味着在该方法下测得的包裹比例较高，有助于配方讨论“有多少活性物处于包裹状态”。它不自动等同于吸收数据或临床结论，也不能替代含量与稳定性约定。',
      },
      {
        type: 'ul',
        items: [
          '写明测定方法与可接受区间。',
          '与含量条款分开写。',
          '功效相关表达不写入原料 COA。',
        ],
      },
      {
        type: 'p',
        text: '新维禾按约定方法沟通。本文为指标含义说明。',
      },
    ],
  },
  {
    slug: 'liposome-scale-up-particle',
    title: '从实验室到量产：脂质体粒径控制如何跨越“放大效应”陷阱',
    excerpt:
      '实验室粒径不等于量产粒径。放大需验证关键参数与放行标准，避免用小试数据直接承诺大货。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-22',
    image: '/images/news/infographic-capability-steps.svg',
    imageAlt: '脂质体放大与粒径控制（配图占位）',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '放大生产时，混合、能量输入与干燥条件变化可能导致粒径与分布漂移。应对方式是：小试与中试设定可放大的工艺窗口，用批次数据验证，再把可承诺的指标写入规格。',
      },
      {
        type: 'p',
        text: '新维禾以可执行的大货规格为准。本文为放大原则提示。',
      },
    ],
  },
  {
    slug: 'liposome-solubility-stability-bottleneck',
    title: '水溶性差、稳定性低？脂质体递送技术如何解决活性成分的应用瓶颈',
    excerpt:
      '脂质体针对的是稳定与分散等应用瓶颈，不是万能解决方案。是否采用取决于痛点是否匹配。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-22',
    image: '/images/news/infographic-liposome-logic.svg',
    imageAlt: '脂质体解决应用瓶颈的边界（配图占位）',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '索取报价',
    related: [
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '难溶、易氧化、加工损失大的活性物，是脂质体讨论的高频场景。技术价值在于把痛点翻译成可验证的规格与工艺，而不是替换法规身份或功效证据。匹配痛点再选型，才能避免为概念付费。',
      },
      {
        type: 'p',
        text: '新维禾按活性物与规格沟通可行性。本文为瓶颈与边界说明。',
      },
    ],
  },
  {
    slug: 'liposome-powder-vs-liquid-choice',
    title: '脂质体粉末 vs. 液体脂质体：客户该如何根据剂型需求做选择',
    excerpt:
      '粉末利于运输与固体制剂；液体路径短但更敏感。按产线与剂型选，不按听感选。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-21',
    image: '/images/news/infographic-powder-liquid.svg',
    imageAlt: '脂质体粉末与液体选择（配图占位）',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '索取报价',
    related: [
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '粉末脂质体便于胶囊、固体饮料与跨境运输；液体在某些口感路径上更直接，但对分层、防腐与储存更敏感。选择应回到：终端剂型、供应链条件与可接受的质量控制方式。',
      },
      {
        type: 'table',
        caption: '选择对照（原则）',
        headers: ['更倾向粉末', '更倾向液体'],
        rows: [
          ['固体制剂与远距离运输', '短链口感路径且能控冷链/防腐'],
          ['强调货架与灌装便利', '配方已按液体体系设计'],
        ],
        note: '以双方规格与试验为准。',
      },
      {
        type: 'p',
        text: '新维禾按形态规格沟通。本文为选型说明。',
      },
    ],
  },
  {
    slug: 'liposomal-glutathione-process',
    title: '谷胱甘肽脂质体化：高包埋率背后的工艺逻辑与稳定性数据',
    excerpt:
      '谷胱甘肽脂质体化关注还原型保留与储存。包埋率需绑定方法，稳定性数据需约定条件。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-21',
    image: '/images/news/infographic-vc-gsh-pain.svg',
    imageAlt: '谷胱甘肽脂质体工艺与稳定性（配图占位）',
    inquiryProduct: '脂质体谷胱甘肽',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '脂质体谷胱甘肽', href: '/products/liposomal-glutathione/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '谷胱甘肽对氧化还原状态敏感，脂质体化讨论常围绕如何在工艺与储存中更好保留目标形态。高包埋率是工艺结果之一，必须说明方法；稳定性数据应标注温度、包装与时间，避免无条件外推。',
      },
      {
        type: 'p',
        text: '新维禾按脂质体谷胱甘肽约定规格沟通。本文为工艺逻辑说明。',
      },
    ],
  },
  {
    slug: 'liposomal-vc-bioavailability-review',
    title: '脂质体维生素C与普通维生素C：生物利用度差异的文献梳理与我们的实践观察',
    excerpt:
      '文献与实践观察可用于研发讨论，不能直接写成批次保证。原料侧仍以规格与 COA 为准。',
    category: 'insight',
    categoryLabel: '行业洞察',
    date: '2026-10-20',
    image: '/images/news/news-bioavailability.jpg',
    imageAlt: '脂质体与普通维生素C比较边界（配图占位）',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '关于脂质体维生素C与普通维生素C的吸收差异，公开文献与行业观察提供了讨论素材，但结果受剂量、剂型、人群与方法影响。原料供应商能稳定交付的是约定规格下的产品与文件；人体利用相关结论需要品牌按法规与证据路径自行评估。',
      },
      {
        type: 'p',
        text: '新维禾不以单次文献替代批次放行。本文为讨论边界说明，不构成功效承诺。',
      },
    ],
  },
  {
    slug: 'liposomal-coq10-path',
    title: '辅酶Q10脂质体化：从“难吸收”到“可验证吸收”的技术路径',
    excerpt:
      'Q10 难溶推动递送技术讨论。可验证的是规格与表征，吸收结论需独立证据。',
    category: 'insight',
    categoryLabel: '行业洞察',
    date: '2026-10-20',
    image: '/images/news/infographic-liposome-logic.svg',
    imageAlt: '辅酶Q10脂质体化路径边界（配图占位）',
    inquiryProduct: '脂质体与微丸',
    inquiryIntent: '索取报价',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '辅酶Q10因脂溶与吸收讨论频繁，脂质体化是路径之一。技术上可推进的是提高分散与工艺可行性，并把关键指标写进规格；“可验证吸收”属于人体或临床证据范畴，不能由原料商品名直接导出。',
      },
      {
        type: 'p',
        text: '新维禾按可供应规格沟通。本文为路径边界说明。',
      },
    ],
  },


  {
    slug: 'fruit-veg-seasonality',
    title: '果蔬原料的季节性波动：供应商如何用多产地布局稳定供应',
    excerpt:
      '果蔬粉供应受产季影响。多产地与库存策略用于平滑波动，但不能取消自然季节差异。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-31',
    image: '/images/news/infographic-capability-steps.svg',
    imageAlt: '果蔬原料季节性与供应布局（配图占位）',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '合作咨询',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '果蔬原料的产量与质量随产季变化，直接传导到果蔬粉色泽、风味与价格。供应商侧可通过多产地备份、合理库存与提前预测订单来降低断供风险；客户侧则需要接受一定的季节性沟通，并尽量提前锁定需求。',
      },
      {
        type: 'p',
        text: '新维禾按项目沟通供应节奏。本文为季节性管理说明。',
      },
    ],
  },
  {
    slug: 'fruit-veg-pesticide-heavy-metal',
    title: '农残与重金属筛查：果蔬粉出口日韩市场的必过门槛',
    excerpt:
      '日韩等市场对农残与重金属更敏感。出口规格应提前约定筛查项目与限度，避免到岸后争议。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-31',
    image: '/images/news/infographic-us-questions.svg',
    imageAlt: '果蔬粉农残重金属出口门槛（配图占位）',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '果蔬粉出口到管理严格的市场时，农残与重金属往往是硬门槛。应对方式是：在合同中明确检测项目与限度、按批次提供对应数据、并对原料来源保持可追溯。临时补测可以救急，但不能替代稳定的规格约定。',
      },
      {
        type: 'ul',
        items: [
          '询盘写清目标市场。',
          '规格列出农残/重金属项目。',
          '批次 COA 与约定项目对齐。',
        ],
      },
      {
        type: 'p',
        text: '具体限度以目的地法规与合同为准。新维禾按约定项目配合检测。本文为出口门槛提示。',
      },
    ],
  },
  {
    slug: 'fruit-veg-traceability-chain',
    title: '从田间到粉末：一批可追溯果蔬粉的溯源链条是怎么建起来的',
    excerpt:
      '可追溯意味着关键节点有记录、批号可串联。溯源是体系能力，不是单次营销故事。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-30',
    image: '/images/news/infographic-capability-steps.svg',
    imageAlt: '果蔬粉溯源链条节点（配图占位）',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '合作咨询',
    related: [
      { title: '关于我们', href: '/about/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '果蔬粉溯源通常覆盖：原料来源批次、加工批次、检验与包装发货。链条的价值是在投诉或审核时能快速定位。建立溯源靠批号规则与记录习惯，而不是事后补故事。',
      },
      {
        type: 'p',
        text: '新维禾以批次文件支持追溯沟通。本文为溯源原则说明。',
      },
    ],
  },
  {
    slug: 'clean-label-fruit-veg',
    title: '清洁标签趋势下，果蔬粉正在从“着色剂”变成“营养声明载体”',
    excerpt:
      '果蔬粉的角色从调色延伸到营养与清洁标签叙事，但声明仍受法规约束，规格仍要可执行。',
    category: 'insight',
    categoryLabel: '行业洞察',
    date: '2026-10-30',
    image: '/images/news/infographic-watershed.svg',
    imageAlt: '果蔬粉角色演变（配图占位）',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '合作咨询',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '清洁标签推动品牌用果蔬粉同时服务色泽与“来自水果蔬菜”的叙事。角色变了，对原料的要求也变了：色泽稳定、风味可接受、文件与微生物过关。营养或特征声明能否使用，取决于目的市场法规，不能由原料商品名自动获得。',
      },
      {
        type: 'p',
        text: '新维禾提供果蔬粉规格与批次文件。声明合规由客户确认。本文为趋势观察。',
      },
    ],
  },
  {
    slug: 'plant-protein-after-hype',
    title: '植物基产品热潮退去后，真正留下来的植物蛋白原料有哪些特征',
    excerpt:
      '热潮后留下的是能稳定供应、口感可接受、文件齐全、成本可落地的蛋白规格。',
    category: 'insight',
    categoryLabel: '行业洞察',
    date: '2026-10-29',
    image: '/images/news/infographic-cagr.svg',
    imageAlt: '植物蛋白热潮后的原料特征（配图占位）',
    inquiryProduct: '植物蛋白',
    inquiryIntent: '合作咨询',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '植物基热度回落时，渠道更挑剔：蛋白含量只是入场券，口感、分散、异味、价格与供应稳定性决定能否留在配方里。真正留下来的原料，通常具备可重复规格、可接受的感官、以及能对接工厂质量体系的文件能力。',
      },
      {
        type: 'p',
        text: '新维禾按可执行规格沟通植物蛋白。本文为市场观察。',
      },
    ],
  },
  {
    slug: 'liposome-five-key-params',
    title: '脂质体原料开发的五个关键参数：包封率、粒径、PDI、载药量与稳定性',
    excerpt:
      '五个参数描述不同问题。开发与合同应分清哪些进放行、哪些用于工艺控制。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-29',
    image: '/images/news/infographic-verify-metrics.svg',
    imageAlt: '脂质体五个关键参数（配图占位）',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '包封率、粒径、PDI、载药量与稳定性常被一起提起，但它们服务不同决策：含量与包封率更常进入合同讨论；粒径与 PDI 多用于工艺一致性；载药量影响配方效率；稳定性决定储存与货架策略。开发阶段应定义每个参数的用途，避免全部写成唯一放行数字。',
      },
      {
        type: 'table',
        caption: '参数分工（原则）',
        headers: ['参数', '更常用于'],
        rows: [
          ['含量/包封率', '规格与放行沟通'],
          ['粒径/PDI', '工艺一致性'],
          ['载药量', '配方与成本'],
          ['稳定性', '储存与包装策略'],
        ],
        note: '以双方书面规格为准。',
      },
      {
        type: 'p',
        text: '新维禾按约定规格沟通脂质体原料。本文为参数框架说明。',
      },
    ],
  },
  {
    slug: 'liposome-encapsulation-not-enough',
    title: '脂质体包封率高就代表产品好吗？容易被忽略的四个质量指标',
    excerpt:
      '高包封率不是唯一质量标准。含量方法、稳定性、分散与文件完整性同样关键。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-28',
    image: '/images/news/infographic-verify-metrics.svg',
    imageAlt: '包封率之外的质量指标（配图占位）',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '包封率高说明在该方法下测得的包裹比例可观，但不自动等于储存稳定、分散良好或合同可执行。仍需关注：含量与方法、水分与外观、微生物、以及目的市场文件。把单一包封率数字当成全部质量，容易在应用阶段失真。',
      },
      {
        type: 'ul',
        items: [
          '包封率写方法与是否进合同。',
          '同步约定含量与关键物性。',
          '样品评价覆盖分散与储存相关项。',
        ],
      },
      {
        type: 'p',
        text: '新维禾按多指标规格沟通。本文为质量评价提示。',
      },
    ],
  },
  {
    slug: 'liposome-vesicle-structure-check',
    title: '如何判断脂质体产品是否真正形成稳定的囊泡结构？',
    excerpt:
      '判断囊泡相关质量，应依赖约定的表征与批次一致性，而不是商品名中的 Liposomal。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-28',
    image: '/images/news/infographic-liposome-logic.svg',
    imageAlt: '脂质体囊泡结构判断（配图占位）',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '“是否形成囊泡”属于工艺与表征问题，应通过双方认可的指标与方法来讨论，例如与包封、粒径分布相关的约定数据，以及批间稳定性。仅凭标签或宣传图无法完成放行判断。',
      },
      {
        type: 'p',
        text: '新维禾以约定规格与检测沟通。本文为判断原则说明。',
      },
    ],
  },
  {
    slug: 'liposome-storage-stability',
    title: '脂质体原料的储存稳定性研究：温度、湿度、氧气与光照的影响',
    excerpt:
      '温度、湿度、氧与光会影响脂质体原料的外观与含量保留。储存条件应写进规格沟通。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-27',
    image: '/images/news/infographic-powder-liquid-risk.svg',
    imageAlt: '脂质体储存条件影响（配图占位）',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '脂质体原料对湿热、氧和光更敏感时，仓储与包装会成为质量波动来源。稳定性讨论应明确考察条件、包装形式与观察指标（如含量、外观、分散）。研究结果用于制定储存建议，不自动等同于所有气候区的货架承诺。',
      },
      {
        type: 'p',
        text: '新维禾按约定提供储存相关说明范围。本文为稳定性因素说明。',
      },
    ],
  },
  {
    slug: 'liposome-lyophilization',
    title: '脂质体冻干工艺：如何减少干燥过程中的囊泡结构损伤？',
    excerpt:
      '冻干有利于粉末化，但工艺参数不当可能损伤结构与功能相关指标。参数需工艺验证，不能只抄设备名称。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-27',
    image: '/images/news/infographic-liposome-logic.svg',
    imageAlt: '脂质体冻干工艺关注点（配图占位）',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '将脂质体体系制成粉末时，干燥过程的温度、时间与保护策略会影响最终指标。减少损伤的关键是受控工艺与放行指标，而不是“使用了冻干设备”这一事实本身。客户应关注最终粉末的约定规格是否达到。',
      },
      {
        type: 'p',
        text: '新维禾以最终规格与批次数据沟通。本文为工艺原则提示。',
      },
    ],
  },
  {
    slug: 'liposome-phospholipid-source',
    title: '不同磷脂来源对脂质体产品性能的影响：大豆磷脂与其他磷脂的选择',
    excerpt:
      '磷脂来源影响成本、标签与部分性能讨论。选择应服务目标市场与规格，而不是单一来源崇拜。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-26',
    image: '/images/news/infographic-liposome-logic.svg',
    imageAlt: '磷脂来源选择（配图占位）',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '大豆磷脂及其他来源磷脂在供应、成本、过敏原与标签叙事上存在差异。脂质体产品性能还取决于整体处方与工艺。采购应在规格中明确可接受的磷脂类型与质量要求，并与目的市场标签规则一起评估。',
      },
      {
        type: 'p',
        text: '新维禾按约定规格沟通。本文为来源选择提示。',
      },
    ],
  },
  {
    slug: 'liposome-psd-vs-mean-size',
    title: '脂质体原料的粒径分布为什么比单一平均粒径更值得关注？',
    excerpt:
      '平均粒径会被极端值掩盖。分布更有助于判断工艺一致性与应用风险。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-10-26',
    image: '/images/news/infographic-verify-metrics.svg',
    imageAlt: '粒径分布与平均粒径（配图占位）',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '单一平均粒径便于沟通，但无法反映宽分布或双峰问题。若粒径进入规格，建议同时约定测定方法与分布相关要求，并关注批间一致性。是否把分布写入合同，取决于应用敏感度与双方检测能力。',
      },
      {
        type: 'p',
        text: '新维禾按约定指标沟通。本文为粒径评价提示。',
      },
    ],
  },


  {
    slug: 'instant-matcha-process',
    title: '速溶抹茶粉的生产工艺：从粉体细度到冲调体验',
    excerpt:
      '速溶抹茶的体验取决于细度、分散与苦涩平衡。选型应写清冲调场景，而不是只看颜色。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-06',
    image: '/images/news/news-powder-liquid.jpg',
    imageAlt: '速溶抹茶粉体与冲调体验（配图占位）',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '索取报价',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '速溶抹茶粉面向固体饮料与即饮场景时，客户真正评价的是能否快速分散、是否明显结团、苦涩与青草味是否可接受。粉体细度、表面处理与配方中的辅料都会影响结果。询盘写清冲调温度与目标口感，有助于匹配规格。',
      },
      {
        type: 'p',
        text: '新维禾按约定规格沟通粉体原料。冲调体验需客户按配方验证。本文为工艺与体验提示。',
      },
    ],
  },
  {
    slug: 'pea-rice-protein-complement',
    title: '豌豆蛋白与大米蛋白：植物基配方中如何实现氨基酸互补？',
    excerpt:
      '豌豆与大米蛋白常被一起讨论氨基酸互补。互补是配方设计问题，需结合目标蛋白含量与口感，而不是简单 1:1 混合。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-06',
    image: '/images/news/infographic-verify-metrics.svg',
    imageAlt: '豌豆蛋白与大米蛋白互补示意（配图占位）',
    inquiryProduct: '植物蛋白',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '植物基配方通过不同蛋白来源搭配，可以改善氨基酸谱的完整性讨论，但具体比例取决于目标宣称、法规允许的表达方式以及口感成本。采购应分别锁定各蛋白规格，再由配方团队计算组合。',
      },
      {
        type: 'p',
        text: '新维禾按单料规格提供植物蛋白。氨基酸互补方案由客户设计。本文为配方沟通提示。',
      },
    ],
  },
  {
    slug: 'plant-protein-functionality',
    title: '植物蛋白的溶解性、乳化性与起泡性：采购时应该关注哪些指标？',
    excerpt:
      '功能特性决定植物蛋白在饮料、酱体与烘焙中的表现。采购应按应用要溶解、乳化还是起泡，而不是只看蛋白含量。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-05',
    image: '/images/news/infographic-powder-liquid.svg',
    imageAlt: '植物蛋白功能特性采购指标（配图占位）',
    inquiryProduct: '植物蛋白',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '同一蛋白含量的原料，在溶解、乳化、起泡上可能差异很大。饮料更关心分散与沉淀；酱体关心乳化；部分烘焙关心起泡与吸水。询盘应写明应用场景与不可接受的现象（粉感、分层、消泡等）。',
      },
      {
        type: 'table',
        caption: '应用与关注点',
        headers: ['应用', '更关注'],
        rows: [
          ['清饮/固体饮料', '溶解分散、粉感'],
          ['含油体系', '乳化稳定性'],
          ['部分烘焙体系', '起泡与吸水'],
        ],
        note: '功能数据需试验验证，方法需约定。',
      },
      {
        type: 'p',
        text: '新维禾按规格供货。功能试验由客户完成。本文为采购关注点说明。',
      },
    ],
  },
  {
    slug: 'specialty-plant-proteins',
    title: '杏仁蛋白、奇亚籽蛋白和鹰嘴豆蛋白：特色植物蛋白的应用方向',
    excerpt:
      '特色植物蛋白服务差异化定位，但供应稳定性、过敏原与风味要提前评估。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-05',
    image: '/images/news/infographic-verify-metrics.svg',
    imageAlt: '特色植物蛋白应用方向（配图占位）',
    inquiryProduct: '植物蛋白',
    inquiryIntent: '索取报价',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '杏仁、奇亚籽、鹰嘴豆等蛋白原料常用于植物基差异化。应用前需确认：目标市场对过敏原的标识、风味是否可被配方掩盖、以及供应与价格波动是否可接受。特色不等于可以跳过规格与文件。',
      },
      {
        type: 'p',
        text: '新维禾按可供应规格沟通。本文为应用方向提示。',
      },
    ],
  },
  {
    slug: 'hydrolyzed-vs-intact-protein',
    title: '水解植物蛋白与普通植物蛋白：加工性能和产品应用的区别',
    excerpt:
      '水解蛋白在溶解与消化叙事上可能不同，但风味与成本也不同。按产品目标选择，不要默认水解更好。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-04',
    image: '/images/news/infographic-powder-liquid.svg',
    imageAlt: '水解与普通植物蛋白区别（配图占位）',
    inquiryProduct: '植物蛋白',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '水解工艺可改变分子量和部分功能特性，有时改善溶解，也可能带来更明显的苦味或成本上升。普通蛋白在多数植物基产品中仍是主力。选型应基于目标口感、工艺与法规表达，而不是工艺名词本身。',
      },
      {
        type: 'p',
        text: '新维禾按具体规格沟通。本文为区别说明。',
      },
    ],
  },
  {
    slug: 'fruit-veg-powder-supply-chain',
    title: '果蔬粉如何进入固体饮料、营养棒和代餐产品的供应链？',
    excerpt:
      '进入这些供应链的关键是规格可执行、供应稳定与文件齐全，而不仅是有果蔬粉品名。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-04',
    image: '/images/news/infographic-capability-steps.svg',
    imageAlt: '果蔬粉进入下游供应链（配图占位）',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '合作咨询',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '固体饮料、营养棒与代餐工厂对原料的要求是：可重复的规格、可接受的微生物与残留、稳定的交期，以及能对接他们质量体系的文件。果蔬粉要进入这些供应链，需要把色泽、水分、粒度与文件做成可审核状态。',
      },
      {
        type: 'p',
        text: '新维禾按规格与文件支持合作评估。本文为供应链进入提示。',
      },
    ],
  },
  {
    slug: 'plant-protein-texture-upgrade',
    title: '植物蛋白配方升级：如何解决口感、沉淀与粉体分散问题？',
    excerpt:
      '升级路径通常是原料选型 + 工艺剪切 + 复配助剂，而不是只提高蛋白含量。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-03',
    image: '/images/news/infographic-powder-liquid.svg',
    imageAlt: '植物蛋白口感沉淀分散升级（配图占位）',
    inquiryProduct: '植物蛋白',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '口感、沉淀与分散是植物蛋白产品最常见的三位一体问题。解决顺序建议是：明确目标产品形态 → 选择更匹配的蛋白规格 → 优化溶解与剪切工艺 → 必要时引入合法的复配手段。跳过试验直接换更高含量，往往无效。',
      },
      {
        type: 'p',
        text: '新维禾提供原料规格支持。配方升级试验由客户主导。本文为升级路径说明。',
      },
    ],
  },
  {
    slug: 'fruit-veg-color-flavor-process',
    title: '果蔬粉的色泽与风味保持：加工工艺中哪些环节最容易被低估',
    excerpt:
      '色泽与风味损失常发生在加热、氧气暴露与仓储环节。工艺与包装细节决定货架表现。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-03',
    image: '/images/news/infographic-powder-liquid-risk.svg',
    imageAlt: '果蔬粉色泽风味工艺环节（配图占位）',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '果蔬粉色泽与风味的保持，不只取决于干燥方式，还取决于破损后的氧暴露、热历史、包装阻隔与仓储温湿度。被低估的环节往往是：中间暂存、混合升温、以及开封后的使用过程。',
      },
      {
        type: 'ul',
        items: [
          '评估真实热与氧暴露路径。',
          '包装与仓储条件写进沟通。',
          '样品与大货使用同类包装评估。',
        ],
      },
      {
        type: 'p',
        text: '新维禾按规格与包装约定交付。本文为工艺环节提示。',
      },
    ],
  },
  {
    slug: 'spray-vs-freeze-cost-structure',
    title: '喷雾干燥 vs. 冷冻干燥：不同果蔬粉的工艺选择与成本结构',
    excerpt:
      '喷雾与冻干的成本结构不同，适用产品也不同。用定位与预算倒推工艺，而不是先定工艺再找市场。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-02',
    image: '/images/news/news-powder-liquid.jpg',
    imageAlt: '喷雾与冻干成本结构（配图占位）',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '索取报价',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '喷雾干燥更适合规模化与成本敏感产品；冷冻干燥在风味与热敏叙事上更有优势，但能耗与周期推高成本。两者不是简单替代关系。选型应先明确终端能否支撑成本，以及色泽风味是否为必选项。',
      },
      {
        type: 'p',
        text: '新维禾按不同工艺路径沟通规格。本文为成本与工艺选择说明。',
      },
    ],
  },
  {
    slug: 'plant-protein-meal-sport',
    title: '植物蛋白在代餐与运动营养中的复配逻辑：从溶解性到口感修饰',
    excerpt:
      '代餐与运动营养对蛋白含量、溶解与口感同时苛刻。复配逻辑是功能与感官一起设计。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-02',
    image: '/images/news/infographic-powder-liquid.svg',
    imageAlt: '代餐运动营养植物蛋白复配（配图占位）',
    inquiryProduct: '植物蛋白',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '代餐与运动营养场景下，植物蛋白需要在较高添加量下仍保持可饮用或可成型。复配时常同时处理：主蛋白来源、分散性、甜味与风味掩蔽、以及法规允许的助剂。单一提高含量很少能一次解决问题。',
      },
      {
        type: 'p',
        text: '新维禾按蛋白规格支持选型。复配试验由客户完成。本文为复配逻辑提示。',
      },
    ],
  },
  {
    slug: 'fruit-veg-microbiology',
    title: '果蔬粉的微生物控制：天然原料如何平衡“清洁标签”与货架期安全',
    excerpt:
      '清洁标签不意味着可以放松微生物控制。果蔬粉需在工艺、包装与指标之间取得平衡。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-01',
    image: '/images/news/infographic-verify-metrics.svg',
    imageAlt: '果蔬粉微生物控制（配图占位）',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '天然果蔬粉的微生物控制依赖原料卫生、加工过程与包装防潮，而不是依赖概念。清洁标签趋势可能限制某些手段，但货架期安全仍要通过指标与工艺设计实现。采购应明确微生物项目与限度，并与用途匹配。',
      },
      {
        type: 'p',
        text: '新维禾按约定微生物项目放行。本文为控制平衡说明。',
      },
    ],
  },
  {
    slug: 'plant-protein-offnote',
    title: '植物蛋白的异味掩蔽：从原料筛选到配方端的技术协同',
    excerpt:
      '豆腥与青草味需要原料筛选和配方掩蔽协同处理。只换风味香精通常不够。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-01',
    image: '/images/news/infographic-misread.svg',
    imageAlt: '植物蛋白异味掩蔽协同（配图占位）',
    inquiryProduct: '植物蛋白',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '植物蛋白异味来源包括原料本身与加工过程。改善路径是：筛选风味更干净的规格、控制储存氧化、配方中进行掩蔽与平衡。把问题全部交给终端香精，容易在高蛋白添加量下失败。',
      },
      {
        type: 'p',
        text: '新维禾按规格提供原料。掩蔽方案由客户配方完成。本文为协同提示。',
      },
    ],
  },


  {
    slug: 'silymarin-80-qc',
    title: '水飞蓟提取物80%水飞蓟素：规格背后的检测方法与批次一致性保障',
    excerpt:
      '80% 水飞蓟素规格必须绑定检测方法与批间一致性。只写百分比、不写方法，合同无法执行。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-12',
    image: '/images/news/infographic-verify-metrics.svg',
    imageAlt: '水飞蓟素规格与检测一致性（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '植物提取物', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '水飞蓟提取物以水飞蓟素含量规格流通时，80% 是常见沟通档位。放行与争议焦点通常在：测定对象是总水飞蓟素还是特定组分、方法是否固定、批间是否落在约定范围。规格书应同时写含量与方法，COA 与之对应。',
      },
      {
        type: 'ul',
        items: [
          '合同写明含量定义与检测方法。',
          '评估批间波动，不只看单批合格。',
          '样品复测方法与大货一致。',
        ],
      },
      {
        type: 'p',
        text: '新维禾按书面规格与批次 COA 沟通。本文为规格与质控提示。',
      },
    ],
  },
  {
    slug: 'curcumin-nano-vs-standard',
    title: '姜黄素纳米化与标准化：两条技术路线的适用场景对比',
    excerpt:
      '标准化姜黄素解决含量与批次问题；纳米化路径讨论分散与应用体验。按剂型目标选择，而不是默认越新越好。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-12',
    image: '/images/news/news-extract-formulation.jpg',
    imageAlt: '姜黄素标准化与纳米化路线对比（配图占位）',
    inquiryProduct: '姜黄素',
    inquiryIntent: '索取报价',
    related: [
      { title: '姜黄素', href: '/products/curcumin/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '标准化姜黄素以可合同化的含量与检测方法为基础，适合多数口服固体与常规配方。纳米化等递送相关路径更多回应难溶与分散痛点，需要额外工艺与表征能力，成本与文件要求也不同。选型应回到剂型与可验证指标。',
      },
      {
        type: 'table',
        caption: '路线选择原则',
        headers: ['更倾向标准化', '更倾向讨论纳米/递送'],
        rows: [
          ['含量与成本是主约束', '溶解/分散是主痛点'],
          ['常规胶囊片剂等', '特殊分散或体验目标'],
          ['方法成熟易放行', '需额外表征与验证'],
        ],
        note: '具体以书面规格与试验为准。',
      },
      {
        type: 'p',
        text: '新维禾按可供应的姜黄素及相关规格沟通。本文为路线对比说明。',
      },
    ],
  },
  {
    slug: 'extract-adulteration-risk',
    title: '植物提取物掺假风险：供应商的检测能力如何成为客户的防火墙',
    excerpt:
      '掺假风险靠的是方法、留样与异常处理，而不是口头保证。采购应把关键鉴别与含量方法写进规格。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-11',
    image: '/images/news/infographic-misread.svg',
    imageAlt: '植提掺假风险与检测防火墙（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '植物提取物', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '高价值提取物存在掺假或稀释动机时，客户防火墙来自：明确的标志性成分方法、必要的鉴别手段、批记录与留样、以及异常批次的隔离机制。只依赖低价与口头承诺，风险会在终端检测时暴露。',
      },
      {
        type: 'ul',
        items: [
          '规格绑定方法与限度。',
          '高风险品类可要求额外鉴别项。',
          '保留样品与复测路径。',
        ],
      },
      {
        type: 'p',
        text: '新维禾以约定检测与批次文件支持放行。本文为风险控制提示。',
      },
    ],
  },
  {
    slug: 'coa-tds-sds-pack',
    title: 'COA、TDS、SDS：一套完整的原料技术文件包应该包含什么',
    excerpt:
      'COA 管批次结果，TDS 管规格描述，SDS 管安全信息。三者分工不同，版本与品名必须对齐。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-11',
    image: '/images/news/infographic-verify-layers.svg',
    imageAlt: 'COA TDS SDS 文件包分工（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '完整技术文件包并不等于文件越多越好，而是每类文件回答正确的问题：TDS（或规格书）定义约定指标；COA 给出该批次测定结果；SDS 提供安全与运输相关信息。品名、规格版本在三份文件中应可对应。',
      },
      {
        type: 'table',
        caption: '文件分工',
        headers: ['文件', '主要回答'],
        rows: [
          ['TDS/规格书', '约定是什么规格'],
          ['COA', '这批是否符合'],
          ['SDS', '安全与应急信息'],
        ],
        note: '其他声明按市场与订单追加。',
      },
      {
        type: 'p',
        text: '新维禾按订单提供约定文件。本文为文件包说明。',
      },
    ],
  },
  {
    slug: 'medicine-food-homology-extract',
    title: '药食同源原料的提取物化：功能食品配方中的落地考量',
    excerpt:
      '药食同源叙事不能替代规格与用途合规。提取物化之后，仍要按目标市场的原料身份与文件要求落地。',
    category: 'insight',
    categoryLabel: '行业洞察',
    date: '2026-11-10',
    image: '/images/news/news-extract-formulation.jpg',
    imageAlt: '药食同源提取物落地考量（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '索取报价',
    related: [
      { title: '植物提取物', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '药食同源原料进入功能食品时，提取物化提高了含量与使用便利，但合规判断仍取决于具体成分、用途与市场。开发落地需要：可执行的提取物规格、明确的用途路径、以及与宣称相关的证据边界。',
      },
      {
        type: 'p',
        text: '新维禾按规格沟通提取物原料。用途与宣称合规由客户确认。本文为落地考量说明。',
      },
    ],
  },
  {
    slug: 'extract-category-layout-growth',
    title: '营养保健品市场增速下，哪些植物提取物品类值得提前布局',
    excerpt:
      '增速环境里更值得布局的是需求稳定、规格可标准化、文件能力跟得上的品类，而不是单纯追新词。',
    category: 'insight',
    categoryLabel: '行业洞察',
    date: '2026-11-10',
    image: '/images/news/infographic-cagr.svg',
    imageAlt: '植提品类布局观察（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '合作咨询',
    related: [
      { title: '植物提取物', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '市场增长会放大询盘，但供应链风险也同步放大。对品牌与贸易商，提前布局应优先：已有稳定检测方法的标准化品类、用途清晰的原料、以及供应商能提供完整批次文件的产品线。追新词而不做规格与合规准备，容易在放量时卡住。',
      },
      {
        type: 'p',
        text: '具体品类选择需结合目标市场与自身渠道。本文为布局原则观察。',
      },
    ],
  },
  {
    slug: 'extract-claims-evidence',
    title: '从“有添加”到“有证据”：植物提取物在功能食品宣称中的角色演变',
    excerpt:
      '原料从“配方里有什么”转向“能否支撑可核对的规格与证据讨论”。提取物供应商提供规格，宣称责任仍在品牌侧。',
    category: 'insight',
    categoryLabel: '行业洞察',
    date: '2026-11-09',
    image: '/images/news/infographic-watershed.svg',
    imageAlt: '植提在宣称中的角色演变（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '合作咨询',
    related: [
      { title: '植物提取物', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '功能食品竞争从成分列表转向证据与合规表达时，植物提取物的角色变为：提供可重复的含量与质量，支持品牌在法规框架内讨论宣称。供应商不应也不可能用原料商品名替代成品宣称评估。',
      },
      {
        type: 'p',
        text: '新维禾以规格与批次文件支持原料侧。宣称路径由客户负责。本文为角色说明。',
      },
    ],
  },
  {
    slug: 'strawberry-fd-vs-sd',
    title: '草莓冻干粉与喷雾干燥粉：颜色、风味和溶解性的差异',
    excerpt:
      '冻干更偏向风味与色泽保留，喷雾更偏向成本与产量。固体饮料选型应按产品定位选择工艺路径。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-09',
    image: '/images/news/news-powder-liquid.jpg',
    imageAlt: '草莓冻干与喷雾粉差异（配图占位）',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '索取报价',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '草莓粉因工艺不同，在颜色、特征风味和溶解表现上会有差异。冻干通常更利于热敏与风味相关目标；喷雾干燥在连续化与成本上更有优势。采购应写明目标应用与不可接受的风味/色泽点，而不是只询“草莓粉”。',
      },
      {
        type: 'p',
        text: '新维禾按工艺与规格沟通果蔬粉。本文为差异说明。',
      },
    ],
  },
  {
    slug: 'blueberry-juice-vs-fruit-powder',
    title: '蓝莓汁粉与蓝莓果粉：原料形态不同，应用场景有什么区别？',
    excerpt:
      '汁粉与果粉在组成、色泽与分散上可能不同。按饮料、烘焙或营养添加的目标选择形态。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-08',
    image: '/images/news/news-powder-liquid.jpg',
    imageAlt: '蓝莓汁粉与果粉应用区别（配图占位）',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '索取报价',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '蓝莓汁粉更贴近汁液干燥后的可溶与色泽路径；果粉可能保留更多果肉体系特征。两者不能默认互换。询盘写清目标产品形态与冲调/加工方式，有助于一次匹配规格。',
      },
      {
        type: 'p',
        text: '新维禾按具体规格沟通。本文为形态区别提示。',
      },
    ],
  },
  {
    slug: 'beetroot-color-stability',
    title: '甜菜根粉的天然色泽如何保持？加工与储存中的关键因素',
    excerpt:
      '甜菜根色泽对热、光、pH 与金属离子敏感。保持色泽要同时管加工参数与包装储存。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-08',
    image: '/images/news/infographic-powder-liquid-risk.svg',
    imageAlt: '甜菜根粉色泽保持因素（配图占位）',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '甜菜根粉的天然红色在酸性、加热、光照与金属离子存在时更容易变化。原料端控制水分与包装，应用端控制工艺与储运，两端都要约定。只要求出厂色泽、忽略货架条件，终端仍可能褪色。',
      },
      {
        type: 'ul',
        items: [
          '沟通目标 pH 与加热条件。',
          '包装避光防潮。',
          '样品按真实工艺评估色泽。',
        ],
      },
      {
        type: 'p',
        text: '新维禾按果蔬粉规格供货。应用护色需客户验证。本文为稳定性提示。',
      },
    ],
  },
  {
    slug: 'kale-spinach-powder',
    title: '羽衣甘蓝粉与菠菜粉：绿色超级食物原料的营养与配方应用',
    excerpt:
      '绿色菜粉关注色泽、气味与分散。配方应用要处理青草味与沉淀，而不仅是营养叙事。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-07',
    image: '/images/news/news-powder-liquid.jpg',
    imageAlt: '羽衣甘蓝粉与菠菜粉应用（配图占位）',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '索取报价',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '羽衣甘蓝粉与菠菜粉常被用于绿色营养与超级食物定位，但固体饮料与代餐中更实际的问题是色泽稳定性、青草味与分散沉淀。选型应结合目标产品的口感方案与冲调方式。',
      },
      {
        type: 'p',
        text: '新维禾按规格提供菜粉原料。风味与复配由客户完成。本文为应用提示。',
      },
    ],
  },
  {
    slug: 'tomato-powder-application',
    title: '番茄粉在食品饮料中的应用：色泽、风味和分散性如何平衡？',
    excerpt:
      '番茄粉要在色泽、番茄特征风味与分散之间平衡。不同工艺粉体表现不同，需按应用试验选择。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-07',
    image: '/images/news/news-powder-liquid.jpg',
    imageAlt: '番茄粉色泽风味分散平衡（配图占位）',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '索取报价',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '番茄粉用于酱料、饮料与营养粉时，色泽与风味是卖点，分散与沉淀是工艺约束。平衡方式通常是：明确目标色泽、接受的风味强度、冲调或加工剪切条件，再选粉体规格。',
      },
      {
        type: 'p',
        text: '新维禾按规格沟通番茄粉。本文为应用平衡提示。',
      },
    ],
  },


  {
    slug: 'reishi-polysaccharide-specs',
    title: '灵芝多糖提取物：不同多糖规格对产品开发意味着什么？',
    excerpt:
      '灵芝多糖规格差异会影响投入量、成本与检测方法选择。开发前先锁定多糖测定方法与目标规格，再谈配方。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-18',
    image: '/images/news/news-extract-formulation.jpg',
    imageAlt: '灵芝多糖不同规格对开发的含义（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '索取报价',
    related: [
      { title: '植物提取物', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '灵芝多糖提取物常以多糖含量档位沟通。不同规格意味着单位配方中的投料量、成本结构以及检测放行方式可能不同。多糖测定方法若不统一，含量数字无法直接比较。开发阶段应先确认方法与目标规格，再计算处方。',
      },
      {
        type: 'ul',
        items: [
          '询盘写明多糖目标含量与测定方法。',
          '用途与市场决定文件侧重点。',
          '变更规格后重新评估投料与成本。',
        ],
      },
      {
        type: 'p',
        text: '新维禾按可供应规格沟通。具体以书面规格和批次 COA 为准。本文为开发提示。',
      },
    ],
  },
  {
    slug: 'cordyceps-militaris-vs-sinensis',
    title: '蛹虫草与冬虫夏草：原料来源、质量指标和应用定位有哪些区别？',
    excerpt:
      '蛹虫草与冬虫夏草在来源、成本、指标与市场认知上不同。询盘应写清具体原料名称，避免混用商品名。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-18',
    image: '/images/news/news-extract-formulation.jpg',
    imageAlt: '蛹虫草与冬虫夏草区别示意（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '植物提取物', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '客户有时用“虫草”笼统询盘，但蛹虫草与冬虫夏草在原料来源、价格带、标志性指标与市场叙事上并不相同。供应与合规沟通必须以具体原料名为前提，再谈提取物规格与文件。',
      },
      {
        type: 'table',
        caption: '沟通时应拆开的维度',
        headers: ['维度', '建议写清'],
        rows: [
          ['原料名称', '蛹虫草或冬虫夏草等具体名称'],
          ['指标', '多糖或其他约定标志性成分及方法'],
          ['用途市场', '食品/其他及收货国'],
          ['文件', '需要的声明与检测项'],
        ],
        note: '身份与宣称以目的地法规为准。',
      },
      {
        type: 'p',
        text: '新维禾按具体原料与规格沟通。本文为区分说明，不构成功效或准入承诺。',
      },
    ],
  },
  {
    slug: 'turkey-tail-polysaccharide',
    title: '云芝提取物：多糖标准化与菌菇类功能食品开发',
    excerpt:
      '云芝提取物进入功能食品开发时，多糖标准化与批次一致性是规格核心。方法与用途需在询盘中写清。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-17',
    image: '/images/news/news-extract-formulation.jpg',
    imageAlt: '云芝多糖标准化示意（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '索取报价',
    related: [
      { title: '植物提取物', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '云芝（火鸡尾菇）提取物在菌菇类功能食品中被讨论时，采购侧更关心多糖含量如何定义、如何检测、批间是否稳定。标准化意味着可合同化的含量方法与放行项目，而不是只有原料故事。',
      },
      {
        type: 'p',
        text: '新维禾按约定规格沟通菌菇类提取物。开发与宣称由客户按市场法规完成。本文为标准化提示。',
      },
    ],
  },
  {
    slug: 'egcg-green-tea',
    title: '绿茶EGCG提取物：儿茶素含量、加工稳定性与应用要求',
    excerpt:
      'EGCG 规格要绑定儿茶素含量方法，并考虑热、pH 与氧化对应用稳定性的影响。询盘写清剂型与工艺条件更有用。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-17',
    image: '/images/news/infographic-verify-metrics.svg',
    imageAlt: '绿茶EGCG含量与稳定性关注点（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '植物提取物', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '绿茶提取物以 EGCG 或总儿茶素规格流通时，含量数字必须对应检测方法。应用端还需考虑加工温度、pH 与氧暴露对儿茶素稳定性的影响。只谈高含量、不谈工艺条件，样品合格仍可能在放大时出现色泽与含量变化。',
      },
      {
        type: 'ul',
        items: [
          '写明 EGCG 或总儿茶素目标及方法。',
          '补充剂型与关键工艺条件。',
          '储存避光防潮要求写入说明。',
        ],
      },
      {
        type: 'p',
        text: '新维禾按书面规格与 COA 沟通。本文为应用与检测提示。',
      },
    ],
  },
  {
    slug: 'hplc-vs-uv-procurement',
    title: '植物提取物的HPLC检测与UV检测有什么区别？采购时如何选择？',
    excerpt:
      'HPLC 与 UV 回答的问题不同，数值通常不能直接互换。采购应按成分特性与合同目标选择方法，并写进规格。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-16',
    image: '/images/news/infographic-verify-metrics.svg',
    imageAlt: 'HPLC与UV检测选择示意（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '植物提取物', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: 'UV 常用于某些色素或特征吸收的快速含量估计；HPLC 更适合需要分离后定量的标志性成分。两者方法学不同，同一批货用不同方法可能得到不同数字。合同若只写含量不写方法，争议几乎不可避免。',
      },
      {
        type: 'table',
        caption: '采购选择的原则',
        headers: ['场景', '更常讨论'],
        rows: [
          ['需要单一标志性成分定量', 'HPLC'],
          ['某些色价或特征吸收体系', 'UV（按标准方法）'],
          ['合同放行', '与双方约定方法一致'],
        ],
        note: '以产品适用方法与书面规格为准。',
      },
      {
        type: 'p',
        text: '新维禾按约定方法出具 COA。本文为方法选择说明。',
      },
    ],
  },
  {
    slug: 'organic-vs-conventional-extract',
    title: '有机植物提取物与普通植物提取物：认证、原料来源和采购审核的区别',
    excerpt:
      '有机提取物的关键是认证范围与原料链路可验证。普通规格不能通过改标签变成有机。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-16',
    image: '/images/news/infographic-us-questions.svg',
    imageAlt: '有机与普通植提采购区别（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '合作咨询',
    related: [
      { title: '植物提取物', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '有机植物提取物要求原料种植与加工过程符合相应有机标准，并具备有效认证与可追溯文件。普通提取物即使含量相同，也不能称为有机。采购审核应核对证书范围、产品清单与批次对应关系。',
      },
      {
        type: 'ul',
        items: [
          '确认目的市场接受的有机体系。',
          '证书是否覆盖该产品与工厂。',
          '批次文件与有机身份是否一致。',
        ],
      },
      {
        type: 'p',
        text: '新维禾按可提供的认证范围沟通。本文为采购区别说明。',
      },
    ],
  },
  {
    slug: 'eu-heavy-metal-2023-915',
    title: '植物提取物出口欧盟：EU 2023/915重金属限值升级后的应对要点',
    excerpt:
      '欧盟重金属相关要求影响部分食品用途原料的放行与文件。出口项目应在规格中明确适用限度与检测项目。',
    category: 'insight',
    categoryLabel: '行业洞察',
    date: '2026-11-15',
    image: '/images/news/infographic-us-questions.svg',
    imageAlt: '欧盟重金属要求应对要点（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '植物提取物', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '出口欧盟的植物提取物若进入食品链，需关注适用的污染物限值框架及后续修订对重金属项目的影响。应对要点不是背诵法规条文，而是把适用限度写进规格、把检测项目写进 COA，并在变更时重新评估。',
      },
      {
        type: 'ul',
        items: [
          '确认产品用途是否落入相关食品要求。',
          '规格与 COA 明确铅、砷、镉、汞等约定项目。',
          '原料产地与批次波动纳入供应商管理。',
        ],
      },
      {
        type: 'p',
        text: '具体符合性由客户按目的市场法规确认。新维禾按约定检测项目配合。本文为原则性应对提示，不构成法律意见。',
      },
    ],
  },
  {
    slug: 'us-china-extract-compliance-docs',
    title: '中美植物提取物贸易新形势下，供应商的合规文件该怎么做',
    excerpt:
      '中美植提贸易更强调可核对的规格、批次文件与用途说明。文件策略应从“有什么寄什么”转为“按订单用途准备”。',
    category: 'insight',
    categoryLabel: '行业洞察',
    date: '2026-11-15',
    image: '/images/news/infographic-us-questions.svg',
    imageAlt: '中美植提合规文件准备示意（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '合作咨询', href: '/contact/' },
      { title: '关于我们', href: '/about/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '贸易环境变化时，客户对原产、规格一致性、残留与用途文件的提问更细。供应商侧可控的是：规格清晰、COA 完整、TDS/SDS 版本受控、声明按订单出具。无法用一份通用宣传替代目的市场合规判断。',
      },
      {
        type: 'p',
        text: '新维禾按订单约定准备批次与技术文件。本文为文件策略说明。',
      },
    ],
  },
  {
    slug: 'extract-standardization-traceability',
    title: '植物提取物同质化竞争下，标准化与可追溯性如何拉开差距',
    excerpt:
      '同质化阶段，差距更多来自可合同化的标准与可追溯的批次，而不是再下一个新名词。',
    category: 'insight',
    categoryLabel: '行业洞察',
    date: '2026-11-14',
    image: '/images/news/infographic-capability-steps.svg',
    imageAlt: '标准化与可追溯性差异化示意（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '合作咨询',
    related: [
      { title: '植物提取物', href: '/products/' },
      { title: '关于我们', href: '/about/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '含量战打到一定阶段后，客户更在意：方法是否固定、批间是否稳定、出问题能否追溯。标准化把指标写进可执行合同；可追溯把批次链路写进可审核记录。两者构成供应商名单筛选的常见条件。',
      },
      {
        type: 'p',
        text: '新维禾以规格与批次文件回应这类评估。本文为竞争观察。',
      },
    ],
  },
  {
    slug: 'extract-price-volatility',
    title: '原料价格年波动15%-20%，提取物供应商如何帮客户锁定成本预期',
    excerpt:
      '农产品与提取成本波动无法消失，但可以通过规格冻结、分批交付与提前预测需求来管理预期，而不是承诺固定不变的价格。',
    category: 'insight',
    categoryLabel: '行业洞察',
    date: '2026-11-14',
    image: '/images/news/infographic-cagr.svg',
    imageAlt: '提取物成本预期管理示意（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '索取报价',
    related: [
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '植物原料受产季、供需与汇率影响，提取物价格出现两位数波动并不罕见。供应商能做的是提供透明的规格与交期假设、支持分批与预测订单讨论，而不是保证市场价格永久不变。客户侧锁定成本预期的关键是：提前规划、规格不随意变更、接受合理的价格调整机制。',
      },
      {
        type: 'p',
        text: '具体报价以当时书面确认为准。本文为成本沟通原则。',
      },
    ],
  },
  {
    slug: 'gep-standard-procurement',
    title: 'GEP标准来了：植物提取物良好生产规范对采购方意味着什么',
    excerpt:
      '行业规范提升时，采购方应关注供应商是否按可审核的生产与质量要求运行，并以规格与记录验证，而不是只看宣传。',
    category: 'insight',
    categoryLabel: '行业洞察',
    date: '2026-11-13',
    image: '/images/news/infographic-capability-steps.svg',
    imageAlt: 'GEP与采购关注点示意（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '合作咨询',
    related: [
      { title: '关于我们', href: '/about/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '当行业推动更明确的良好生产规范时，采购方的直接变化是审核问题更细：批记录、检验放行、变更控制与追溯是否可展示。对采购而言，意味着供应商选择要从价格导向更多转向质量体系与文件能力。',
      },
      {
        type: 'p',
        text: '新维禾按质量体系与约定规格接受客户评估。本文为采购含义说明。',
      },
    ],
  },
  {
    slug: 'extract-full-qc-chain',
    title: '从原料筛选到成品放行：一批标准化植物提取物的全链路质控节点',
    excerpt:
      '全链路质控把原料、过程、检验与放行串成可追溯节点。客户看到的是 COA，背后是节点受控。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-13',
    image: '/images/news/infographic-capability-steps.svg',
    imageAlt: '标准化植提全链路质控节点（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '关于我们', href: '/about/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '一批标准化提取物的质控，通常经过原料评估与验收、生产过程控制、成品检验、包装标识与文件放行。任一节点失控，都会在批间差异或投诉中暴露。采购评估供应商时，可要求说明这些节点如何与规格对应。',
      },
      {
        type: 'table',
        caption: '节点示例',
        headers: ['节点', '输出'],
        rows: [
          ['原料', '验收记录'],
          ['生产', '批记录'],
          ['检验', '检验数据'],
          ['放行', 'COA 与发货'],
        ],
        note: '具体以公司质量文件为准。',
      },
      {
        type: 'p',
        text: '新维禾以批次文件支持放行沟通。本文为质控链路说明。',
      },
    ],
  },


  {
    slug: 'halal-organic-cert',
    title: '清真认证与有机认证：出口营养原料需要了解的认证要求',
    excerpt:
      '清真与有机是两套不同的认证逻辑。出口前先确认目的市场是否强制、证书范围是否覆盖本产品与工厂，再安排审核节奏。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-24',
    image: '/images/news/infographic-us-questions.svg',
    imageAlt: '清真与有机认证出口关注点（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '合作咨询',
    related: [
      { title: '合作咨询', href: '/contact/' },
      { title: '关于我们', href: '/about/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '出口营养原料时，客户常同时问到清真与有机。两者解决的问题不同：清真关注原料与工艺是否符合相应宗教与认证机构要求；有机关注种植与加工是否符合有机标准及可追溯。都不是“有证书就等于所有市场通用”，证书范围、产品清单与有效期必须与订单一致。',
      },
      {
        type: 'table',
        caption: '出口前建议核对',
        headers: ['核对项', '说明'],
        rows: [
          ['是否目的市场要求', '客户合同或当地规则是否强制'],
          ['证书范围', '工厂、产品是否在注册范围内'],
          ['有效期与版本', '是否覆盖发货窗口'],
          ['标签使用规则', '标识是否需认证机构授权'],
        ],
        note: '具体以认证机构规则与客户要求为准。',
      },
      {
        type: 'p',
        text: '新维禾可按项目沟通可提供的认证与文件范围。未覆盖的认证需求需提前评估。本文为出口准备提示。',
      },
    ],
  },
  {
    slug: 'overseas-supplier-audit',
    title: '海外客户如何审核一家中国植物提取物供应商？',
    excerpt:
      '海外审核通常围绕质量体系、追溯、检验放行与变更控制。准备可核对的记录与规格，比准备宣传册更重要。',
    category: 'company',
    categoryLabel: '企业动态',
    date: '2026-11-24',
    image: '/images/news/infographic-capability-steps.svg',
    imageAlt: '海外客户审核植提供应商要点（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '合作咨询',
    related: [
      { title: '关于我们', href: '/about/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '海外品牌或贸易商审核中国植提供应商时，常见路径是：问卷 → 文件审阅 → 现场或远程审核 → 纠正预防。关注点集中在：如何按规格放行、批次如何追溯、偏差与变更如何处理、以及与客户规格的一致性。',
      },
      {
        type: 'ul',
        items: [
          '提前确认审核范围与产品清单。',
          '准备规格、批记录、COA 样例与关键程序文件。',
          '明确外协检测与关键供应商的管理方式。',
          '审核发现项按期关闭并留存证据。',
        ],
      },
      {
        type: 'p',
        text: '如需安排审核沟通，请通过联系页说明产品范围与时间窗口。本文为审核准备概览。',
      },
    ],
  },
  {
    slug: 'batch-traceability-system',
    title: '原料供应商如何建立从原料采购到成品交付的批次追溯体系？',
    excerpt:
      '批次追溯的目标是：任一放行批次能向前找到关键原料与工艺记录，向后找到发货去向。体系价值在可核对，不在口号。',
    category: 'company',
    categoryLabel: '企业动态',
    date: '2026-11-23',
    image: '/images/news/infographic-capability-steps.svg',
    imageAlt: '批次追溯体系节点示意（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '合作咨询',
    related: [
      { title: '关于我们', href: '/about/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '追溯体系把采购批次、生产批号、检验与发货单据串起来。客户投诉或召回演练时，能否在约定时间内给出链路，是审核的硬指标。建立方式通常是：统一批号规则、关键物料入出库记录、批生产记录、检验记录与发货台账对应。',
      },
      {
        type: 'table',
        caption: '追溯链最小节点',
        headers: ['节点', '记录要点'],
        rows: [
          ['原料入库', '来源、批号、验收'],
          ['生产', '投料批号、产出批号'],
          ['检验', '样品与结果对应批号'],
          ['发货', '客户、数量、批号'],
        ],
        note: '具体表单以公司质量体系为准。',
      },
      {
        type: 'p',
        text: '新维禾以批次文件支持交付沟通。本文为追溯原则说明。',
      },
    ],
  },
  {
    slug: 'sample-spec-release-chain',
    title: '国际B2B采购中，样品测试、规格确认和批次放行如何衔接？',
    excerpt:
      '样品通过不等于可以跳过规格冻结。国际采购应把测试、规格确认与放行标准写成同一条链路。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-23',
    image: '/images/news/infographic-capability-steps.svg',
    imageAlt: '样品规格放行衔接示意（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '索取样品',
    related: [
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: 'B2B 项目失败常见在中间断裂：样品按一套标准测，合同写另一套，大货 COA 又按第三套方法。衔接原则是：样品评价项 → 冻结成书面规格 → 放行按同一规格执行。',
      },
      {
        type: 'ul',
        items: [
          '样品阶段固定方法与评价记录。',
          '规格冻结后再锁价格与交期。',
          '首单 COA 项目与规格条款一一对应。',
          '变更方法必须书面确认。',
        ],
      },
      {
        type: 'p',
        text: '新维禾按约定规格支持样品与放行文件。本文为采购链路说明。',
      },
    ],
  },
  {
    slug: 'global-supply-chain-xian',
    title: '从西安到全球市场：植物提取物和营养原料的国际供应链',
    excerpt:
      '国际供应链不仅是物流，还包括规格语言、文件包与目的市场要求的对齐。西安作为供应节点，连接的是可执行的交付能力。',
    category: 'company',
    categoryLabel: '企业动态',
    date: '2026-11-22',
    image: '/images/news/infographic-na-share.svg',
    imageAlt: '植提与营养原料国际供应链示意（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '合作咨询',
    related: [
      { title: '关于我们', href: '/about/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '植物提取物与营养原料出口，链路通常包括：规格确认、生产与检验、单证与技术文件、国际运输与客户入库检验。任一节点的品名或批号不一致，都会造成延误。供应基地的价值，在于能把生产与文件节奏对齐到客户项目计划。',
      },
      {
        type: 'p',
        text: '新维禾以西安为基地组织原料与交付沟通，服务多区域客户的规格与文件需求。具体市场与产品以询盘确认为准。本文为供应链视角说明。',
      },
    ],
  },
  {
    slug: 'tech-support-overseas',
    title: '新维禾如何为海外客户提供原料选型、样品和定制化技术支持？',
    excerpt:
      '海外客户支持的核心是把选型、样品与规格冻结做成可远程协作的节奏，而不是只发送产品手册。',
    category: 'company',
    categoryLabel: '企业动态',
    date: '2026-11-22',
    image: '/images/news/infographic-capability-steps.svg',
    imageAlt: '海外客户技术支持路径示意（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '合作咨询',
    related: [
      { title: '合作咨询', href: '/contact/' },
      { title: '关于我们', href: '/about/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '海外客户往往无法高频到厂，依赖清晰的规格语言、样品评价说明与文件版本管理。新维禾的支持路径是：询盘澄清用途与市场 → 给出可沟通规格 → 寄样与说明 → 冻结规格 → 订单与批次文件。定制化需求在规格冻结节点单独评估可行性。',
      },
      {
        type: 'ul',
        items: [
          '用用途与市场缩小规格范围。',
          '样品评价项书面化。',
          '文件语言与清单按订单确认。',
          '变更走书面确认，避免口头改规格。',
        ],
      },
      {
        type: 'p',
        text: '欢迎通过联系页提交项目信息。本文为服务方式说明。',
      },
    ],
  },
  {
    slug: 'resveratrol-50-vs-98',
    title: '白藜芦醇50%与98%有什么区别？不同纯度规格的应用选择',
    excerpt:
      '50% 与 98% 不是简单贵与更贵，而是含量、杂质背景、成本与剂型适配的差异。按用途与成本结构选择规格。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-21',
    image: '/images/news/news-extract-formulation.jpg',
    imageAlt: '白藜芦醇不同纯度规格选择示意（配图占位）',
    inquiryProduct: '白藜芦醇',
    inquiryIntent: '索取报价',
    related: [
      { title: '白藜芦醇', href: '/products/resveratrol/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '白藜芦醇常见以不同纯度规格流通。高纯度规格在单位活性物成本、杂质控制与高端定位上更有优势；中等纯度规格在成本敏感配方中仍可能适用。关键是检测方法一致、合同写清测定对象，避免 50% 与 98% 在方法或折算上被混用。',
      },
      {
        type: 'table',
        caption: '选型时建议写清',
        headers: ['项目', '说明'],
        rows: [
          ['目标纯度', '如 50% / 98% 等档位'],
          ['检测方法', 'HPLC 等与合同一致'],
          ['用途与市场', '决定文件与限度'],
          ['剂型', '胶囊、固体饮料等'],
        ],
        note: '具体规格以书面确认和批次 COA 为准。',
      },
      {
        type: 'p',
        text: '新维禾按可供应规格沟通白藜芦醇。本文为选型说明，不构成库存与含量承诺。',
      },
    ],
  },
  {
    slug: 'apigenin-98-qc',
    title: '芹菜素98% HPLC：高纯度植物活性成分的检测与质量控制',
    excerpt:
      '高纯度芹菜素的放行重点是 HPLC 含量方法、杂质控制与批次一致性。合同写清方法，COA 才能对得上。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-21',
    image: '/images/news/infographic-verify-metrics.svg',
    imageAlt: '芹菜素高纯度检测与质控示意（配图占位）',
    inquiryProduct: '芹菜素',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '芹菜素', href: '/products/apigenin/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '98% HPLC 规格把含量推到高纯度区间，质控重点从“有没有”转向方法稳定性、杂质与溶剂残留是否可接受。采购应要求方法要点与 COA 项目匹配，样品复测尽量使用拟用大货方法。',
      },
      {
        type: 'ul',
        items: [
          '合同写明 HPLC 与计算方式。',
          '关注配套杂质与残留项目。',
          '批间含量波动纳入供应商评估。',
        ],
      },
      {
        type: 'p',
        text: '新维禾按约定规格提供检测与文件。本文为质控提示。',
      },
    ],
  },
  {
    slug: 'mangiferin-spec-range',
    title: '芒果苷60%—98%：不同含量规格如何满足配方开发需求？',
    excerpt:
      '芒果苷多含量规格服务不同成本与定位。开发期先定目标含量与方法，再锁规格，避免中途换档导致处方重算。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-20',
    image: '/images/news/news-extract-formulation.jpg',
    imageAlt: '芒果苷不同含量规格示意（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '索取报价',
    related: [
      { title: '植物提取物', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '同一芒果苷产品线可能提供 60% 至 98% 等含量档。高含量适合单位活性物成本敏感或空间受限的剂型；中等含量可能在成本与工艺上更易平衡。开发期应固定检测方法与目标投入量，再选择档位。',
      },
      {
        type: 'p',
        text: '新维禾按可供应规格沟通。具体含量与方法以书面规格和 COA 为准。本文为开发选型提示。',
      },
    ],
  },
  {
    slug: 'rosmarinic-acid-98',
    title: '迷迭香酸98%：从植物来源到高纯度提取物的品质控制',
    excerpt:
      '高纯度迷迭香酸的品质控制覆盖来源、纯化、含量方法与批次一致性。询盘写清用途与方法，便于一次对齐规格。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-20',
    image: '/images/news/infographic-verify-metrics.svg',
    imageAlt: '迷迭香酸高纯度质控示意（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '植物提取物', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '迷迭香酸高纯度规格要求纯化路径与分析放行同步受控。品质讨论应包括：目标含量与方法、溶剂残留、外观与批次波动。用途（食品/其他）决定文件与限度侧重点。',
      },
      {
        type: 'p',
        text: '新维禾按约定规格沟通。本文为品质控制要点说明。',
      },
    ],
  },
  {
    slug: 'chlorogenic-acid-98',
    title: '绿原酸98%：检测方法、原料来源与批次一致性',
    excerpt:
      '绿原酸高含量规格的关键是方法与批间一致。来源与工艺变化时，应重新确认规格与样品。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-19',
    image: '/images/news/infographic-verify-metrics.svg',
    imageAlt: '绿原酸检测与批次一致性示意（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '植物提取物', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '绿原酸 98% 类规格把分析放在核心位置。不同来源植物与工艺路线可能影响杂质谱，即使主含量接近。采购应把检测方法、来源信息需求与批间波动写入评估。',
      },
      {
        type: 'p',
        text: '新维禾按书面规格与 COA 交付。本文为检测与一致性提示。',
      },
    ],
  },
  {
    slug: 'grape-seed-opc',
    title: '葡萄籽OPC提取物：原花青素含量与检测方法如何选择？',
    excerpt:
      'OPC 含量声明依赖检测方法。UV 与 HPLC 等不同方法数值不可直接等同，合同必须绑定方法。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-19',
    image: '/images/news/news-extract-formulation.jpg',
    imageAlt: '葡萄籽OPC含量与方法选择示意（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '植物提取物', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '葡萄籽提取物的原花青素（OPC）含量是采购核心指标，但“含量多少”必须回答“用什么方法测”。不同方法对低聚与高聚成分的响应不同，会造成数值差异。选型与合同应同时写清含量与方法，样品复测与大货保持一致。',
      },
      {
        type: 'ul',
        items: [
          '询盘写目标含量 + 方法。',
          '避免只写 OPC 百分比。',
          '变更方法视为规格变更。',
        ],
      },
      {
        type: 'p',
        text: '新维禾按约定方法与规格沟通。本文为方法选择提示。',
      },
    ],
  },


  {
    slug: 'plant-protein-allergen',
    title: '植物蛋白的过敏原与交叉污染：标签与工厂审核要点',
    excerpt:
      '植物蛋白采购不仅看蛋白含量。过敏原声明、交叉污染控制与标签一致性，是出口与品牌审核里更早被问到的问题。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-30',
    image: '/images/news/infographic-verify-metrics.svg',
    imageAlt: '植物蛋白过敏原与交叉污染关注点（配图占位）',
    inquiryProduct: '植物蛋白',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '豌豆、大豆、杏仁等植物蛋白在营养上可互换讨论，在标签与工厂审核上却不能互换。过敏原类别、产线是否与其他过敏原共用、清洗验证与声明方式，都会进入客户问卷。含量合格但过敏原信息不清，订单仍可能停在审核环节。',
      },
      {
        type: 'table',
        caption: '审核与标签常见核对点',
        headers: ['核对点', '说明'],
        rows: [
          ['过敏原身份', '原料本身是否属于需标识过敏原'],
          ['交叉污染风险', '共用设备、仓储与物流路径'],
          ['声明与标签', '是否与目的市场标识规则一致'],
          ['文件', '问卷、声明、必要时的验证摘要'],
        ],
        note: '具体标识义务以目的地法规与客户标准为准。',
      },
      {
        type: 'ul',
        items: [
          '询盘写清目标市场与是否需要过敏原声明。',
          '变更产线或原料来源后重新确认声明。',
          '标签文案由品牌按法规确认，不由原料商品名代替。',
        ],
      },
      {
        type: 'p',
        text: '新维禾按约定规格与可提供的声明范围配合。标签合规责任在客户侧。本文为审核沟通提示。',
      },
    ],
  },
  {
    slug: 'multi-fruit-powder-uniformity',
    title: '多果蔬复配粉：均匀度、色差与批次一致性怎么控',
    excerpt:
      '多果蔬复配粉的难点往往不在单一原料含量，而在混合均匀度、色差与批间一致。规格里要把“复配”相关要求写清楚。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-30',
    image: '/images/news/infographic-powder-liquid.svg',
    imageAlt: '多果蔬复配粉均匀度与色差控制示意（配图占位）',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '单果粉相对容易锁定色泽与风味；多果蔬复配后，密度差、粒径差和色素比例会放大均匀度与色差问题。客户看到的“这一批偏红、下一批偏黄”，常常来自混合与取样，而不是单一原料突然不合格。',
      },
      {
        type: 'table',
        caption: '复配粉建议约定的方向',
        headers: ['项目', '为什么重要'],
        rows: [
          ['配方比例范围', '决定色泽与风味基线'],
          ['混合与取样方法', '影响均匀度判断'],
          ['色差或外观标准', '批间可比'],
          ['关键标志性指标', '需要时做放行辅助'],
        ],
        note: '具体指标以双方书面规格为准。',
      },
      {
        type: 'p',
        text: '新维禾可按约定复配比例与规格沟通。应用端色差评价建议固定光源与方法。本文为质控提示。',
      },
    ],
  },
  {
    slug: 'fruit-veg-moisture-aw',
    title: '果蔬粉水分与aw：货架期和结块的关键控制点',
    excerpt:
      '水分和水分活度（aw）直接影响果蔬粉结块与货架期。只写水分上限、不谈包装与储存，仍可能在客户端结块。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-29',
    image: '/images/news/infographic-powder-liquid-risk.svg',
    imageAlt: '果蔬粉水分与aw控制示意（配图占位）',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '果蔬粉出厂水分合格，不代表开封后或高湿运输后仍保持流动。水分与 aw 共同影响微生物风险与结块；包装阻隔与仓储湿度同样关键。规格沟通应覆盖出厂指标、包装形式与建议储存条件。',
      },
      {
        type: 'ul',
        items: [
          '合同写明水分（及需要时的 aw）限度与方法。',
          '确认内包装材质与密封方式。',
          '运输与仓储温湿度建议写入说明书或订单备注。',
          '开封后使用周期由客户按环境管理。',
        ],
      },
      {
        type: 'p',
        text: '新维禾按约定水分等指标放行。客户端储存条件导致的结块需结合包装与环境排查。本文为控制点说明。',
      },
    ],
  },
  {
    slug: 'plant-protein-mouthfeel',
    title: '植物蛋白在清饮里的“粉感”：粒径、工艺与复配思路',
    excerpt:
      '清饮里的粉感来自粒径、分散与蛋白体系本身。改善路径包括原料选型、工艺剪切与复配，而不是只提高蛋白含量。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-29',
    image: '/images/news/infographic-powder-liquid.svg',
    imageAlt: '植物蛋白清饮粉感改善思路（配图占位）',
    inquiryProduct: '植物蛋白',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '植物蛋白清饮最常见的抱怨是粉感、沉淀和豆腥/青草味。蛋白含量提高并不自动改善口感；粒径分布、瞬时分散性、剪切工艺与风味掩蔽往往更关键。询盘时应写清饮用场景（清饮/奶感/固体饮料）与不可接受的口感点。',
      },
      {
        type: 'table',
        caption: '粉感相关沟通点',
        headers: ['方向', '可讨论内容'],
        rows: [
          ['原料', '蛋白类型、粒径、分散性'],
          ['工艺', '剪切、温度、溶解顺序'],
          ['复配', '胶体、甜味剂、风味掩蔽'],
        ],
        note: '口感评价主观性强，需固定评分方法做对比。',
      },
      {
        type: 'p',
        text: '新维禾按植物蛋白规格供货。口感优化试验由客户配方完成。本文为选型与复配提示。',
      },
    ],
  },
  {
    slug: 'multi-sku-sample-file-pack',
    title: '从单一原料到系统供货：多SKU样品包与文件包怎么组织不乱',
    excerpt:
      '多 SKU 同时打样时，样品与文件必须按品名、批号和规格版本对齐，否则客户评估会混乱。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-28',
    image: '/images/news/infographic-capability-steps.svg',
    imageAlt: '多SKU样品与文件组织示意（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '索取样品',
    related: [
      { title: '合作咨询', href: '/contact/' },
      { title: '产品目录', href: '/products/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '系统供货项目一次可能涉及提取物、脂质体、果蔬粉多个 SKU。样品袋只写商品简称、文件却用另一套品名，评估结论无法对应到可下单规格。组织原则是：一品名一规格版本，样品标签与 COA/说明同一套命名。',
      },
      {
        type: 'ul',
        items: [
          '样品清单：品名、规格要点、数量、对应文件编号。',
          '文件包：按 SKU 分夹，避免混在一个 PDF 里无法检索。',
          '评估反馈：按 SKU 逐条回复，不合并成一句“都还可以”。',
          '下单：只下评估通过且规格已冻结的 SKU。',
        ],
      },
      {
        type: 'p',
        text: '新维禾可按多 SKU 清单准备样品与文件。命名规则建议在项目启动时书面确认。本文为组织方式说明。',
      },
    ],
  },
  {
    slug: 'export-material-pack-version',
    title: '出口项目里的“原料包”交付：多品类COA、TDS、SDS如何统一版本管理',
    excerpt:
      '出口原料包的核心是版本一致：同一订单内品名、规格版本与批次文件可互相勾稽，避免部分文件过期或部分品名不一致。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-28',
    image: '/images/news/infographic-us-questions.svg',
    imageAlt: '出口原料包文件版本管理示意（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '多品类出口时，COA 按批次出具，TDS/SDS 按规格版本维护。若订单沿用旧版 TDS，而 COA 已按新限度放行，客户审核会提出版本冲突。统一版本管理的最小要求是：订单引用的规格版本号清晰，文件包内同品名版本一致。',
      },
      {
        type: 'table',
        caption: '版本管理最小清单',
        headers: ['文件', '版本关注点'],
        rows: [
          ['订单/合同', '规格版本或附件编号'],
          ['TDS', '与合同附件一致'],
          ['SDS', '有效版本与语言'],
          ['COA', '批号与当批结果'],
        ],
        note: '以双方约定的文件清单为准。',
      },
      {
        type: 'p',
        text: '新维禾按订单约定提供批次 COA 与商定版本的技术文件。本文为版本管理原则说明。',
      },
    ],
  },
  {
    slug: 'food-feed-pharma-grade',
    title: '食品级、饲料级与医药级原料有什么区别？采购规格如何判断？',
    excerpt:
      '级别名称不能代替规格。食品级、饲料级、医药级对应不同用途与文件要求，采购应按用途选择可执行的指标与证明材料。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-27',
    image: '/images/news/infographic-misread.svg',
    imageAlt: '食品级饲料级医药级原料区别示意（配图占位）',
    inquiryProduct: '食品添加剂',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '“食品级”不是营销形容词，它应能落到用途、杂质限度、微生物与文件要求上。饲料级与医药级同样如此。同一化学名可能同时存在多种级别路径，混用会导致合规与客户审核失败。判断方式是：用途 → 适用标准/内控规格 → 可提供的证明文件。',
      },
      {
        type: 'table',
        caption: '采购判断的原则顺序',
        headers: ['步骤', '问题'],
        rows: [
          ['1', '最终用途是什么（食品/饲料/其他）'],
          ['2', '需要满足哪些指标与文件'],
          ['3', '供应商能否按该规格出具 COA'],
          ['4', '目的市场是否有额外要求'],
        ],
        note: '不构成对医药路径的供应承诺；以书面规格为准。',
      },
      {
        type: 'p',
        text: '新维禾主要沟通食品与营养原料相关规格。具体级别与用途需在询盘中写明。本文为采购识别原则。',
      },
    ],
  },
  {
    slug: 'sustained-release-pellets-basics',
    title: '什么是缓释微丸？与普通粉末原料相比有什么不同？',
    excerpt:
      '缓释微丸通过丸芯与包衣设计控制释放速度，和直接使用普通粉末的释放行为不同。选型前先确认是否真的需要时间曲线。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-27',
    image: '/images/news/infographic-verify-layers.svg',
    imageAlt: '缓释微丸与普通粉末差异示意（配图占位）',
    inquiryProduct: '脂质体与微丸',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '普通粉末原料的释放很大程度上取决于溶解与剂型崩解；缓释微丸则把释放曲线作为可设计目标，通过丸芯、包衣与粒径等参数调节。代价是工艺更复杂、检测要包含释放行为，成本通常更高。',
      },
      {
        type: 'table',
        caption: '与普通粉末的原则差异',
        headers: ['维度', '普通粉末', '缓释微丸'],
        rows: [
          ['核心目标', '含量与基本物性', '含量 + 释放行为'],
          ['关键检测', '含量、水分、微生物等', '另含释放曲线相关点'],
          ['适用', '多数常规剂型', '需要控制释放速度的设计'],
        ],
        note: '具体参数以规格为准。',
      },
      {
        type: 'p',
        text: '新维禾可按约定微丸规格沟通。是否采用缓释由处方目标决定。本文为概念说明。',
      },
    ],
  },
  {
    slug: 'xi-an-supply-base',
    title: '为什么选择中国西安作为植物提取物与天然营养原料的供应基地？',
    excerpt:
      '西安及周边在植物提取产业带、原料可达性与出口配套上形成了可讨论的供应基础。选择基地看的是产业协同，而不只是地理名词。',
    category: 'company',
    categoryLabel: '企业动态',
    date: '2026-11-26',
    image: '/images/news/infographic-capability-steps.svg',
    imageAlt: '西安作为植提与营养原料供应基地的观察（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '合作咨询',
    related: [
      { title: '关于我们', href: '/about/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '植物提取物与天然营养原料的供应，依赖原料农业、提取加工、检测与出口服务的协同。西安所在区域长期聚集相关产业链，使标准化提取物、部分营养原料的开发与交付具备可沟通的产业基础。对新维禾而言，扎根这里是为了贴近原料与工艺资源，而不是把地名当成质量证明。',
      },
      {
        type: 'ul',
        items: [
          '产业配套有利于规格化生产与检测协作。',
          '出口与文件服务可与生产节奏衔接。',
          '最终质量仍以批次规格与 COA 为准。',
        ],
      },
      {
        type: 'p',
        text: '欢迎通过官网了解产品与联系合作。本文为产地与产业背景说明，不构成对任何单一批次的保证。',
      },
    ],
  },
  {
    slug: 'factory-process-overview',
    title: '走进新维禾工厂：从原料入库到成品包装的生产流程',
    excerpt:
      '从原料入库、生产加工到包装放行，关键是可追溯与按规格放行。流程说明帮助客户理解节点，具体以现场与质量体系为准。',
    category: 'company',
    categoryLabel: '企业动态',
    date: '2026-11-26',
    image: '/images/news/infographic-capability-steps.svg',
    imageAlt: '从原料入库到成品包装的流程示意（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '合作咨询',
    related: [
      { title: '关于我们', href: '/about/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '原料业务的交付质量，建立在入库把关、过程控制和出厂检验之上。典型节点包括：原料验收与标识、按工艺组织生产、中间控制、成品检验与包装、批次文件归档。客户审核时，关心的是这些节点是否可追溯、是否按书面规格放行。',
      },
      {
        type: 'table',
        caption: '流程节点（说明性）',
        headers: ['节点', '关注点'],
        rows: [
          ['入库', '标识、验收、不合格隔离'],
          ['生产', '按工艺与批记录执行'],
          ['检验', '按规格项目检测'],
          ['包装放行', '合格批次包装与文件'],
        ],
        note: '具体体系以公司质量文件与客户审核安排为准。',
      },
      {
        type: 'p',
        text: '如需了解合作与审核安排，请通过联系页沟通。本文为流程概览。',
      },
    ],
  },
  {
    slug: 'lab-basic-capabilities',
    title: '植物提取物供应商的实验室应该具备哪些基础检测能力？',
    excerpt:
      '基础检测能力支撑含量、水分、重金属与微生物等放行项目。方法是否与合同一致，比仪器清单更重要。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-25',
    image: '/images/news/infographic-verify-metrics.svg',
    imageAlt: '植提供应商基础检测能力示意（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '关于我们', href: '/about/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '采购审核实验室时，不应只看有没有某台仪器，而应看能否按约定方法完成放行项目，并在 COA 上给出可追溯结果。常见基础能力覆盖含量（如 HPLC/UV）、水分、灰分、重金属、微生物等；特殊项目可外协，但责任边界要写清。',
      },
      {
        type: 'ul',
        items: [
          '放行项目与合同规格一致。',
          '方法变更受控并通知客户（如合同要求）。',
          '外协项目标明并保持可追溯。',
        ],
      },
      {
        type: 'p',
        text: '新维禾按产品规格组织检测与文件。具体能力范围可在询盘中确认。本文为能力框架说明。',
      },
    ],
  },
  {
    slug: 'iso9001-iso22000',
    title: 'ISO 9001与ISO 22000有什么区别？原料采购审核应该关注什么？',
    excerpt:
      'ISO 9001 偏质量管理体系，ISO 22000 偏食品安全管理体系。采购审核应看证书与现场是否支撑你的产品风险，而不是只收集 PDF。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-25',
    image: '/images/news/infographic-capability-steps.svg',
    imageAlt: 'ISO9001与ISO22000审核关注点（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '合作咨询',
    related: [
      { title: '关于我们', href: '/about/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: 'ISO 9001 关注质量管理体系的通用要求；ISO 22000 更聚焦食品安全管理体系。对食品与营养原料采购，两者可能同时相关，但都不能替代产品规格与批次 COA。审核应结合你的用途风险：过敏原、异物、追溯、放行检验等。',
      },
      {
        type: 'table',
        caption: '采购审核建议关注',
        headers: ['关注点', '说明'],
        rows: [
          ['证书范围', '是否覆盖相关场所与活动'],
          ['追溯', '批次是否可向前向后追溯'],
          ['放行', '是否按规格检验后放行'],
          ['变更与偏差', '是否有记录与客户通知机制'],
        ],
        note: '证书状态以发证机构与现场审核为准。',
      },
      {
        type: 'p',
        text: '合作前可通过联系页沟通审核需求。本文为体系差异与审核提示。',
      },
    ],
  },


  {
    slug: 'sweetener-export-docs',
    title: '甜味剂出口：规格书之外还要准备哪些法规与标签材料',
    excerpt:
      '甜味剂出口不能只交规格书和 COA。目的市场对命名、纯度、标签与声明的要求不同，询盘阶段把文件清单写清，能减少清关与客户审核往返。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-12-07',
    image: '/images/news/infographic-us-questions.svg',
    imageAlt: '甜味剂出口文件与标签材料示意（配图占位）',
    inquiryProduct: '食品添加剂',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '甜味剂国际询盘常止步于含量和价格，真正卡住首单的往往是文件：品名是否与目的市场允许的命名一致、纯度与杂质项目是否够用、标签与声明是否按收货国准备。规格书解决“是什么规格”，法规与标签材料解决“能不能按该用途进该市场讨论”。',
      },
      {
        type: 'table',
        caption: '规格书之外常见需要沟通的材料方向',
        headers: ['材料方向', '作用', '询盘时建议写清'],
        rows: [
          ['COA', '批次放行数据', '需要哪些检测项'],
          ['TDS / 规格说明', '合同规格引用', '与订单品名一致'],
          ['SDS', '运输与安全信息', '语言与版本'],
          ['声明类文件', '按市场要求的原产、用途等', '收货国与用途'],
        ],
        note: '具体清单因目的地而异，以合同与当地要求为准。',
      },
      {
        type: 'ul',
        items: [
          '先写收货国与用途，再谈文件清单。',
          '品名在发票、COA、标签讨论中保持一致。',
          '变更规格后同步更新 TDS/SDS 版本。',
          '客户特殊声明单独列，不与通用文件混用。',
        ],
      },
      {
        type: 'p',
        text: '新维禾按约定规格与文件范围配合出口订单。清关与标签合规由客户按目的市场确认。本文为文件准备提示，不构成对任何市场的准入承诺。',
      },
    ],
  },
  {
    slug: 'amino-acid-coa',
    title: '食品级氨基酸原料：含量、旋光、重金属与微生物怎么看COA',
    excerpt:
      '食品级氨基酸 COA 不能只看含量一行。旋光、重金属与微生物往往决定这批货能不能按食品用途放行。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-12-07',
    image: '/images/news/infographic-verify-metrics.svg',
    imageAlt: '食品级氨基酸 COA 阅读要点（配图占位）',
    inquiryProduct: '食品添加剂',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '氨基酸原料询盘里，含量合格是起点，不是全部。食品用途下，旋光（涉及立体化学与规格符合性）、重金属与微生物常被写入放行标准。读 COA 时，应把合同条款与报告项目逐项对应，而不是只核对一个百分比。',
      },
      {
        type: 'table',
        caption: 'COA 阅读要点（原则）',
        headers: ['项目方向', '为什么重要', '读数时注意'],
        rows: [
          ['含量 / 纯度', '主规格', '方法是否与合同一致'],
          ['旋光', '规格与立体化学相关', '条件与标准是否写明'],
          ['重金属', '食品安全性', '限度与单位'],
          ['微生物', '食用与储存安全', '项目是否覆盖约定清单'],
        ],
        note: '具体限度以书面规格和目的市场要求为准。',
      },
      {
        type: 'ul',
        items: [
          '合同写明的项目，COA 上应能找到对应结果。',
          '方法变更后，历史数据不可直接对比。',
          '样品 COA 与大货 COA 项目结构宜一致。',
          '用途与市场变化时，重新确认限度清单。',
        ],
      },
      {
        type: 'p',
        text: '新维禾按约定规格提供批次 COA。本文为读数提示，不构成统一标准承诺。',
      },
    ],
  },
  {
    slug: 'preservative-acidulant',
    title: '防腐剂与酸度调节剂：限量、协同与配方验证顺序',
    excerpt:
      '防腐剂与酸度调节剂常一起出现在配方里，但限量、pH 依赖和协同效应必须分开验证。先定 pH 与目标菌控制，再定添加量。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-12-06',
    image: '/images/news/infographic-verify-metrics.svg',
    imageAlt: '防腐剂与酸度调节剂配方验证顺序示意（配图占位）',
    inquiryProduct: '食品添加剂',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '防腐体系不是“多加更安全”。酸度调节剂改变 pH，会显著影响部分防腐剂的有效形态与口感；两者叠加时，还要核对目的市场的限量与标签要求。合理顺序是：目标产品形态与货架条件 → pH 区间 → 防腐策略 → 限量与验证。',
      },
      {
        type: 'table',
        caption: '建议验证顺序（原则）',
        headers: ['步骤', '完成事项', '输出'],
        rows: [
          ['1', '产品形态、杀菌与包装条件', '货架假设'],
          ['2', '目标 pH 与酸度调节方案', 'pH 区间'],
          ['3', '防腐剂种类与限量核对', '配方草案'],
          ['4', '微生物与感官验证', '可放大的方案'],
        ],
        note: '限量与允许使用范围以目的地法规为准；须做产品验证。',
      },
      {
        type: 'p',
        text: '新维禾可提供单料规格与文件。成品防腐方案与法规符合性由客户确认。本文为研发排期提示。',
      },
    ],
  },
  {
    slug: 'same-name-different-spec',
    title: '添加剂“同名不同规”：同一品名下如何识别真正可用的规格',
    excerpt:
      '同一品名可能对应食品级、不同纯度、不同溶剂或载体路径。识别可用规格，靠的是用途、指标与文件，而不是商品名本身。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-12-06',
    image: '/images/news/infographic-misread.svg',
    imageAlt: '同名添加剂不同规格识别示意（配图占位）',
    inquiryProduct: '食品添加剂',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '采购系统里经常出现“同名不同规”：同一个通用名，背后是不同纯度、不同残留要求、不同载体甚至不同用途路径。只按品名下单，容易买到“名字对、规格不对”的批次。识别真正可用的规格，要把用途、关键指标和文件三者对齐。',
      },
      {
        type: 'table',
        caption: '同名规格的核对维度',
        headers: ['维度', '要问清的问题'],
        rows: [
          ['用途', '食品 / 其他，是否添加剂功能'],
          ['关键指标', '含量方法、残留、微生物、载体'],
          ['文件', 'COA 项目是否覆盖合同条款'],
          ['市场', '收货国是否有额外声明要求'],
        ],
        note: '以书面规格为准，不以目录宣传语为准。',
      },
      {
        type: 'ul',
        items: [
          '询盘写用途与目标指标，不要只写品名。',
          '样品与大货引用同一份规格描述。',
          '变更供应商或工艺后重新确认规格。',
          '合同附件固定规格版本号。',
        ],
      },
      {
        type: 'p',
        text: '新维禾按约定规格供货与出文件。同名商品的可用性以规格与目的市场要求为准。本文为采购识别提示。',
      },
    ],
  },
  {
    slug: 'enteric-pellets-when',
    title: '肠溶微丸在膳食补充剂里的定位：什么场景值得上、什么场景不必上',
    excerpt:
      '肠溶微丸解决的是释放位置设计，不是自动提升功效。胃酸敏感或需要定位置释放时更值得评估；仅追求概念时不必上。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-12-05',
    image: '/images/news/infographic-verify-layers.svg',
    imageAlt: '肠溶微丸适用场景示意（配图占位）',
    inquiryProduct: '脂质体与微丸',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '肠溶微丸通过包衣设计，使内容物在胃中少释放、在肠道环境中再释放。对胃酸敏感、刺激性或需要定位置释放的成分，它是可讨论的技术路径；对本身稳定、剂型已能满足目标的配方，上肠溶可能只增加成本与工艺复杂度。',
      },
      {
        type: 'table',
        caption: '是否值得评估肠溶（原则）',
        headers: ['更值得评估', '通常不必优先上'],
        rows: [
          ['胃酸环境下明显不稳定或刺激', '成分在胃环境已可接受'],
          ['需要肠道定位置释放的设计目标', '仅希望标签出现“肠溶”字样'],
          ['已有释放方法与可合同化限度', '无法约定释放点与方法'],
        ],
        note: '最终以处方目标、法规与验证数据为准。',
      },
      {
        type: 'p',
        text: '新维禾可按约定规格沟通微丸相关指标。是否采用肠溶由客户根据处方与市场要求决定。本文为选型原则说明。',
      },
    ],
  },
  {
    slug: 'pellet-coating-defects',
    title: '微丸包衣缺陷常见表现：粘连、破裂、释放提前',
    excerpt:
      '包衣缺陷会直接反映在释放行为上。粘连、破裂与释放提前是采购与来料检查中应能描述的现象，便于与供应商对齐。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-12-05',
    image: '/images/news/infographic-misread.svg',
    imageAlt: '微丸包衣缺陷常见表现示意（配图占位）',
    inquiryProduct: '脂质体与微丸',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '微丸外观合格不等于释放合格。包衣粘连、衣膜破裂、厚度不均，都可能导致释放提前或批间波动。来料与工艺沟通时，用可观察的现象描述问题，比只说“释放不好”更容易定位。',
      },
      {
        type: 'table',
        caption: '常见缺陷与可能影响（原则）',
        headers: ['现象', '可能影响', '沟通时可补充'],
        rows: [
          ['粘连', '表面积与释放异常', '照片、比例、是否可分散'],
          ['破裂 / 露芯', '释放提前', '出现工序（运输/填充）'],
          ['释放提前', '达不到肠溶或缓释目标', '释放曲线与方法'],
        ],
        note: '具体判定标准以双方规格与方法为准。',
      },
      {
        type: 'p',
        text: '新维禾按约定规格与检验项目沟通。缺陷判定与退换货以合同为准。本文为现象描述提示。',
      },
    ],
  },
  {
    slug: 'liposome-pellet-combine',
    title: '脂质体粉末与微丸：什么时候该组合、什么时候会互相拖累',
    excerpt:
      '脂质体与微丸可以出现在同一终端产品中，但不宜默认“两个技术叠在一起一定更好”。组合要有明确的剂型目标，否则成本和复杂度会互相拖累。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-12-04',
    image: '/images/news/infographic-liposome-logic.svg',
    imageAlt: '脂质体与微丸组合使用边界示意（配图占位）',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
      { title: '产品目录', href: '/products/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '脂质体更常解决活性物稳定与分散路径；微丸更常解决释放时间或位置。两者可以服务同一配方的不同成分，也可以在不同工序中分别使用。若没有清晰的释放或稳定目标，只是把两个名词写进标签，通常会推高成本并增加规格沟通复杂度。',
      },
      {
        type: 'table',
        caption: '组合决策的原则对照',
        headers: ['更适合讨论组合', '更容易互相拖累'],
        rows: [
          ['不同成分分别需要稳定与释放设计', '同一成分重复堆叠概念'],
          ['剂型与检测能力能支撑两套规格', '无法约定包封率与释放点'],
          ['成本与工艺复杂度可接受', '仅为营销叠加技术名词'],
        ],
        note: '以处方目标与可执行规格为准。',
      },
      {
        type: 'p',
        text: '新维禾可分别按脂质体或微丸规格沟通。是否组合由客户处方决定。本文为技术边界说明。',
      },
    ],
  },
  {
    slug: 'pellet-storage-transport',
    title: '微丸原料的储存与运输：温度、湿度对释放性能的影响',
    excerpt:
      '微丸的释放性能可能随温湿度与运输振动变化。储存与运输条件应写进沟通，而不是只在出厂时看一次释放曲线。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-12-04',
    image: '/images/news/infographic-powder-liquid-risk.svg',
    imageAlt: '微丸储存运输与释放性能关系示意（配图占位）',
    inquiryProduct: '脂质体与微丸',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '包衣微丸对湿度、温度和机械应力更敏感时，仓储与运输会成为释放波动的来源。采购与质量协议里，除出厂释放数据外，还应约定储存条件、包装形式与到货验收要点。',
      },
      {
        type: 'ul',
        items: [
          '写清建议储存温湿度与避光要求。',
          '运输方式与堆码是否可能造成破裂。',
          '到货是否抽检外观与关键释放点。',
          '开封后使用周期与密封要求。',
        ],
      },
      {
        type: 'p',
        text: '新维禾按约定规格与包装发货。客户侧仓储条件对释放的影响需自行管理。本文为储存运输提示。',
      },
    ],
  },
  {
    slug: 'inquiry-to-release-sla',
    title: '询盘到放行：新维禾对外技术支持的标准响应节点',
    excerpt:
      '从询盘、样品到规格冻结与批次放行，把响应节点说清楚，便于客户安排项目计划。节点是服务节奏说明，不是对具体交期的承诺。',
    category: 'company',
    categoryLabel: '企业动态',
    date: '2026-12-03',
    image: '/images/news/infographic-capability-steps.svg',
    imageAlt: '询盘到放行服务节点示意（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '合作咨询',
    related: [
      { title: '合作咨询', href: '/contact/' },
      { title: '关于我们', href: '/about/' },
    ],
    blocks: [
      {
        type: 'p',
        text: 'B2B 原料合作的体验，很大程度取决于信息是否在正确的节点被确认。新维禾对外技术支持按“询盘澄清 → 样品与说明 → 规格冻结 → 订单与放行文件”组织，减少样品合格但合同条款未对齐的返工。',
      },
      {
        type: 'table',
        caption: '标准响应节点（说明性）',
        headers: ['节点', '客户侧建议提供', '供应侧通常输出'],
        rows: [
          ['询盘澄清', '用途、市场、目标规格、文件需求', '可沟通的规格范围'],
          ['样品', '评价项与样品量', '样品与必要说明'],
          ['规格冻结', '确认含量方法、限度、文件清单', '书面规格'],
          ['订单放行', '订单与收货信息', '批次 COA 与约定文件'],
        ],
        note: '具体时效以当时排产与双方确认为准，本表不构成 SLA 合同承诺。',
      },
      {
        type: 'p',
        text: '欢迎通过联系页提交询盘。复杂定制项目可在规格冻结节点单独约定时间表。',
      },
    ],
  },
  {
    slug: 'beyond-coa',
    title: 'COA之外还能提供什么？稳定性数据、方法学与对照样品说明',
    excerpt:
      'COA 解决批次放行，不解决所有研发问题。稳定性趋势、方法说明与对照样需求，应在项目层面单独约定。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-12-03',
    image: '/images/news/infographic-verify-layers.svg',
    imageAlt: 'COA 之外的技术支持内容示意（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '批次 COA 回答的是“这一批是否符合约定规格”。研发与注册沟通有时还需要稳定性观察、检测方法说明或对照样品。这些不属于默认随货附件时，应在询盘或合同中单独列出，避免默认“有 COA 就有一切数据”。',
      },
      {
        type: 'table',
        caption: '常见额外支持项与约定方式',
        headers: ['支持项', '用途', '如何约定'],
        rows: [
          ['稳定性相关说明', '研发与储存评估', '项目级书面范围'],
          ['方法学要点', '复测与仲裁', '写入规格或附件'],
          ['对照样 / 留样', '比对与投诉处理', '数量与保存条件'],
        ],
        note: '能提供的范围因产品与项目而异，以书面确认为准。',
      },
      {
        type: 'p',
        text: '新维禾以约定规格与批次 COA 为基本交付；额外数据与样品按项目确认。本文为范围说明。',
      },
    ],
  },
  {
    slug: 'solid-drink-compat',
    title: '固体饮料里的果蔬粉+植物蛋白+甜味剂：相容与分散怎么一起谈',
    excerpt:
      '固体饮料把果蔬粉、植物蛋白和甜味剂放在同一杯里时，沉淀、分层和口感问题会一起出现。询盘应按体系谈分散与相容，而不是只谈单料含量。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-12-02',
    image: '/images/news/infographic-powder-liquid.svg',
    imageAlt: '固体饮料多原料相容与分散示意（配图占位）',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '固体饮料的体验由分散、口感和稳定性共同决定。果蔬粉贡献色泽与风味，植物蛋白贡献营养与粉感，甜味剂贡献甜度与余味。三者分开都合格，复配后仍可能沉淀、分层或结块。询盘时应写清冲调条件、目标口感与已知痛点，便于按体系沟通。',
      },
      {
        type: 'ul',
        items: [
          '写清冲调温度、水量与饮用场景。',
          '蛋白与果蔬粉的比例范围尽量给出。',
          '是否允许助悬/助流等工艺助剂。',
          '样品按真实冲调条件评价，不只看干粉。',
        ],
      },
      {
        type: 'p',
        text: '新维禾可按单料规格提供果蔬粉、蛋白与相关原料。复配试验由客户完成。本文为体系沟通提示。',
      },
    ],
  },
  {
    slug: 'antioxidant-liposome-combo',
    title: '抗氧化配方常见搭配：维生素C、谷胱甘肽与植物多酚，哪些适合脂质体化',
    excerpt:
      '抗氧化配方常把维生素 C、谷胱甘肽与植物多酚放在一起讨论。是否脂质体化，应看稳定痛点与剂型，而不是默认全部包埋。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-12-02',
    image: '/images/news/infographic-vc-gsh-pain.svg',
    imageAlt: '抗氧化配方与脂质体化选择示意（配图占位）',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '索取报价',
    related: [
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
      { title: '脂质体谷胱甘肽', href: '/products/liposomal-glutathione/' },
      { title: '植物提取物', href: '/products/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '维生素 C 怕氧化与金属离子，谷胱甘肽关注还原型与储存，植物多酚则常遇到溶解、色泽与苦味问题。脂质体化适合作为“稳定与分散路径”的选项，但不是每个成分都值得付载体成本。先列痛点，再决定哪些进脂质体规格，哪些保持普通标准化提取物或营养原料。',
      },
      {
        type: 'table',
        caption: '是否优先讨论脂质体化（原则）',
        headers: ['成分方向', '常见痛点', '脂质体化讨论价值'],
        rows: [
          ['维生素 C', '氧化、金属离子', '高（粉末规格成熟）'],
          ['谷胱甘肽', '还原型、储存', '高（需单独规格）'],
          ['植物多酚类提取物', '溶解、色泽、口味', '视剂型与成本而定'],
        ],
        note: '具体以处方、成本与目的市场为准。',
      },
      {
        type: 'p',
        text: '新维禾可按脂质体维生素 C、谷胱甘肽及植提规格分别沟通。组合配方由客户设计。本文为选型原则说明。',
      },
    ],
  },
  {
    slug: 'fruit-veg-powder-issues',
    title: '果蔬粉在固体饮料里沉淀、分层、变色：常见原因对照',
    excerpt:
      '固体饮料里果蔬粉出现沉淀、分层或变色时，先对照原料、冲调与包装三组原因，再决定是换规格还是改工艺。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-12-01',
    image: '/images/news/infographic-powder-liquid-risk.svg',
    imageAlt: '果蔬粉固体饮料常见问题对照（配图占位）',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '果蔬粉固体饮料的投诉集中在沉淀、分层和变色。原因可能来自原料粒径与密度、冲调剪切不足、pH 与金属离子，或储存光照与吸潮。对照排查比反复更换供应商更有效。',
      },
      {
        type: 'table',
        caption: '常见现象与排查方向',
        headers: ['现象', '优先排查'],
        rows: [
          ['沉淀', '粒径、密度、助悬、冲调方式'],
          ['分层', '脂肪/蛋白体系、乳化、放置时间'],
          ['变色', 'pH、金属离子、光热、氧化'],
        ],
        note: '需结合具体配方试验；表内为排查顺序提示。',
      },
      {
        type: 'p',
        text: '新维禾按果蔬粉规格供货。应用问题需结合客户配方排查。本文为对照提示。',
      },
    ],
  },
  {
    slug: 'freeze-vs-spray-cost',
    title: '冻干粉成本高在哪？什么产品值得用冻干、什么用喷雾就够',
    excerpt:
      '冻干成本高在能耗、周期与设备占用。风味与热敏优先时更值得评估冻干；以色泽或成本为主时，喷雾干燥往往足够。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-12-01',
    image: '/images/news/news-powder-liquid.jpg',
    imageAlt: '冻干与喷雾干燥选择示意（配图占位）',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '索取报价',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '冻干果蔬粉通常在风味保留和热敏成分方面更有优势，但单位成本明显高于喷雾干燥。选型应回到产品定位：是否必须强调冻干卖点、目标客户是否为风味付费、配方能否接受喷雾粉的色泽与溶解特性。',
      },
      {
        type: 'table',
        caption: '工艺选择的原则对照',
        headers: ['更倾向冻干', '更倾向喷雾'],
        rows: [
          ['风味与热敏是核心卖点', '色泽/成本/产量优先'],
          ['终端能支撑更高原料成本', '固体饮料等对成本敏感'],
          ['需要更接近鲜果特征的叙事', '标准化与稳定供应优先'],
        ],
        note: '具体成本与品质以批次与合同为准。',
      },
      {
        type: 'p',
        text: '新维禾可按不同工艺路径沟通果蔬粉规格。选择由产品定位与成本结构决定。本文为选型原则说明。',
      },
    ],
  },


  {
    slug: 'liposome-three-cannot',
    title: '脂质体不能替你解决的三件事：法规身份、功效宣称、吸收数据外推',
    excerpt:
      '脂质体解决稳定与分散，不解决成分能不能进某一市场、成品能宣称什么、以及文献数据能不能直接写进规格。三件事要分开谈，合同才不会被卡住。',
    category: 'insight',
    categoryLabel: '行业洞察',
    date: '2026-12-13',
    image: '/images/news/infographic-liposome-logic.svg',
    imageAlt: '脂质体能力边界：法规身份、功效宣称与吸收外推需单独处理（配图占位）',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
      { title: '脂质体 NAD+', href: '/products/liposomal-nad/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '脂质体询盘里常有一种期待：包进囊泡之后，身份、宣称和吸收数据会一起“升级”。工艺上，磷脂双层可以改善稳定、分散和部分加工损失；法规与证据上，它改变不了三件事——成分在目的市场的身份、成品允许的功效宣称、以及把文献或体外数据直接外推成合同条款。把这三件事和包封率写在同一句承诺里，样品阶段往往还能过，放行与上市沟通时容易停住。',
      },
      {
        type: 'table',
        caption: '脂质体能做与不能替代的边界（原则）',
        headers: ['事项', '脂质体通常能参与的', '不能替代的', '询盘/合同建议'],
        rows: [
          ['法规身份', '在已允许讨论的成分上做成可规格化的载体原料', '未获批或不允许的成分身份', '先写目的市场与用途，再谈是否脂质体化'],
          ['功效宣称', '提供含量、包封率等方法可核对的原料规格', '成品宣称的法规与证据责任', '宣称由品牌与目的地法规路径负责'],
          ['吸收数据外推', '沟通稳定性、分散与工艺逻辑', '把文献或单一试验写成批次保证', '人体或吸收结论不写进 COA'],
        ],
        note: '表内为原则归纳。具体成分与市场以目的地法规和双方书面确认为准。',
      },
      { type: 'h2', text: '一、法规身份：包进囊泡，过不了准入这一关' },
      {
        type: 'p',
        text: '成分能不能作为食品、保健原料或膳食补充剂讨论，由目的市场的清单、通报或注册路径决定，不由剂型名词决定。脂质体 NMN 类讨论已经反复说明这一点：稳定问题可以用载体回应，身份问题必须先按市场核对。询盘顺序应是：用途与收货国 → 成分是否可谈 → 是否需要脂质体粉末及哪些指标进合同。',
      },
      { type: 'h2', text: '二、功效宣称：原料规格不是成品宣称' },
      {
        type: 'p',
        text: '原料端可以约定含量、方法、包封率是否写入合同；成品端的功能声称、广告用语和标签，属于品牌在目的市场的合规责任。供应商提供的是可核对的原料文件，不是替客户完成宣称评估。合同与宣传页应分开写，避免把“高包封率”理解成已经批准的功效结论。',
      },
      { type: 'h2', text: '三、吸收数据外推：文献与批次文件不是同一层' },
      {
        type: 'p',
        text: '公开文献、体外或动物数据可以支持研发讨论，但不能直接等同于某一批次 COA 上的保证。原料放行看的是约定规格与该批次检测结果；吸收与临床结论需要另立试验与法规路径。把外推写进规格书，容易在审核时被要求撤回或补充证据。',
      },
      {
        type: 'ul',
        items: [
          '先确认成分在目的市场的身份，再讨论脂质体规格。',
          '包封率与含量写方法与区间；功效语句不进原料合同。',
          '文献与营销材料单独管理，不与 COA 混用。',
          '样品评价项与大货放行项提前写清。',
        ],
      },
      {
        type: 'p',
        text: '新维禾在脂质体原料上能稳定参与的，是约定用途下的规格、包封率沟通与批次文件。身份、宣称与人体数据需按市场与项目单独判断。本文为原则说明，不构成准入或功效承诺。',
      },
    ],
  },
  {
    slug: 'liposomal-nad-vs-nmn',
    title: '脂质体NAD+与“脂质体NMN”：目录规格、询盘话术和法规边界怎么分开写',
    excerpt:
      '目录里可询盘的是脂质体 NAD+ 等已列规格；NMN 是否可谈取决于目的市场身份。询盘时把成分名称、市场和剂型拆开写，避免用商品名互相替代。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-12-13',
    image: '/images/news/infographic-nmn-policy.svg',
    imageAlt: 'NAD+与NMN在询盘与法规边界上需分开写（配图占位）',
    inquiryProduct: '脂质体 NAD+',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '脂质体 NAD+', href: '/products/liposomal-nad/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '客户常把 NAD+、NMN、NADH 放在同一封询盘里，并默认“脂质体化”之后可以互相改标签发货。目录规格、询盘话术和法规边界必须拆开：目录写的是已可沟通的 SKU；询盘要写清具体成分与目的市场；法规身份不因包封而改变。混写会导致报价、样品与合同对不上。',
      },
      {
        type: 'table',
        caption: '分开写的最小结构',
        headers: ['层级', '建议写法', '避免的写法'],
        rows: [
          ['目录/规格', '按已列 SKU（如脂质体 NAD+）沟通含量与文件', '用 NMN 商品名直接套 NAD+ 规格'],
          ['询盘', '成分名称 + 目的市场 + 是否脂质体 + 剂型', '只要抗衰老脂质体'],
          ['法规', '先核该成分在收货国的身份', '认为脂质体标签等于已准入'],
        ],
        note: '具体能否供应以目的地法规与双方书面确认为准。',
      },
      { type: 'h2', text: '询盘话术怎么拆' },
      {
        type: 'ul',
        items: [
          '写清要的是 NAD+、NMN 还是其他相关原料，不要只写“NAD 通路”。',
          '写清收货国家与用途（膳食补充剂/其他）。',
          '写清是否必须脂质体粉末，以及包封率是否进合同。',
          '不要要求把某一目录规格改标签当成另一成分发货。',
        ],
      },
      {
        type: 'p',
        text: '新维禾目录中可按规格沟通的是已列脂质体产品；政策敏感成分需在询盘中单独声明市场与用途。本文不构成对 NMN 或任何市场的准入承诺。',
      },
    ],
  },
  {
    slug: 'liposome-sample-to-po',
    title: '从样品到首单：脂质体原料打样周期、最小起订与规格冻结节点',
    excerpt:
      '样品用于看分散、色泽与配方手感；首单放行看书面规格与该批次 COA。把打样周期、起订和规格冻结节点写进计划，能减少返工。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-12-12',
    image: '/images/news/infographic-capability-steps.svg',
    imageAlt: '脂质体从样品到首单的流程节点示意（配图占位）',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '索取报价',
    related: [
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '脂质体项目常见的时间浪费，不是产线排期本身，而是样品阶段与大货阶段用的不是同一套规格语言。样品已确认，合同却临时提高包封率或改含量方法；或者起订与交期未在询盘阶段对齐。把打样、起订和规格冻结拆成节点，供需双方更容易一次走完。',
      },
      {
        type: 'table',
        caption: '从样品到首单的建议节点',
        headers: ['节点', '主要完成事项', '输出物'],
        rows: [
          ['询盘', '用途、市场、含量、形态、文件需求', '可回复的规格范围'],
          ['打样', '约定评价项（分散/色泽/吸潮等）与样品量', '样品 + 说明'],
          ['规格冻结', '含量方法、是否含包封率、限度与文件清单', '书面规格'],
          ['首单', '按冻结规格生产与放行', '批次 COA 与约定文件'],
        ],
        note: '周期与起订以双方确认的排产与合同为准，表内为流程原则。',
      },
      {
        type: 'ul',
        items: [
          '样品评价项与大货放行项尽量一致。',
          '规格冻结后再锁价格与交期，减少变更。',
          '最小起订与分批交付在询盘阶段就问清。',
          '变更方法或包封率约定时，重新书面确认。',
        ],
      },
      {
        type: 'p',
        text: '新维禾按约定规格安排样品与批次文件。具体打样周期与起订以当时排产与书面确认为准。本文为流程说明，不构成交期承诺。',
      },
    ],
  },
  {
    slug: 'liposome-powder-dispersion-moisture',
    title: '粉末脂质体在固体饮料、胶囊与压片中的分散与吸潮问题',
    excerpt:
      '粉末脂质体进固体饮料、胶囊和压片时，分散与吸潮往往比“有没有脂质体”更早暴露。选型阶段把剂型与储存条件写清，能少做一轮返工。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-12-12',
    image: '/images/news/infographic-powder-liquid.svg',
    imageAlt: '粉末脂质体在不同剂型中的分散与吸潮关注点（配图占位）',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
      { title: '脂质体谷胱甘肽', href: '/products/liposomal-glutathione/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '粉末形态便于运输和灌装，但进入固体饮料、胶囊壳和压片工序时，流动性、分散均匀性和吸潮结块会直接反映在产线与货架上。脂质体粉末的磷脂体系对湿度更敏感时，问题会更早出现。本文从剂型角度列原则性关注点，便于询盘时把评价项写全。',
      },
      {
        type: 'table',
        caption: '常见剂型与关注点（原则）',
        headers: ['剂型', '更常遇到的问题', '询盘时建议补充'],
        rows: [
          ['固体饮料', '分散慢、分层、色差', '冲调条件、目标细度、是否允许助流'],
          ['胶囊', '流动性、装量差异、吸潮', '胶囊类型、装量范围、包装与储存'],
          ['压片', '可压性、粘冲、含量均匀度', '是否直压、辅料体系、硬度目标'],
        ],
        note: '具体工艺参数以双方试验与书面规格为准。',
      },
      {
        type: 'ul',
        items: [
          '先定剂型，再谈粉末规格与评价项。',
          '吸潮与包装、储存条件一起写进沟通。',
          '样品阶段按真实冲调或填充条件试，不只看外观。',
          '大货放行仍以约定规格与该批次 COA 为准。',
        ],
      },
      {
        type: 'p',
        text: '新维禾可按约定规格沟通粉末脂质体的基本物性与文件。配方放大与工艺验证由客户产线完成。本文为应用提示，不构成工艺保证。',
      },
    ],
  },
  {
    slug: 'extract-carrier-excipient',
    title: '提取物载体与赋形剂：麦芽糊精、硅胶等如何影响标签与下游工艺',
    excerpt:
      '含量相同的提取物，有无载体可能导致标签、流动性、溶解和压片表现完全不同。询盘阶段问清载体种类与大致比例，能避免样品与大货预期错位。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-12-11',
    image: '/images/news/news-extract-formulation.jpg',
    imageAlt: '提取物载体与赋形剂对标签和工艺的影响示意（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '植物提取物', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '标准化植物提取物常通过载体或赋形剂调节流动性、防结块或便于标准化。麦芽糊精、二氧化硅等出现在配方里时，会影响成分列表、净含量计算观感，以及固体饮料、压片时的分散与可压性。只谈“含量 ≥xx%”而不问载体，样品合格仍可能在标签或产线阶段返工。',
      },
      {
        type: 'table',
        caption: '载体/赋形剂沟通要点（原则）',
        headers: ['关注点', '为什么重要', '询盘建议'],
        rows: [
          ['是否含载体', '决定标签与工艺预期', '明确要无载体或可接受种类'],
          ['大致比例范围', '影响有效成分单位成本与标签', '需要时写入规格讨论'],
          ['下游工艺', '溶解、流动性、压片', '写明剂型与痛点'],
          ['检测方法', '含量是否按纯提取物折算', '与合同计算方法一致'],
        ],
        note: '具体可用载体与限度以双方规格和目的市场要求为准。',
      },
      {
        type: 'ul',
        items: [
          '询盘写清：是否接受载体、偏好种类、目标剂型。',
          '合同含量计算方法与 COA 一致。',
          '标签相关问题由品牌按目的市场法规确认。',
          '变更载体时重新确认样品与规格。',
        ],
      },
      {
        type: 'p',
        text: '新维禾按约定规格说明提取物是否含载体及检测项目。标签合规由客户负责。本文为选型提示，不构成配方或标签承诺。',
      },
    ],
  },
  {
    slug: 'sample-evaluation-checklist',
    title: '样品评估清单：颜色、气味、溶解、含量复测怎么排期',
    excerpt:
      '植提与营养原料样品评估，建议按颜色气味、溶解分散、含量复测与文件核对排期，避免只看一份含量合格就下首单。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-12-11',
    image: '/images/news/infographic-verify-metrics.svg',
    imageAlt: '原料样品评估清单示意（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '索取样品',
    related: [
      { title: '植物提取物', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '样品阶段最容易出现的偏差是：只复测含量，忽略颜色、气味、溶解与文件是否与拟用规格一致。下单后大货在色泽或分散上不过线，再争论样品是否代表批次。用一份简单清单排期，可以把评价项和责任边界写清楚。',
      },
      {
        type: 'table',
        caption: '样品评估建议排期',
        headers: ['顺序', '评价项', '目的'],
        rows: [
          ['1', '外观：颜色、气味、粒度观感', '与历史批次或标准样对比'],
          ['2', '溶解/分散（按真实剂型条件）', '固体饮料、饮料或工艺可行性'],
          ['3', '含量复测（与拟用方法一致）', '核对方法与结果是否可合同化'],
          ['4', '文件：规格说明、COA 项目', '与合同拟写条款对齐'],
        ],
        note: '具体项目按原料类型增删；以双方约定为准。',
      },
      {
        type: 'ul',
        items: [
          '复测方法尽量与大货拟用方法一致。',
          '评价结论书面记录，作为规格冻结输入。',
          '样品合格不等于可省略批次 COA。',
          '变更规格后重新取样评估。',
        ],
      },
      {
        type: 'p',
        text: '新维禾按约定提供样品与相应说明。评估结论由采购方根据自身标准作出。本文为实务清单，不构成质量保证。',
      },
    ],
  },
  {
    slug: 'rising-standardized-extracts',
    title: '水飞蓟、姜黄、葡萄籽之外：哪些标准化提取物询盘在增长',
    excerpt:
      '经典大单品仍是询盘主力，但高纯度小品种与可合同化规格的问题明显变多。增长的是“能写进规格的标准化”，不只是新名词。',
    category: 'insight',
    categoryLabel: '行业洞察',
    date: '2026-12-10',
    image: '/images/news/news-extract-formulation.jpg',
    imageAlt: '标准化植物提取物询盘结构变化示意（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '索取报价',
    related: [
      { title: '白藜芦醇', href: '/products/resveratrol/' },
      { title: '芹菜素', href: '/products/apigenin/' },
      { title: '植物提取物', href: '/products/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '水飞蓟、姜黄、葡萄籽等仍占据大量采购预算，但 2026 年询盘里更明显的变化是：客户开始同时要高纯度小品种、明确 HPLC 方法，以及用途与市场文件。白藜芦醇、芹菜素、绿原酸、迷迭香酸、芒果苷等标准化规格被问得更细，不是因为名字更新，而是因为下游要把含量写进可执行合同。',
      },
      {
        type: 'table',
        caption: '询盘结构变化的观察方向（原则）',
        headers: ['观察点', '以往更常见', '目前更常见'],
        rows: [
          ['品类', '少数大单品', '大单品 + 高纯度小品种并行'],
          ['规格', '含量一句话', '含量 + 方法 + 溶剂/载体'],
          ['文件', '只要 COA', '按目的市场要声明与技术包'],
          ['用途', '含糊的“保健用”', '食品/补充剂/化妆品分路径'],
        ],
        note: '为行业观察归纳，不构成销量预测。',
      },
      {
        type: 'p',
        text: '对供应端，这意味着标准化与批次一致性比单纯扩品名更重要。对采购端，建议在询盘中写清目标含量、方法、用途与市场，以便一次回到可签规格。具体能否供应与报价以书面确认为准。',
      },
      {
        type: 'p',
        text: '新维禾在标准化植提上按约定规格与检测项目沟通。本文为趋势观察，不构成对任何单品的承诺。',
      },
    ],
  },

  {
    slug: 'fortifier-incompatibility',
    title: '营养强化剂复配时，哪些组合容易打架？常见不相容对照表',
    excerpt:
      '维生素与矿物质复配时，不相容往往出在氧化还原、金属催化和吸潮结块。先对照常见组合，再安排试验顺序，比一次性全上更稳。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-12-10',
    image: '/images/news/infographic-verify-metrics.svg',
    imageAlt: '营养强化剂复配相容性关注点（配图占位）',
    inquiryProduct: '食品添加剂',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '营养强化剂复配不是简单把含量加总。维生素 C 与某些矿物质、脂溶性维生素与强氧化环境、吸湿性原料与干燥体系之间，都可能出现变色、含量下降或结块。本文给出原则性对照，用于排试验顺序，不替代配方验证。',
      },
      {
        type: 'table',
        caption: '常见需重点验证的组合方向（原则）',
        headers: ['组合方向', '可能现象', '建议'],
        rows: [
          ['还原性维生素 + 金属离子', '变色、含量下降加快', '隔离、包衣或分步添加'],
          ['高吸湿原料 + 干燥体系', '结块、流动性变差', '控制 aw、包装与助流'],
          ['强酸/强碱环境 + 敏感维生素', '降解加速', '调 pH 与工艺顺序'],
          ['多矿物质高剂量', '沉淀、口感与稳定性问题', '分盐型、分步验证'],
        ],
        note: '具体配方必须做相容性试验；表内仅为排期提示。',
      },
      {
        type: 'ul',
        items: [
          '先单料稳定，再两两复合，最后全配方。',
          '试验条件尽量接近真实工艺与包装。',
          '含量复测方法与放行方法一致。',
          '变更盐型或供应商后重新验证。',
        ],
      },
      {
        type: 'p',
        text: '新维禾可按单料规格提供原料与文件。复配试验与成品责任在客户侧。本文为技术提示，不构成配方保证。',
      },
    ],
  },
  {
    slug: 'natural-color-acid-drink',
    title: '天然色素在酸性饮料里的稳定性：pH、金属离子与护色思路',
    excerpt:
      '酸性饮料里，天然色素更容易因 pH、金属离子和光热而变色或沉淀。选型时把 pH 区间与工艺条件写清，比只比色价更有用。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-12-09',
    image: '/images/news/infographic-cagr.svg',
    imageAlt: '天然色素在酸性体系中的稳定性关注点（配图占位）',
    inquiryProduct: '食品添加剂',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '天然色素在中性体系里表现稳定，不代表在酸性饮料里同样稳定。pH、金属离子、氧气、光照和热处理都会改变色泽与沉淀风险。采购若只给色价、不给应用 pH，供应端很难一次给出合适规格与使用建议。',
      },
      {
        type: 'table',
        caption: '酸性体系沟通要点',
        headers: ['因素', '可能影响', '询盘建议补充'],
        rows: [
          ['目标 pH', '色调偏移、降解', '写清饮料 pH 区间'],
          ['金属离子', '变色、沉淀', '是否接触铁/铜设备与水质'],
          ['热与光', '褪色', '杀菌方式与包装透光'],
          ['其他配料', '相互作用', '酸味剂、维 C、蛋白等'],
        ],
        note: '护色方案需试验验证；以书面规格与应用试验为准。',
      },
      {
        type: 'p',
        text: '新维禾可按食品色素相关规格提供原料与 COA。应用稳定性需客户按配方验证。本文为选型提示，不构成护色保证。',
      },
    ],
  },
  {
    slug: 'pellet-release-curve',
    title: '缓释微丸的释放曲线怎么读？研发和采购各自看哪几列数据',
    excerpt:
      '释放曲线不是一张好看的图，而是时间点与释放量是否落在约定范围内。研发看机制与处方，采购看是否可写进规格与放行。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-12-09',
    image: '/images/news/infographic-verify-layers.svg',
    imageAlt: '缓释微丸释放曲线读取要点（配图占位）',
    inquiryProduct: '脂质体与微丸',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '缓释微丸的核心交付是释放行为可重复，而不只是“看起来像微丸”。读释放曲线时，研发关注处方与机制是否匹配目标释放；采购关注时间点限度是否写进规格、批次间是否可放行。两边看的列不同，但必须指向同一份书面约定。',
      },
      {
        type: 'table',
        caption: '研发与采购的关注分工（原则）',
        headers: ['角色', '更关注', '落到文件'],
        rows: [
          ['研发', '释放机制、处方、介质与方法', '方法学与开发报告'],
          ['采购', '约定时间点、限度、批次一致性', '规格 + 放行数据'],
          ['共同', '方法是否固定、变更是否受控', '变更控制与书面确认'],
        ],
        note: '具体释放点与限度以双方规格为准。',
      },
      {
        type: 'ul',
        items: [
          '先约定释放介质、时间点与限度，再比曲线形状。',
          '方法变更后历史曲线不可直接对比。',
          '样品曲线与大货放行标准对齐。',
          '储存与运输条件可能影响释放，需一并沟通。',
        ],
      },
      {
        type: 'p',
        text: '新维禾按约定规格沟通微丸相关指标与文件。释放方法与限度以书面确认为准。本文为读数提示，不构成产品性能保证。',
      },
    ],
  },
  {
    slug: 'multi-sku-inquiry-split',
    title: '功能食品一次询盘多种原料：如何按剂型拆成脂质体、提取物与微丸规格',
    excerpt:
      '一封邮件询多种原料时，按剂型拆成脂质体、提取物、微丸三条规格线，回复质量和交期都会更清楚。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-12-08',
    image: '/images/news/infographic-capability-steps.svg',
    imageAlt: '多原料询盘按剂型拆分示意（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '索取报价',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '功能食品项目常一次询：某提取物 + 维生素 + 是否脂质体 + 是否微丸。若全部混在同一句“要一套抗氧化方案”里，供应端无法判断规格线。按剂型与技术路径拆开，每一行对应可报价的 SKU 与文件，沟通效率会明显上升。',
      },
      {
        type: 'table',
        caption: '多 SKU 询盘拆分示例',
        headers: ['行', '写清的内容', '对应路径'],
        rows: [
          ['1', '活性物 + 含量方法 + 用途市场', '提取物/营养原料规格'],
          ['2', '是否需要脂质体 + 粉末/液体 + 包封率是否进合同', '脂质体规格'],
          ['3', '是否需要缓释/肠溶 + 释放点', '微丸规格'],
          ['4', '样品量、文件清单、预计用量', '交付与商务'],
        ],
        note: '按项目增删行；以可执行规格为目的。',
      },
      {
        type: 'p',
        text: '新维禾可按分行规格分别回复。组合配方试验由客户完成。本文为询盘组织方式说明。',
      },
    ],
  },
  {
    slug: 'export-docs-pack',
    title: '出口单据与技术文件打包：发票、箱单、COA、TDS、SDS怎么对齐',
    excerpt:
      '出口放行不只看一张 COA。发票、箱单与 TDS、SDS 的品名、批号、规格版本对齐，能减少清关与客户审核往返。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-12-08',
    image: '/images/news/infographic-us-questions.svg',
    imageAlt: '出口单据与技术文件对齐示意（配图占位）',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '国际订单里，技术文件与货运单据经常由不同岗位准备。品名写法不一致、批号对不上、SDS 版本过旧，都会在客户审核或清关时被退回。打包原则是：同一订单内，品名、规格引用、批号与版本号可互相勾稽。',
      },
      {
        type: 'table',
        caption: '建议对齐的字段',
        headers: ['文件', '关键对齐点'],
        rows: [
          ['发票 / 箱单', '品名、数量、批号、收货信息'],
          ['COA', '品名、批号、规格条款、检测结果'],
          ['TDS', '规格描述与合同一致'],
          ['SDS', '品名与危险信息版本有效'],
        ],
        note: '具体清单因市场与产品而异；以合同与法规要求为准。',
      },
      {
        type: 'ul',
        items: [
          '下单前确认文件清单与语言。',
          '变更规格后同步更新 TDS/SDS 版本。',
          '一批一 COA，批号贯穿单据。',
          '客户特殊声明单独列出，不与通用文件混用。',
        ],
      },
      {
        type: 'p',
        text: '新维禾按约定提供批次 COA 与商定的技术文件。清关与客户侧审核要求请在订单中写明。本文为打包原则说明。',
      },
    ],
  },

  {
    slug: 'extract-food-health-cosmetic-paths',
    title: '同一提取物的食品级、保健原料与化妆品原料路径差异（原则性说明）',
    excerpt:
      '同一植物提取物，写进食品、保健原料和化妆品规格时，管的不是“含量高低”，而是用途、准入、文件与可宣称范围。先定用途与目的市场，再谈规格，能少走一轮无效询盘。',
    category: 'insight',
    categoryLabel: '行业洞察',
    date: '2026-12-14',
    image: '/images/news/infographic-cagr.svg',
    imageAlt: '同一提取物在食品级、保健原料与化妆品原料路径上的原则差异示意',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '植物提取物', href: '/products/' },
      { title: '姜黄素', href: '/products/curcumin/' },
      { title: '白藜芦醇', href: '/products/resveratrol/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '工厂和品牌在询盘时经常说同一句话：“这个提取物，食品能不能用、保健品能不能用、化妆品能不能用？”听起来像一个规格问题，落下来却是三条不同的路径。含量、色泽、溶剂残留可以在同一产线上做出不同批次，但把批次写进合同之前，必须先写清：成品是食品、膳食补充剂/保健食品，还是外用化妆品；收货市场是哪里；允许写什么、不允许写什么。本文只做原则性说明，帮助采购把第一轮询盘写清楚，不构成对任何单一成分、单一市场的准入承诺。',
      },
      {
        type: 'p',
        text: '植物提取物本身是中间体。同一棵植物、同一套提取工艺，可以产出外观相近的粉末；一旦贴上“食品级”“保健原料”“化妆品原料”的标签，约束它的是用途、法规身份、文件清单和检测侧重，而不是商品名里的植物拉丁名。把三条路径混成一份规格表，最常见的后果是：样品能发、大货卡住，或者标签与用途对不上。',
      },
      {
        type: 'table',
        caption: '同一提取物三条路径的原则对照（示意）',
        headers: ['维度', '食品级原料', '保健 / 膳食补充剂原料', '化妆品原料'],
        rows: [
          ['核心问题', '能不能作为食品或食品添加剂使用', '能不能进入保健食品/膳食补充剂配方并支撑相应文件', '能不能用于外用配方，以及宣称边界'],
          ['优先核对', '用途、是否在允许清单、残留与微生物', '成分身份、目的市场文件、功效宣称边界', '外用安全、杂质、稳定性与化妆品法规'],
          ['规格侧重点', '食用安全、工艺适配、批次一致性', '含量方法、稳定性、可合同化指标', '纯度/色泽、皮肤相关杂质、配伍与稳定性'],
          ['文件常见组合', 'COA、规格书、部分市场需符合食品添加剂标准', 'COA、规格、目的市场声明、必要时更完整的技术包', 'COA、规格、化妆品原料相关声明与安全资料'],
          ['询盘必须先写清', '成品类型、收货国、是否添加剂用途', '目的市场、剂型、是否需要包封/载体', '剂型（膏霜/精华等）、是否宣称功效成分'],
        ],
        note: '表内为选品与询盘原则归纳。具体成分能否进入某一市场、以何种身份进入，以目的地现行法规和双方书面确认为准。',
      },
      { type: 'h2', text: '一、为什么“同一提取物”不能共用一份规格' },
      {
        type: 'p',
        text: '提取物的化学组成可以相近，路径却由用途决定。食品路径关心的是“能不能吃、怎么放进配方、残留是否符合食品要求”；保健/膳食补充剂路径在此基础上还要回答“成分身份是否允许、文件能否支撑下游注册或上市沟通”；化妆品路径则转向外用场景：杂质谱、色泽、气味、与基质的配伍、以及化妆品法规下的原料身份与宣称限制。',
      },
      {
        type: 'p',
        text: '因此，同一植物来源、同一目标含量，仍可能出现三套不同的放行指标和文件包。溶剂残留、重金属、微生物在三条路径里都会出现，但限度、检测方法、是否必须写进合同，往往不同。把食品级 COA 直接改标签当成化妆品原料，或把化妆品规格当成保健原料报价，都会在审核环节被退回。',
      },
      {
        type: 'ul',
        items: [
          '先写用途：食品 / 保健或膳食补充剂 / 化妆品，不要只写“提取物”。',
          '再写目的市场：同一成分在不同国家的身份与清单可能完全不同。',
          '再写成品形态：饮料、胶囊、固体饮料、膏霜等，影响规格与工艺讨论。',
          '最后谈含量与检测方法：含量是合同条款，不是准入本身。',
        ],
      },
      { type: 'h2', text: '二、食品级路径：用途与清单优先于“更高含量”' },
      {
        type: 'p',
        text: '食品级路径的第一关是身份：该提取物或其中的色素、添加剂成分，是否允许作为食品或食品添加剂使用。允许之后，才谈含量、色价、水分、微生物和工艺适配。食品端更在意批次稳定、口感/色泽可接受、以及能否按食品生产要求放行，而不是把含量写到极限。',
      },
      {
        type: 'p',
        text: '询盘时建议写清：成品是饮料、烘焙、糖果还是营养食品；是否作为着色剂或其他添加剂功能；收货国对溶剂残留和微生物的要求。供应商回复的应是可合同化的规格范围，而不是“我们也能做食品级”的笼统承诺。样品用来看溶解、色泽和配方手感；大货仍以该批次 COA 和书面规格为准。',
      },
      { type: 'h2', text: '三、保健 / 膳食补充剂原料路径：身份与文件比名词更重要' },
      {
        type: 'p',
        text: '保健原料（含膳食补充剂原料）路径，往往在食品安全底线之上，再叠加成分身份和目的市场文件。北美、欧洲、中国等市场对“能不能作为补充剂原料讨论”的规则不同；有的成分在某一市场可谈，在另一市场则不能按食品或保健食品原料报价。载体技术（例如脂质体）可以改善稳定与分散，但不能改变成分本身的法规身份。',
      },
      {
        type: 'p',
        text: '因此，保健路径的询盘应优先写清：目的市场、成人/特定人群用途、剂型（胶囊、片剂、固体饮料等）、是否需要把含量或特定指标写进合同、是否需要额外声明。供应商能稳定提供的，是含量方法、水分、微生物、必要时的稳定性沟通，以及按目的市场准备的技术文件范围。功效宣称属于品牌与法规沟通范畴，不能用原料商品名代替。',
      },
      {
        type: 'table',
        caption: '保健路径询盘里常见的有效信息与无效信息',
        headers: ['更有效的写法', '容易卡住的写法', '原因'],
        rows: [
          ['收货国 + 用途 + 剂型', '只要保健级提取物', '无法判断身份与文件范围'],
          ['目标含量与检测方法', '含量越高越好', '含量需与用途、成本、稳定性匹配'],
          ['是否需要载体/包封', '做成最先进的剂型', '载体解决稳定，不解决准入'],
          ['需要哪些声明与文件', '按你们常规发一套', '不同市场文件清单不同'],
        ],
        note: '表内为询盘经验归纳，具体以双方书面规格和目的地法规为准。',
      },
      { type: 'h2', text: '四、化妆品原料路径：外用场景与宣称边界' },
      {
        type: 'p',
        text: '化妆品路径把同一提取物放进外用配方。关注点从“能不能吃”转向“外用是否合适、杂质与色泽是否影响配方、稳定性如何、在化妆品法规下如何标识”。部分提取物在食品端常见，进入化妆品时仍要单独核对原料身份、安全资料与宣称限制；反过来，化妆品常用的活性物也不自动等于食品或保健原料。',
      },
      {
        type: 'p',
        text: '询盘建议写清：膏霜、精华、面膜等剂型；是否作为功效相关成分讨论；对色泽、气味、溶解性的要求；目的市场。供应商侧更常沟通的是纯度或特征成分含量、相关杂质控制、批次一致性，以及化妆品用途下的规格书与 COA。皮肤功效评价属于成品与法规路径，不能用原料端的含量数字直接替代。',
      },
      { type: 'h2', text: '五、工艺与质控：可以同源，不能混规格' },
      {
        type: 'p',
        text: '从生产角度，同一提取物可以同源、同工艺路线，再按用途切不同规格批次。食品级更强调食用安全与工艺适配；保健路径更强调可合同化含量与文件；化妆品路径更强调外用相关指标与配方手感。溶剂残留、重金属、微生物几乎总会出现在 COA 上，但限度与是否写入合同条款，应按用途和目的市场单独约定。',
      },
      {
        type: 'p',
        text: '实务上最稳妥的做法是：一条用途对应一套书面规格，一份用途对应一份询盘说明。不要用“通用提取物规格”同时覆盖食品、保健和化妆品，除非双方已经书面确认可共用的指标范围。样品可以先发，放行必须以该用途、该市场下的规格和该批次 COA 为准。',
      },
      {
        type: 'ul',
        items: [
          '同一植物、同一含量，仍可能对应三套放行标准。',
          '载体与剂型优化不能替代成分准入。',
          '文件包按用途准备，避免“一套资料打天下”。',
          '大货放行看书面规格 + 该批次 COA，不看宣传页。',
        ],
      },
      { type: 'h2', text: '六、对采购与供应的几条实用结论' },
      {
        type: 'p',
        text: '第一，先定用途与目的市场，再谈含量与报价；顺序反了，询盘很难一次回复完整。第二，食品级、保健原料、化妆品原料是三条路径，不是三个营销形容词。第三，含量、色价、包封率等数字可以写进合同，但写进合同的前提是用途合法、文件可核对。第四，行业观察与原则说明不能代替目的地法规与双方书面确认。',
      },
      {
        type: 'p',
        text: '新维禾作为植物提取物与相关原料供应商，能参与讨论的是：某一提取物在约定用途下可提供的规格范围、检测项目、样品与文件准备方式。具体成分能否进入某一市场的某一类产品，需要结合目的地法规与客户合规要求判断。若你正在做选品，建议在询盘中写清：用途（食品 / 保健或膳食补充剂 / 化妆品）、收货国家或地区、成品形态、目标含量或关注指标，以便按范围回复规格、样品与报价。',
      },
      {
        type: 'p',
        text: '本文为原则性行业说明，不构成对任何单一成分、单一市场的准入承诺或功效承诺。具体批次以书面规格和 COA 为准。',
      },
    ],
  },
  {
    slug: 'plant-extract-inquiry-template',
    title: '植物提取物询盘模板：规格、溶剂、载体、目标市场一次写清',
    excerpt:
      '一封有效的植提询盘，至少要让对方知道：要什么成分、什么含量与方法、什么用途与市场、要不要载体。写清这四项，规格和报价才能一次回到可执行范围。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-12-14',
    image: '/images/news/infographic-verify-metrics.svg',
    imageAlt: '植物提取物询盘需写清规格、溶剂、载体与目标市场',
    inquiryProduct: '植物提取物',
    inquiryIntent: '索取报价',
    related: [
      { title: '植物提取物', href: '/products/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '植提询盘最常见的卡点，不是工厂不肯报价，而是询盘句子本身无法对应到可执行的规格。只写“要白藜芦醇”或“要高含量葡萄籽”，对方只能回一份目录范围；真正能进入合同的，是含量方法、溶剂体系、是否带载体、用途与收货国。本文给出一版可直接复制改写的询盘结构，帮助采购把第一轮沟通压到可回复的粒度。',
      },
      { type: 'h2', text: '一、为什么“只要某某提取物”几乎没法一次报价' },
      {
        type: 'p',
        text: '同一植物可以对应多档含量、多种检测方法、不同溶剂残留要求，以及是否添加麦芽糊精等载体。食品、保健原料与化妆品路径的文件与限度也不同。没有用途与市场，供应商只能给“可沟通范围”，不能给“可签合同的规格”。',
      },
      {
        type: 'table',
        caption: '询盘信息完整度对照',
        headers: ['询盘写法', '对方通常只能做到', '建议补全'],
        rows: [
          ['要白藜芦醇', '回目录含量档位', '目标含量、HPLC/UV、用途'],
          ['98% 葡萄籽 OPC', '回可能规格与大致价格带', '检测方法、溶剂、是否要载体'],
          ['出口美国膳食补充剂用', '可按市场拆文件清单', '剂型、是否需要声明'],
          ['要食品级姜黄素', '可谈食品路径规格', '成品类型、色价或含量要求'],
        ],
        note: '表内为经验归纳，具体以双方书面规格为准。',
      },
      { type: 'h2', text: '二、建议一次性写清的四块信息' },
      {
        type: 'p',
        text: '第一块是成分与规格：植物名或通用名、目标含量或色价、检测方法（HPLC 还是 UV 等）、是否接受含量区间。第二块是工艺相关：溶剂体系偏好、是否接受特定载体或赋形剂、外观与溶解要求。第三块是用途与市场：食品 / 保健或膳食补充剂 / 化妆品、收货国家或地区、成品形态。第四块是交付与文件：样品量、是否需要 TDS/SDS、包封或特殊声明是否进合同。',
      },
      {
        type: 'ul',
        items: [
          '成分：名称 + 目标含量/色价 + 检测方法',
          '工艺：溶剂、载体/赋形剂、外观与溶解',
          '用途：路径（食品/保健/化妆品）+ 目的市场 + 剂型',
          '交付：样品、文件清单、是否冻结规格后再报价',
        ],
      },
      { type: 'h2', text: '三、可复制的询盘模板要点' },
      {
        type: 'p',
        text: '中文示例结构：产品名称与目标规格（含量、方法）→ 用途与收货国 → 是否需要载体/特殊溶剂限制 → 样品与文件需求 → 预计用量或起订意向。英文询盘同样按此顺序写，避免只写 product name + high purity。模板不是法律文件，目的是让对方能一次给出可合同化的范围。',
      },
      {
        type: 'p',
        text: '收到回复后，优先核对：含量与方法是否与询盘一致、溶剂与残留是否符合目的市场、载体是否出现在标签讨论里、COA 项目是否覆盖合同拟写条款。样品用于看色泽、溶解与配方手感；大货放行仍以书面规格和该批次 COA 为准。',
      },
      { type: 'h2', text: '四、对采购的几条实用提醒' },
      {
        type: 'ul',
        items: [
          '含量数字必须绑定检测方法，否则合同无法执行。',
          '载体与赋形剂会影响标签与下游工艺，询盘阶段就要问。',
          '用途与市场决定文件包，不要等下单后再补。',
          '一份用途一份规格，避免“通用植提”同时覆盖三条路径。',
        ],
      },
      {
        type: 'p',
        text: '新维禾在植提与相关原料上的回复，以约定用途下的规格范围、检测项目和文件准备方式为主。具体成分在某一市场的准入，需结合目的地法规判断。询盘时写清上述四块，有助于缩短从目录到可签规格的周期。',
      },
      {
        type: 'p',
        text: '本文为询盘实务说明，不构成准入或功效承诺。具体批次以书面规格和 COA 为准。',
      },
    ],
  },
  {
    slug: 'hplc-marker-contract-beyond-98',
    title: 'HPLC含量与标志性成分：合同里写“≥98%”还不够时该补什么',
    excerpt:
      '合同只写“≥98%”时，争议往往出在测的是什么、用什么方法、杂质怎么处理。把含量、方法与标志性成分写全，规格才能真正可执行。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-12-14',
    image: '/images/news/infographic-verify-metrics.svg',
    imageAlt: 'HPLC含量与标志性成分在合同中的写法示意',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '白藜芦醇', href: '/products/resveratrol/' },
      { title: '芹菜素', href: '/products/apigenin/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '采购合同里最常见的一行是“含量 ≥98%”。对标准化植物提取物来说，这一行往往不够。98% 可能指单一标志性成分，也可能指若干成分合计；方法可能是 HPLC，也可能是 UV；杂质与溶剂残留是否单独约束，合同没写时只能靠事后协商。本文说明在写“≥98%”之外，建议至少补全的几项，便于双方把规格落到可放行的 COA 上。',
      },
      { type: 'h2', text: '一、“≥98%”争议通常出在哪里' },
      {
        type: 'p',
        text: '第一，测的对象不清晰：是单体、是某类成分合计，还是以某一峰代表整体。第二，方法不统一：HPLC 与 UV 在部分品类上数值不可直接互换。第三，水分与溶剂是否扣干基、是否进入计算，影响最终数字。第四，杂质限度未写，含量合格仍可能在下游审核被退。',
      },
      {
        type: 'table',
        caption: '合同含量条款建议补全项',
        headers: ['条款要素', '只写≥98%时的风险', '建议写法方向'],
        rows: [
          ['测定对象', '单体与合计混淆', '写明标志性成分名称或合计范围'],
          ['检测方法', '方法争议、数值不可比', '写明 HPLC/UV 等及必要时方法要点'],
          ['计算基准', '干基/湿基不一致', '约定是否以干基计'],
          ['配套限度', '含量过、杂质不过', '溶剂残留、重金属、微生物等单独列'],
        ],
        note: '具体限度与方法以双方书面规格和批次 COA 为准。',
      },
      { type: 'h2', text: '二、标志性成分与含量声明怎么配合' },
      {
        type: 'p',
        text: '对多组分提取物，合同宜同时约定：用于放行的标志性成分（或合计方式）、检测方法、以及必要时的指纹或特征图谱要求。对接近单一成分的高纯度规格，仍建议写清杂质控制思路，避免“含量达标、其他指标空白”。',
      },
      {
        type: 'p',
        text: 'COA 上出现的数字，应能回溯到合同约定的对象与方法。样品阶段的含量复测，建议与大货拟用方法一致，减少“样品一种算法、大货另一种算法”的扯皮。',
      },
      { type: 'h2', text: '三、询盘与合同衔接的实用顺序' },
      {
        type: 'ul',
        items: [
          '询盘先写目标含量 + 拟用方法 + 用途与市场。',
          '样品确认含量与外观后，再冻结规格条款。',
          '合同含量条款与 COA 项目一一对应。',
          '变更方法或计算基准时，书面确认后再改规格。',
        ],
      },
      {
        type: 'p',
        text: '新维禾在标准化植提上的沟通重点，是把含量、方法与配套限度写到可执行。具体数值以约定规格和该批次 COA 为准。本文不构成对任何单一品名的标准承诺。',
      },
    ],
  },
  {
    slug: 'liposome-inquiry-eight-parameters',
    title: '询盘脂质体原料时，一封邮件至少要写清的8个参数',
    excerpt:
      '脂质体询盘写不清，回复只能停在目录层。含量、形态、包封率是否进合同、目的市场等八项写全，规格和样品才能一次对齐。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-12-14',
    image: '/images/news/infographic-liposome-logic.svg',
    imageAlt: '脂质体原料询盘建议写清的八个参数示意',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '索取报价',
    related: [
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
      { title: '脂质体谷胱甘肽', href: '/products/liposomal-glutathione/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '脂质体询盘从“有没有脂质体”变成规格谈判之后，邮件里缺任何一项关键信息，都会把回复拖回模糊区间。下面八个参数，是把询盘推到可报价、可打样、可谈合同的最小集合。不必每封信写成表格，但建议按此核对是否写全。',
      },
      {
        type: 'table',
        caption: '脂质体询盘建议写清的8个参数',
        headers: ['序号', '参数', '写清后对方能做什么', '常见漏写后果'],
        rows: [
          ['1', '活性物名称与目标含量', '对应到具体 SKU 与含量档', '只能回“有脂质体系列”'],
          ['2', '成品形态（粉/液，胶囊/固体饮料等）', '判断粉末或液体、分散要求', '形态与产线不匹配'],
          ['3', '包封率是否写入合同及方法偏好', '给出可承诺区间与方法说明', '口头高包封率无法落地'],
          ['4', '目的市场与用途', '拆文件与声明清单', '样品能发、货出不去'],
          ['5', '关键关注点（氧化、还原型、粒径等）', '对齐检测与储存建议', '样品指标与痛点错位'],
          ['6', '样品量与是否需要先看分散/色泽', '安排合适样品与说明', '样品浪费在错误评价项'],
          ['7', '预计用量或起订意向', '评估产能与报价梯度', '无法给有效价格带'],
          ['8', '需要的文件（COA/TDS/SDS/声明）', '按市场准备技术包', '下单后才补文件延误'],
        ],
        note: '表内为询盘实务归纳，具体以双方书面规格为准。',
      },
      { type: 'h2', text: '怎么写才有效' },
      {
        type: 'p',
        text: '把活性物、含量、形态和目的市场放在邮件最前；包封率单独写是否进合同，避免只写“包封率越高越好”。用途涉及政策敏感成分时，先写市场身份，再谈是否做脂质体。样品阶段约定评价项（分散、色泽、吸潮等），大货仍以书面规格和该批次 COA 为准。',
      },
      {
        type: 'ul',
        items: [
          '先用途与市场，再含量与包封率。',
          '包封率写方法与是否进合同，不写空泛的“高”。',
          '粉末/液体与下游剂型一起写。',
          '文件清单与样品评价项提前列。',
        ],
      },
      {
        type: 'p',
        text: '新维禾在脂质体原料上的回复，围绕可合同化规格、包封率沟通方式和目的市场文件范围。本文为询盘指引，不构成对任何单一批次的指标承诺。',
      },
    ],
  },
  {
    slug: 'encapsulation-loading-content-contract',
    title: '包封率、载药量、含量：三个数字分别管什么，合同里怎么写',
    excerpt:
      '包封率管“包进去的比例”，载药量管“单位载体带多少活性物”，含量管“成品里测到的活性物水平”。三个数字不要混写成一行合同条款。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-12-14',
    image: '/images/news/infographic-verify-metrics.svg',
    imageAlt: '包封率、载药量与含量在合同中的分工示意',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
      { title: '脂质体谷胱甘肽', href: '/products/liposomal-glutathione/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '脂质体规格讨论里，包封率、载药量和含量经常被放在同一句话里。三者相关，但回答的问题不同。合同若只写其中一个，或把三个数字混用，放行时容易对不上 COA。本文用原则说明三者分工，以及写入合同时建议怎么拆开。',
      },
      {
        type: 'table',
        caption: '三个数字的原则分工',
        headers: ['指标', '主要回答的问题', '合同中常见写法方向', '注意点'],
        rows: [
          ['含量', '这一批粉/液里活性物测得多少', '目标含量或含量范围 + 方法', '与放行 COA 直接对应'],
          ['包封率', '活性物有多少被包进囊泡', '是否进合同、方法、可承诺区间', '方法不同数值不可直接比'],
          ['载药量', '单位脂质或单位产品携带多少活性物', '工艺与配方设计参考，少单独作唯一放行项', '与配方成本相关，需定义清楚'],
        ],
        note: '具体数值与方法以双方书面规格和批次 COA 为准。',
      },
      { type: 'h2', text: '合同建议怎么写' },
      {
        type: 'p',
        text: '优先把含量与检测方法写死，作为放行主条款。包封率若进入合同，必须同时约定方法与可接受区间，并明确是否允许以供应商方法为准。载药量更多用于工艺沟通与成本测算，一般不单独替代含量成为唯一放行数字。',
      },
      {
        type: 'ul',
        items: [
          '含量：对象 + 方法 + 范围。',
          '包封率：是否进合同 + 方法 + 区间。',
          '载药量：定义单位与用途，避免与含量混用。',
          'COA 项目与合同条款一一对应。',
        ],
      },
      {
        type: 'p',
        text: '新维禾在脂质体规格沟通中，以含量方法和双方确认的包封率约定为主。本文为原则说明，不构成对任何 SKU 的指标保证。',
      },
    ],
  },
  {
    slug: 'liposome-coa-recommended-items',
    title: '脂质体原料的COA该长什么样？我们建议至少出现的检测项',
    excerpt:
      '脂质体 COA 在常规含量、水分、微生物之外，往往还需要与载体工艺相关的可核对项。建议至少覆盖的检测项，便于采购对照合同放行。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-12-14',
    image: '/images/news/infographic-verify-metrics.svg',
    imageAlt: '脂质体原料COA建议检测项示意',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '普通营养原料的 COA 重点在含量、水分、重金属和微生物。脂质体原料在此基础上，采购还会关心与囊泡工艺相关的信息是否出现在可核对文件里。本文列出建议至少出现的检测项方向，帮助对照合同与放行，不代替双方书面规格。',
      },
      {
        type: 'table',
        caption: '脂质体原料 COA 建议至少覆盖的方向',
        headers: ['类别', '建议出现的方向', '说明'],
        rows: [
          ['身份与含量', '活性物含量及方法', '与合同主条款对应'],
          ['载体相关', '包封率（若合同约定）及方法说明', '方法需可沟通'],
          ['物性', '外观、水分等', '影响储存与下游工艺'],
          ['安全与合规', '重金属、微生物、溶剂残留（按用途）', '按目的市场与用途取舍'],
          ['批次信息', '批号、生产/检验日期、规格引用', '追溯与放行必需'],
        ],
        note: '具体项目与限度以合同和该批次 COA 为准；不同活性物关注点不同。',
      },
      { type: 'h2', text: '使用 COA 时的实用提醒' },
      {
        type: 'ul',
        items: [
          '合同写了的项目，COA 上应能找到对应结果。',
          '包封率若未进合同，COA 上出现与否以双方约定为准。',
          '方法变更时，应书面确认后再对比历史批次。',
          '样品 COA 与大货 COA 的项目结构宜保持一致。',
        ],
      },
      {
        type: 'p',
        text: '新维禾提供的批次文件以约定规格为准。本文为建议性说明，不构成统一模板承诺。',
      },
    ],
  },

  {
    slug: 'liposome-market-2026-review',
    title: '2026年全球脂质体原料市场发展回顾：需求增长、产品结构与行业变化',
    excerpt:
      '2026 年脂质体原料从概念验证走向常规询盘。营养保健与功能食品需求继续领先，产品结构向粉末化、可合同化规格集中，行业竞争从“有没有脂质体”转向包封率、稳定性和目的市场文件。',
    category: 'insight',
    categoryLabel: '行业洞察',
    date: '2026-12-11',
    image: '/images/news/infographic-cagr.svg',
    imageAlt: '2026年全球脂质体原料市场：需求增长、产品结构与行业变化示意',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '索取报价',
    related: [
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
      { title: '脂质体谷胱甘肽', href: '/products/liposomal-glutathione/' },
      { title: '脂质体 NAD+', href: '/products/liposomal-nad/' },
      { title: '脂质体姜黄素', href: '/products/liposomal-curcumin/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '2026 年收尾时，脂质体原料的询盘语气已经变了。两年前，客户更多在问“你们有没有脂质体”“包封率能不能写到 80%”。这一年，问题更具体：粉末还是液体、目标含量写多少、包封率用什么方法测、能不能按收货国出声明、样品先看分散还是先看氧化指标。这说明赛道在扩，也说明行业已经从概念验证进入规格谈判。本文按需求增长、产品结构、区域与渠道、以及竞争规则四条线，回顾 2026 年全球脂质体原料市场的变化，并说明这些变化对采购和供应意味着什么。',
      },
      {
        type: 'p',
        text: '公开行业研究把 2026—2035 年脂质体包裹活性物市场的复合年增长率仍放在大约 8%—12%。营养保健品和功能食品应用端更快，约 10%—14%。绝对规模各机构并不一致，但对工厂和品牌更有用的是方向：脂质体已从药厂给药系统的附属话题，变成膳食补充剂、功能食品和部分化妆品原料清单里的常规选项。增速数字不能用来倒推某一 SKU 的价格，却足以解释为什么 2026 年的询盘里，“Liposomal”出现的频率明显高于 2024 年。',
      },
      {
        type: 'table',
        caption: '2026 年脂质体相关市场的公开研究口径（区间）',
        headers: ['观察口径', '时间窗口', '复合增速（约）', '对原料端的含义'],
        rows: [
          ['脂质体包裹活性物整体', '2026—2035', '8%—12%', '赛道持续扩容，不是短期概念'],
          ['营养保健 / 功能食品', '2026—2035', '10%—14%', '终端愿意为稳定性与吸收效率付费'],
          ['营养包埋技术（含微囊、纳米、脂质体）', '2026—2035', '11%—12%', '脂质体是包埋技术中增速较快的一支'],
          ['维生素与矿物质载体', '当前结构', '份额仍较高', '维生素 C、D、铁、镁仍是询盘主力'],
        ],
        note: '数字来自公开行业研究的区间口径，不是销售预测，也不能作为某一批次的报价依据。',
      },
      {
        type: 'figure',
        src: '/images/news/infographic-cagr.svg',
        alt: '脂质体整体约8%—12%，营养保健/功能食品约10%—14%',
        caption: '公开研究给出的是增速区间。采购用来判断赛道方向，不用来倒推单价。',
      },
      { type: 'h2', text: '一、需求增长：从“要不要上”到“怎么写进合同”' },
      {
        type: 'p',
        text: '2026 年需求增长最明显的地方，是营养保健和功能食品。品牌要在货架上解释“为什么比普通粉贵”，最容易被听懂的理由仍然是稳定性和吸收。维生素 C 怕氧化和金属离子，姜黄素难溶，谷胱甘肽在胃肠环境里不稳定，NAD 相关原料对储存和剂型敏感。磷脂双层把这些活性物包进去，是为了把“加进去的量”更多地变成“用得上的量”。药品端使用脂质体的路径更长、验证成本更高；营养端则更快把载体写进配方讨论。',
      },
      {
        type: 'p',
        text: '询盘结构也反映了这一点。2026 年常见的组合不再是单独要一个“脂质体粉”，而是：目标活性物 + 成品形态（胶囊、固体饮料、滴剂）+ 目的市场 + 是否把包封率写进合同。北美和欧洲仍是需求最集中的区域；东南亚、中东和跨境电商渠道的询问在增加，但法规与文件要求差异很大。北美在营养包埋技术中的公开份额大约三分之一，那里的审核更熟悉粒径、包封率和稳定性文件，这也抬高了全球供应商的平均文件门槛。',
      },
      {
        type: 'figure',
        src: '/images/news/infographic-na-share.svg',
        alt: '北美在营养包埋技术中的份额约三分之一',
        caption: '北美份额高，意味着审核更熟这套文件。其他市场同样在问，只是法规细节不同。',
      },
      {
        type: 'table',
        caption: '2026 年脂质体原料询盘的常见结构变化',
        headers: ['2024 年前后常见问法', '2026 年更常见的问法', '供应端需要准备的'],
        rows: [
          ['有没有脂质体', '哪一种活性物、目标含量多少', '按 SKU 列含量与可选规格'],
          ['包封率能不能到 80%', '包封率用什么方法、是否进合同', '方法说明、可承诺的区间'],
          ['要粉末', '胶囊 / 固体饮料 / 滴剂，对应粉末还是液体', '形态与分散、流动性数据'],
          ['出口美国', '收货州、用途、声明与溶剂残留要求', '按目的市场拆文件清单'],
        ],
        note: '表内为询盘经验归纳，具体以双方书面规格为准。',
      },
      { type: 'h2', text: '二、产品结构：粉末化、可合同化、主力 SKU 更集中' },
      {
        type: 'p',
        text: '2026 年产品结构的第一个变化，是粉末形态继续占优。粉末便于运输、灌装、做胶囊和固体饮料；液体口感路径短，但对分层、防腐和冷链更敏感。多数跨境和 B2B 原料交易仍优先粉末。第二个变化，是可合同化规格成为门槛：含量、包封率、水分、粒径或分散性、微生物，至少要有可沟通的方法，而不是只在标签写 Liposomal。',
      },
      {
        type: 'p',
        text: '第三个变化，是主力 SKU 更集中。询盘高频仍集中在脂质体维生素 C、谷胱甘肽、姜黄素、NAD 相关原料、部分矿物质（铁、镁）以及维生素 D3 等。原因简单：终端认知度高，普通粉的痛点明确，便于做对照。NMN 等成分在 2026 年仍受政策与身份讨论影响，脂质体不能改变成分的法规身份，因此“脂质体 NMN”热度更多停在行业与政策层，而不是无条件的全球放量。',
      },
      {
        type: 'table',
        caption: '2026 年常见脂质体原料 SKU 与关注点',
        headers: ['产品方向', '常见关注点', '询盘时建议写清'],
        rows: [
          ['脂质体维生素 C', '热、金属离子、氧化；粉末流动性', '目标含量、成品形态、包封率是否进合同'],
          ['脂质体谷胱甘肽', '还原型保留、储存与避光', '规格、储存条件、检测方法'],
          ['脂质体姜黄素', '溶解性、色泽、分散', '目标含量、用途（口服/外用）'],
          ['脂质体 NAD 相关', '稳定性、剂型与储存', '具体成分名称、目的市场'],
          ['脂质体铁 / 镁 / D3', '金属味、刺激性、脂溶稳定性', '盐型或形式、含量单位'],
        ],
        note: '具体指标以批次 COA 和书面规格为准，表内为选品与询盘提示。',
      },
      {
        type: 'figure',
        src: '/images/news/infographic-liposome-logic.svg',
        alt: '脂质体把不稳定活性物放入磷脂囊泡的逻辑示意',
        caption: '脂质体解决的是稳定与分散路径，不自动等于人体功效数据。',
      },
      { type: 'h2', text: '三、行业变化：竞争从名词转向文件与工艺' },
      {
        type: 'p',
        text: '市场变大，同质化也变快。2026 年行业里更清晰的一条线是：会不会把“脂质体”三个字拆成可核对的工艺和文件。磷脂来源、包封工艺、干燥方式、粉末流动性、液体分层风险，都会把同一品类拆成完全不同的货。只改商品名、没有囊泡工艺和检测方法的做法，在第一轮专业审核里更容易被退回。',
      },
      {
        type: 'p',
        text: '区域与渠道上，北美与欧洲继续抬高平均文件要求；中国国内市场对部分成分（如 NMN）的食品路径仍需严格按法规判断，脂质体不能替代准入。跨境电商对原产国合法上市证明更严。对供应商而言，2026 年的能力画像更接近：能按 SKU 提供粉末规格、能沟通包封率方法、能按目的市场准备声明，而不是只提供一份与配方无关的市场综述。',
      },
      {
        type: 'ul',
        items: [
          '先确认成品形态与目标市场，再选粉末或液体、再谈含量与包封率。',
          '把包封率、含量方法和目的市场写进询盘，避免只写“要脂质体”。',
          '样品用来看分散、色泽和配方手感；大货放行仍以书面规格和该批次 COA 为准。',
          '政策敏感成分（如 NMN）先核身份与市场，再讨论是否采用脂质体剂型。',
        ],
      },
      {
        type: 'figure',
        src: '/images/news/infographic-verify-metrics.svg',
        alt: '包封率、粒径、含量保留与分散等可核对指标',
        caption: '原料端能核对的是包得住、放得出、放得稳；人体功效需另立试验。',
      },
      { type: 'h2', text: '四、对采购与供应的几条实用结论' },
      {
        type: 'p',
        text: '第一，2026 年的增长是真实的，但增长落在“可执行的规格”上，而不是落在所有粉都改名成脂质体。第二，营养保健与功能食品仍是最快的需求端，主力 SKU 集中在维生素 C、谷胱甘肽、姜黄素、NAD 相关与部分矿物质。第三，文件与工艺能力正在成为供应商名单的筛选条件：包封率方法、稳定性与目的市场声明，比单纯的营销话术更重要。第四，行业报告里的 8%—12%、10%—14% 用来判断方向，不要写进 COA，也不要当成单一报价公式。',
      },
      {
        type: 'p',
        text: '新维禾作为植物提取物与脂质体原料供应商，能参与讨论的是：某一活性物能否做成脂质体粉末、包封率是否写入合同、样品先看哪几项。市场百分比不会出现在 COA 上；COA 上出现的是含量、水分、微生物，以及双方书面确认过的包封率。若你正在做 2026 年末到 2027 年的原料规划，建议从维生素 C 或谷胱甘肽等认知度高、痛点明确的 SKU 起评，在询盘中写清目标含量、成品形态和收货国家，以便按范围回复规格、样品与报价。',
      },
      {
        type: 'p',
        text: '本文为行业观察，不构成对任何单一市场、单一成分的准入承诺。具体批次以书面规格和 COA 为准。',
      },
    ],
  },
  {
    slug: 'liposome-nmn-policy',
    title: '脂质体 NMN 热度偏向行业与政策：包进囊泡，过不了准入这一关',
    excerpt:
      'NMN 最近被问得勤，但问的多是美国身份、中国能不能卖、和 NAD+ 是不是一回事。脂质体解决稳定，不改成分的法规身份。',
    category: 'insight',
    categoryLabel: '行业洞察',
    date: '2026-12-05',
    image: '/images/news/infographic-nmn-policy.svg',
    imageAlt: '2022年排除讨论，2025年9月FDA改解释，12月恢复部分NDI沟通，2026年诉讼未结。脂质体解决稳定，不解决准入',
    inquiryProduct: '脂质体 NAD+',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '脂质体 NAD+', href: '/products/liposomal-nad/' },
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '过去一年，脂质体询盘里多了一句口头禅：要不要做脂质体 NMN。这句话听起来像配方问题，落下来却常常是政策和行业问题。客户真正想核对的，往往是三件事：美国现在还能不能把 NMN 当膳食补充剂讨论；中国国内食品路径通不通；NMN、NAD+、NADH 能不能当成同一个 SKU 报价。磷脂囊泡回答不了这三件事。它能做的，是在成分身份已经清楚、目的市场已经允许讨论的前提下，把不稳定的活性物做成更好保存、更好分散的粉末。',
      },
      {
        type: 'p',
        text: '公开监管沟通把时间线写得很硬。2022 年，美国食品药品管理局依据药品排除条款，把 NMN 是否属于膳食补充剂定义推入争议，零售端随后大面积下架。2025 年 9 月 29 日，FDA 回应自然产品协会等机构的公民请愿，认为 NMN 未被排除出膳食补充剂定义。同年 12 月，FDA 向此前提交新膳食成分通报的企业发函，撤回 2022 年的替代信函，恢复部分 NDI 沟通。2026 年，行业对这次反转仍有诉讼。政策热度高，不等于某一家工厂的某一规格已经在所有市场放行。',
      },
      {
        type: 'table',
        caption: 'NMN 公开监管口径对照（截至 2026 年 12 月）',
        headers: ['市场', '公开口径', '对原料询盘的含义', '脂质体能不能替代'],
        rows: [
          ['美国', '2025 年 9 月起认为未被排除出膳食补充剂定义；12 月恢复部分 NDI 沟通', '可以讨论，仍要 NDI 和身份文件；不是功效批准', '不能。脂质体不改成分身份'],
          ['中国', '药品、保健食品、食品添加剂、新食品原料均未见公开批准；2023 年食品添加剂新品种申请曾不予许可', '不能按国内食品或保健食品原料报价', '不能。包封率进不了未获批的准入'],
          ['澳大利亚', '2025 年 12 月纳入允许成分清单，公开口径带时限和人群限制', '要写清是否走补充药品路径，以及使用条件', '不能。清单管的是成分，不是剂型名词'],
          ['跨境电商', '须符合原产国合法上市要求，海关对证明材料更严', '先写原产国和收货地，再谈规格', '不能。标签写 Liposomal 代替不了原产国文件'],
        ],
        note: '口径摘自公开监管函件和行业报道，用来判断询盘怎么写。某一 SKU、某一批次能否进入某一市场，以书面确认和目的地法规为准。',
      },
      {
        type: 'figure',
        src: '/images/news/infographic-nmn-markets.svg',
        alt: '美国可讨论膳食补充剂但仍要NDI，中国食品路径未获批，澳大利亚有时限和人群限制',
        caption: '同一个 NMN，三个市场三种口径。脂质体标签不能把未获批的成分写成已经可以当食品原料。',
      },
      { type: 'h2', text: '为什么热度会偏向政策和行业，而不是工艺细节' },
      {
        type: 'p',
        text: 'NMN 被放在抗衰老和 NAD 通路里讨论，终端认知度高，搜索和展会提问都多。可一旦进入合同，挡住样品的往往不是包封率数字，而是目的市场允不允许这个成分出现。美国路径走的是膳食补充剂定义和 NDI；中国路径至今没有食品、保健食品或新食品原料的公开批准；澳大利亚给出的是带条件的补充药品口径。行业报道把 2025 年底写成“破冰”，采购读到的应是：美国可以重新谈，中国国内食品路径仍不通，其他市场要逐条核对清单。把破冰理解成全球放行，会把询盘写成无法回复的句子。',
      },
      {
        type: 'p',
        text: '脂质体被卷进这场讨论，是因为 NMN 本身对湿热和储存敏感，品牌希望用载体讲稳定和吸收。这个动机成立，但顺序不能反。先确认成分在目的市场的身份，再确认要不要做成脂质体粉末。先上脂质体、后补法规，样品寄得出，货出不去。新维禾目录里可询盘的是脂质体 NAD+，以及维生素 C、谷胱甘肽等已经在营养原料里更常见的载体规格。NMN 如果要单独做 SKU，必须把收货国家和用途写进第一封询盘，而不是只写“要脂质体 NMN”。',
      },
      {
        type: 'ul',
        items: [
          '美国询盘：写收货州、成人用途、是否已有 NDI 路径，以及要 NMN 还是 NAD+。',
          '中国国内用途：不能按食品或保健食品原料报价；不要把跨境商品名直接抄进内销规格。',
          '澳大利亚及其他市场：写清当地清单、时限和人群限制，由品牌确认宣称。',
          'NMN、NAD+、NADH 分开写。目录规格是脂质体 NAD+，不能改标签当成 NMN 发货。',
        ],
      },
      { type: 'h2', text: '诉讼还在，合同只能写现在能核对的事' },
      {
        type: 'p',
        text: '2026 年，有企业就 FDA 对 NMN 的反转提起诉讼，核心争的是药品排除条款怎么读、2017 年前后的市场销售算不算“已经作为膳食补充剂上市”。法院允许案件推进，并不等于已经改回 2022 年的排除结论。对原料厂和品牌来说，这意味着美国口径仍可能被继续争论，但不能把未决诉讼写进 COA。COA 上出现的是含量、水分、微生物，以及双方书面确认过的包封率。法规身份写在报价备注和目的市场确认里，不写在检测报告的含量栏。',
      },
      { type: 'h2', text: '新维禾能参与的，是把问题拆开' },
      {
        type: 'p',
        text: '如果客户要的是 NAD 通路相关原料，目录里可先沟通脂质体 NAD+：粉末、支持定制、含量按 HPLC，包封率按合同方法。如果客户要的就是 NMN，请写收货国家、成品形态和数量档。我们按目的市场回复能不能谈、以什么身份谈，而不是先寄一份与法规无关的脂质体概念页。维生素 C、谷胱甘肽如果出现在同一张配方里，按各自 SKU 询盘。政策热度可以解释为什么有人在问 NMN；能签进合同的，仍然是书面规格和该批次 COA。',
      },
    ],
  },
  {
    slug: 'liposome-vc-and-glutathione',
    title: '脂质体维生素C和脂质体谷胱甘肽：询盘常捆在一起，规格必须拆开',
    excerpt:
      '两者都怕氧化，也常被写成一套抗氧化脂质体。维生素C看热和金属离子，谷胱甘肽看还原型和储存。检测模板不能共用。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-12-04',
    image: '/images/news/infographic-vc-gsh-pain.svg',
    imageAlt: '维生素C怕氧化、热和金属离子；谷胱甘肽怕还原型被氧化、巯基不稳定和储存条件',
    inquiryProduct: '脂质体谷胱甘肽',
    inquiryIntent: '索取报价',
    related: [
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
      { title: '脂质体谷胱甘肽', href: '/products/liposomal-glutathione/' },
      { title: '脂质体姜黄素', href: '/products/liposomal-curcumin/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '脂质体维生素 C 和脂质体谷胱甘肽经常在同一封询盘里出现。客户的句子通常是：要抗氧化、要美白相关、要吸收更好，请报脂质体。两个活性物确实都怕氧化，也都可以进磷脂囊泡的内水相，所以被捆在一起并不奇怪。奇怪的是，捆在一起之后，规格也被捆成一份。维生素 C 的 HPLC 含量、谷胱甘肽的还原型含量、两套包封率、两种色泽窗口，不能写在同一张 COA 模板上。新维禾目录里这两项都是可询盘的粉末规格，支持包封率沟通。下面把询盘里常见的捆法拆开，落到能核对的参数。',
      },
      {
        type: 'p',
        text: '维生素 C 的麻烦人人都熟：易溶于水，也易氧化，遇热、金属离子和碱性环境会加速损失。普通抗坏血酸粉便宜、含量高、好检测，但在液体和部分固体饮料里，含量衰减来得快。脂质体维生素 C 把抗坏血酸放进囊泡，再做成可分散粉末。目录规格是粉末、支持定制包封率，外观类白到浅黄。它解决的是稳定性和配方可用性，不是把维生素 C 变成另一种化合物。',
      },
      {
        type: 'p',
        text: '谷胱甘肽的麻烦更隐蔽：终端要的是还原型（GSH）。还原型带巯基，容易被氧化成氧化型（GSSG）。含量如果只写“谷胱甘肽”，没有写还原型，检测和方法会对不上。脂质体谷胱甘肽粉末的意义，是给配方一个相对好处理和相对好保存的中间形态：类白粉末，可分散于水，含量按 HPLC，包封率按合同方法。它同样不是功效承诺，更不能直接写成美白原料已经完成人体验证。',
      },
      {
        type: 'table',
        caption: '脂质体维生素C与脂质体谷胱甘肽：询盘对照',
        headers: ['项目', '脂质体维生素C', '脂质体谷胱甘肽', '询盘时至少要写'],
        rows: [
          ['目录形态', '粉末，可分散于水', '粉末，可分散于水', '成品是灌囊、固体饮料还是再加工'],
          ['主要痛点', '氧化、热、金属离子', '还原型易氧化、巯基、储存', '损失发生在加工、储存还是货架期'],
          ['含量怎么写', '抗坏血酸，HPLC 或滴定', '还原型谷胱甘肽，HPLC', '单位和是否允许氧化型并存'],
          ['包封率', '支持定制，可进合同', '按合同方法沟通', '要不要进合同、用什么分离手段'],
          ['外观', '类白至浅黄', '类白', '色差窗口能不能接受'],
          ['常见用途', '膳食补充剂、固体饮料、功能食品', '膳食补充剂、美妆营养', '用途和收货国家'],
          ['宣称风险', '不能用包封率代替吸收数据', '美白等宣称属品牌法规路径', '原料厂不提供功效文案'],
        ],
        note: '两套原料可以出现在同一个配方里，但样品、COA 和包封率必须按 SKU 分开。限度以批次 COA 为准。',
      },
      {
        type: 'figure',
        src: '/images/news/infographic-vc-gsh-split.svg',
        alt: '左边是捆成抗氧化脂质体的询盘会停住，右边是拆成两个SKU后可以按书面规格往下走',
        caption: '询盘可以一起问，规格必须拆开写。一份“抗氧化脂质体”生成不了两套含量。',
      },
      { type: 'h2', text: '为什么会被捆在一起' },
      {
        type: 'p',
        text: '终端叙事把维生素 C 和谷胱甘肽都放在抗氧化、美妆营养里。品牌希望一次询盘拿到“吸收更好”的故事。脂质体正好提供一个听得懂的词。问题是，听得懂的词不能代替两套检测。维生素 C 看的是抗坏血酸留了多少；谷胱甘肽看的是还原型还在不在。磷脂来源、干燥方式和水分，对两者的影响也不对称：谷胱甘肽对湿热更敏感，开袋后的吸潮和存放时间要单独记。把两套粉预混成“复合脂质体抗氧化”，可以谈，但那是第三份规格：混合均匀度、各组分含量和微生物，都要另写。',
      },
      {
        type: 'ul',
        items: [
          '维生素 C：写目标含量、包封率是否进合同、成品是否加热或长时间液体存放。',
          '谷胱甘肽：写还原型、储存条件、包封率方法，以及能不能接受类白粉末。',
          '两者都要写粒度或过筛、数量档和收货国家。',
          '若要预混，单独写比例，不要用其中一份 COA 代表整包。',
        ],
      },
      { type: 'h2', text: '样品阶段建议对照看的四件事' },
      {
        type: 'p',
        text: '第一是分散。粉末倒进水或料液，是均匀浑浊、可接受的乳光，还是迅速沉淀。两者都写“分散于水”，不是澄清溶液。第二是色泽。维生素 C 允许浅黄，谷胱甘肽更常见类白；异常深色或溶剂味应停下来问批次。第三是吸潮和结块。开袋记录时间和环境，避免把储存失误当成工艺问题。第四是不要拿维生素 C 的含量方法去读谷胱甘肽，也不要用包封率数字直接写成吸收倍数。包封率回答包进去了没有；吸收和功效要在具体剂型里另做。',
      },
      { type: 'h2', text: '什么时候不必把两者都做成脂质体' },
      {
        type: 'p',
        text: '如果成品是立即冲调、短期饮用，而且配方已经能保住维生素 C 含量，普通粉可能更合适。如果谷胱甘肽只是概念位、品牌并不接受还原型检测和避光防潮操作，脂质体也走不远。脂质体有额外的磷脂成本和工艺成本，只在稳定性或分散确实构成障碍时才值得。新维禾可以同时沟通普通规格和脂质体规格，方便对照。把障碍写清楚，比先下结论“抗氧化全部改成脂质体”更快。',
      },
      { type: 'h2', text: '可以直接贴进询盘的一句' },
      {
        type: 'p',
        text: '例如：“脂质体维生素 C，目标含量请先按目录沟通，包封率要进合同，成品做固体饮料。脂质体谷胱甘肽要还原型，粉末，收货美国。请分别发检测项目、包装和 1 kg 样品口径。”这样写，两套 SKU 不会抢同一份回复。新维禾按这个范围准备技术资料和报价。含量、包封率和微生物，最终仍以书面规格和该批次 COA 为准。',
      },
    ],
  },
  {
    slug: 'liposome-market-expansion',
    title: '脂质体包裹活性物市场持续扩容，营养保健品类增速领先',
    excerpt:
      '行业研究把 2026—2035 年脂质体包裹活性物市场的复合增速放在 8%—12%，营养保健品应用更快。对品牌来说，选择脂质体路线首先是在跟一条已经成形的需求。',
    category: 'insight',
    categoryLabel: '行业洞察',
    date: '2026-11-18',
    image: '/images/news/infographic-cagr.svg',
    imageAlt: '脂质体整体8%—12%，营养保健/功能食品10%—14%，包埋技术11%—12%。增速方向比绝对规模更重要',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '索取报价',
    related: [
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
      { title: '脂质体 NAD+', href: '/products/liposomal-nad/' },
      { title: '脂质体姜黄素', href: '/products/liposomal-curcumin/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '品牌在比较脂质体原料时，最先问的往往是包封率和含量。这两个数字当然重要，但它们回答的是“这一批货怎么写规格”。在规格之前，还有一个更前置的判断：下游是不是真的在为脂质体路线付费。过去两年，营养保健、功能食品和化妆品配方里，脂质体出现的频率明显提高。原因并不神秘。维生素 C、姜黄素、谷胱甘肽、NAD 相关原料等活性物，本身就有水溶性差、易氧化、胃肠环境里损失大的问题。磷脂双层把它们包进去，是为了把“加进去的量”更多地变成“用得上的量”。',
      },
      {
        type: 'p',
        text: '公开的行业研究把 2026—2035 年脂质体包裹活性物市场的复合年增长率放在大约 8%—12%。营养保健品和功能食品这一端更快，大约 10%—14%。不同机构给出的绝对规模并不一致，有的把营养包埋技术市场估到数十亿美元，有的把脂质体营养载体单独拆出来看。对采购来说，绝对规模没有增速方向重要。方向已经比较清楚：脂质体不再只是药厂的给药系统，正在变成膳食补充剂和功能食品的常规选项。',
      },
      {
        type: 'table',
        caption: '脂质体相关市场的公开研究口径（2026—2035）',
        headers: ['观察口径', '时间窗口', '复合增速', '对采购的含义'],
        rows: [
          ['脂质体包裹活性物整体', '2026—2035', '约 8%—12%', '赛道在扩容，不是短期概念'],
          ['营养保健 / 功能食品应用', '2026—2035', '约 10%—14%', '终端增速快于整体，品牌更愿意为吸收效率付费'],
          ['营养包埋技术（含微囊、纳米、脂质体）', '2026—2035', '约 11%—12%', '脂质体是包埋技术里增速较快的一支'],
          ['维生素与矿物质载体', '当前份额较高', '持续占比较高', '维生素 C、D、铁等仍是询盘主力'],
        ],
        note: '数字来自公开行业研究的区间口径，不是新维禾的销售预测，也不能当成某一规格的报价依据。',
      },
      { type: 'h2', text: '为什么营养保健品会跑得更快' },
      {
        type: 'p',
        text: '药品端使用脂质体，监管路径长，验证成本高，放量慢。营养保健品和功能食品则相反。品牌要在货架上讲清楚“为什么比普通粉贵”，最容易被听懂的理由就是稳定性和吸收。维生素 C 怕氧化，姜黄素难溶，谷胱甘肽在胃肠环境里不稳定，NAD 相关原料对储存和剂型更敏感。这些痛点在终端已经存在很多年，脂质体给出的是一个配方端能执行的答案：先把活性物放进磷脂囊泡，再做成粉末或液体，让后续的胶囊、固体饮料或滴剂少做一轮“活性物进了配方却留不住”的补救。',
      },
      {
        type: 'p',
        text: '北美和欧洲仍然是需求最集中的市场。公开研究里，北美在营养包埋技术中的份额大约三分之一。陕西作为国内植物提取物的主产区，原料端并不缺含量。缺的是把含量做成下游用得上的剂型。美国作为中国植物提取物的重要出口目的地，采购方越来越少只看一份 HPLC 含量，而会问包封率、粒径、分散性、氧化指标和储存条件。这正是脂质体询盘变多的背景。',
      },
      {
        type: 'figure',
        src: '/images/news/infographic-na-share.svg',
        alt: '北美在营养包埋技术中的份额约三分之一，旁边写着审核更熟这套文件',
        caption: '公开研究里，北美约占三分之一。份额高，说明那里审核更熟这套文件。',
      },
      { type: 'h2', text: '扩容并不等于所有脂质体都能卖出去' },
      {
        type: 'p',
        text: '市场变大，同质化也会变快。磷脂来源、包封工艺、干燥方式、粉末流动性和液体的分层风险，都会把“脂质体”三个字拆成完全不同的货。品牌如果只在标签上写 Liposomal，却给不出包封率方法、粒径范围和稳定性数据，终端审核很快会停下来。新维禾把脂质体维生素 C、谷胱甘肽、姜黄素、NAD 相关原料、铁和维生素 D3 做成可询盘的粉末规格，并支持包封率沟通，是为了让客户把“顺势而为”落成可执行的原料清单，而不是停在概念层。',
      },
      {
        type: 'ul',
        items: [
          '先确认成品形态：胶囊、固体饮料、滴剂还是再加工粉末，形态决定走粉末还是液体。',
          '再确认活性物：维生素 C、NAD 相关原料、姜黄素等，溶解性和稳定性完全不同。',
          '把包封率、含量方法和目的市场写进询盘，避免只写“要脂质体”。',
          '样品用来看分散、色泽和配方手感；大货放行仍以书面规格和该批次 COA 为准。',
        ],
      },
      { type: 'h2', text: '增速数字怎么用，怎么不用' },
      {
        type: 'p',
        text: '8%—12% 和 10%—14% 是行业研究给出的区间，用来判断赛道是否还在扩。它们不能拿来倒推你这一单的价格，也不能证明某一品牌已经必须上脂质体。北美份额高，只说明那里审核更熟这一套文件；东南亚和欧洲客户同样在问包封率和分散，只是法规细节不同。把报告里的百分比写进产品页当卖点，很快会被采购问“数据来源是哪一份、对应哪一个 SKU”。新维禾不这么用。我们把市场口径留在行业观察里，把合同留在含量、包封率、水分和微生物上。',
      },
      {
        type: 'p',
        text: '对已经在做植物提取物的客户，脂质体是增量，不是替代。白藜芦醇、芹菜素、绿原酸仍然按提取物询盘；维生素 C、谷胱甘肽、姜黄素、NAD 相关原料在稳定性成为障碍时，再评估脂质体。两条线可以出现在同一家客户的年度采购里。真正要避免的是：看到行业增速，就把目录里所有粉都改名成脂质体。没有囊泡工艺和检测方法，改名会在第一轮审核被退回。',
      },
      { type: 'h2', text: '新维禾能参与讨论的，是可供应的载体规格' },
      {
        type: 'p',
        text: '行业增速说明需求在，不自动说明每一家工厂都能交付。新维禾的位置是植物提取物与脂质体原料供应商，服务食品、营养保健和化妆品客户。我们能讨论的是：某一活性物能不能做成脂质体粉末、包封率要不要写进合同、样品先看哪几项。市场报告里的百分比，不会出现在 COA 上。COA 上出现的是含量、水分、微生物，以及双方书面确认过的包封率。',
      },
      {
        type: 'p',
        text: '如果正在评估脂质体路线，建议从维生素 C 或 NAD 相关原料开始，因为这两类在终端认知度高，也方便对照普通粉和脂质体粉的差异。询盘请写清目标含量、成品形态和收货国家。我们按这个范围回复规格建议、样品和报价，而不是先寄一份与你配方无关的市场综述。',
      },
    ],
  },
  {
    slug: 'from-dose-to-absorption',
    title: '从“加了多少”到“吸收多少”：活性物应用的下一个分水岭',
    excerpt:
      '含量曾经是植提和营养原料的第一竞争点。下游现在更常问：加进去之后，还能剩多少、吸收多少。载体系统正在把这个问题从口号变成规格。',
    category: 'insight',
    categoryLabel: '行业洞察',
    date: '2026-10-22',
    image: '/images/news/infographic-watershed.svg',
    imageAlt: '含量与吸收的分水岭对照：左边HPLC 98%，右边包封率、粒径、分散、稳定性',
    inquiryProduct: '脂质体姜黄素',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '脂质体姜黄素', href: '/products/liposomal-curcumin/' },
      { title: '脂质体谷胱甘肽', href: '/products/liposomal-glutathione/' },
      { title: '白藜芦醇', href: '/products/resveratrol/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '植物提取物行业习惯用一个百分比说话。白藜芦醇 98%，芹菜素 98%，迷迭香酸 98%，芒果苷 60%—98%。这些数字清楚、可检测、方便比价。问题是，含量回答的是“这一公斤粉里有多少目标成分”，不回答“人吃进去或皮肤用上去之后，还剩多少”。姜黄素难溶于水，维生素 C 怕热和氧，谷胱甘肽在胃酸环境里容易损失。配方师把高含量粉加进去，成品检测仍可能对不上预期。于是采购的问题开始换：不是再加两个点含量，而是换一种用得上的形态。',
      },
      {
        type: 'p',
        text: '生物利用度并不是新词。药品研究里它指活性成分到达体循环的比例和速度。营养原料借用这个词时，口径往往更宽，包括溶解、分散、胃肠稳定性、吸收，以及储存期内含量还能不能保住。脂质体、微囊、微丸、磷脂复合物，都是在含量之后补这一层。新维禾把脂质体定位为活性物载体系统，要解决的就是“提取之后怎么用”，而不是再报一个更高的 HPLC 数字。',
      },
      {
        type: 'table',
        caption: '含量竞争与吸收竞争，采购时看的东西不一样',
        headers: ['比较项', '拼含量的问法', '拼吸收的问法', '常见文件'],
        rows: [
          ['核心指标', 'HPLC / UV 含量', '包封率、粒径、分散、稳定性', '规格书 + 方法说明'],
          ['原料形态', '标准化提取物粉末', '脂质体粉末 / 液体、微丸', '剂型说明'],
          ['配方痛点', '成本、色泽、溶剂残留', '沉淀、氧化、口感、释放位置', '应用备注'],
          ['放行依据', '含量是否落在合同窗口', '含量 + 约定的载体指标', '批次 COA'],
          ['容易误判的点', '含量高就等于效果好', '写了 Liposomal 就等于吸收好', '方法必须书面确认'],
        ],
      },
      { type: 'h2', text: '分水岭出现在下游审核，而不是展会口号' },
      {
        type: 'p',
        text: '欧美品牌和合同制造商审核供应商时，已经很少只收一张含量表。他们会问：粉末在水里是分散还是沉淀，加热后颜色会不会发暗，包封率用什么方法测，加速试验做了几天，包材是不是避光。国内保健食品和功能饮料客户也在补这一课。原因很直接。终端消费者看不懂 HPLC，但看得懂“同样加了维生素 C，为什么口感和稳定性差一截”。品牌要把这个差异写成可验证的规格，就必须从原料端把载体说清楚。',
      },

      {
        type: 'p',
        text: '这也解释了为什么植物提取物整体仍在增长，价格战却越来越难打。含量做到 98% 之后，再往上的空间有限，检测成本却上去了。真正拉开差距的，是下游能不能把这 98% 做成稳定的胶囊、液体或固体饮料。制剂能力因此从“可选项”变成门槛。谁能同时给出提取物和载体规格，谁就还能参与下一轮讨论；只会报含量的工厂，会停在询价表的第一列。',
      },
      { type: 'h2', text: '新维禾怎么把“吸收多少”写成可以询盘的参数' },
      {
        type: 'p',
        text: '我们不把生物利用度写成对消费者的功效承诺。能写进询盘和合同的，是原料侧参数。脂质体粉末看活性物含量、包封率是否进合同、粒度、水分和分散表现。微丸另外看包衣、粒径和释放度。姜黄素走脂质体，是因为它难溶；维生素 C 走脂质体，是因为它易氧化；丁酸钠走微丸，是因为要掩味和肠道释放。三条问题对应三类规格，不能互相替代。',
      },
      {
        type: 'ul',
        items: [
          '先写成品形态和最不能接受的问题：沉淀、变色、气味还是释放位置。',
          '再写活性物名称、目标含量和检测方法，脂质体请额外写包封率要不要进合同。',
          '样品阶段对照普通粉和脂质体粉在你配方里的分散与色泽，不要只看一份含量。',
          '人体吸收数据如需引用，应来自你方或第三方研究，不以原料商品名为功效证明。',
        ],
      },
      { type: 'h2', text: '三个常见误判，建议在立项时先划掉' },
      {
        type: 'p',
        text: '第一个误判，是把包封率当成人体吸收率。包封率只说明活性物有多少在囊泡里，试验设计和剂型变了，吸收数据就要重做。第二个误判，是认为含量再提高两个点就能代替载体。姜黄素从 95% 到 98%，溶解性不会发生质变；维生素 C 含量再高，照样怕热和氧。第三个误判，是所有活性物都上脂质体。丁酸钠要的是掩味和肠道释放，微丸更对口；果蔬粉要的是风味和颜色，不必包成囊泡。把误判划掉，询盘才能对准一条产品线。',
      },
      {
        type: 'figure',
        src: '/images/news/infographic-misread.svg',
        alt: '三个误判，各标一个叉：包封率不等于吸收率，加含量不等于代载体，不是所有活性物都上脂质体',
        caption: '包封率、含量和“是不是脂质体”，都不能互相代替。',
      },
      {
        type: 'p',
        text: '新维禾同时保留标准化提取物和脂质体规格，就是为了让客户对照，而不是被单一路线绑死。白藜芦醇可以继续按 HPLC 含量采购；姜黄素如果已经在水体系里沉淀，再谈脂质体。分水岭不是“要不要时髦”，而是配方里那一个过不去的点。把那个点写进询盘，规格讨论才开始。',
      },
      { type: 'h2', text: '给采购的一句实用判断' },
      {
        type: 'p',
        text: '如果配方师已经在抱怨“加够了含量，成品还是不稳定”，继续加含量通常不是最快的路。先确认是溶解问题、氧化问题，还是释放位置问题，再决定走脂质体粉末、液体还是微丸。新维禾可以按这个判断提供对应规格。含量仍然要测，但它不再是唯一的分水岭。分水岭是：你能不能把“吸收多少”写成一份双方都认的书面规格，并在批次 COA 上核对。',
      },
    ],
  },
  {
    slug: 'extract-competition-formulation',
    title: '植物提取物竞争加剧，制剂能力正在成为新的差异化门槛',
    excerpt:
      '植提行业还在增长，但同质化已经把含量战打到边界。下游要的是功效证据和用得上的剂型。提取之后怎么用，正在决定谁还能留在供应商名单里。',
    category: 'insight',
    categoryLabel: '行业洞察',
    date: '2026-09-15',
    image: '/images/news/infographic-capability-steps.svg',
    imageAlt: '三级阶梯：提取车间、制剂与载体、批次文件。含量战在提取到边界，差异化在后面两级',
    inquiryProduct: '白藜芦醇',
    inquiryIntent: '索取报价',
    related: [
      { title: '白藜芦醇', href: '/products/resveratrol/' },
      { title: '芹菜素', href: '/products/apigenin/' },
      { title: '脂质体姜黄素', href: '/products/liposomal-curcumin/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '陕西是国内植物提取物的主产区之一。公开报道里，陕西植提产量超过全国三分之一，美国长期是重要出口市场。这个基本盘说明行业没有萎缩。真正的压力来自另一边：同一含量的白藜芦醇、绿茶提取物、姜黄素，可供选择的工厂太多，价格透明，交期接近。客户不再为“我们也能做 98%”单独付费。他们开始问溶剂残留能不能按目的市场放行，有没有清真或有机规格，粉末能不能直接做固体饮料，要不要做成脂质体或微丸。竞争从提取车间，挪到了制剂和文件。',
      },
      {
        type: 'p',
        text: '同质化有三个具体表现。第一，目录看起来一样，98%、HPLC、80 目、25 公斤纸板桶。第二，证书墙看起来一样，ISO、HACCP、Halal、Organic 轮流出现。第三，样品阶段都过得去，大货却在色泽、水分和微生物上拉开差距。前两项用公开资料就能模仿，第三项才是供应能力。新维禾同时做标准化提取物、果蔬粉、植物蛋白和脂质体原料，不是把目录做宽那么简单，而是承认：提取物卖出去以后，客户还要解决分散、吸收、包衣和剂型。',
      },
      {
        type: 'table',
        caption: '提取物供应商正在被问到的三类能力',
        headers: ['能力', '过去足够的答案', '现在常见的追问', '新维禾对应的讨论范围'],
        rows: [
          ['含量与检测', '报一个 HPLC 百分比', '方法、对照品、合同窗口', '提取物规格 + 批次 COA'],
          ['合规文件', '企业证书扫描件', '这一批能不能随货提供对应声明', '报价时按产品和市场确认'],
          ['应用与制剂', '“可用于保健品”', '粉末、液体、微丸怎么选，稳定性怎么验', '脂质体 / 微丸规格沟通'],
          ['供应稳定性', '有现货', '年用量、包封率、包衣能否重复', '书面规格与样品对照'],
        ],
      },
      { type: 'h2', text: '下游要功效证据，不等于原料厂能写功效广告' },
      {
        type: 'p',
        text: '欧美市场对植物提取物的审核，已经从“有没有这个成分”转向“这个成分在成品里是否站得住”。这会传导到原料端，但传导的方式经常被说错。原料厂可以提供含量方法、溶剂残留、微生物、包封率和稳定性数据，帮助品牌做自己的功效验证。原料厂不能把商品名写成治疗或保健功能承诺。新维禾官网写“对活性物载体系统进行功效验证”，指的是载体是否包得住、放得出、放得稳，不是代替客户做人体试验。把这两件事分开，合作才会顺。',
      },

      { type: 'h2', text: '“提取之后怎么用”可以拆成四条产品线' },
      {
        type: 'p',
        text: '如果客户要的是明确活性成分，走植物提取物，例如白藜芦醇、芹菜素、绿原酸、迷迭香酸、芒果苷。如果要保留原料风味和颜色，走果蔬粉，看干燥方式和目数。如果要植物基蛋白，走豌豆蛋白或大米蛋白。如果含量已经有了，问题出在稳定性和吸收，走脂质体粉末或微丸。四条线可以出现在同一张采购清单里，但询盘必须分开写参数。把“提取物”三个字丢进表单，我们只能先问你要哪一条。',
      },
      {
        type: 'ul',
        items: [
          '只要含量：写目标百分比、检测方法、溶剂残留和收货国家。',
          '要风味和颜色：写原料部位、喷雾干燥还是冻干、目数和热加工条件。',
          '要吸收或稳定性：写活性物、脂质体还是微丸、包封率或释放度是否进合同。',
          '要出口文件：写目的市场，以及清真、有机等声明是不是这一批就要。',
        ],
      },
      { type: 'h2', text: '陕西产地优势，补不上制剂这一课' },
      {
        type: 'p',
        text: '陕西产量高、出口美国多，这是产地优势。优势解决的是“能不能供得上常见提取物”，解决不了“成品里活性物还在不在”。美国采购方现在更在意可核查的质量信用：方法、残留、声明、重复供应。脂质体和微丸把这个问题具体化了——你不但要会提取，还要会把提取物做成下游产线接得住的形态。新维禾不把产地写成卖点的全部。产地说明我们在植提供应链里，制剂和文件说明我们还能留在供应商名单里。',
      },
      {
        type: 'p',
        text: '对已经有提取物供应商的客户，也可以只把制剂段交给新维禾：你提供要包的活性物和目标含量，我们评估能不能做成脂质体粉末或微丸。评估不通过就明确说不接，避免样品方向错了再改。竞争加剧以后，拒绝做错的询盘，和接得住对的询盘，一样重要。',
      },
      { type: 'h2', text: '门槛提高以后，询盘质量会决定回复速度' },
      {
        type: 'p',
        text: '制剂能力成为门槛，并不意味着每家客户都要上脂质体。有的配方用普通提取物就够，有的必须上载体。判断标准是配方师的实际障碍。新维禾可以一起看障碍在哪，然后给对应规格。请把成品形态、年用量或数量档、目的市场写清楚。含量战不会消失，但它已经不够用。能把提取物做成下游用得上的原料，并且每次批次都对得上书面规格，才是下一轮还能被询到的原因。',
      },
    ],
  },
  {
    slug: 'liposome-vc-and-nadh',
    title: '脂质体包裹到底解决了什么：以维生素C与NAD相关原料为例',
    excerpt:
      '脂质体不是把粉末换个名字。维生素C怕氧化，NAD相关原料怕剂型和储存。用这两类现有产品，可以把包封、稳定和吸收的逻辑说清楚。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-08-28',
    image: '/images/news/infographic-liposome-logic.svg',
    imageAlt: '磷脂双层囊泡：水相装水溶性成分，脂双层装脂溶性成分，三个箭头指向隔离、分散和减少加工损失',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
      { title: '脂质体 NAD+', href: '/products/liposomal-nad/' },
      { title: '脂质体谷胱甘肽', href: '/products/liposomal-glutathione/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '脂质体是磷脂双层围成的囊泡。水溶性成分可以停在囊泡内水相，脂溶性成分可以嵌在双层里。对营养原料来说，它主要做三件事：把活性物和外界的氧、光、水分隔开；改善难溶物在水体系里的分散；让后续胶囊、固体饮料或液体剂型少处理一轮“加进去就损失”的问题。它不是万能壳。包得住不等于吸收数据已经完成，更不等于可以写功效广告。下面用新维禾目录里已经有的脂质体维生素 C，以及 NAD 相关原料（客户询盘里常写成 NAD+ 或 NADH），把这三件事落到可核对的参数上。',
      },
      {
        type: 'p',
        text: '维生素 C 的麻烦人人都熟：易溶于水，也易氧化，遇热、金属离子和碱性环境都可能加速损失。普通抗坏血酸粉便宜、含量高、好检测，但在液体和部分固体饮料里，含量衰减和口感变化来得很快。脂质体维生素 C 把抗坏血酸放进磷脂囊泡，再做成可分散的粉末。目录规格是粉末、支持定制包封率，外观类白到浅黄，检测用 HPLC 看含量，另做包封率检测。它解决的是稳定性和配方可用性，不是把维生素 C 变成另一种化合物。',
      },
      {
        type: 'table',
        caption: '普通粉与脂质体粉：维生素C、NAD 相关原料的选型对照',
        headers: ['项目', '脂质体维生素C', '脂质体 NAD 相关原料', '询盘时至少要写'],
        rows: [
          ['目录形态', '粉末，可分散于水', '粉末，可分散于水', '成品是冲调、灌囊还是再加工'],
          ['主要痛点', '氧化、热和储存损失', '剂型敏感、储存和含量表达', '你最不能接受的损失发生在哪一步'],
          ['检测', 'HPLC 含量 + 包封率', 'HPLC 含量，包封率可沟通', '方法是否进合同'],
          ['外观', '类白至浅黄粉末', '类白粉末', '能不能接受色差窗口'],
          ['常见用途', '膳食补充剂、固体饮料、功能食品', '抗衰老营养、膳食补充剂', '用途和收货国家'],
        ],
        note: 'NAD 相关原料在询盘中可能写成 NAD+、NADH 或 NMN 路线，三者不是同一个 SKU。请写清要哪一种，以及含量如何表达。',
      },
      {
        type: 'figure',
        src: '/images/news/infographic-vc-nad-pain.svg',
        alt: '维生素C的痛点是氧化、热和金属离子；NAD相关原料的痛点是湿度、温度、pH和剂型',
        caption: '维生素 C 怕氧化、热和金属离子。NAD 相关原料怕湿度、温度、pH 和剂型。',
      },
      { type: 'h2', text: '包封率解决的是“包进去了没有”，不是“人吸收了多少”' },
      {
        type: 'p',
        text: '包封率描述的是活性物有多少被包在囊泡里，而不是游离在外面。它是工艺和质控指标。客户常把包封率直接理解成吸收率，这会把讨论带偏。吸收率要在具体剂型、剂量和试验设计里看。原料厂能保证的是：按约定方法测包封率，含量用 HPLC，粉末能分散，储存条件写在标签上。新维禾维生素 C 页面写明支持定制包封率，就是把这一项从口头宣传改成可以谈的规格。不需要进合同也可以，但请在询盘里写明，避免样品和大货口径不一致。',
      },

      { type: 'h2', text: 'NAD 相关原料为什么也适合走载体' },
      {
        type: 'p',
        text: 'NAD+、NADH 同属烟酰胺腺嘌呤二核苷酸体系，终端常把它们放在抗衰老和细胞能量相关配方里。它们比维生素 C 更“挑”剂型和储存：湿度、温度、pH 和是否继续做成液体，都会影响含量表达。脂质体粉末的意义，是给配方一个相对好处理和相对好保存的中间形态。新维禾目录中的名称是脂质体 NAD+，支持定制沟通。如果客户要的是 NADH，请直接写 NADH，并说明检测方法和目标含量。不要默认 NAD+ 粉末可以改标签当成 NADH 发货。',
      },
      {
        type: 'ul',
        items: [
          '维生素 C：写目标含量、包封率要不要进合同、成品是否加热或长时间液体存放。',
          'NAD 相关原料：写 NAD+ 还是 NADH、含量单位、避光防潮要求，以及能不能接受类白粉末。',
          '两者都要写粒度或过筛要求。灌装和混合对细粉、吸潮很敏感。',
          '样品看分散和色泽；含量、包封率、微生物以该批次 COA 为准。',
        ],
      },
      { type: 'h2', text: '样品阶段建议对照看的三件事' },
      {
        type: 'p',
        text: '第一件是分散。粉末倒进水或你的料液里，是均匀浑浊、可接受的乳光，还是迅速沉淀。维生素 C 和 NAD 相关原料都写“分散于水”，不是澄清溶液。第二件是色泽和气味。类白到浅黄都可以，窗口要事先说清；异常酸败或溶剂味应停下来问批次。第三件是称量和吸潮。开袋后如果很快结块，灌装和预混都会受影响，储存条件要写进操作说明。这三件事在实验室就能做，不必等人体数据。人体数据是下一层，且应由品牌按目标市场去设计。',
      },
      {
        type: 'p',
        text: '对照普通维生素 C 粉和脂质体维生素 C 粉时，请用同一套配方和同一套加热或存放条件。只在室温下看一眼外观，看不出脂质体解决了什么。NAD 相关原料更要避光、防潮，开样记录时间和环境，避免把储存失误当成工艺问题。',
      },
      { type: 'h2', text: '什么时候不必上脂质体' },
      {
        type: 'p',
        text: '如果成品是立即冲调、短期饮用，而且配方已经能保住维生素 C 含量，普通粉可能更合适。如果客户只是想在标签上出现 Liposomal 字样，却不接受包封率检测成本，合作很难往下走。脂质体有额外的磷脂成本和工艺成本，只在稳定性或分散确实构成障碍时才值得。新维禾可以同时提供普通提取物和脂质体规格，方便你对照。把障碍写清楚，比先下结论“全部改成脂质体”更快。',
      },
    ],
  },
  {
    slug: 'liposome-powder-or-liquid',
    title: '脂质体粉末与液体形态怎么选：从配方稳定性与生产便利性出发',
    excerpt:
      '粉末好运输、好灌装、好做胶囊和固体饮料；液体口感路径短，但对分层、防腐和冷链更敏感。选型看的是你的生产线，不是哪一种听起来更高端。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-07-16',
    image: '/images/news/infographic-powder-liquid.svg',
    imageAlt: '决策流程：胶囊、固体饮料、预混走粉末；滴剂、口服液、即饮再评估液体，并标出产线要求',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '定制规格 / OEM',
    related: [
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
      { title: '脂质体维生素D3', href: '/products/liposomal-vitamin-d3/' },
      { title: '复合维生素微丸', href: '/products/multivitamin-pellets/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '客户问“要粉末还是液体”时，心里往往已经有一个答案：液体看起来更像脂质体，粉末则像普通原料。这个直觉并不可靠。脂质体先是囊泡，再被做成粉末或液体两种商品形态。粉末通常经过干燥，便于称量、混合、灌胶囊和做固体饮料；液体把囊泡维持在水相或含甘油体系里，少一道干燥，口感路径短，却把分层、微生物和包装的压力留给了你的车间。新维禾目录里的脂质体维生素 C、谷胱甘肽、姜黄素、NAD 相关原料、铁和维生素 D3，目前都以粉末规格对外沟通，液体需求按定制评估。选型的第一原则是：看你的生产便利性，再看配方稳定性。',
      },
      {
        type: 'p',
        text: '生产便利性说的是称量误差、混合均匀、灌装速度、清洁和仓储。固体车间更熟悉粉末。粉末过 80 目筛、水分受控、流动性尚可，就可以进现有的混合机和胶囊机。液体则要均质、灌装精度、瓶口卫生和防腐体系，很多保健食品工厂并没有这条线。配方稳定性说的是：在你设定的货架期内，含量、外观和分散还能不能接受。粉末怕吸潮结块，液体怕分层、变色和微生物。没有绝对更稳定的形态，只有与你工艺匹配的形态。',
      },
      {
        type: 'table',
        caption: '脂质体粉末与液体：按生产与配方条件选择',
        headers: ['条件', '更适合粉末', '更适合液体', '需要提前写进询盘的内容'],
        rows: [
          ['成品形态', '胶囊、片剂、固体饮料、预混粉', '滴剂、口服液、即饮小瓶', '成品和是否再加工'],
          ['现有产线', '固体混合 / 灌囊 / 条包', '液体配料 / 均质 / 灌装', '有没有均质和防腐能力'],
          ['物流仓储', '常温、避光、干燥即可沟通', '可能要避光、控温、限制震荡', '目的港和仓储条件'],
          ['稳定性风险', '吸潮、氧化、包封率在干燥后的变化', '分层、沉淀、微生物、口感变化', '货架期目标和包材'],
          ['起订与样品', '样品常见按公斤沟通', '样品要说明浓度和防腐体系', '样品用途是口感还是含量'],
        ],
      },
      {
        type: 'figure',
        src: '/images/news/infographic-powder-liquid-risk.svg',
        alt: '左右对照：粉末的风险是吸潮和氧化，液体的风险是分层、微生物和口感',
        caption: '粉末怕吸潮和氧化，液体怕分层、微生物和口感。',
      },
      { type: 'h2', text: '粉末不是“低配脂质体”' },
      {
        type: 'p',
        text: '干燥会改变囊泡状态，这是事实。因此粉末必须重新定义规格：含量、包封率、粒度、水分、分散性。不能拿液体的粒径数据直接印到粉末标签上。反过来，粉末的优势同样明确。运输按公斤计，不带大量水分；与维生素、矿物质、植物提取物预混更方便；出口时包装和微生物控制路径更短。新维禾把主力规格放在粉末，是因为跨境原料供应里，固体形态更容易被合同制造商接受。如果你的成品是胶囊或固体饮料，先按粉末评估，通常更快。',
      },

      { type: 'h2', text: '什么时候值得做液体' },
      {
        type: 'p',
        text: '液体适合已经有口服液或滴剂产线、希望减少复溶步骤、并且能接受防腐体系和包材成本的客户。维生素 C 液体还要面对酸度、金属离子和透明度预期。维生素 D3 本身偏脂溶，液体体系可能是油相或复合乳化，和维生素 C 的水分散不是同一套工艺。B 族维生素如果做成液体，还要看光稳定性和口感。新维禾可以讨论液体，但请先提供：目标浓度、pH 窗口、是否允许浑浊、货架期、包材和目的市场。没有这些，液体报价只能停在“待评估”。',
      },
      {
        type: 'ul',
        items: [
          '固体产线、出口原料、要预混：优先粉末。',
          '自有液体灌装、强调即食口感、能做防腐验证：再评估液体。',
          '只要掩味或肠道释放：先看微丸，不要在粉末和液体之间空转。',
          '两种都要打样时，分开写规格，不要用同一份 COA 模板。',
        ],
      },
      { type: 'h2', text: '和微丸、预混粉的边界也要划清' },
      {
        type: 'p',
        text: '粉末和液体是脂质体的两种商品形态。微丸是另一条线：颗粒、包衣、释放度，用于胶囊和片剂的掩味或定位释放。复合维生素微丸、丁酸钠微丸不能当成“液体脂质体的固体版”。预混粉则是把脂质体粉末再和其他维生素、矿物质、提取物混在一起，方便客户一次投料。预混要单独写配方比例和混合均匀度，不能只说“做成一包脂质体”。边界划不清，样品会寄错形态，产线也会按错设备去试。',
      },
      {
        type: 'p',
        text: '出口场景里，粉末仍然是默认建议。它不带大量水分，微生物控制路径短，海关和客户仓库都更熟悉公斤级纸板桶。液体只有在你已经有灌装线和防腐方案时才优先。如果还在建线，先用粉末打通配方和注册资料，液体作为二期，风险更小。',
      },
      { type: 'h2', text: '选型清单，可以直接贴进询盘' },
      {
        type: 'p',
        text: '写清四件事即可：成品形态；现有产线是固体还是液体；活性物名称和目标含量；货架期与包材。粉末还是液体，是应用判断，不是档次判断。新维禾可以按你的产线给建议，并说明哪些指标能进合同。样品只验证方向。大货的含量、包封率、水分和微生物，仍以书面规格和该批次 COA 为准。',
      },
    ],
  },
  {
    slug: 'liposome-efficacy-metrics',
    title: '活性物包裹后，功效验证需要关注哪些指标',
    excerpt:
      '载体系统的验证，先看包得住、放得出、放得稳。包封率、粒径、含量保留和分散，是原料端能核对的指标。人体功效要另立试验，不能用商品名代替。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-06-12',
    image: '/images/news/infographic-verify-layers.svg',
    imageAlt: '三层验证框架：原料层由供应商出具，配方层由客户中试，产品层由品牌或第三方，每层写明回答什么问题',
    inquiryProduct: '脂质体谷胱甘肽',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '脂质体谷胱甘肽', href: '/products/liposomal-glutathione/' },
      { title: '脂质体铁', href: '/products/liposomal-iron/' },
      { title: '认证资质', href: '/about/#certs' },
    ],
    blocks: [
      {
        type: 'p',
        text: '新维禾在介绍载体系统时，会提到功效验证。这个词很容易被理解成“已经证明对人体有效”。在原料供应里，它首先指另一件事：包裹之后，活性物是不是还在，囊泡是不是还在，放到配方里会不会马上散掉。没有这三步，后面的人体试验没有原料基础。有了这三步，也不等于可以写治疗或保健功能。验证要分层。原料层看工艺和质控，配方层看加工和货架期，产品层才涉及法规允许的人体或临床设计。客户询盘时把三层混在一封邮件里，回复就会变慢。',
      },
      {
        type: 'p',
        text: '原料层的指标可以写进规格书和 COA。配方层需要你提供加工温度、剪切、pH 和包材。产品层通常由品牌或合同制造商委托第三方完成。新维禾能配合的是前两层：提供方法说明、样品和批次检测，并按约定核对包封率。不能代替你完成第三层，也不会把未经验证的吸收倍数写进商品页。',
      },
      {
        type: 'table',
        caption: '包裹后验证可以分成三层来看',
        headers: ['层级', '要回答的问题', '常见指标', '谁来出具'],
        rows: [
          ['原料 / 载体', '包进去了吗？还在吗？', '含量、包封率、粒径、水分、微生物', '供应商批次 COA + 方法说明'],
          ['配方 / 加工', '做成胶囊或饮料后还稳吗？', '含量保留、分散、色泽、分层、口味', '客户中试 + 稳定性方案'],
          ['成品 / 法规', '能不能对消费者说吸收或功效？', '法规允许的人体或体外试验', '品牌或第三方，按目标市场'],
          ['文件衔接', '证书能不能代替批次？', '企业体系证书 ≠ 批次结果', 'ISO 等说明体系，COA 说明这一批'],
        ],
        note: '企业证书说明体系运行。某一批脂质体的含量和包封率，仍以该批次书面文件为准。',
      },
      { type: 'h2', text: '原料端建议优先锁定的四组数字' },
      {
        type: 'p',
        text: '第一是含量。维生素 C、谷胱甘肽、姜黄素、NAD 相关原料用 HPLC，铁用原子吸收或 ICP。没有含量，包封率没有分母。第二是包封率。方法必须双方确认，离心、透析还是其他分离手段，结果不能直接横比。第三是物理状态：粒度或过筛、水分、外观。粉末吸潮会改变后续分散。第四是卫生指标：菌落总数、霉菌酵母、致病菌。液体还要单独看防腐效力。这四组数字构成“包得住”的最低集。粒径如果要写进合同，请同时写测定方法和可接受范围，不要只写“纳米级”。',
      },
      {
        type: 'figure',
        src: '/images/news/infographic-verify-metrics.svg',
        alt: '四组数字：含量、包封率、物理状态、卫生指标。含量旁边注明没有它包封率没有分母',
        caption: '没有含量，包封率没有分母。方法不确认，包封率也不能横比。',
      },

      { type: 'h2', text: '稳定性怎么验，才对得上货架期' },
      {
        type: 'p',
        text: '加速试验常用高温高湿看含量和外观变化，长期试验按拟定储存条件看货架期。脂质体还要看包封率有没有随时间下降，粉末有没有结块，液体有没有分层。新维禾页面上的常见货架期口径是未开封、避光干燥储存，具体月数以批次文件为准。客户如果要把原料做成 24 个月的终端产品，请把成品包材和仓储温度一并告诉配方，不要默认原料货架期等于成品货架期。',
      },
      {
        type: 'ul',
        items: [
          '询盘时点名要核对的指标：含量方法、包封率、水分、微生物，不要只写“请发全部资料”。',
          '如果需要示例性 COA 结构，说明是维生素 C、谷胱甘肽还是铁，项目并不通用。',
          '人体吸收或功效试验请单独立项，并写明目标市场的法规路径。',
          '证书扫描件可在关于我们页面查看，不必在每封询盘里重复索取。',
        ],
      },
      { type: 'h2', text: '不要用企业证书代替载体验证' },
      {
        type: 'p',
        text: 'ISO 9001 说明质量管理体系，ISO 22000 说明食品安全管理，清真和有机说明公司取得过这些资质。它们回答工厂按什么规则运行，不回答这一桶脂质体谷胱甘肽的包封率是多少。美国和欧洲采购把证书当作入门条件，把批次 COA 当作放行条件。新维禾把证书扫描件放在关于我们页面，就是为了让入门条件先被看见；询盘里请把力气花在点名指标上。需要示例性文件结构，写清产品名称。谷胱甘肽、铁、维生素 D3 的检测项目并不通用。',
      },
      {
        type: 'p',
        text: '如果客户内部把“功效验证”设成立项门槛，建议在立项书写两行：原料层由供应商提供含量、包封率和稳定性口径；产品层由品牌按目标市场委托试验。两行都有负责人，项目才不会卡在“请供应商先证明吸收更好”。原料厂证明的是工艺可重复，品牌证明的是成品能不能说。',
      },
      { type: 'h2', text: '把验证写进询盘的一句模板' },
      {
        type: 'p',
        text: '例如：“脂质体谷胱甘肽，目标含量请先按目录规格沟通，包封率要进合同。成品做胶囊，收货美国。请先发检测项目、包装和 1 kg 样品口径；稳定性如有粉末加速数据一并说明。人体功效我们自行安排，不必提供宣称文案。”这样分层以后，原料验证和法规验证不会抢同一封回复。新维禾按这个范围准备技术资料和报价。含量、包封率和微生物，最终仍以书面规格和该批次 COA 为准。',
      },
    ],
  },
  {
    slug: 'ccpit-us-extract-dialogue',
    title: '新维禾参与中美植提产业座谈，对接美国终端市场需求',
    excerpt:
      '2026年5月，陕西省贸促会围绕植物提取物组织对美对接。新维禾参加相关座谈，关注的是美国采购端真正在问的标准、文件和供应能力。',
    category: 'company',
    categoryLabel: '企业动态',
    date: '2026-05-20',
    image: '/images/news/infographic-us-questions.svg',
    imageAlt: '美国终端采购在问的五个问题',
    inquiryProduct: '',
    inquiryIntent: '商务合作',
    related: [
      { title: '认证资质', href: '/about/#certs' },
      { title: '植物提取物', href: '/products/botanical-extract/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '2026年5月，陕西省贸促会按中国贸促会相关部署，组织陕西植物提取物企业对美交流。公开报道记录了两条主线：一是驻美使馆开放日暨陕西省推介活动期间，依托中国驻美大使馆召开中美植物提取物产业座谈会；二是5月4日在纽约举办的中国（陕西）—美国经贸对接会，主题落在植物提取、大健康和绿色食品。陕西植提产量高、出口依赖美国市场，这组活动的目的很明确：让省内企业直接面对美国工商界和终端需求，而不是只通过间接渠道出货。新维禾参加了其中的产业座谈和对接安排，把日常已经在回复的美国询盘，放到有官方组织的场合里核对一遍。',
      },
      {
        type: 'p',
        text: '公开信息同时给出了产业背景。陕西是国内植物提取物的重要生产基地，产量超过全国三分之一；美国是全球主要消费市场，也是中国植提出口的重要目的地。报道提到，陕西植提产品多数仍经省外渠道出口。对像新维禾这样同时做提取物和脂质体原料的企业，这意味着两件事：美国订单并不陌生；真正难的是标准、检测和合格供应商路径，而不是再介绍一次西安有工厂。',
      },
      {
        type: 'table',
        caption: '2026年5月对美植提相关公开安排（报道口径）',
        headers: ['时间 / 场合', '组织方', '公开焦点', '对原料企业的含义'],
        rows: [
          ['驻美使馆开放日期间的植提座谈会', '陕西省贸促会等', '与美方商务、食品管理部门交流', '先对齐法规和沟通机制'],
          ['5月4日纽约经贸对接会', '陕西省贸促会、新泽西贸易投资促进会', '植物提取、大健康、绿色食品', '终端采购要看产品和文件，不只看产地'],
          ['协会合作', '陕西植物提取产业协会与美国天然产品联盟', '标准、检测、渠道、合规', '合格供应商要能被核查'],
          ['后续回访（报道中的7月西安对接会）', '贸促会继续搭台', '标准对接与企业考察', '座谈不是一次性活动'],
        ],
        note: '活动事实摘自中国贸促会、中国贸易报等公开报道。新维禾参加5月座谈和对接，具体商务结果以书面合同为准。',
      },
      { type: 'h2', text: '美国终端在问什么' },
      {
        type: 'p',
        text: '座谈和会场交流里反复出现的，不是新的产品名，而是旧问题有没有文件。含量方法是不是双方认可，溶剂残留能不能按美国放行，微生物和重金属窗口，清真、有机声明是不是这一批就能提供，脂质体还要不要包封率。美国天然产品联盟等机构关注的，是可核查的质量信用，不是展台口号。新维禾能当场对齐的，是公司已公布的 ISO 9001、ISO 22000、IFANCA 清真、MUI 清真和 USDA 有机扫描件，以及目录里的提取物与脂质体规格。某一 SKU、某一批次能不能随货出具对应声明，仍然要回到报价确认，有机资质尤其不能套用到全部产品。',
      },

      { type: 'h2', text: '新维禾带到现场的，是可询盘的规格而不是概念' },
      {
        type: 'p',
        text: '美国客户如果要普通提取物，问的是白藜芦醇、芹菜素、绿原酸这一类含量和溶剂。如果要吸收和稳定性，问的是脂质体维生素 C、谷胱甘肽、姜黄素能不能提供粉末规格和包封率沟通。两条需求在同一场对接里都会出现。新维禾的参与方式是把它们分开记录，避免用一份“陕西植提”介绍代替具体 SKU。这也是这类官方活动对中小出口企业的实际价值：不用自己先敲开所有门，但必须带着能核对的规格进去，否则会谈只会停在交换名片。',
      },
      {
        type: 'ul',
        items: [
          '美国询盘请写收货州或用途，溶剂残留和声明要求会变。',
          '要体系证书，可先查看关于我们页面的扫描件，不必重复索取。',
          '要某一批货，请点名产品、含量、数量档，以及清真或有机是否必须随货。',
          '脂质体请额外写包封率是否进合同，不要只写 Liposomal。',
        ],
      },
      { type: 'h2', text: '官方平台解决见面，交付仍靠批次' },
      {
        type: 'p',
        text: '陕西省贸促会后来继续组织标准对接，并陪同美方代表团考察部分企业。公开报道点名的考察企业名单里没有新维禾，本文也不把后续回访写成新维禾已经进入某零售供应链。参加 5 月座谈的意义，是把美国终端在问的标准、检测和声明，带回日常报价流程。客户从这场活动里认识新维禾，仍然要通过询盘落到 SKU。没有 SKU 的“对接成功”，对工厂没有意义。',
      },
      {
        type: 'p',
        text: '美国市场对植物提取物和脂质体原料的兴趣是真的，审核也是真的。新维禾能承诺的是：按书面规格沟通含量和文件，按批次出具 COA，按目的市场确认声明是否可随货。不能承诺的是：一次座谈等于渠道打通，或体系证书等于每一个 SKU 的有机或清真批次。把能承诺和不能承诺分开，才是这场官方活动之后，对客户最有用的交代。',
      },
      { type: 'h2', text: '座谈之后如何继续' },
      {
        type: 'p',
        text: '公开报道显示，后续还有标准对接和美方代表团回访安排。新维禾会跟进与自身产品相关的合规口径，但不会把未签署的意向写成已经进入某零售渠道。客户如果正是因为美国市场来找原料，直接在询盘里写产品名称、规格、数量和收货地。我们按书面规格回复。官方平台解决的是见面和机制，交付仍然靠批次文件。',
      },
    ],
  },
];

const byDateDesc = (a: NewsArticle, b: NewsArticle) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0);

export const allNews: NewsArticle[] = [...articles].sort(byDateDesc);

const homeOrder = [
  'extract-food-health-cosmetic-paths',
  'liposome-three-cannot',
  'same-name-different-spec',
  'liposome-inquiry-eight-parameters',
];

export function getHomeNews() {
  return homeOrder
    .map((slug) => articles.find((item) => item.slug === slug))
    .filter((item): item is NewsArticle => Boolean(item));
}

export function getNewsBySlug(slug: string) {
  return articles.find((item) => item.slug === slug);
}

export function getRelatedNews(current: NewsArticle, limit = 3) {
  const same = allNews.filter((item) => item.slug !== current.slug && item.category === current.category);
  const rest = allNews.filter((item) => item.slug !== current.slug && item.category !== current.category);
  return [...same, ...rest].slice(0, limit);
}

export function formatNewsDate(iso: string) {
  const [year, month, day] = iso.split('-').map(Number);
  if (!year || !month || !day) return iso;
  return `${year}年${month}月${day}日`;
}

export function newsYear(iso: string) {
  return iso.slice(0, 4);
}

export function newsCategoryHref(key: NewsCategory | 'all') {
  return key === 'all' ? '/news/' : `/news/${key}/`;
}

export function getNewsByCategory(category: NewsCategory) {
  return allNews.filter((item) => item.category === category);
}

export function inquiryHref(article: Pick<NewsArticle, 'inquiryProduct' | 'inquiryIntent'>) {
  const params = new URLSearchParams();
  if (article.inquiryProduct) params.set('product', article.inquiryProduct);
  if (article.inquiryIntent) params.set('intent', article.inquiryIntent);
  const query = params.toString();
  return query ? `/contact/?${query}` : '/contact/';
}
