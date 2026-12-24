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
    imageAlt: '多组分微丸分区释放',
    inquiryProduct: '脂质体与微丸',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '缓释微丸', href: '/products/liposome-pellet/' },
      { title: '维生素C微丸', href: '/products/vitamin-c-pellets/' },
      { title: '丁酸钠微丸', href: '/products/sodium-butyrate-pellets/' },
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '多组分与分区释放显著提高工艺与检测复杂度。只有目标明确且方法可执行时，才值得立项。本文按标题「多组分微丸」展开，把机制、验收方法和询盘字段写到可执行的程度。',
      },
      {
        type: 'h2',
        text: '一、分区释放要解决的是成分互相干扰，不是把微丸做复杂',
      },
      {
        type: 'p',
        text: '多组分微丸把两种以上活性物放进同一丸芯或分层结构，目的通常有三个：避免酸碱或氧化还原不相容、让不同成分在胃和肠里先后释放、减少下游灌装时的分层。标题里的“同一微丸体系”意味着它们会一起进胶囊或压片，检测也必须按这一体系来，而不是按两份粉末分别报含量。',
      },
      {
        type: 'p',
        text: '立项前先写清：有几组活性物、各自目标释放部位、体外方法用什么介质和取样点、是否允许层间迁移。目标含糊时，分区只是增加包衣层数和失败点。',
      },
      {
        type: 'h2',
        text: '二、同一体系里分区，常见靠分层、包衣窗口和检测点，不靠商品名',
      },
      {
        type: 'p',
        text: '常见做法是丸芯放一组、功能包衣后再载另一组，或用肠溶层把胃酸敏感成分隔开。pH 依赖包衣和时间依赖包衣解决的问题不同，不能互相替代。对采购更关键的是：每层放什么、释放曲线怎么验收、含量是按整丸还是按层报。',
      },
      {
        type: 'table',
        caption: '多组分微丸立项时建议写清的对照',
        headers: ['要写清的项', '常见写法', '不写时容易发生什么'],
        rows: [
          ['活性物组合', 'A 在丸芯、B 在包衣层', '两成分互相反应或一起在胃中释放'],
          ['释放窗口', '胃中≤X%，肠中累计Y%', '只有“肠溶”二字，无法验收'],
          ['检测方法', '整丸含量 + 分层或释放曲线', 'COA 只有总量，分区无从核对'],
          ['下游剂型', '灌胶囊 / 压片 / 装袋', '粒径、脆碎度与产线不匹配'],
        ],
        note: '释放限度与方法以双方书面规格为准，本文不构成某一批次的保证。',
      },
      {
        type: 'figure',
        src: '/images/news/infographic-verify-layers.svg',
        alt: '多组分微丸分区释放',
        caption: '分区释放要能画进释放曲线，而不是只写在商品名里。',
      },
      {
        type: 'h2',
        text: '三、按这篇询盘时，建议一次写清的字段',
      },
      {
        type: 'p',
        text: '把“多组分微丸”落成可执行规格，至少写：成分清单与各自含量、目标释放部位、体外方法与取样点、丸径与装量、包装与储存。样品阶段先看释放曲线和外观，再谈大货。',
      },
      {
        type: 'ul',
        items: [
          '列出每组活性物的含量单位和检测方法。',
          '约定胃、肠介质中的释放限度，而不是只写“肠溶”。',
          '说明下游是灌胶囊还是压片，以便匹配粒径和脆碎度。',
          '样品合格后冻结包衣配方与工艺参数，再下首单。',
        ],
      },
      {
        type: 'p',
        text: '若「多组分微丸」与在研配方相关，把用途、收货地、目标规格和样品评价方法写进询盘即可。新维禾按约定范围回复，不把技术名词写成健康功效承诺。指标以书面报价和批次 COA 为准。',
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
    imageAlt: '微丸片剂胶囊选择逻辑',
    inquiryProduct: '脂质体与微丸',
    inquiryIntent: '合作咨询',
    related: [
      { title: '缓释微丸', href: '/products/liposome-pellet/' },
      { title: '维生素C微丸', href: '/products/vitamin-c-pellets/' },
      { title: '丁酸钠微丸', href: '/products/sodium-butyrate-pellets/' },
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '微丸、片剂与胶囊服务不同的释放与填充目标。按成分性质与用户体验选择，而不是追剂型潮流。本文按标题「微丸剂型 vs. 片剂与胶囊」展开，把机制、验收方法和询盘字段写到可执行的程度。',
      },
      {
        type: 'h2',
        text: '一、微丸、片剂、胶囊解决的问题不一样，不能按潮流选',
      },
      {
        type: 'p',
        text: '片剂适合剂量大、要压制成型的配方；硬胶囊适合粉体或微丸灌装、掩味和分隔；微丸本身是中间体，用来做缓释、肠溶或多单元释放，再装进胶囊或压成片。膳食补充剂开发里，先问成分怕不怕胃酸、要不要缓慢释放、一口剂量有多大，再选剂型。',
      },
      {
        type: 'p',
        text: '微丸的优势是多单元：个别丸粒破损对整剂释放影响较小，也便于把不相容成分分层。代价是包衣、粒径和装量控制更复杂，成本和交期通常高于直接灌粉。',
      },
      {
        type: 'h2',
        text: '二、选择逻辑：释放需求、填充量和用户体验',
      },
      {
        type: 'p',
        text: '只要快速崩解、无特殊释放要求，粉末灌胶囊或压片更直接。胃酸敏感或要定位释放，才讨论肠溶微丸。要拉长释放、降低局部浓度，才讨论缓释微丸。用户体验上，微丸胶囊可减少大片难咽，但会引入“摇一摇有沙声”和装量差异问题。',
      },
      {
        type: 'table',
        caption: '三种剂型路径对照（原料与开发视角）',
        headers: ['路径', '更适合', '原料侧要准备的'],
        rows: [
          ['粉末灌胶囊', '剂量适中、无特殊释放', '流动性、装量、水分'],
          ['压片', '高剂量、要成型', '可压性、润滑、脆碎度'],
          ['微丸再灌囊/压片', '缓释、肠溶、多组分', '粒径、释放曲线、包衣完整性'],
        ],
        note: '具体以配方试验和书面规格为准。',
      },
      {
        type: 'figure',
        src: '/images/news/infographic-capability-steps.svg',
        alt: '微丸片剂胶囊选择逻辑',
        caption: '剂型是释放和填充工具，不是营销标签。',
      },
      {
        type: 'h2',
        text: '三、按这篇询盘时，建议一次写清的字段',
      },
      {
        type: 'p',
        text: '写清成品剂型（胶囊/片剂/粉剂）、是否需要缓释或肠溶、目标释放曲线、每日剂量和目标市场。没有释放目标时，不必先上微丸。',
      },
      {
        type: 'ul',
        items: [
          '先写成品形态和目标市场，再问要不要微丸。',
          '有释放要求时，附体外方法和取样点。',
          '比较微丸与直接灌粉的成本、交期和检测项。',
          '样品阶段用同一灌装条件评估装量差异。',
        ],
      },
      {
        type: 'p',
        text: '若「微丸剂型 vs. 片剂与胶囊」与在研配方相关，把用途、收货地、目标规格和样品评价方法写进询盘即可。新维禾按约定范围回复，不把技术名词写成健康功效承诺。指标以书面报价和批次 COA 为准。',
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
    imageAlt: '微丸包衣释放机制选择',
    inquiryProduct: '脂质体与微丸',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '缓释微丸', href: '/products/liposome-pellet/' },
      { title: '维生素C微丸', href: '/products/vitamin-c-pellets/' },
      { title: '丁酸钠微丸', href: '/products/sodium-butyrate-pellets/' },
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
    ],
    blocks: [
      {
        type: 'p',
        text: 'pH 依赖与时间依赖包衣对应不同释放逻辑。选择应匹配目标释放部位与体外方法。本文按标题「微丸包衣材料的选择」展开，把机制、验收方法和询盘字段写到可执行的程度。',
      },
      {
        type: 'h2',
        text: '一、pH 依赖包衣和时间依赖包衣，对应两种完全不同的释放逻辑',
      },
      {
        type: 'p',
        text: 'pH 依赖型包衣（常见肠溶）在胃酸中不溶或慢溶，到肠道 pH 升高后才溶解，用来保护胃酸敏感成分或减少胃刺激。时间依赖型包衣靠膜厚和孔道控制介质渗入速度，释放与时间相关，不一定等到肠道才开始。标题里的“选择”首先是选机制，其次才是选聚合物牌号。',
      },
      {
        type: 'p',
        text: '把肠溶材料用在只需要缓慢释放的配方上，或把缓释膜当成肠溶，都会在体外方法里对不上。采购应要求供应商说明机制、聚合物类型、增塑剂和目标释放曲线，而不是只写“包衣微丸”。',
      },
      {
        type: 'h2',
        text: '二、材料要对着目标部位和体外方法选',
      },
      {
        type: 'p',
        text: '胃保护选 pH 依赖；拉长释放选时间依赖或骨架。体外验收必须写介质（pH 1.2 / 6.8 等）、转速和取样点。同一聚合物，膜厚和增塑剂不同，曲线会差一截，所以样品和大货要冻结包衣增重。',
      },
      {
        type: 'table',
        caption: '两种包衣机制对照',
        headers: ['机制', '主要目的', '验收时至少看'],
        rows: [
          ['pH 依赖（肠溶）', '胃中少释放、肠中释放', '酸中释放限度 + 缓冲液中释放'],
          ['时间依赖（缓释）', '按时间窗口释放', '多时间点累计释放曲线'],
          ['组合包衣', '先保护再缓释', '分段方法，不能只用一个点'],
        ],
        note: '聚合物名称、包衣增重与方法以合同为准。',
      },
      {
        type: 'figure',
        src: '/images/news/infographic-verify-layers.svg',
        alt: '微丸包衣释放机制选择',
        caption: '包衣材料的选择，等于选择释放机制和验收方法。',
      },
      {
        type: 'h2',
        text: '三、按这篇询盘时，建议一次写清的字段',
      },
      {
        type: 'p',
        text: '写清要肠溶还是缓释、目标部位、体外介质和限度、是否允许组合包衣。材料清单（成膜材料、增塑剂、抗粘剂）应进入规格或工艺附录。',
      },
      {
        type: 'ul',
        items: [
          '明确机制：pH 依赖、时间依赖，还是组合。',
          '给出酸中/缓冲液中的释放限度。',
          '询问包衣增重范围是否进合同。',
          '样品曲线合格后冻结材料与增重，再放大。',
        ],
      },
      {
        type: 'p',
        text: '若「微丸包衣材料的选择」与在研配方相关，把用途、收货地、目标规格和样品评价方法写进询盘即可。新维禾按约定范围回复，不把技术名词写成健康功效承诺。指标以书面报价和批次 COA 为准。',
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
    imageAlt: '微丸填充装量均匀度',
    inquiryProduct: '脂质体与微丸',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "缓释微丸", href: "/products/liposome-pellet/" },
      { title: "脂质体与微丸", href: "/products/liposome-pellet/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "微丸灌装胶囊时，装量差异和内容物均匀度受粒径、流动性和设备参数影响。控制项要在灌装验证里设定，包括装量范围、外观粘连和含量均匀。目录中的缓释微丸平台按活性物定制粒径和释放曲线。",
      },
      {
        type: 'h2',
        text: "灌装验证里的控制项",
      },
      {
        type: 'table',
        caption: "微丸装量与均匀度",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["粒径","与流动性一起记录","粒度数据"],
          ["装量","验证时的范围","灌装记录"],
          ["均匀","含量在囊与囊之间","均匀度数据"],
          ["粘连","影响流动时先处理","过筛记录"],
        ],
      },
      {
        type: 'p',
        text: "释放曲线合格不自动等于装量合格，两项都写入验证。更换微丸批次或囊壳时，按变更重新确认装量。本文不给通用的装量百分比。活性物不同，验证方案分开。囊壳变更单和装量重新确认放在同一页。未确认的囊壳不投入批量灌装。灌装验证记录写明微丸批号和囊壳批号。任一批号变更，装量和均匀度重新确认。确认前的胶囊标为试验品，不混入放行批。试验品胶囊单独装箱并标明不放行。放行批的装箱单只出现已确认的微丸批号和囊壳批号。试验品不得改贴放行标签。若已误贴，按偏差记录并保持试验品状态。",
      },
      {
        type: 'p',
        text: "来料放行看微丸规格，灌装放行看验证记录。两套记录用同一微丸批号相连。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-verify-metrics.svg",
        alt: "微丸填充装量均匀度",
        caption: "微丸灌装同时控制粒径、装量、含量均匀和粘连。",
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
    imageAlt: '肠溶微丸保护胃酸敏感成分',
    inquiryProduct: '脂质体与微丸',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "缓释微丸", href: "/products/liposome-pellet/" },
      { title: "脂质体与微丸", href: "/products/liposome-pellet/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "肠溶包衣用于减少在胃液条件下的释放。是否采用，要看活性物对胃酸是否敏感，以及合同里有没有可复核的溶出数据。目录平台可以做肠溶包衣，曲线按活性物定制，本文不列通用时间点百分比。",
      },
      {
        type: 'h2',
        text: "胃酸敏感与溶出数据",
      },
      {
        type: 'table',
        caption: "肠溶保护",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["敏感性","写明活性物和风险","选型说明"],
          ["介质","胃液条件与肠液条件","方法"],
          ["数据","取样点写入合同","溶出原始记录"],
          ["变更","衣膜调整后重测","新版本"],
        ],
      },
      {
        type: 'p',
        text: "没有溶出方法的「肠溶」字样，不能作为放行依据。速释即可满足时，评估速释包衣或粉末。溶出数据用于剂型设计，不写成人体功效。方法编号印在溶出图谱角上。图谱没有方法编号时，不作为放行附件。溶出图谱、方法编号和介质名称缺一不可。缺介质名称的图谱退回实验室补注。衣膜配方调整后的第一批，整批按新图谱放行。新图谱替换旧图谱时，旧图谱标记停用日期。放行只认带有方法编号和介质名称的最新图谱。停用图谱移出放行文件夹。文件夹里只保留带方法编号和介质名称的最新图谱。旧图谱不订进放行包。",
      },
      {
        type: 'p',
        text: "规格同时写包衣类型、介质和方法。大货溶出与冻结方法一致后再放行。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-verify-layers.svg",
        alt: "肠溶微丸保护胃酸敏感成分",
        caption: "肠溶微丸用约定介质下的溶出数据说明胃酸保护。",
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
    imageAlt: '年终原料选品方向',
    inquiryProduct: '植物提取物',
    inquiryIntent: '索取报价',
    related: [
      { title: "白藜芦醇", href: "/products/resveratrol-powder/" },
      { title: "姜黄素", href: "/products/curcumin-powder/" },
      { title: "脂质体维生素C", href: "/products/liposomal-vitamin-c/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "年终选品先看规格能不能在下一次复购时原样执行。优先锁定的是目录里已经有检测方法的标准化提取物，以及稳定性或水分散成为瓶颈时的脂质体规格。新名词等方法写得出来再进入清单。",
      },
      {
        type: 'h2',
        text: "一、可以优先写进下一年采购单的方向",
      },
      {
        type: 'table',
        caption: "选品时按规格成熟度分组",
        headers: ["方向","目录例子","锁定的一句"],
        rows: [
          ["HPLC 标志成分","白藜芦醇、芹菜素、绿原酸、迷迭香酸","成分、HPLC、目标含量"],
          ["方法必须写明的混合物","水飞蓟素、葡萄籽 OPC、姜黄素类","紫外或 HPLC，加和规则"],
          ["多糖","灵芝、蛹虫草、云芝","紫外法或约定的葡聚糖"],
          ["需要载体的规格","脂质体维生素 C、脂质体谷胱甘肽、脂质体姜黄素","成品含量、包封率是否进合同"],
        ],
        note: "分组用于安排询盘，不是销量排名。指标以书面报价和 COA 为准。",
      },
      {
        type: 'p',
        text: "清单分成两列：已有检测方法的标准化提取物，以及稳定或分散成为瓶颈时的脂质体规格。方法还写不出来的新名称，先放在待定列，不进入锁定采购。",
      },
      {
        type: 'p',
        text: "待定列的名称每月复查一次。方法写入规格后，才从待定列移到锁定列。锁定列的料号与目录链接保持一致，避免采购到一个没有检测口径的名字。待定列不进入年度订单。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-capability-steps.svg",
        alt: "年终原料选品方向",
        caption: "年终清单按能否复验来排。脂质体和提取物分成两行规格。",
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
    imageAlt: 'B2B询盘清单',
    inquiryProduct: '植物提取物',
    inquiryIntent: '索取报价',
    related: [
      { title: "植物提取物", href: "/products/botanical-extract/" },
      { title: "在线询盘", href: "/contact/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "2026 年的植提和营养原料询盘，回复质量取决于邮件里有没有这些字段：产品名、植物种名和部位、标志成分、检测方法、目标含量、载体、成品形态、目的市场、数量和需要的文件。缺了方法，百分比无法报价；缺了市场，文件清单无法确定。",
      },
      {
        type: 'h2',
        text: "一、一封询盘里的字段",
      },
      {
        type: 'ul',
        items: [
          "产品名、拉丁学名、部位。",
          "标志成分、HPLC 或紫外法、目标含量、是否按干燥品计。",
          "有无载体，载体名称。",
          "成品是胶囊、片剂、固体饮料还是化妆品。",
          "收货国家和用途，以及要 COA、TDS、SDS 中的哪些。",
          "数量级和是否先要样品。",
        ],
      },
      {
        type: 'p',
        text: "邮件按字段逐行填写。方法或目的市场为空时，先回复缺项，不直接给百分比报价。",
      },
      {
        type: 'table',
        caption: "询盘字段",
        headers: ["字段","写什么","缺了会怎样"],
        rows: [
          ["产品与植物","品名、种名、部位","无法对应目录规格"],
          ["含量","标志成分、方法、目标值","百分比无法报价"],
          ["用途","载体、成品形态、目的市场","文件清单无法确定"],
          ["需求","数量和所需文件","回复缺少样品或COA安排"],
        ],
      },
      {
        type: 'p',
        text: "缺项回复列出具体空着的字段名。客户补齐后，按同一封线程继续报价，不另起一份没有字段的简介。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-us-questions.svg",
        alt: "B2B询盘清单",
        caption: "字段写全，报价才能对上方法和文件。样品与大货使用同一份规格。",
      },
      {
        type: 'p',
        text: "新维禾按这些字段回复。网站询盘表单的意向请选择索取报价、申请样品、定制规格 / OEM、技术资料 / COA 或商务合作。",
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
    imageAlt: '供应商筛选不可妥协项',
    inquiryProduct: '植物提取物',
    inquiryIntent: '商务合作',
    related: [
      { title: "联系新维禾", href: "/contact/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "筛选原料供应商时，规格是否真实、文件是否与批号对应、变更是否通知，这三项需要长期保持。价格可以在报价单上谈判。检测方法和规格版本不因为价格谈判而改写。交期以报价单记载的为准。",
      },
      {
        type: 'h2',
        text: "三项不宜让步的能力",
      },
      {
        type: 'table',
        caption: "供应商筛选",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["规格","方法、含量、来源可复核","COA对照"],
          ["文件","批号、版本、品名一致","文件包"],
          ["变更","有书面通知","变更单"],
          ["价格与交期","以报价单为准","订单"],
        ],
      },
      {
        type: 'p',
        text: "ISO 9001、ISO 22000等资质说明体系范围，每一批仍看COA。样品合格而文件版本混乱时，先整理文件再下单。审厂或远程抽批能走通一个批号，这三项才算成立。三行里有一行不成立时，价格优势不进入授标结论。整改完成后再评一次。授标结论页先写规格、文件和变更三行，价格写在页尾。三行有缺口时，结论为暂缓。整改证据附在同一页后面再重新评分。重新评分仍使用原来的三行。新增的整改证据写在对应行下面，不另起一套无法对照的表格。评分日期写在页眉，便于和上次比较。",
      },
      {
        type: 'p',
        text: "评估表按规格、文件、变更三行打分。价格行单独填写，不替代前三行。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-capability-steps.svg",
        alt: "供应商筛选不可妥协项",
        caption: "供应商筛选把可复核规格、文件一致和变更通知放在价格谈判之前。",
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
    imageAlt: '样品与大货差异原因',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "产品目录", href: "/products/" },
      { title: "在线询盘", href: "/contact/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "样品合格而大货不符合预期，多数是因为中间改过规格却没有重新确认。含量方法、载体、水分、植物来源或储存条件任一变化，都会让大货离开样品所代表的那一批。",
      },
      {
        type: 'h2',
        text: "一、规格冻结和变更控制",
      },
      {
        type: 'table',
        caption: "样品与大货之间要守住的项",
        headers: ["变化","对大货的影响","控制"],
        rows: [
          ["含量方法从紫外改为 HPLC","百分比不可比","改方法后重新打样"],
          ["增加或更换载体","同等重量里的标志成分下降","载体和比例写入冻结规格"],
          ["更换原料来源","杂质谱和颜色变化","新来源单独确认"],
          ["水分或储存偏离","结块、含量以干燥品计时结果漂移","包装和储存按 TDS"],
        ],
        note: "大货放行只对照已冻结的版本。变更未确认前，不按旧样品的结论收货。",
      },
      {
        type: 'p',
        text: "变更控制单记录含量方法、载体、水分、植物来源或储存条件中哪一项变了。没有变更单的大货，不沿用样品合格的结论。重新确认后的版本号写上大货COA。",
      },
      {
        type: 'p',
        text: "变更单的版本号同时打印在大货COA和装箱单上。三处版本号不同时，仓库暂停收货。样品合格单单独存放，不订在大货放行包的首页，避免被误当成大货结论。首页只放大货COA和变更单。",
      },
      {
        type: 'p',
        text: "样品单和变更单的版本号不同，以变更单为准安排大货。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-misread.svg",
        alt: "样品与大货差异原因",
        caption: "样品结论只覆盖被冻结的那一版规格。变更走重新确认。",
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
    imageAlt: '多语言文件版本控制',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "产品目录", href: "/products/" },
      { title: "在线询盘", href: "/contact/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "出口文件可以有中文和英文。品名、CAS、含量条款和版本号在两种语言里要指向同一个对象。翻译完成后还要做一次字段核对，否则英文 COA 上的含量口径会和中文规格书不是一回事。",
      },
      {
        type: 'h2',
        text: "一、跨语言必须一致的字段",
      },
      {
        type: 'table',
        caption: "多语言文件的核对项",
        headers: ["字段","主文本","译文"],
        rows: [
          ["品名","与合同一致的名称","同一产品，不另起商品名"],
          ["含量","方法、单位、目标或结果","不改成另一种检测方法的说法"],
          ["版本","版本号和日期","译文标注同一版本"],
          ["CAS 或组成","有单一 CAS 的写上，混合物标明不是单一成分","数字和范围与主文本一致"],
        ],
        note: "以合同约定的语言版本为主文本。其他语言是译文，冲突时以主文本和版本号为准。",
      },
      {
        type: 'p',
        text: "中英文文件做一次字段核对，核对表包含品名、CAS、含量条款和版本号。核对人签字后才发出英文版。翻译稿未签字时，只发送中文现行版，并在邮件里说明。",
      },
      {
        type: 'p',
        text: "核对表保存中英文各一行对照。CAS和含量条款逐字核对。未签字的英文稿文件名加上草稿，不放进客户门户。中文现行版是没有英文核对件时的唯一发送版本。门户目录与核对表同时更新。",
      },
      {
        type: 'p',
        text: "英文草稿不放进随货包，随货包只放已签字的语言版本。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-us-questions.svg",
        alt: "多语言文件版本控制",
        caption: "先定主文本和版本号。译文只跟随这一版，不单独改含量定义。",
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
    imageAlt: '从询盘到首单路径',
    inquiryProduct: '植物提取物',
    inquiryIntent: '商务合作',
    related: [
      { title: "联系新维禾", href: "/contact/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "合作可以从一封写全字段的询盘开始，然后规格澄清、样品评估、规格冻结、订单和该批COA放行。联系表单的事项请选：索取报价、申请样品、定制规格 / OEM、技术资料 / COA、商务合作。产品名称在表单里自由填写。",
      },
      {
        type: 'h2',
        text: "从询盘到首单的路径",
      },
      {
        type: 'table',
        caption: "开始合作的步骤",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["询盘","品名、含量、方法、市场、数量","邮件或表单"],
          ["样品","选「申请样品」","样品批号"],
          ["定制","选「定制规格 / OEM」","新版本"],
          ["放行","大货COA对冻结版本","订单批号"],
        ],
      },
      {
        type: 'p',
        text: "技术问题选「技术资料 / COA」，商务对接选「商务合作」，要价格选「索取报价」。事项选错时补充说明即可，指标仍以书面规格为准。本文不承诺回复天数，节点日期以项目邮件为准。办公地址在西安市雁塔区万科汇智中心1204室。表单里的产品名称尽量写全称和目标含量。全称和冻结版本一致，样品才不会寄错规格。表单事项和邮件主题使用同一个目的，例如都写申请样品。样品批号、冻结版本和订单行并排保存在项目夹，下一封邮件引用这三个编号。三个编号写在邮件末尾，便于检索。",
      },
      {
        type: 'p',
        text: "第一封沟通写清目的和规格字段。下一步只推进已经冻结的那一版，避免样品和大货各说各的指标。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-capability-steps.svg",
        alt: "从询盘到首单路径",
        caption: "合作路径按询盘、样品、规格冻结、订单和批次COA推进。",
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
    imageAlt: '脂质体与中式滋补原料升级边界',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '商务合作',
    related: [
      { title: "脂质体姜黄素", href: "/products/liposomal-curcumin/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "中式滋补原料若要讨论脂质体，先确认目录里有没有对应规格、标志成分如何检测、销售市场是否接受该原料身份。脂质体姜黄素在目录中可以按该料号询盘。没有对应规格的原料，先完成身份和规格，再评估是否做载体。",
      },
      {
        type: 'h2',
        text: "先有规格再谈载体",
      },
      {
        type: 'table',
        caption: "滋补原料与脂质体",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["原料身份","品名、来源、目的市场","法规确认由品牌完成"],
          ["已列规格","如脂质体姜黄素","该料号COA"],
          ["未列原料","先定含量方法","规格草稿"],
          ["载体","痛点匹配后再定制","「定制规格 / OEM」"],
        ],
      },
      {
        type: 'p',
        text: "滋补定位不替代含量检测。姜黄素脂质体与姜黄素色素或提取物规格不同，询盘写全称。本文不写功效承诺。项目沟通走「商务合作」，技术指标走「技术资料 / COA」。第一封邮件附上目标市场和目录料号。没有料号的原料先走规格草稿，草稿确认后再谈磷脂载体。功效文案不放进原料规格书。商务和技术资料分两个表单事项提交。规格草稿未确认前，不安排磷脂投料。草稿确认邮件作为定制项目的起点。功效句子留在品牌文案，不回传到原料规格。",
      },
      {
        type: 'p',
        text: "把原料名称、目标市场和是否已有目录料号写在第一封邮件。后续再讨论包封率是否进入合同。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-liposome-logic.svg",
        alt: "脂质体与中式滋补原料升级边界",
        caption: "中式滋补原料先对齐身份和目录规格，再评估脂质体形态。",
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
    imageAlt: 'NMN脂质体交付关键',
    inquiryProduct: '脂质体 NAD+',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "脂质体 NAD+", href: "/products/liposomal-nad/" },
      { title: "脂质体与微丸", href: "/products/liposome-pellet/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "NMN的关注度不改变交付物。目录可询的脂质体规格是NAD+，常见含量50%与70%，参考粒径≤300 nm，不给出吸收率。若询盘写的是NMN，先由品牌确认目的市场身份；包埋工艺不替代这项确认。",
      },
      {
        type: 'h2',
        text: "身份、稳定和规格",
      },
      {
        type: 'table',
        caption: "NMN与脂质体NAD+",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["NMN","单列成分名和市场","品牌的身份确认"],
          ["脂质体NAD+","50%或70%，粒径按合同","该规格COA"],
          ["稳定性","避光、防潮写入规格","留样"],
          ["包封率","写入才放行并注明方法","原始记录"],
        ],
      },
      {
        type: 'p',
        text: "两份名称分两个料号。工艺参数留在工艺文件，客户看到的是冻结后的含量和储存条件。热度期间的宣传用语不进入COA。技术资料按实际询价的成分出具。身份确认邮件保存在项目夹。没有这封邮件时，不把NMN写入NAD+的订单行。项目夹同时保存身份确认和NAD+规格页。两页名称不一致时，订单暂停。储存条件按最终下单的那个料号执行，不混用两套避光要求。避光和防潮按实际料号的标签执行。仓库发现名称混用时，整托盘暂停，等项目夹里的两页对齐。",
      },
      {
        type: 'p',
        text: "邮件第一行写NAD+或NMN。写错名称的询盘先更正，再讨论是否做脂质体形态。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-nmn-policy.svg",
        alt: "NMN脂质体交付关键",
        caption: "NMN项目先确认市场身份，脂质体NAD+按目录的50%或70%规格交付。",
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
    imageAlt: '从含量到递送技术的采购转向',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '商务合作',
    related: [
      { title: "脂质体与微丸", href: "/products/liposome-pellet/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "含量仍然是放行的核心。品牌同时关注递送，是因为固体饮料和胶囊里会先出现沉淀、吸潮或释放位置问题。脂质体和微丸是对这些问题的工艺选项，目录里两类都有对应规格。",
      },
      {
        type: 'h2',
        text: "含量和剂型问题并列",
      },
      {
        type: 'table',
        caption: "递送技术与含量",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["含量","方法和限度","COA"],
          ["分散或吸潮","需要时评估脂质体粉末","冲调记录"],
          ["释放位置","需要时评估微丸包衣","溶出方法"],
          ["宣传","技术名称与规格一致","标签"],
        ],
      },
      {
        type: 'p',
        text: "没有对应痛点时，保持原粉末规格，减少不必要的放行项目。有痛点时，把痛点写进询盘，再选择脂质体或微丸。含量检测不因使用了载体而取消。标签上的技术词与规格中的脂质体或微丸一致。没有相应规格时，标签不使用该技术词。询盘模板增加一栏「要解决的剂型问题」。这一栏为空时，报价保持原粉末规格。栏内写了沉淀、吸潮或释放位置，才打开脂质体或微丸料号。报价单若推荐了脂质体或微丸，在备注里抄上客户填写的剂型问题。备注为空的推荐不发出。客户改写剂型问题后，报价备注同步修改。",
      },
      {
        type: 'p',
        text: "商务讨论可以从剂型问题开始，技术指标仍回到书面规格。两条线都留在项目邮件里。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-watershed.svg",
        alt: "从含量到递送技术的采购转向",
        caption: "递送技术用来回应分散、吸潮或释放位置，含量检测保持不变。",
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
    imageAlt: '定制脂质体交付清单',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '商务合作',
    related: [
      { title: "脂质体与微丸", href: "/products/liposome-pellet/" },
      { title: "联系新维禾", href: "/contact/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "定制脂质体不是只改商品名。交付清单包括目标活性物、含量、包封率是否进入合同及方法、粒径与分布、水分、微生物、包装储存、样品评价、COA/TDS/SDS和放行版本号。定制事项走「定制规格 / OEM」。",
      },
      {
        type: 'h2',
        text: "定制交付清单",
      },
      {
        type: 'table',
        caption: "定制脂质体清单",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["活性物","名称和目标含量","规格草稿"],
          ["表征","包封率、粒径、分布是否放行","方法"],
          ["卫生与包装","微生物、水分、避光防潮","包材"],
          ["文件","COA、TDS、SDS同一版本","版号"],
        ],
      },
      {
        type: 'p',
        text: "样品按草稿检测，评价通过后冻结版本，大货引用该版号。清单中未勾选的项目留在研发。已有目录料号时优先沿用该料号，避免为同一活性物平行维护两套限度。清单版本号打印在样品检测单角上。大货COA引用同一版本号，方便仓库核对。样品检测单、规格版本和包材清单三处版本号相同才发大货。有一处不同，生产计划暂停，等客户确认以哪一版为准后再排产。客户确认版本的邮件存档。没有确认邮件的排产指令退回计划员，不凭口头版号生产。",
      },
      {
        type: 'p',
        text: "把清单作为询盘附件发来。缺行的项目在报价前补齐，避免样品发出后才增加放行项。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-capability-steps.svg",
        alt: "定制脂质体交付清单",
        caption: "定制脂质体按活性物、表征、包装和文件版本整单交付。",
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
    imageAlt: '脂质体批次稳定与追溯',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '商务合作',
    related: [
      { title: "脂质体与微丸", href: "/products/liposome-pellet/" },
      { title: "联系新维禾", href: "/contact/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "脂质体批次稳定，靠工艺窗口和放行标准；可追溯，靠批号把投料、包埋或干燥、检验、包装连起来。审计要看到两者同时成立。ISO资质说明体系，不代替某一批的链条。",
      },
      {
        type: 'h2',
        text: "审计时抽一个成品批",
      },
      {
        type: 'table',
        caption: "脂质体批次追溯",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["投料","活性物批、磷脂批","投料记录"],
          ["工艺","窗口内的关键参数","批记录"],
          ["检验","含量和已约定的包封率","COA"],
          ["包装","成品批号","外箱"],
        ],
      },
      {
        type: 'p',
        text: "抽批时从COA回到投料。包封率若不是放行项，在记录里标明未作为放行。变更磷脂来源或干燥参数后，使用新的确认记录，旧批数据不覆盖新批。留样标签的批号与COA不一致时，先停止该批展示，核对后再恢复审计样本。投料记录要能看到活性物批号和磷脂批号。缺任何一个批号，该成品批不进入审计样本。补记完成后重新走一遍从COA到投料的路径。磷脂批号和活性物批号都抄在COA附页。附页缺失时，该批不作为可追溯样本，也不对外展示。补页后重新核对两个批号是否抄写正确。第二人签字后，该批才可以对外展示。",
      },
      {
        type: 'p',
        text: "审计前可以提供一份脱敏批档案。现场再核对留样标签与批号是否一致。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-capability-steps.svg",
        alt: "脂质体批次稳定与追溯",
        caption: "脂质体审计同时看工艺窗口和从投料到COA的批号链。",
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
    imageAlt: '镁原料选型',
    inquiryProduct: '食品添加剂',
    inquiryIntent: '索取报价',
    related: [
      { title: "甘氨酸镁粉", href: "/products/glycine-magnesium-acid-powder/" },
      { title: "L-苏糖酸镁粉", href: "/products/magnesium-l-threonate-powder/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "甘氨酸镁、双甘氨酸镁和L-苏糖酸镁是不同盐型，口感、吸潮和标签名称都要分开。元素镁含量以各规格COA为准，本文不给通用换算百分比。目录另有脂质体镁，参考镁含量约70%，盐型可沟通，且不给出生物利用度倍数。",
      },
      {
        type: 'h2',
        text: "盐型写全称",
      },
      {
        type: 'table',
        caption: "镁原料选择",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["甘氨酸镁","全称与COA一致","甘氨酸镁粉"],
          ["双甘氨酸镁","不与甘氨酸镁合并料号","双甘氨酸镁粉"],
          ["L-苏糖酸镁","盐型单独书写","苏糖酸镁粉"],
          ["脂质体镁","约70%为目录参考","该规格COA"],
        ],
      },
      {
        type: 'p',
        text: "选择时同时看剂型、吸潮和标签篇幅。名称相近的两种甘氨酸盐，在订单上写英文名或目录料号。吸潮严重的盐型要写包装。生物利用度不写入原料放行。英文名和中文全称同时出现在报价行。只写「镁」的询盘退回补充盐型。仓库货位按盐型全称区分。甘氨酸镁和双甘氨酸镁相邻存放时，拣货单必须印全称。只写镁盐的拣货单退回重打，避免装错桶。装错风险高的相邻货位，拣货时双人复核全称。复核记录随出库单保存，方便客户抽查。",
      },
      {
        type: 'p',
        text: "询价一行只放一种盐型。需要对比时，要两份报价和两份COA样张，不要合并成一个百分比。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-verify-metrics.svg",
        alt: "镁原料选型",
        caption: "甘氨酸镁、双甘氨酸镁和苏糖酸镁按全称和各自COA选择。",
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
    imageAlt: '维生素矿物质复配相容性',
    inquiryProduct: '食品添加剂',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "脂质体铁", href: "/products/liposome-pellet/" },
      { title: "脂质体维生素C", href: "/products/liposomal-vitamin-c/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "维生素和矿物质复配时，按顺序做试验：先记录单料的水分和色泽，再做两两混合，最后才上全配方。一次把所有原料混在一起，不容易看出是哪一组先变色或结块。",
      },
      {
        type: 'h2',
        text: "复配试验的顺序",
      },
      {
        type: 'table',
        caption: "维生素与矿物质相容",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["单料","水分、色泽、气味","单料记录"],
          ["两两","抗坏血酸与铁、铜等","色泽与含量"],
          ["全配方","在两两之后进行","加速外观"],
          ["包装","阻湿和避光","成品包装"],
        ],
      },
      {
        type: 'p',
        text: "脂溶性维生素与矿物粉同袋时，增加分散观察。人体吸收不写入原料COA。限度和添加量按目的地法规与配方试验，本文不列剂量。预混若分成维生素部分和矿物部分，在工艺单上写清。两两试验中先变色的组合，在全配方里调整投料顺序后再记录一次。三页试验记录的日期连续可查。全配方若改变了投料顺序，在第三页注明，并重新观察色泽。没有第三页的配方不冻结。冻结规格时附上三页试验的日期。缺少变色观察的全配方，退回研发补做后再谈放行。补做记录使用原配方编号，页码接在第三页之后，日期连续可查。",
      },
      {
        type: 'p',
        text: "试验记录按单料、两两、全配方三页归档。放行看的是冻结后的全配方规格和各原料COA。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-verify-metrics.svg",
        alt: "维生素矿物质复配相容性",
        caption: "维生素与矿物质先做单料和两两试验，再进入全配方。",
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
    imageAlt: '天然与合成色素选择平衡',
    inquiryProduct: '食品添加剂',
    inquiryIntent: '索取报价',
    related: [
      { title: "甜菜根红", href: "/products/food-additive/" },
      { title: "姜黄素", href: "/products/curcumin-powder/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "天然色素和合成色素在稳定性、成本和标签用语上不同。目录中的甜菜红、姜黄素、栀子黄、叶绿铜钠和叶黄素属于可询的天然色泽规格。按产品的pH、受热和是否需要特定色价来选，并把方法写进合同。",
      },
      {
        type: 'h2',
        text: "按工艺窗口选色素",
      },
      {
        type: 'table',
        caption: "天然色素选型",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["天然规格","写来源和色价方法","COA"],
          ["工艺","pH、热、光照","小试"],
          ["标签","名称与规格一致","配料草稿"],
          ["合成色素","若品牌使用，按当地法规另核","不与天然规格混批"],
        ],
      },
      {
        type: 'p',
        text: "合成色素的具体色号不在本文编造。品牌若比较两类色素，用同一饮料基底做色泽和成本两列。成本数字以报价单为准。色价方法不同的数字不横向比较。同一基底的两列结果和报价一起交给品牌。选定后只保留一种规格的色价方法。选定的色价方法写进订单备注。另一类色素的小试照片归档备查，但不进入现行规格。后续复购只寄现行方法的COA。现行规格的COA方法栏与订单备注一致。不一致的报告退回重开，不在邮件里口头解释成同一种方法。重开的报告注明原报告作废。",
      },
      {
        type: 'p',
        text: "询价写明饮料pH、杀菌方式和目标颜色。样品在这组条件下比较后再冻结规格。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-cagr.svg",
        alt: "天然与合成色素选择平衡",
        caption: "色素选型对照工艺窗口、色价方法和标签名称。",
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
    imageAlt: '甜味剂复配平衡',
    inquiryProduct: '食品添加剂',
    inquiryIntent: '索取报价',
    related: [
      { title: "甜叶菊提取物", href: "/products/stevia-extract/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "甜味剂复配用来平衡甜感、后味和成本。甜叶菊提取物在目录中按COA报价，后苦需要在目标基质里用样品试。复配比例由配方试验确定，本文不给固定配方。添加量先核对目的国法规。",
      },
      {
        type: 'h2',
        text: "甜度、后味、成本分开记",
      },
      {
        type: 'table',
        caption: "甜味剂复配",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["甜叶菊","规格以COA为准","样品"],
          ["后味","在目标饮料或蛋白饮中试","感官表"],
          ["成本","以报价单为准","配方成本表"],
          ["法规","目的国限量先核对","合规记录"],
        ],
      },
      {
        type: 'p',
        text: "高蛋白或高果粉体系会改变后苦，感官不要只在水里做。比例一旦调整，重新记录甜度和后味。多种甜味剂的名称在配料表中分别列出。水中的甜度只作初筛。目标饮料的后味分数才写入规格附件。后味分数使用目标饮料的配方骨架。骨架中的蛋白或果粉变更后，后味重做。法规核对表的食品类别与标签类别保持一致。食品类别写在法规核对表的第一行。类别与标签不符时，配料表先改，再讨论甜度和后味分数。类别未改完时，样品意见只作参考，并在记录上注明未完成法规核对。",
      },
      {
        type: 'p',
        text: "询盘附上基质类型和可接受的后味描述。供应商按这个基质寄样，并附该基质下的后味记录。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-verify-metrics.svg",
        alt: "甜味剂复配平衡",
        caption: "甜味剂复配在目标基质里记录甜度、后味，并先核对法规限量。",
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
    imageAlt: '食品级叶黄素选型',
    inquiryProduct: '食品添加剂',
    inquiryIntent: '索取报价',
    related: [
      { title: "叶黄素（万寿菊）", href: "/products/lutein-powder/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "目录中的食品级叶黄素来自万寿菊，具体含量以批次COA为准。询盘写清含量目标、是粉末还是其他形态，以及成品是否见光、受热。光和热会改变色泽，储存条件写进规格。",
      },
      {
        type: 'h2',
        text: "含量、形态和稳定性",
      },
      {
        type: 'table',
        caption: "食品级叶黄素",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["来源","万寿菊","品名"],
          ["含量","以COA为准","检测方法"],
          ["形态","粉末或其他约定形态","标签"],
          ["储存","避光、防潮","留样色泽"],
        ],
      },
      {
        type: 'p',
        text: "油悬液和粉末的分散方式不同，剂型试验按选定形态做。本文不编造毫克含量。与其他色素复配时，单独记录叶黄素的色泽贡献。报价行写明食品用途。见光留样若变色，把包装改为避光并复测含量。复测前的批次单独标识。含量方法、形态和避光包装写在报价的三列里。三列缺一不排产。见光变色的留样单独编号，复测结果附在原批后面。报价三列打印在同一页。见光留样的编号规则与含量复测报告一致，审核时可以一次找齐。三列缺内容的报价退回业务补全后再发给客户。未补全的版本不进入邮箱。草稿文件名标明不作发送。",
      },
      {
        type: 'p',
        text: "订单使用「叶黄素（万寿菊）」这一类全称。形态和含量目标与COA一致后再生产。",
      },
      {
        type: 'figure',
        src: "/images/news/news-extract-formulation.jpg",
        alt: "食品级叶黄素选型",
        caption: "食品级叶黄素按万寿菊来源、含量、形态和避光储存询价。",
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
    imageAlt: '谷胱甘肽与Q10采购质量指标',
    inquiryProduct: '食品添加剂',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "谷胱甘肽粉", href: "/products/glutathione-powder/" },
      { title: "CoQ10粉", href: "/products/coq10-powder/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "谷胱甘肽粉和辅酶Q10粉的放行看含量方法、储存条件和文件是否与规格同一版本。两条都在目录中按批次COA报价。价格明显偏离同规格时，先核对含量、形态和文件，再比较单价。",
      },
      {
        type: 'h2',
        text: "高价值粉末的核对项",
      },
      {
        type: 'table',
        caption: "谷胱甘肽粉与辅酶Q10粉",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["含量","方法写入合同","COA"],
          ["形态","粉末料号与脂质体料号分开","品名"],
          ["储存","避光、防潮、密封","标签"],
          ["文件","COA、TDS版本一致","版号"],
        ],
      },
      {
        type: 'p',
        text: "脂质体谷胱甘肽的标准含量50%、可提供70%及以上；脂质体辅酶Q10含量50%–80%。这些是脂质体规格，不能用来解释普通粉末的百分比。还原型或其他杂质项目，只有写入合同才检测。单价对比表必须先列含量和料号。料号不同的价格不放在同一行。比价表的每一行都有料号、含量方法和单价。脂质体规格和粉末规格分行。文件版本不同的两份报价，先统一版本再比价格。版本未统一前，比价表只作草稿。草稿不发给采购决策，避免用错含量口径比较单价。正式表发出前由质量再看一眼方法栏。",
      },
      {
        type: 'p',
        text: "采购档案按料号分开。低价报价先完成方法和文件核对，再进入样品。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-verify-metrics.svg",
        alt: "谷胱甘肽与Q10采购质量指标",
        caption: "谷胱甘肽粉和辅酶Q10粉按含量方法、储存和文件版本验收。",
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
    imageAlt: '食品添加剂出口法规与文件',
    inquiryProduct: '食品添加剂',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "食品添加剂", href: "/products/food-additive/" },
      { title: "联系新维禾", href: "/contact/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "食品添加剂出口要按目的国准备名称、使用范围、最大使用量和标签上的功能类别。一份COA不能代替进口商的合规判断。中国GB 2760是国内使用标准的常见参照，出口项目另附目的国要求。",
      },
      {
        type: 'h2',
        text: "名称、限度和标签",
      },
      {
        type: 'table',
        caption: "添加剂出口文件",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["名称","INS或当地名称","标签"],
          ["限度","食品类别和最大使用量","法规核对表"],
          ["国内参照","GB 2760","不替代目的国"],
          ["技术文件","COA、TDS、SDS按版本","文件包"],
        ],
      },
      {
        type: 'p',
        text: "功能类别写错时，即使含量合格，标签仍可能不被接受。规格书使用与标签一致的名称。本文不列各国添加剂表的具体数字，数字以客户提供的目的国清单和合同为准。功能类别的翻译与当地法规用语核对后再印刷。印刷稿和规格书一起归档。标签印刷稿、INS或当地名称、食品类别放在同一审批页。审批页未签字前不印刷。目的国清单更新时，审批页升版。升版后的审批页替换印刷厂手中的旧稿。旧稿盖作废章，防止功能类别用了过期译法。作废稿不留在可印刷的文件夹。",
      },
      {
        type: 'p',
        text: "询盘写目的国、食品类别和需要的文件。技术资料按这个范围准备，不寄一份万能包。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-us-questions.svg",
        alt: "食品添加剂出口法规与文件",
        caption: "添加剂出口文件按目的国的名称、限度和标签类别准备。",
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
    imageAlt: '脂质体维生素D3开发思路',
    inquiryProduct: '脂质体与微丸',
    inquiryIntent: '索取报价',
    related: [
      { title: "脂质体维生素D3", href: "/products/liposome-pellet/" },
      { title: "脂质体与微丸", href: "/products/liposome-pellet/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "维生素D3是脂溶性原料。目录中的脂质体维生素D3为粉末，含量和每克国际单位按合同沟通，检测为HPLC，可讨论在水中或油脂体系中的分散，用于胶囊和固体饮料。吸收率不在本规格的公开指标里。",
      },
      {
        type: 'h2',
        text: "D3询盘要写清的四项",
      },
      {
        type: 'table',
        caption: "脂质体维生素D3",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["含量","每克国际单位写入规格","HPLC结果"],
          ["分散","目标是水体系或油体系","分散小试"],
          ["剂型","胶囊或固体饮料","配方手感"],
          ["包封率","需要时写入并注明方法","方法记录"],
        ],
      },
      {
        type: 'p',
        text: "脂溶性原料在固体饮料里要先记录分散和均匀。名称中的脂质体不代替这项记录。报价前写明目标剂型和每份的国际单位。包封率只有进入合同才出现在COA。样品阶段的色泽和流动性单独记录。每份国际单位由含量和配方添加量一起计算，计算稿附在规格后面。油体系和水体系的分散照片分开保存。包封率未写入合同时，COA可以不列该栏。国际单位的计算稿由双方确认后存档。下一次复购直接引用该稿和冻结含量，避免重新口头换算。计算稿的版号写在订单备注里。",
      },
      {
        type: 'p',
        text: "询价一行写明含量、剂型和是否要求包封率。大货按冻结的国际单位放行。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-liposome-logic.svg",
        alt: "脂质体维生素D3开发思路",
        caption: "脂质体维生素D3按含量、分散体系和目标剂型报价。",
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
    imageAlt: '脂质体维生素B12开发考量',
    inquiryProduct: '脂质体与微丸',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "脂质体维生素B12", href: "/products/liposomal-vitamin-b12/" },
      { title: "脂质体与微丸", href: "/products/liposome-pellet/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "目录中的脂质体维生素B12为散装粉末，含量、粒径和包封率以批次COA为准。B12对光敏感时，避光包装和工艺暴露时间与是否脂质体化同等重要，需要写进储存和操作说明。",
      },
      {
        type: 'h2',
        text: "含量、包装和剂型",
      },
      {
        type: 'table',
        caption: "脂质体维生素B12",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["含量","按合同方法和单位","COA"],
          ["光照","避光包装与库位","留样色泽"],
          ["包封率","写入才放行，并注明方法","原始记录"],
          ["剂型","胶囊、片剂或固体饮料","小试记录"],
        ],
      },
      {
        type: 'p',
        text: "终端若是透明包装，增加光照条件下的含量留样。固体饮料还要看冲调后的色泽。本文不给出吸收率。规格冻结时把含量单位、包装避光和包封率是否检测写在同一页，大货沿用这一页。透明瓶项目增加见光留样的时间点。时间点未写入合同时，数据只放研发夹。含量单位在询盘、报价和COA三处保持一致，避免微克和毫克混用。见光留样的天数写在方案里。天数未到不出结论。含量单位在邮件标题里重复一次，减少附件里的单位被看错。见光方案未完成时，不把中间数据写成结论。",
      },
      {
        type: 'p',
        text: "技术资料请注明需要含量、粒径还是包封率。缺项的COA在放行前补齐。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-liposome-logic.svg",
        alt: "脂质体维生素B12开发考量",
        caption: "脂质体维生素B12的放行包含含量、避光包装和约定的包封率。",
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
    imageAlt: '脂质体叶酸与普通叶酸比较',
    inquiryProduct: '脂质体与微丸',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "脂质体叶酸", href: "/products/liposome-pellet/" },
      { title: "叶酸粉", href: "/products/folic-acid-powder/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "目录里同时有脂质体叶酸粉末和叶酸粉。两者都是叶酸规格，差别在形态：一条带磷脂载体，一条是叶酸粉末。含量、粒径和包封率请向脂质体规格索取COA；叶酸粉的指标以该粉的COA为准。",
      },
      {
        type: 'h2',
        text: "两种叶酸形态对照",
      },
      {
        type: 'table',
        caption: "脂质体叶酸与叶酸粉",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["脂质体叶酸","含量、粒径、包封率按COA","脂质体规格文件"],
          ["叶酸粉","含量与水分按该粉规格","叶酸粉COA"],
          ["稳定性","光、溶液pH写入应用试验","留样"],
          ["标签","品名与到货形态一致","配料表"],
        ],
      },
      {
        type: 'p',
        text: "是否采用脂质体形态，看固体饮料或胶囊里的稳定和分散需求。本文不比较人体吸收。溶液体系中的pH和见光时间在应用试验里记录。两种原料的批号在配方档案中分开，避免一个含量数字覆盖两种形态。孕产类配方的声称由品牌按市场审核，原料文件只提供含量和形态。两种料号的仓库货位分开。复购订单粘贴上次冻结的全称，减少只写叶酸造成的发错料。仓库发货单打印全称和料号。只写叶酸的发货单退回重开。两种形态的COA封面颜色或文件名可以不同，便于归档。发错料号的货不拆箱，整箱退回核对。",
      },
      {
        type: 'p',
        text: "询盘写全称。复购时引用选定的料号，不在订单里只写「叶酸」。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-verify-metrics.svg",
        alt: "脂质体叶酸与普通叶酸比较",
        caption: "脂质体叶酸与叶酸粉按形态、含量文件和标签全称区分。",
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
    imageAlt: '脂质体小檗碱递送讨论',
    inquiryProduct: '脂质体与微丸',
    inquiryIntent: '索取报价',
    related: [
      { title: "脂质体小檗碱", href: "/products/liposomal-berberine/" },
      { title: "盐酸小檗碱粉", href: "/products/berberine-hydrochloride-powder/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "小檗碱的水溶和配方分散常被拿来讨论递送形态。目录中的脂质体小檗碱为粉末，含量50%–80%可定制，页面不给出吸收率。盐酸小檗碱粉是另一条规格，品名不要互相替代。",
      },
      {
        type: 'h2',
        text: "两条小檗碱规格",
      },
      {
        type: 'table',
        caption: "脂质体小檗碱",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["脂质体小檗碱","含量按50%–80%沟通","该规格COA"],
          ["盐酸小檗碱粉","指标以该粉COA为准","独立料号"],
          ["包封率","需要时写入方法","检测记录"],
          ["应用","剂型和分散试验","小试"],
        ],
      },
      {
        type: 'p',
        text: "是否做成脂质体，取决于目标剂型里的分散和含量均匀是否成为瓶颈。报价按料号分行。吸收数据不进入COA。变更含量百分比时升级规格版本，并重新确认包封率是否仍为放行项。含量从50%调到80%时，标签、报价和检验限度一起改。盐酸盐粉末的溶解度试验不直接用于脂质体规格。两份样品的外观照片随料号保存。外观照片注明是脂质体粉末还是盐酸盐粉末。含量限度随所选百分比更新检验计划，旧限度随旧版本停用。停用日期写在版本记录上。",
      },
      {
        type: 'p',
        text: "询价写明要脂质体小檗碱还是盐酸小檗碱粉，以及目标含量。样品与大货使用同一料号。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-liposome-logic.svg",
        alt: "脂质体小檗碱递送讨论",
        caption: "脂质体小檗碱按50%–80%含量沟通，与盐酸小檗碱粉分料号报价。",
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
    imageAlt: '脂质体铁含量分散与体验',
    inquiryProduct: '脂质体与微丸',
    inquiryIntent: '索取报价',
    related: [
      { title: "脂质体铁", href: "/products/liposome-pellet/" },
      { title: "脂质体与微丸", href: "/products/liposome-pellet/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "铁强化经常要同时处理金属味、色泽和在粉体里的分散。目录中的脂质体铁多为浅黄色粉末，铁含量50%–65%可定制，页面不给出生物利用度倍数。选型时把铁含量、感官和剂型写在同一张询价单上。",
      },
      {
        type: 'h2',
        text: "铁含量与感官一起写",
      },
      {
        type: 'table',
        caption: "脂质体铁",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["铁含量","按50%–65%的目录范围沟通","COA铁含量"],
          ["感官","金属味和色泽","小试记录"],
          ["分散","固体饮料或胶囊","冲调或灌装记录"],
          ["生物利用度","不作为本页指标","不写入COA"],
        ],
      },
      {
        type: 'p',
        text: "与维生素C同配方时，记录色泽变化和抗坏血酸保留，预混顺序写入试验。铁含量的单位在规格里写清楚，避免把载体粉末的重量当成元素铁。包封率若需要，单独约定方法。元素铁和粉末重量在规格里各写一列。与维生素C预混的小试记录投料顺序。金属味评价使用固定的冲调浓度，方便下一批用同一浓度复核。冲调浓度写在感官表头。下一批用同一浓度复核金属味和色泽。铁含量列与粉末重量列同时出现在COA，避免只看总重。两列都合格才放行。",
      },
      {
        type: 'p',
        text: "报价行包含目标铁含量、剂型和是否要求感官评价。放行以该批铁含量和冻结规格为准。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-liposome-logic.svg",
        alt: "脂质体铁含量分散与体验",
        caption: "脂质体铁按铁含量、色泽和剂型一起询价，不写入生物利用度倍数。",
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
    imageAlt: '高包埋率对配方的含义',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "脂质体维生素C", href: "/products/liposomal-vitamin-c/" },
      { title: "脂质体与微丸", href: "/products/liposome-pellet/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "「90%以上」只有在合同写明测定方法、样品状态和计算方式时才能比较。目录里脂质体维生素C的公开包封率参考是≥85%，其他脂质体按各自规格。没有方法名称的90%，不能在品种之间横向比较，也不能换成人体吸收结论。",
      },
      {
        type: 'h2',
        text: "90%必须绑定方法",
      },
      {
        type: 'table',
        caption: "高包封率数字",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["方法","名称、游离与总含量如何测","方法编号"],
          ["对象","成品粉还是中间体","取样点"],
          ["规格","本品种的合同限度","COA"],
          ["吸收","不由包封率代替","不进入原料COA"],
        ],
      },
      {
        type: 'p',
        text: "配方开发可以把包封率当作工艺效率的一项记录，用于比较同一方法下的批次。换方法等于换规格。若目标是写成90%的放行限度，先确认该方法在成品粉上可以重复，再写入合同。实验室中间体的数字留在工艺记录。同一活性物若更换包封率方法，历史批次的百分比停止横向比较。新方法从变更批开始使用。合同限度、方法编号和取样点印在COA表头。表头三项缺一，该批包封率栏先空着并备注未按新方法检测。补测完成后再决定能否按90%的合同限度放行。未补测的批次保持隔离。",
      },
      {
        type: 'p',
        text: "看到90%时，先找方法名称和取样点。两项齐全，再决定是否写入放行。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-verify-metrics.svg",
        alt: "高包埋率对配方的含义",
        caption: "包封率90%要和方法、取样点写在一起，不单独作为功效结论。",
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
    imageAlt: '脂质体放大与粒径控制',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "脂质体维生素C", href: "/products/liposomal-vitamin-c/" },
      { title: "脂质体与微丸", href: "/products/liposome-pellet/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "实验室做出的粒径，是该设备、该批量下的结果。放大之后，剪切、混合和干燥的条件变化，粒径和分布可能偏离小试。放行标准用在大货上验证过的范围，不用小试的单个数字直接承诺生产批。",
      },
      {
        type: 'h2',
        text: "放大后重新确认粒径",
      },
      {
        type: 'table',
        caption: "脂质体放大与粒径",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["小试","记录设备和批量","小试分布"],
          ["放大","关键参数的允许窗口","中试或大货数据"],
          ["放行","使用大货验证过的范围","该批COA"],
          ["偏差","超出窗口时的处理","偏差记录"],
        ],
      },
      {
        type: 'p',
        text: "放大时至少复测粒径分布、包封率（若为放行项）和成品含量。三项都在冻结范围内，再把该批量定为可放行批量。设备或批量再次变化，重新做这一组确认。本文不给出放大倍数的通用系数。批量窗口写进工艺文件，例如已验证的最小批和最大批。超出窗口的批次按偏差处理，不自动沿用原放行范围。客户看到的规格引用已验证批量的数据。小试报告封面标注批量，大货COA封面标注批量。两个封面批量不同，就不能把小试范围抄到大货规格上。封面批量是第一眼核对项。",
      },
      {
        type: 'p',
        text: "客户档案里分开存放小试报告和大货COA。对外规格引用大货验证过的范围。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-capability-steps.svg",
        alt: "脂质体放大与粒径控制",
        caption: "脂质体粒径从实验室到量产，用大货验证过的范围放行。",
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
    imageAlt: '脂质体解决应用瓶颈的边界',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '索取报价',
    related: [
      { title: "脂质体维生素C", href: "/products/liposomal-vitamin-c/" },
      { title: "脂质体辅酶Q10", href: "/products/liposomal-coenzyme-q10/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "脂质体针对的是分散、吸潮或对光热氧敏感这一类应用瓶颈。它不自动解决所有原料问题。先写清痛点是水中分散、含量在储存中下降，还是只需要一个含量合格的粉末，再决定是否询价脂质体规格。",
      },
      {
        type: 'h2',
        text: "先写痛点再选形态",
      },
      {
        type: 'table',
        caption: "是否采用脂质体",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["难分散","评估脂质体粉末的分散小试","冲调记录"],
          ["不稳定","写温度、光、氧和考察指标","留样数据"],
          ["只需含量","保持原粉末规格","该粉末COA"],
          ["已列规格","维生素C、Q10等按目录","对应料号"],
        ],
      },
      {
        type: 'p',
        text: "辅酶Q10脂质体的目录含量为50%–80%可定制，维生素C脂质体有公开的粒径和包封率参考。两份页面都不给出吸收率。痛点与规格对得上时再报价；对不上时继续用原规格，避免为名称增加放行项目。痛点描述用客户的原话记在询盘里，例如沉淀、变色或结块。推荐料号时引用这句原话。若维持原粉末规格，在回复里写明原因是痛点与脂质体项目不匹配。回复邮件第一段复述客户的痛点原话，第二段给出料号或说明维持原规格。这样采购、研发看到的是同一句结论。结论与料号写在回复的同一段。",
      },
      {
        type: 'p',
        text: "询价第一句写痛点和目标剂型。供应商按这句话推荐料号或维持原规格。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-liposome-logic.svg",
        alt: "脂质体解决应用瓶颈的边界",
        caption: "是否脂质体化，先对照分散和稳定性痛点，再打开目录规格。",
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
    imageAlt: '脂质体粉末与液体选择',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '索取报价',
    related: [
      { title: "脂质体维生素C", href: "/products/liposomal-vitamin-c/" },
      { title: "脂质体与微丸", href: "/products/liposome-pellet/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "目录中的脂质体规格以粉末为主，便于运输、胶囊和固体饮料。液体脂质体若在项目中讨论，要单独写运输温度、微生物和开封后的使用期限。按产线和剂型选择形态，按样品手感作辅助。",
      },
      {
        type: 'h2',
        text: "粉末与液体的选型",
      },
      {
        type: 'table',
        caption: "脂质体粉末与液体",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["粉末","运输、胶囊、固体饮料","水分与分散"],
          ["液体","冷链或防腐、开封期限","单独规格"],
          ["灌装","产线能处理的形态","设备说明"],
          ["放行","形态写进品名","COA与样品一致"],
        ],
      },
      {
        type: 'p',
        text: "粉末要看吸潮和流动性；液体要看均匀和微生物。两种数据不能互相代替。本公司公开目录以脂质体粉末计价和放行。若客户需要液体，作为定制规格讨论，周期和储存以报价单为准，本文不承诺天数。粉末的水分和液体的微生物分别设限度。定制液体的储存温度写在报价单上，不沿用粉末的常温说明。品名中的「粉」字在标签和订单里保持一致。定制液体的报价单单独列出储存温度和开封后期限。粉末订单不引用这些液体条款。两种档案分文件夹存放。下单前再看一眼品名里的形态。",
      },
      {
        type: 'p',
        text: "订单品名里写「粉」。需要其他形态时走「定制规格 / OEM」，并重新冻结指标。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-powder-liquid.svg",
        alt: "脂质体粉末与液体选择",
        caption: "脂质体粉末对应固体制剂和运输，液体形态需单独定制规格。",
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
    imageAlt: '谷胱甘肽脂质体工艺与稳定性',
    inquiryProduct: '脂质体谷胱甘肽',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "脂质体谷胱甘肽", href: "/products/liposomal-glutathione/" },
      { title: "谷胱甘肽粉", href: "/products/glutathione-powder/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "目录中的脂质体谷胱甘肽为散装粉末，标准含量50%，可按需提供70%及以上，保质期参考约24个月，页面不给出吸收率。谷胱甘肽粉是另一条规格。还原型是否单列、包封率方法和避光防潮，分三行写进脂质体规格。",
      },
      {
        type: 'h2',
        text: "含量、还原型和储存",
      },
      {
        type: 'table',
        caption: "谷胱甘肽脂质体",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["含量","50%或70%及以上","COA"],
          ["还原型","需要时单列检测方法","合同条款"],
          ["包封率","绑定方法后才放行","原始记录"],
          ["储存","避光、防潮、密封","标签"],
        ],
      },
      {
        type: 'p',
        text: "稳定性数据按约定的温度和天数提供，未约定的条件不写入保证。粉末与脂质体的料号分开，避免用谷胱甘肽粉的含量解释脂质体规格。报价时写明要50%还是70%及以上，大货COA与该选择一致。70%及以上的规格单独编号，不覆盖50%的历史COA。还原型方法未约定时，该栏留空并在规格里写明未检测。避光包装的材质写进包材清单。包材清单写明避光袋的材质。更换袋子时复看含量和外观。50%与70%规格的检验限度分两张表，不共用一个合格线。",
      },
      {
        type: 'p',
        text: "技术资料请点名含量、还原型和包封率中需要的项目。标签重复规格里的储存语句。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-vc-gsh-pain.svg",
        alt: "谷胱甘肽脂质体工艺与稳定性",
        caption: "脂质体谷胱甘肽按含量档、还原型、包封率方法和避光防潮放行。",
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
    imageAlt: '脂质体与普通维生素C比较边界',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "脂质体维生素C", href: "/products/liposomal-vitamin-c/" },
      { title: "脂质体与微丸", href: "/products/liposome-pellet/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "已发表文献里关于脂质体维生素C和普通维生素C的比较，属于特定研究设计下的结果。目录公开规格是粉末、粒径约100–150 nm、包封率≥85%、保质期24个月，并写明不给出吸收率倍数。文献数字不能改写成该批COA的保证。",
      },
      {
        type: 'h2',
        text: "文献和批次规格分开",
      },
      {
        type: 'table',
        caption: "脂质体维生素C",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["目录规格","粒径、包封率、保质期参考","以该批COA为准"],
          ["文献","保留出处和试验条件","研发档案"],
          ["配方观察","色泽、分散、含量保留","小试记录"],
          ["吸收率","不作为原料指标","不写入COA"],
        ],
      },
      {
        type: 'p',
        text: "客户自己的配方试验可以记录分散和含量保留，这些观察帮助选型，仍然不是人体吸收数据。若品牌需要吸收证据，由品牌按销售市场准备，原料侧提供的是规格和批次检测。复购时核对包封率方法是否与冻结版本相同。对外销售页使用粒径、包封率和保质期参考，并保留「不给出吸收率倍数」这句目录说明。文献夹注明研究条件和不能替代批次检测。复购核对方法版本。销售页和COA封面都不出现吸收倍数。若历史资料里有文献摘要，移到研发夹并加上不能替代检测的说明。",
      },
      {
        type: 'p',
        text: "对外技术页引用目录规格。文献摘要放在研发夹，并注明不能替代COA。",
      },
      {
        type: 'figure',
        src: "/images/news/news-bioavailability.jpg",
        alt: "脂质体与普通维生素C比较边界",
        caption: "脂质体维生素C按目录规格和批次COA交付，文献不写成吸收保证。",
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
    imageAlt: '辅酶Q10脂质体化路径边界',
    inquiryProduct: '脂质体与微丸',
    inquiryIntent: '索取报价',
    related: [
      { title: "脂质体辅酶Q10", href: "/products/liposomal-coenzyme-q10/" },
      { title: "CoQ10粉", href: "/products/coq10-powder/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "辅酶Q10难溶于水，配方里常用递送形态讨论分散。目录中的脂质体辅酶Q10为粉末，含量50%–80%可定制，页面写明不给出吸收率。可验证的是含量、约定的粒径或包封率，以及分散小试。CoQ10粉是另一条料号。",
      },
      {
        type: 'h2',
        text: "可验证项目和吸收结论",
      },
      {
        type: 'table',
        caption: "脂质体辅酶Q10",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["含量","50%–80%按合同","HPLC或约定方法"],
          ["分散","目标剂型中的小试","试验记录"],
          ["包封率","写入才检测","方法记录"],
          ["吸收","需要独立证据","不进入原料COA"],
        ],
      },
      {
        type: 'p',
        text: "「可验证」指规格和表征可以在批次上重复检测。「吸收」若要对外说，使用品牌自己的证据，并与原料COA分页。询价写明含量目标和剂型。粉体规格与脂质体规格的报价分行，避免一个价格对应两种料号。分散小试写明是胶囊油液还是固体饮料。两种剂型的结果分开。CoQ10粉与脂质体辅酶Q10的库存批号不要合并。吸收资料若由品牌提供，文件名与原料COA区分开。剂型小试的标题写胶囊或固体饮料。库存系统里两个料号不能合并盘点。品牌提供的吸收文件不随原料批次放行。",
      },
      {
        type: 'p',
        text: "订单冻结含量和是否检测包封率。吸收资料不随货作为放行文件。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-liposome-logic.svg",
        alt: "辅酶Q10脂质体化路径边界",
        caption: "脂质体辅酶Q10按含量和分散试验报价，吸收结论单独取证。",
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
    imageAlt: '果蔬原料季节性与供应布局',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '商务合作',
    related: [
      { title: "果蔬粉", href: "/products/fruit-veg-powder/" },
      { title: "联系新维禾", href: "/contact/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "果蔬粉的颜色和供应量会随采收季节变化。多产地安排和合理库存可以平滑一部分波动，不能取消作物本身的季节。合同里写可接受的批间色差，比口头保证全年一个颜色更可执行。",
      },
      {
        type: 'h2',
        text: "季节波动写进合同",
      },
      {
        type: 'table',
        caption: "果蔬季节与供应",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["产季","主产地和可替代产地","供应说明"],
          ["色差","可接受范围或对照样","批间对照"],
          ["库存","用于跨季的计划","报价中的交期"],
          ["规格","工艺和水分不随产季悄悄改","版本号"],
        ],
      },
      {
        type: 'p',
        text: "换产地时通知客户，并提供新批次的色泽对照。库存策略以报价和实际订单为准，本文不写吨数。色差超出约定范围时，先隔离再决定是否放行。商务沟通走「商务合作」。跨季库存的批次在发货单上注明生产月份。客户验收时把月份和对照样放在一起看。发货单写上生产月份和产地。验收人员把月份、对照样和色差约定放在同一页。超出色差的批次隔离，并在变更单里写明下一季是否调整对照样。对照样的保存月份写在标签上。新产季的第一批必须并排重看色差，不能直接沿用上一季的合格结论。",
      },
      {
        type: 'p',
        text: "年度计划里标出产季月份和允许的色差。到货按对照样验收，不按「与去年一样」这句话验收。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-capability-steps.svg",
        alt: "果蔬原料季节性与供应布局",
        caption: "果蔬粉的季节波动用产地说明、色差约定和交期一起管理。",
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
    imageAlt: '果蔬粉农残重金属出口门槛',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "果蔬粉", href: "/products/fruit-veg-powder/" },
      { title: "联系新维禾", href: "/contact/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "果蔬粉出口到日韩等市场时，农残和重金属按目的国清单和合同限度执行。中国原料常同时参考GB 2763和GB 2762的项目思路，这不能自动覆盖日韩清单。本文不列举各国的具体毫克数，限度写在出货前的规格里。",
      },
      {
        type: 'h2',
        text: "筛查项目先于出货",
      },
      {
        type: 'table',
        caption: "农残与重金属",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["清单","目的国项目写入规格","合同附件"],
          ["限度","取清单与合同中的约定值","检测报告"],
          ["国内参照","GB 2763、GB 2762作为国内视角","不替代目的国清单"],
          ["放行","缺项报告不放行","该批报告"],
        ],
      },
      {
        type: 'p',
        text: "检测实验室、方法和采样批号写在报告上，与货物批号一致。客户增加项目时，升级规格版本再取样。重金属和农残分两份报告或分栏，避免一个「合格」覆盖所有元素。增加检测项目的费用和周期写在报价里。未报价的项目不默认包含在出货报告中。报告上的采样批号、实验室和方法与货物批号一起归档。客户临时增加的项目单独报价。未列入报价的元素或农残，不在放行邮件里写成已经检测。放行邮件逐项列出已检测的项目。清单之外的项目标明未检测，避免读报告的人把空白理解成合格。",
      },
      {
        type: 'p',
        text: "询盘写明目的国和必须检测的项目。技术资料按这份清单准备，到货报告与清单逐项对应。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-us-questions.svg",
        alt: "果蔬粉农残重金属出口门槛",
        caption: "果蔬粉的农残和重金属按目的国清单写入规格后再出货。",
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
    imageAlt: '果蔬粉溯源链条节点',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '商务合作',
    related: [
      { title: "果蔬粉", href: "/products/fruit-veg-powder/" },
      { title: "联系新维禾", href: "/contact/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "可追溯是批号能把投料、加工、检验和包装串起来。一批果蔬粉从原料批到成品袋，中间每个节点有记录。没有记录的产地故事，不能代替这条链条。",
      },
      {
        type: 'h2',
        text: "一条批号串四个节点",
      },
      {
        type: 'table',
        caption: "果蔬粉追溯",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["投料","原料批号和产地信息","投料记录"],
          ["加工","喷雾或冻干、混合","工艺批"],
          ["检验","水分、微生物、感官","报告批号"],
          ["包装","成品批号与COA","外箱标签"],
        ],
      },
      {
        type: 'p',
        text: "审核时抽一个成品批，要求在限定的档案里走完四步。走不通的节点先补记录。复配粉还要列出每种果蔬的原料批。更换产地或工艺时走变更，新批号不沿用旧链条的结论。脱敏档案隐去价格即可，批号和节点名称保留。抽不到节点时，该批不作为追溯示范批。示范批的四步记录装订成一份。缺加工路径或缺少某一种果蔬的原料批时，这份档案不对外提供。补齐后重新编一个档案号，旧的不完整版本作废。档案号、成品批号和作废记录放在封面。封面三行齐全，这份追溯材料才可以发给客户的审核员。缺一行就退回质量补齐，不先发送。",
      },
      {
        type: 'p',
        text: "对外说明追溯时，展示一份脱敏的批档案即可。商务合作的邮件里可以约定抽批方式。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-capability-steps.svg",
        alt: "果蔬粉溯源链条节点",
        caption: "果蔬粉追溯以投料、加工、检验、包装的批号链条为准。",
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
    imageAlt: '果蔬粉角色演变',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '商务合作',
    related: [
      { title: "果蔬粉", href: "/products/fruit-veg-powder/" },
      { title: "甜菜根红", href: "/products/food-additive/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "果蔬粉可以同时承担色泽和配方定位。清洁标签的市场语句仍要符合销售地的声称规则，例如欧盟关于营养和健康声称的(EC) No 1924/2006由品牌审核。原料侧提供的是可执行的规格：来源、工艺、色泽和微生物。",
      },
      {
        type: 'h2',
        text: "角色变了，规格仍要能测",
      },
      {
        type: 'table',
        caption: "清洁标签与果蔬粉",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["色泽","全粉或色素规格写清","COA与对照样"],
          ["声称","由品牌按目的地法规审核","不写入原料COA"],
          ["配料","名称与植物来源一致","标签草稿"],
          ["卫生","微生物和水分按规格","该批报告"],
        ],
      },
      {
        type: 'p',
        text: "用果蔬粉代替某一种色素时，做同条件下的色泽小试，并记录是否带有风味。甜菜根粉和甜菜根红不要混名。清洁标签页和放行页分开，避免市场句子替代检测数据。风味被带入饮料时，在规格里增加风味可接受范围。色泽小试照片随规格版本保存。色泽照片、风味接受范围和微生物报告使用同一个规格版本号。市场页上的清洁标签句子不贴进COA。版本升级时，三份材料一起换成新号。新版本号同时改照片编号和报告编号。只改市场页、不改检测页的情况，在版本记录里记为未完成。",
      },
      {
        type: 'p',
        text: "项目邮件写明是调色、风味还是两者都要。规格按这个目的冻结。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-watershed.svg",
        alt: "果蔬粉角色演变",
        caption: "清洁标签下的果蔬粉仍按来源、色泽和卫生指标放行。",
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
    imageAlt: '植物蛋白热潮后的原料特征',
    inquiryProduct: '植物蛋白',
    inquiryIntent: '商务合作',
    related: [
      { title: "植物蛋白", href: "/products/plant-protein/" },
      { title: "豌豆蛋白", href: "/products/pea-protein-powder/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "热度回落后仍被重复采购的植物蛋白，通常具备四项：蛋白含量按约定方法可复核，口感在目标饮品里可接受，过敏原和文件齐全，交期以报价可执行。豌豆和大米的目录蛋白参考为≥80%。",
      },
      {
        type: 'h2',
        text: "留下的规格有哪些特征",
      },
      {
        type: 'table',
        caption: "植物蛋白的可持续采购",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["含量","凯氏或Dumas，豌豆大米参考≥80%","COA"],
          ["口感","固定冲调条件下可接受","感官表"],
          ["文件","来源、过敏原、规格版本","随货文件"],
          ["供应","交期以报价单为准","订单"],
        ],
      },
      {
        type: 'p',
        text: "特色蛋白如杏仁、奇亚籽、鹰嘴豆按各自COA，不套用80%的参考。文件缺过敏原声明时，先补声明再进入复购清单。口感分低于约定时，按偏差处理，不因为品类热度放行。新料号评估未完成前，不替换清单上正在供货的规格。替换需双方书面确认。复购清单每季复核一次口感和文件。过敏原声明过期或口感低于约定时，该料号从清单暂停，整改完成并书面确认后再恢复。暂停期间的订单不自动转到未评估的新料号。恢复供货使用书面确认的日期作为新批次的起点。",
      },
      {
        type: 'p',
        text: "复购清单只保留四项都成立的料号。新料号用同一张表评估后再加入。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-cagr.svg",
        alt: "植物蛋白热潮后的原料特征",
        caption: "植物蛋白的复购看含量、口感、文件和可执行交期。",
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
    imageAlt: '脂质体五个关键参数',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "脂质体维生素C", href: "/products/liposomal-vitamin-c/" },
      { title: "脂质体与微丸", href: "/products/liposome-pellet/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "包封率、粒径、PDI、载药量和稳定性回答的是五件不同的事。包封率看约定方法下有多少活性物处于被包封部分；粒径和PDI看颗粒大小与分布宽窄；载药量是成品粉里的活性物含量；稳定性是在约定条件下这些指标是否仍在规格内。",
      },
      {
        type: 'h2',
        text: "五个参数哪些进入放行",
      },
      {
        type: 'table',
        caption: "脂质体五个参数",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["包封率","写方法，并标明是否放行","带方法名的记录"],
          ["粒径与PDI","平均粒径加上分布","粒度原始数据"],
          ["载药量","成品粉的HPLC或约定方法","成品检测，不用加工前含量"],
          ["稳定性","温度、湿度、时间和指标","考察方案与时间点数据"],
        ],
      },
      {
        type: 'p',
        text: "合同里逐项标明哪些数字用于放行，哪些只留在工艺记录。未写入合同的参数不作为拒收依据。目录中的脂质体维生素C公开参考为粒径约100–150 nm、包封率≥85%，其他品种按各自规格，不把这一组数字抄到全部脂质体上。五个参数的原始记录与批号放在同一文件夹。客户复测时指定其中已写入合同的项目。工艺窗口可以比放行限度更严，但对外只承诺合同里的那几列。询盘表格五行都填完再报价，空行视为该项不放行。",
      },
      {
        type: 'p',
        text: "询盘按五个参数分行填写。只有写进冻结规格的项目，才出现在大货COA的放行栏。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-verify-metrics.svg",
        alt: "脂质体五个关键参数",
        caption: "包封率、粒径、PDI、载药量和稳定性在规格里分行填写。",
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
    imageAlt: '包封率之外的质量指标',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "脂质体维生素C", href: "/products/liposomal-vitamin-c/" },
      { title: "脂质体与微丸", href: "/products/liposome-pellet/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "包封率高，说明在约定方法下有较多活性物处于被包封部分。成品里的活性物含量、粒径分布、开袋后的吸潮，以及COA与规格版本是否一致，仍然分别决定这批粉末能不能用。",
      },
      {
        type: 'h2',
        text: "包封率旁边的四项",
      },
      {
        type: 'table',
        caption: "包封率之外的质量项",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["含量","成品粉中的活性物","HPLC或约定方法"],
          ["分布","PDI或粒径跨度","粒度分布图"],
          ["吸潮","水分、包装、开袋条件","结块观察"],
          ["文件","方法、版本、批号","COA与规格对照"],
        ],
      },
      {
        type: 'p',
        text: "把包封率当成唯一质量标准时，含量毫克数、批间分布和文件版本会被漏掉。固体饮料还要看冲调后的沉淀，胶囊要看流动性。这些观察与包封率分页记录。目录对脂质体维生素C给出的包封率参考是≥85%，且不提供吸收率倍数。来料抽查先看结块和文件版本，再看包封率数字。版本不一致时，整批暂停，等规格页和COA页对齐。固体饮料和胶囊的小试结论分别归档。胶囊灌装前补测流动性，固体饮料补测静置沉淀。两项小试与包封率放在同一批的档案里，方便客户一次看完。档案缺小试页时先补页再放行。",
      },
      {
        type: 'p',
        text: "放行表至少包含含量、包封率（若已写入）、水分和文件版本。缺一列先补齐再收货。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-verify-metrics.svg",
        alt: "包封率之外的质量指标",
        caption: "高包封率与含量、分布、吸潮和文件版本一起验收。",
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
    imageAlt: '脂质体囊泡结构判断',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "脂质体维生素C", href: "/products/liposomal-vitamin-c/" },
      { title: "脂质体与微丸", href: "/products/liposome-pellet/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "商品名里的Liposomal表示这条规格走磷脂载体。判断与囊泡相关的质量，要看合同约定的表征和批与批之间是否一致，例如粒径分布、包封率和成品含量。单凭名称不能完成放行。",
      },
      {
        type: 'h2',
        text: "用约定表征核对载体",
      },
      {
        type: 'table',
        caption: "囊泡相关质量",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["名称","Liposomal只说明载体路径","品名与规格一致"],
          ["粒径分布","写入方法和可接受范围","该批分布数据"],
          ["包封率","方法名称与是否放行","原始记录"],
          ["批间一致","连续批次的粒径和含量","趋势表"],
        ],
      },
      {
        type: 'p',
        text: "表征项目一旦写入规格，大货就按同一方法检测。工艺中更换磷脂来源或干燥方式，作为变更重新确认粒径和包封率。研发阶段的电镜或散射图片可以作附件，未写入规格时不单独作为拒收理由。连续三批的粒径和含量可以做成简单趋势。趋势偏离冻结范围时，先停止放行并复查磷脂批次和干燥记录。商品名不参与这张趋势表。表征清单由客户在询盘里勾选。未勾选的图片留在研发，不出现在COA。勾选之后，大货每批都按清单出具。清单变更要升级规格版本。",
      },
      {
        type: 'p',
        text: "询盘写明需要哪些表征进入COA。供应商按这份清单出具，避免只收到一个商品名。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-liposome-logic.svg",
        alt: "脂质体囊泡结构判断",
        caption: "囊泡相关质量以粒径、包封率和批间一致的约定表征为准。",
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
    imageAlt: '脂质体储存条件影响',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "脂质体维生素C", href: "/products/liposomal-vitamin-c/" },
      { title: "脂质体谷胱甘肽", href: "/products/liposomal-glutathione/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "温度、湿度、氧气和光照会改变脂质体粉末的外观和含量保留。储存条件要写进规格，包括密封、避光和防潮。出厂一次检测代表检测当时的状态，运输和开袋之后仍按同一条件管理。",
      },
      {
        type: 'h2',
        text: "四类储存因素写进规格",
      },
      {
        type: 'table',
        caption: "脂质体储存",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["温度","仓储约定范围","到货温度说明"],
          ["湿度","内袋与干燥剂","水分或结块"],
          ["氧气","密封方式","开袋后的包装要求"],
          ["光照","避光包装","色泽留样"],
        ],
      },
      {
        type: 'p',
        text: "目录中脂质体维生素C、脂质体谷胱甘肽和脂质体NAD+的保质期参考约为24个月，这是公开规格口径，具体以该批COA和标签为准。本文不另写通用货架年限。客户仓库若偏离约定温湿度，复检含量和外观后再使用。到货若内袋破损或干燥剂失效，先测水分和外观，再决定是否复测含量。标签上的避光、防潮语句与规格书使用相同用词，仓库按标签执行。仓库巡检记录温度和是否避光。偏离规格时隔离未开封的箱，并通知质量按原方法复测含量。复测合格再解除隔离。解除记录写日期和检测人，附在原批档案后。解除邮件抄送采购与仓库，正文写批号和复测结果。",
      },
      {
        type: 'p',
        text: "规格、标签和到货检查使用同一组储存词语。异常箱先隔离再复测。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-powder-liquid-risk.svg",
        alt: "脂质体储存条件影响",
        caption: "脂质体储存把温度、湿度、氧气和光照写进同一份规格。",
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
    imageAlt: '脂质体冻干工艺关注点',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "脂质体维生素C", href: "/products/liposomal-vitamin-c/" },
      { title: "脂质体与微丸", href: "/products/liposome-pellet/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "冻干把脂质体制成粉末，便于运输和固体制剂。干燥参数不合适时，粒径、包封率或含量保留可能偏离冻干前的工艺记录。参数要经过该品种的工艺确认，设备名称不能代替参数记录。",
      },
      {
        type: 'h2',
        text: "冻干前后要对照的指标",
      },
      {
        type: 'table',
        caption: "脂质体冻干",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["冻干前","含量、粒径、包封率","过程记录"],
          ["冻干后","同一方法复测","成品COA"],
          ["水分","粉末水分上限","水分结果"],
          ["变更","配方或曲线调整","变更单与重新确认"],
        ],
      },
      {
        type: 'p',
        text: "本文不列出冻结温度或真空时间的通用数值，这些数字属于具体品种的工艺文件。客户需要的是冻干前后用同一方法测得的含量和包封率，以及粉末水分。换保护剂或换装盘量时，重新做这一组对照再放行。保护剂名称写入规格附件。没有保护剂名称的冻干粉，先补工艺说明再比较水分。成品粉的取样点在COA上注明，避免和冻干前的中间体数据混读。装盘量和保护剂变更都要重新对照冻干前后数据。对照未完成的批次只标为试验批，不进入可销售库存。试验批不对外报价。试验批编号不进入订单、装箱单和COA。",
      },
      {
        type: 'p',
        text: "询盘写明要粉末形态。样品COA注明检测点是成品粉，便于和大货使用同一口径。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-liposome-logic.svg",
        alt: "脂质体冻干工艺关注点",
        caption: "脂质体冻干用冻干前后的含量、包封率和水分做对照。",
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
    imageAlt: '磷脂来源选择',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "脂质体维生素C", href: "/products/liposomal-vitamin-c/" },
      { title: "脂质体与微丸", href: "/products/liposome-pellet/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "磷脂来源影响标签名称、过敏原声明和成本。大豆磷脂是常见选项，其他来源要在规格里写清名称。性能差异以约定的粒径、包封率和分散试验为准，不凭来源名称直接下结论。",
      },
      {
        type: 'h2',
        text: "来源写进标签和规格",
      },
      {
        type: 'table',
        caption: "磷脂来源",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["名称","大豆或其他来源写全称","标签与规格"],
          ["过敏原","按来源准备声明","声明版本"],
          ["表征","粒径、包封率、分散","同一方法的数据"],
          ["变更","更换来源作为规格变更","重新确认记录"],
        ],
      },
      {
        type: 'p',
        text: "目录中的脂质体维生素C写明维生素C与磷脂载体，未把某一种磷脂写成唯一来源。若客户市场要求特定来源，在询盘中写明，并让COA品名与该来源一致。来源变更后，不沿用旧批的表征数据。过敏原声明随来源更新，旧声明随旧版本归档。分散小试使用客户的水温。来源、活性物含量和分散结果三列都出现在报价附件里。报价附件把磷脂来源、活性物含量和分散照片放在一页。客户确认这一页后，标签文案按该页印刷，不再另改来源。客户签收该页后，旧来源标签停止使用。旧标签隔离存放并写明停用日期。",
      },
      {
        type: 'p',
        text: "报价行同时写活性物和磷脂来源。标签审核与技术放行使用这一行。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-liposome-logic.svg",
        alt: "磷脂来源选择",
        caption: "磷脂来源写入规格和标签，表征按约定方法重新确认。",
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
    imageAlt: '粒径分布与平均粒径',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "脂质体维生素C", href: "/products/liposomal-vitamin-c/" },
      { title: "脂质体与微丸", href: "/products/liposome-pellet/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "平均粒径会被两端的颗粒拉开，单独一个平均数看不出分布是窄还是宽。粒径分布，以及PDI或D10、D50、D90这一类分位值，更能说明工艺是否稳定，也更能提示灌装和分散时的风险。",
      },
      {
        type: 'h2',
        text: "分布和平均数一起报",
      },
      {
        type: 'table',
        caption: "粒径分布",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["平均数","可以报告，且注明方法","原始平均值"],
          ["分布","PDI或分位粒径","分布图"],
          ["放行","合同写明用哪一个指标","COA对应栏"],
          ["应用","分散或灌装异常时回看分布","异常批记录"],
        ],
      },
      {
        type: 'p',
        text: "脂质体维生素C的公开参考粒径约为100–150 nm，脂质体NAD+的参考粒径为≤300 nm。这些是目录口径，放行仍以该批数据和合同范围为准。只收到一个平均纳米数时，补要分布或PDI后再比较批次。灌装重量波动或冲调沉淀异常时，把该批分布图调出来和正常批并排。只有平均数、没有分布的报告，补测后再入库。两个指标来自同一次取样。合同若只写平均粒径，分布图仍建议作为附件保存。出现沉淀或装量波动时，用附件解释该批，再决定是否把分布写进下一版规格。新版本生效前仍按原合同放行。",
      },
      {
        type: 'p',
        text: "规格写「平均粒径 + 分布指标」。两个数字来自同一次检测、同一个批号。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-verify-metrics.svg",
        alt: "粒径分布与平均粒径",
        caption: "粒径验收同时保留平均粒径和分布两项。",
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
    imageAlt: '速溶抹茶粉体与冲调体验',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '索取报价',
    related: [
      { title: "抹茶粉", href: "/products/matcha-powder/" },
      { title: "速溶绿茶粉", href: "/products/fruit-veg-powder/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "目录中的抹茶粉按速溶茶粉供应，外观为绿色细粉，可分散于水，用于饮品和烘焙。冲调体验取决于是否快速润湿，以及苦、涩、鲜的平衡。速溶绿茶粉是另一条规格，询盘写清品名和冷溶还是热溶。",
      },
      {
        type: 'h2',
        text: "细度、分散和滋味",
      },
      {
        type: 'table',
        caption: "速溶抹茶冲调",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["品名","抹茶粉或速溶绿茶粉","标签与COA"],
          ["润湿","同一水面撒粉，看结团","冲调记录"],
          ["滋味","苦、涩、鲜分栏","感官表"],
          ["色泽","杯中绿色与烘焙后绿色","避光留样"],
        ],
      },
      {
        type: 'p',
        text: "本文不写通用目数，细度以样品和规格为准。冷溶和热溶分开试，沉淀结果可能不同。烘焙应用看烤箱后的绿色。咖啡因等成分只有写入合同才检测。询盘写明杯型、水量、温度和是否加奶。加奶和不加奶各留一杯。结团多时先看细度和润湿，苦味高时再看原料等级是否写入规格。烘焙试样记录烤箱温度和时间，绿色变化与杯饮分开存档。加奶与不加奶各保留一杯记录。结团主要看润湿，苦味高时把原料等级写进规格。烘焙试样单独记录烤箱温度，不与杯饮分数混在一栏。复购邮件写明水温、是否加奶和上一批感官表编号。",
      },
      {
        type: 'p',
        text: "样品按同一冲调场景评价细度和苦涩。复购时引用这组条件，避免只比较干粉颜色。",
      },
      {
        type: 'figure',
        src: "/images/news/news-powder-liquid.jpg",
        alt: "速溶抹茶粉体与冲调体验",
        caption: "速溶抹茶按润湿、苦涩和杯中绿色一起评价。",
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
    imageAlt: '豌豆蛋白与大米蛋白互补示意',
    inquiryProduct: '植物蛋白',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "豌豆蛋白", href: "/products/pea-protein-powder/" },
      { title: "大米蛋白", href: "/products/plant-protein/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "豌豆蛋白的赖氨酸通常更突出，大米蛋白常被放进含硫氨基酸的讨论。两者目录蛋白参考都是≥80%，方法为凯氏定氮或Dumas。互补比例按目标蛋白克数、口感和颜色计算，本文不规定固定的混合比。",
      },
      {
        type: 'h2',
        text: "互补按数据计算",
      },
      {
        type: 'table',
        caption: "豌豆蛋白与大米蛋白",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["蛋白含量","目录参考≥80%，以该批COA为准","两份检测"],
          ["氨基酸","用氨基酸表做配方","表的版本"],
          ["口感","豆香和谷物味分开记","感官记录"],
          ["颜色","豌豆偏黄、大米偏浅","并排样品"],
        ],
      },
      {
        type: 'p',
        text: "没有氨基酸数据时，先索取技术资料再谈互补。两种植物的过敏原在标签上分别标注。混合后的蛋白含量用配方计算，并在成品里按约定方法复核。溶解和乳化在互补之外单独试验。调整比例后重测成品蛋白，并重做颜色和粉感。氨基酸表更换版本时，配方计算随新表重算。标签同时列出豌豆和大米两种来源。比例一旦调整，成品蛋白、颜色和粉感同时重做。氨基酸表更新版本后，用新表重算互补，标签继续并列豌豆蛋白和大米蛋白。两份COA与配方计算稿一起归档。",
      },
      {
        type: 'p',
        text: "配料表写明两种蛋白的添加量，附件放氨基酸计算。调整比例时重做粉感和颜色。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-verify-metrics.svg",
        alt: "豌豆蛋白与大米蛋白互补示意",
        caption: "豌豆蛋白与大米蛋白按氨基酸数据和目标口感计算配比。",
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
    imageAlt: '植物蛋白功能特性采购指标',
    inquiryProduct: '植物蛋白',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "植物蛋白", href: "/products/plant-protein/" },
      { title: "豌豆蛋白", href: "/products/pea-protein-powder/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "溶解、乳化和起泡决定植物蛋白在清饮、酱体和烘焙里的角色。豌豆与大米的目录蛋白参考是≥80%，功能指标需要在规格里点名。只比较蛋白含量，会漏掉应用阶段才出现的分层和粉感。",
      },
      {
        type: 'h2',
        text: "按用途勾选功能指标",
      },
      {
        type: 'table',
        caption: "溶解、乳化与起泡",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["溶解或分散","清饮写明水温、时间和pH","同一条件下的照片"],
          ["乳化","酱体或植物奶写观察方法","分层时间"],
          ["起泡","烘焙或慕斯需要时才写入","起泡高度记录"],
          ["蛋白含量","凯氏或Dumas，与功能分页","COA"],
        ],
      },
      {
        type: 'p',
        text: "未写入规格的功能数据留在研发记录，不作为拒收依据。盐和加热会改变溶解，试验条件跟成品走。水解蛋白与完整蛋白分开评估。不同植物来源不共用一条乳化结论。清饮勾选分散，酱体勾选乳化，慕斯类才勾选起泡。勾选之外的历史数据可以附在研发附录，不写入拒收条款。试验水温与成品冲调水温保持一致。清饮只把分散写入放行，酱体只把乳化写入放行。未勾选的项目留在附录。试验水温与消费者冲调水温保持一致，结果才可用于规格。附录数据注明不作为放行，避免和规格条款混用。",
      },
      {
        type: 'p',
        text: "询盘只勾选真正需要的功能项，并附pH和是否加热。样品比较按这份勾选进行。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-powder-liquid.svg",
        alt: "植物蛋白功能特性采购指标",
        caption: "植物蛋白按溶解、乳化或起泡的实际用途写入规格。",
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
    imageAlt: '特色植物蛋白应用方向',
    inquiryProduct: '植物蛋白',
    inquiryIntent: '索取报价',
    related: [
      { title: "杏仁蛋白粉", href: "/products/plant-protein/" },
      { title: "鹰嘴豆蛋白粉", href: "/products/chickpea-protein/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "杏仁蛋白、奇亚籽蛋白和鹰嘴豆蛋白是独立规格，服务差异化配方。蛋白含量以各自COA为准，不套用豌豆≥80%的参考。下单前同时看风味、过敏原标注和报价单上的交期。",
      },
      {
        type: 'h2',
        text: "三种特色蛋白分开询价",
      },
      {
        type: 'table',
        caption: "杏仁、奇亚籽与鹰嘴豆蛋白",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["杏仁蛋白","坚果来源写入标签","过敏原声明与COA"],
          ["奇亚籽蛋白","饮料里的风味和黏度","样品记录"],
          ["鹰嘴豆蛋白","豆类气味和颜色","样品记录"],
          ["供应","交期和批量以报价为准","报价单"],
        ],
      },
      {
        type: 'p',
        text: "本文不写公斤级起订，批量看报价。三种蛋白的氨基酸克数不在本文编造，需要时索取检测表。与豌豆复配时，过敏原按全部植物来源标注。风味不合格时更换规格，香精调整仍保留原料风味记录。奇亚籽蛋白关注饮料黏度，鹰嘴豆蛋白关注豆香，杏仁蛋白关注坚果过敏原声明。三份样品的风味词语分开记录。交期和批量只采用当次报价单，不沿用其他蛋白的起订习惯。三份样品的风味词语、过敏原声明和报价交期分三行保存。不把豌豆蛋白的起订习惯套用到杏仁、奇亚籽或鹰嘴豆蛋白上。",
      },
      {
        type: 'p',
        text: "询盘附上目标食品形态和不能接受的风味。供应商按附件推荐规格，并给出该规格的COA样张。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-verify-metrics.svg",
        alt: "特色植物蛋白应用方向",
        caption: "杏仁、奇亚籽和鹰嘴豆蛋白按风味、过敏原和交期分别询价。",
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
    imageAlt: '水解与普通植物蛋白区别',
    inquiryProduct: '植物蛋白',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "水解小麦蛋白", href: "/products/plant-protein/" },
      { title: "小麦蛋白粉", href: "/products/plant-protein/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "水解小麦蛋白按水解蛋白规格供应，完整小麦蛋白是另一条料号。肽段更短时，溶解表现可能改变，风味上常出现苦味或鲜味。选择时看产品要分散还是要组织感，并保留小麦过敏原标注。",
      },
      {
        type: 'h2',
        text: "水解与完整蛋白对照",
      },
      {
        type: 'table',
        caption: "水解植物蛋白",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["规格名称","写明水解或未水解","品名与COA"],
          ["溶解","在目标pH下比较","分散记录"],
          ["风味","苦味、鲜味分栏","感官记录"],
          ["过敏原","小麦来源保持标注","标签草稿"],
        ],
      },
      {
        type: 'p',
        text: "水解程度若需要控制，用双方约定的指标写入规格，本文不给通用水解度。消化率属于声称范畴，原料COA提供的是规格指标。需要面团或组织感时先评估完整蛋白；清饮需要更快分散且能接受风味调整时，再评估水解规格。清饮小试记录苦味能否接受，烘焙小试记录面团是否还成型。两份结论都附在规格附件。小麦来源在配料表中保持可见，水解不改变过敏原类别的标注要求。清饮记录苦味接受度，烘焙记录面团状态。小麦过敏原在配料表中保持全称。水解与未水解的结论都附在各自规格后面。仓库标签印刷全称，防止两种粉混用。",
      },
      {
        type: 'p',
        text: "两份小试都留风味记录。规格名称里写上水解或未水解，避免配料和到货不一致。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-powder-liquid.svg",
        alt: "水解与普通植物蛋白区别",
        caption: "水解小麦蛋白和完整小麦蛋白按溶解、风味和标签分开。",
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
    imageAlt: '果蔬粉进入下游供应链',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '商务合作',
    related: [
      { title: "果蔬粉", href: "/products/fruit-veg-powder/" },
      { title: "联系新维禾", href: "/contact/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "果蔬粉进入固体饮料、营养棒和代餐，靠规格能执行、批次能连续、文件能随货。固体饮料看冲调，营养棒看水分和在油脂体系里的颗粒，代餐还要和植物蛋白的粉感一起试。目录有品名，只是准入的第一步。",
      },
      {
        type: 'h2',
        text: "三条终端各要的规格",
      },
      {
        type: 'table',
        caption: "果蔬粉进入供应链",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["固体饮料","分散、色泽、水分","冲调记录和COA"],
          ["营养棒","水分、颗粒、烘烤后的色泽","棒体小试"],
          ["代餐","与蛋白同杯的沉淀和风味","配方小试"],
          ["文件","每批COA、规格版本","随货文件包"],
        ],
      },
      {
        type: 'p',
        text: "季节性原料在合同里写可接受的批间色差。营养棒的烘烤温度可能改变色素，用成品工艺打样。代餐的蛋白来源和果粉来源同时写入配料。进入合格供应商名单时，提供一份从投料到COA的批档案。营养棒小试使用客户的烘烤条件，固体饮料小试使用客户的水温。两份小试都附批号。框架数量在小试和规格冻结之后再谈，交期以报价单为准。小试条件使用客户的水温和烘烤参数，并在记录上写批号。规格冻结之后再讨论框架数量，交期只采用报价单上的日期。框架协议不替代每批COA。",
      },
      {
        type: 'p',
        text: "资料顺序是规格和COA样张、样品、小试，然后才是框架数量。数量以报价为准。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-capability-steps.svg",
        alt: "果蔬粉进入下游供应链",
        caption: "果蔬粉按饮料、营养棒和代餐分别冻结规格。",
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
    imageAlt: '植物蛋白口感沉淀分散升级',
    inquiryProduct: '植物蛋白',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "豌豆蛋白", href: "/products/pea-protein-powder/" },
      { title: "植物蛋白", href: "/products/plant-protein/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "植物蛋白要改善口感、沉淀和分散时，按三步做：先换来源或粒度，再调整剪切，然后决定是否加入助分散配料。只提高蛋白添加量，杯底的粉感仍可能留着。对照用当前批次，每次只改一个因素。",
      },
      {
        type: 'h2',
        text: "口感升级的三步",
      },
      {
        type: 'table',
        caption: "蛋白分散与口感",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["选型","豌豆、大米或水解规格","来源与含量"],
          ["剪切","时间、速度、温度","中试记录"],
          ["复配","pH、盐和其他粉体的顺序","顺序试验"],
          ["验收","粉感词语和沉淀高度","同一冲调条件"],
        ],
      },
      {
        type: 'p',
        text: "助剂若使用，名称和用量进入配方档案，并符合目的国法规。沉淀来自蛋白还是果粉，用缺一试验区分。升级后的感官标准写入新规格版本。含量方法保持不变，避免改口感时同时改了检测口径。每次只改来源、剪切或加入顺序中的一项，沉淀高度和粉感词语与对照批并排写。三项都试完，把有效组合写成新版本规格，旧的感官标准停止使用。对照批的沉淀高度和粉感词语保留到新规格批准为止。新版本生效后，旧感官标准停止作为放行依据，避免两个标准同时有效。批准前对照批仍按旧标准放行。",
      },
      {
        type: 'p',
        text: "三步都有记录后，把有效的那一版冻结。下一班按同一冲调条件复核沉淀高度。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-powder-liquid.svg",
        alt: "植物蛋白口感沉淀分散升级",
        caption: "口感升级依次记录蛋白选型、剪切条件和复配顺序。",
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
    imageAlt: '果蔬粉色泽风味工艺环节',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "果蔬粉", href: "/products/fruit-veg-powder/" },
      { title: "番茄粉", href: "/products/tomato-powder/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "果蔬粉的色泽和风味会在加热、与氧气接触和仓储三个环节继续变化。干燥温度、粉碎发热、透明包装和仓库光照，都会改写货架上的颜色和香气。进厂时的感官只是起点。",
      },
      {
        type: 'h2',
        text: "三个环节各留一栏",
      },
      {
        type: 'table',
        caption: "色泽与风味的工艺环节",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["加热","干燥或杀菌的温度和时间","工序前后感官"],
          ["氧气","粉碎、混合时的暴露","密封方式"],
          ["仓储","光照、温度、时间","留样对照"],
          ["规格","色泽和风味是否列为放行感官","对照样编号"],
        ],
      },
      {
        type: 'p',
        text: "喷雾的受热历史通常长于冻干，风味比较要注明工艺。番茄、草莓、甜菜对热的表现不同，分品种留样。复配若长时间敞口，深色果粉会先显出色差。感官标准用词语和对照样，避免只有「正常」二字。干燥、粉碎、包装三栏若某一栏色泽变化明显，下一班只调整该栏条件并重新留样。番茄、草莓、甜菜分开建对照样，不共用一个「正常」描述。哪一栏色泽变化明显，下一班只调那一栏并重新留样。番茄、草莓、甜菜各自建立对照样，感官描述随品种分开，不共用一句评语。对照样编号打印在留样袋上，与感官表对应。",
      },
      {
        type: 'p',
        text: "在干燥、粉碎、包装旁边各留色泽备注。异常批可以回到具体环节复查。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-powder-liquid-risk.svg",
        alt: "果蔬粉色泽风味工艺环节",
        caption: "果蔬粉的颜色和风味在加热、氧气和仓储环节分别记录。",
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
    imageAlt: '喷雾与冻干成本结构',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '索取报价',
    related: [
      { title: "果蔬粉", href: "/products/fruit-veg-powder/" },
      { title: "冻干蓝莓粉", href: "/products/fruit-veg-powder/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "喷雾干燥的成本项主要是蒸发效率、连续开机和载体用量；冷冻干燥的成本项主要是冻结、真空时间和装盘量。用预算和终端定位倒推工艺，报价按这些项目分列。本文不提供单价，数字只出现在报价单上。",
      },
      {
        type: 'h2',
        text: "报价单上的成本分列",
      },
      {
        type: 'table',
        caption: "喷雾与冻干的成本项",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["喷雾","载体、浓度、连续生产","报价工艺栏"],
          ["冻干","周期、装盘量、蓬松度","报价工艺栏"],
          ["物流","体积对纸箱数和运费的影响","包装体积"],
          ["质量","两种路径都做水分和微生物","COA项目"],
        ],
      },
      {
        type: 'p',
        text: "载体同时影响成本和标签，喷雾报价写明载体名称。冻干粉更蓬松，体积写进包装资料后再估运费。同一水果的两份报价使用询盘里的同一数量，方便并排看。风味是否值得支付冻干成本，用小试结论和预算一起决定。体积数据用于估算纸箱数，载体名称用于标签审核。两列报价都包含水分和微生物检测。风味小试选定工艺后，把该工艺名称写入订单，避免生产沿用另一条路径。纸箱数按体积估算，标签按载体名称审核。选定工艺后把工艺名称写入订单和COA品名，生产不再改走另一条干燥路径。",
      },
      {
        type: 'p',
        text: "先看哪条工艺的报价落在预算区间，再用同一配方骨架做风味小试。两步都留下记录。",
      },
      {
        type: 'figure',
        src: "/images/news/news-powder-liquid.jpg",
        alt: "喷雾与冻干成本结构",
        caption: "喷雾与冻干的报价按载体、周期、体积和检测项目分列。",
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
    imageAlt: '代餐运动营养植物蛋白复配',
    inquiryProduct: '植物蛋白',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "豌豆蛋白", href: "/products/pea-protein-powder/" },
      { title: "大米蛋白", href: "/products/plant-protein/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "代餐和运动营养同时看每份蛋白克数、冲调后的分散和能连续饮用的口感。豌豆和大米的目录蛋白参考为≥80%。配方表把克数计算、粉感和风味放在一起，甜味剂和果粉按同一杯试喝。",
      },
      {
        type: 'h2',
        text: "克数、分散、口感同表",
      },
      {
        type: 'table',
        caption: "代餐与运动营养",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["每份蛋白","用含量和添加量计算","计算稿与成品复核"],
          ["分散","摇杯或搅拌的条件","沉淀记录"],
          ["口感","豆香、谷物味、甜感后味","试饮记录"],
          ["配料","蛋白、果粉、甜叶菊写全名","标签草稿"],
        ],
      },
      {
        type: 'p',
        text: "运动营养和代餐的声称按销售市场法规单独审核。蛋白添加量提高后，粉感试验要重做。配方含油脂粉时增加乳化观察。甜叶菊的后苦在高蛋白体系里单独打分。连续试饮的记录和实验室当天的打分都留档。连续试饮至少覆盖第二天的接受度，实验室当天分数单独保存。甜叶菊后苦、豆香和沉淀高度三项都超标时，先调添加量再考虑更换蛋白来源。声称文案不写入原料COA。第二天的试饮接受度单独记一栏。后苦、豆香或沉淀超标时，先调整添加量，再评估是否更换蛋白来源。声称不进入原料COA。",
      },
      {
        type: 'p',
        text: "配料全名、蛋白计算稿和同一冲调条件的沉淀记录，作为这一规格的附件。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-powder-liquid.svg",
        alt: "代餐运动营养植物蛋白复配",
        caption: "代餐和运动营养把蛋白克数、分散和口感写在同一配方表。",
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
    imageAlt: '果蔬粉微生物控制',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "果蔬粉", href: "/products/fruit-veg-powder/" },
      { title: "联系新维禾", href: "/contact/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "清洁标签减少防腐剂叙事时，果蔬粉的微生物控制仍靠原料卫生、干燥、包装和书面指标。菌落总数、大肠菌群、霉菌酵母和致病菌是否检测，以规格列出的项目为准。本文不写通用的CFU上限。",
      },
      {
        type: 'h2',
        text: "微生物栏怎么填",
      },
      {
        type: 'table',
        caption: "果蔬粉微生物",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["过程","清洗、干燥、过筛的卫生记录","过程记录"],
          ["指标","规格中的微生物项目和限度","该批报告"],
          ["包装","密封，降低吸潮后的风险","包材规格"],
          ["水分活度","合同要求时与微生物一起看","aw与水分"],
        ],
      },
      {
        type: 'p',
        text: "复配粉的微生物按混合后的成品批检测。致病菌项目一旦写入规格，缺项报告不能放行。客户成品若另有杀菌工序，原料规格仍按合同执行，除非双方把成品工艺写进同一份规格。限度来自合同或适用标准。报告逐项对应规格中的项目、方法和限度。混合工序之后重新取样。包装密封方式变更时，把微生物和水分一起复看。清洁标签页不替代这份报告。混合后重新取样检测。包装方式变更时，微生物和水分一起复看。清洁标签的对外语句与这份逐项报告分页存放。缺项报告退回补测，不先放行。",
      },
      {
        type: 'p',
        text: "清洁标签的市场语句单独成页。放行页只保留项目、方法和限度的对应关系。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-verify-metrics.svg",
        alt: "果蔬粉微生物控制",
        caption: "果蔬粉按书面微生物项目、包装和水分一起放行。",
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
    imageAlt: '植物蛋白异味掩蔽协同',
    inquiryProduct: '植物蛋白',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "豌豆蛋白", href: "/products/pea-protein-powder/" },
      { title: "植物蛋白", href: "/products/plant-protein/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "豌豆蛋白的豆香、菜粉的青草味，需要在原料筛选和配方里一起处理。只在成品里加香精，原料本身的风味记录仍要留下。规格里写明植物来源，感官用固定冲调条件打分。",
      },
      {
        type: 'h2',
        text: "异味从原料筛到配方",
      },
      {
        type: 'table',
        caption: "植物蛋白风味",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["来源","豌豆、大米或其他写全称","品名与COA"],
          ["筛选","豆香、青草味、苦味分栏","感官表"],
          ["配方","与果粉、甜味剂同杯试","同条件记录"],
          ["香精","使用时仍保留原料分","配方档案"],
        ],
      },
      {
        type: 'p',
        text: "冲调克重、水温和搅拌时间固定后，不同批次的豆香才可以比较。换来源时重做感官表，不沿用上一个植物的分数。香精名称和用量进入配方，并符合目的国法规。原料风味不合格时，先换规格或批次，再讨论香精。下一批到货用同一张感官表复核。分数超出约定时隔离，并记录是豆香、青草味还是苦味。感官表、来源声明和香精用量放在同一文件夹。下一批风味超出约定时先隔离，再决定换批或换来源。香精调整不覆盖原料风味的原始分数，两份记录保留到该版本停用。待检区的隔离标签写上原批号和感官表编号。采购核对是豆香、青草味还是苦味后，再决定放行或换批。",
      },
      {
        type: 'p',
        text: "感官表、来源和香精记录放在同一规格附件。复购按这张表验收风味。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-misread.svg",
        alt: "植物蛋白异味掩蔽协同",
        caption: "植物蛋白的异味控制同时留下原料感官和配方记录。",
      },
    ],
  },
  {
    slug: 'silymarin-80-qc',
    title: '水飞蓟提取物80%水飞蓟素：规格背后的检测方法与批次一致性保障',
    excerpt:
      '80% 水飞蓟素要同时写 HPLC 或紫外法、加和哪些峰、以什么对照品计。同一百分比下，水飞蓟宾占比仍要按批看。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-12',
    image: '/images/news/infographic-verify-metrics.svg',
    imageAlt: '水飞蓟素规格与检测一致性',
    inquiryProduct: '水飞蓟提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '水飞蓟提取物', href: '/products/milk-thistle-extract/' },
      { title: '水飞蓟素粉', href: '/products/silymarin-powder/' },
      { title: '产品目录', href: '/products/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '采购单上的「水飞蓟提取物 80% 水飞蓟素」经常只剩一个数字。水飞蓟素是水飞蓟（Silybum marianum）果实里一类黄酮木脂素的合称，色谱上至少要分开水飞蓟宾 A、水飞蓟宾 B、异水飞蓟宾 A、异水飞蓟宾 B、水飞蓟亭和水飞蓟宁。紫外法在约 288 nm 处对一个对照品读一个吸光度，HPLC 则把这些峰分开再加和。两套方法都可以写出 80%，写进合同的却是不同的承诺。批次一致性要在方法定下来之后，再看主要峰的比例有没有跑出约定范围。',
      },
      { type: 'h2', text: '一、80% 对应的是哪一种检测' },
      {
        type: 'p',
        text: '贸易里常见的紫外规格，是把提取物溶进甲醇一类溶剂，在约 288 nm 用紫外分光光度计对水飞蓟宾对照品定量。凡在这个波长有吸收的成分都会进入结果。HPLC 规格用同一波长做检测器，但先经过色谱柱。USP 水飞蓟提取物粉末专论用 HPLC，含量以水飞蓟宾（C25H22O10）计、按干燥品计算，结果应在标示量的 90.0%–110.0%。标示 80% 时，这条规则对应干燥品测定值 72.0%–88.0%。专论同时规定组成窗口：水飞蓟宾 A 与 B 之和占水飞蓟素的 40.0%–65.0%，异水飞蓟宾 A 与 B 之和占 10.0%–20.0%，水飞蓟亭与水飞蓟宁之和占 20.0%–45.0%。这些百分比是水飞蓟素内部的构成，写在粉末上那个 80% 旁边。',
      },
      {
        type: 'p',
        text: '中国药典对水飞蓟药材把水飞蓟宾作为含量指标。提取物合同若只写「水飞蓟素 ≥80%」，实验室无法判断该加和六个峰、只算水飞蓟宾，还是按紫外法出一个总数。花旗松素常出现在同一张色谱图上，是否计入 80%，要在规格里写明。USP 专论的水飞蓟素加和对应上述黄酮木脂素，花旗松素另看。',
      },
      {
        type: 'table',
        caption: '水飞蓟素 80%：两种写法各自锁住什么',
        headers: ['规格写法', '实际测定', '80% 代表的意思', '批次上还要看的'],
        rows: [
          ['紫外法 ≥80%', '约 288 nm，对照水飞蓟宾', '总吸收对应的水飞蓟素', '波长、溶剂、对照品批号'],
          ['HPLC ≥80%，六个峰加和', '288 nm，峰分开后加和', '指定黄酮木脂素之和', '各峰占比，尤其水飞蓟宾 A+B'],
          ['声明符合 USP 提取物粉末', 'HPLC，以水飞蓟宾计，干燥品', '标示量的 90%–110%', '组成是否落在专论窗口'],
          ['只写水飞蓟宾 ≥某值', 'HPLC，水飞蓟宾 A+B', '单一标志物，水飞蓟素全量另计', '与总水飞蓟素的比例'],
        ],
        note: 'USP 窗口引自水飞蓟提取物粉末专论，适用于声明符合该专论的物料。未声明时，以双方书面方法为准。新维禾批次含量以 COA 为准。',
      },
      { type: 'h2', text: '二、同一 80%，批次之间仍会不一样' },
      {
        type: 'p',
        text: '种子产地、采收和脱脂、提取之后，六个峰的相对高度会变。两批紫外法都报 80% 的粉末，HPLC 上水飞蓟宾 A+B 占水飞蓟素的比例可以一个靠近 40%，一个靠近 65%。下游若按「水飞蓟宾」折算每粒含量，投料量会对不上。批次一致性要先定总量方法，再定一个组成带，例如水飞蓟宾 A+B 占水飞蓟素的百分比落在双方写明的区间，色谱图随 COA 留存。',
      },
      {
        type: 'p',
        text: '放行项目建议和含量写在同一份规格里：植物种名与部位（水飞蓟果实或种子）、水分或干燥失重、炽灼残渣、残留溶剂、重金属、微生物。样品放行用的方法与大货放行用的方法保持同一套。中途从紫外法改成 HPLC，等于换了一份规格，需要重新确认样品。',
      },
      {
        type: 'figure',
        src: '/images/news/infographic-verify-metrics.svg',
        alt: '水飞蓟素规格与检测一致性',
        caption: '80% 先绑定方法，再绑定六个峰的组成。样品和大货用同一套放行。',
      },
      { type: 'h2', text: '三、询盘时建议一次写清的句子' },
      {
        type: 'p',
        text: '可以写成：水飞蓟（Silybum marianum）果实提取物；水飞蓟素（水飞蓟宾 A、水飞蓟宾 B、异水飞蓟宾 A、异水飞蓟宾 B、水飞蓟亭、水飞蓟宁之和）≥80%，HPLC，检测波长 288 nm，以水飞蓟宾计，干燥品；水飞蓟宾 A+B 占水飞蓟素的比例按约定区间；花旗松素不计入上述加和；残留溶剂与重金属按 COA。若客户文件要求紫外法，就明确写紫外分光光度法、波长和对照品，并注明该结果与 HPLC 加和分开归档。',
      },
      {
        type: 'ul',
        items: [
          '写明果实来源、HPLC 或紫外法、对照品和是否按干燥品计。',
          'HPLC 规格列出参与加和的峰，并约定水飞蓟宾占比区间。',
          '声明符合 USP 时，同时核对标示量的 90%–110% 和组成窗口。',
          '样品与大货使用同一方法，色谱图随批次留存。',
        ],
      },
      {
        type: 'p',
        text: '新维禾按书面规格提供水飞蓟提取物的样品和批次 COA。含量与组成以该批 COA 为准，规格名词停留在检测与放行，不延伸为功效承诺。',
      },
    ],
  },
  {
    slug: 'curcumin-nano-vs-standard',
    title: '姜黄素纳米化与标准化：两条技术路线的适用场景对比',
    excerpt:
      '标准化姜黄素锁的是姜黄素、脱甲氧基姜黄素和双脱甲氧基姜黄素的 HPLC 含量。需要在水里分散时，再看脂质体粉的含量、包封率和粒径。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-11-12',
    image: '/images/news/news-extract-formulation.jpg',
    imageAlt: '姜黄素标准化与纳米化路线对比',
    inquiryProduct: '姜黄素',
    inquiryIntent: '索取报价',
    related: [
      { title: '姜黄素', href: '/products/curcumin-powder/' },
      { title: '脂质体姜黄素', href: '/products/liposomal-curcumin/' },
      { title: '产品目录', href: '/products/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '姜黄素有两条经常被放在一起比的路。标准化解决的是粉末里有多少姜黄素类、批与批是否用同一把尺子。纳米化以及磷脂载体解决的是这只几乎不溶于水的粉末，在饮料和固体饮料里能不能分散。胶囊按含量投料时，标准化规格已经回答采购的问题。配方卡在沉淀、挂壁和染色时，再把载体规格拿出来比。两条路的合同字段不同，加工前的含量也要和加工后的含量分两行写。',
      },
      { type: 'h2', text: '一、标准化锁含量和组成' },
      {
        type: 'p',
        text: '目录中的姜黄素来自姜黄根茎，CAS 458-37-7，分子式 C21H20O6。橙黄色结晶性粉末，几乎不溶于水和乙醚，溶于乙醇、冰醋酸和碱液，碱性溶液呈红棕色，对光敏感。含量按 HPLC。合同要写明是姜黄素、脱甲氧基姜黄素、双脱甲氧基姜黄素三者合计，还是只算姜黄素单体。三者合计是贸易里最常见的「姜黄素类」口径；只写姜黄素时，脱甲氧基姜黄素和双脱甲氧基姜黄素仍在粉末里，数字要按单体单独计算。',
      },
      {
        type: 'p',
        text: '标准化适合按毫克投料的胶囊、片剂，以及油脂体系的软胶囊内容物。食品着色还要同时看色价和 HPLC 含量，色素用途与补充剂用途的规格分开写。批次一致性包括：三种成分的比例带、水分、残留溶剂、重金属、微生物，以及避光储存。含量目标按合同定制，以批次 COA 为准。',
      },
      { type: 'h2', text: '二、纳米化与脂质体解决的是水里的行为' },
      {
        type: 'p',
        text: '纳米化在询盘里常被用来指更小的粒径、纳米乳液，或把姜黄素做进磷脂载体。这些工艺改变的是分散和粒径，HPLC 含量仍然要单独测定。新维禾目录里可以报价的载体规格是脂质体姜黄素：姜黄素与磷脂包埋、均质、干燥、过筛。成品是黄色至橙黄色细粉，可分散于水，对光敏感。姜黄素含量按 HPLC，包封率与粒径按合同。',
      },
      {
        type: 'p',
        text: '脂质体描述的是囊泡结构。粒径是否落到纳米范围，看该批的粒径结果，两栏分开填写。包封之后，每克粉末里的姜黄素低于包封前的标准化粉末，因为磷脂和其他辅料占去了重量。配方按「每份多少毫克姜黄素」计算时，用的是成品粉的 HPLC 含量。沿用加工前的含量，会把剂量算高。包封率是否写入放行，由合同决定；没有约定方法的包封率数字，留在说明里，不当作放行项目。',
      },
      {
        type: 'table',
        caption: '标准化姜黄素与脂质体姜黄素的适用场景',
        headers: ['成品场景', '更匹配的规格', '合同里写清的项目'],
        rows: [
          ['胶囊、片剂，按含量投料', '标准化姜黄素粉', '三种姜黄素类合计或单体、HPLC、目标含量'],
          ['油脂体系、软胶囊内容物', '标准化姜黄素粉', '含量、色泽、溶剂残留、避光'],
          ['食品着色', '姜黄素（色素规格）', '色价与 HPLC 含量分开，按食品添加剂用途'],
          ['固体饮料、需要在水中分散', '脂质体姜黄素', '成品粉中的姜黄素含量、包封率方法、粒径是否放行'],
        ],
        note: '分散性描述的是粉末在水里的行为。吸收率和生物利用度需另有约定的实验，不在本规格的承诺范围内。指标以书面报价和批次 COA 为准。',
      },
      {
        type: 'figure',
        src: '/images/news/news-extract-formulation.jpg',
        alt: '姜黄素标准化与纳米化路线对比',
        caption: '含量用标准化规格写。水分散用脂质体规格写。两套数字分两行归档。',
      },
      { type: 'h2', text: '三、按剂型选路，再写询盘' },
      {
        type: 'ul',
        items: [
          '先写成品是胶囊、油脂软胶囊、着色还是含水固体饮料。',
          '标准化规格写明合计三种姜黄素类，或只计姜黄素单体。',
          '脂质体规格写成品粉的 HPLC 含量，并写包封率、粒径是否进入放行。',
          '两条路线的价格按各自含量比较，先把每份成品里的姜黄素毫克数算齐。',
        ],
      },
      {
        type: 'p',
        text: '新维禾可以按标准化姜黄素或脂质体姜黄素分别报价。请在询盘里写用途、目标含量和是否要求水分散。样品评价与大货放行使用同一套项目。',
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
    imageAlt: '植提掺假风险与检测防火墙',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "植物提取物", href: "/products/botanical-extract/" },
      { title: "水飞蓟提取物", href: "/products/milk-thistle-extract/" },
      { title: "葡萄籽 OPC", href: "/products/grape-seed-extract/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "植物提取物的掺假，常见是用更便宜的原料或外加的纯标志物去凑一个百分比。防住它靠的是鉴别方法、留样和异常结果的处理，不靠一句「保证纯天然」。供应商的检测能力要变成客户的防火墙，这些方法就得写进规格，并且样品与大货用同一套。",
      },
      {
        type: 'h2',
        text: "一、规格里用来挡掺假的项目",
      },
      {
        type: 'table',
        caption: "把检测写成防火墙",
        headers: ["风险类型","规格上的对策","例子"],
        rows: [
          ["只凑总吸收","改用能分开峰的 HPLC","水飞蓟素的六个黄酮木脂素、绿原酸的异构体"],
          ["外加单一标志物","同时看组成比例或指纹","水飞蓟宾在水飞蓟素中的占比"],
          ["物种替换","写拉丁学名，必要时做鉴别","蛹虫草与冬虫夏草分列"],
          ["批次异常","留样、超标调查、不得直接混批出货","含量或色谱与留样不一致时停放行"],
        ],
        note: "具体限度和是否做指纹，以书面规格为准。COA 记录该批结果。",
      },
      {
        type: 'p',
        text: "规格写明鉴别方法，样品和大货用同一套方法。异常结果进入不合格处理，不靠更换检测项目来得到一个百分比。本文不写掺假操作步骤。留样保留到客户完成复核。",
      },
      {
        type: 'p',
        text: "不合格处理单写明使用的鉴别方法。更换方法属于规格变更，不在同一张不合格单里直接改方法后放行。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-misread.svg",
        alt: "植提掺假风险与检测防火墙",
        caption: "防火墙是方法、留样和停放行。百分比本身挡不住掺假。",
      },
      {
        type: 'p',
        text: "新维禾按约定方法检测并留存批次记录。发现结果与规格不符时，该批不按合格放行。",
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
    imageAlt: 'COA TDS SDS 文件包分工',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "产品目录", href: "/products/" },
      { title: "在线询盘", href: "/contact/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "一套原料技术文件里，COA、TDS 和 SDS 做三件不同的事。COA 是这一批的检测结果。TDS 是产品规格和用途说明。SDS 是危险性沟通，按化学品分类编写。三份都要有，缺一页时审核会停；三份互相矛盾时，审核同样会停。",
      },
      {
        type: 'h2',
        text: "一、三份文件各自包含什么",
      },
      {
        type: 'table',
        caption: "COA、TDS、SDS",
        headers: ["文件","核心内容","不承担的功能"],
        rows: [
          ["COA","批号、方法、结果、结论","不代替下一班的结果"],
          ["TDS","外观、含量目标、用法、储存","不是某一批的检测报告"],
          ["SDS","危害分类、防护、运输信息","不证明含量合格"],
        ],
        note: "品名和含量定义在三份文件中保持一致。分类和运输信息以现行 SDS 为准。",
      },
      {
        type: 'p',
        text: "三份文件的品名、含量定义和版本号先核对再发送。COA只放这一批的结果，TDS放规格和用途，SDS放危险性沟通。缺一页或三页互相矛盾时，整包暂停。更新任何一页，另外两页同一天复核。",
      },
      {
        type: 'p',
        text: "发送前用核对表打勾：品名、含量定义、版本号。三格都勾完才发出。SDS的分类与TDS的用途冲突时，两页一起退回编制人，不单独替换其中一页。编制人改完后，三格重新打勾。",
      },
      {
        type: 'p',
        text: "核对表和三份文件一起打包，收到方按表核对页眉。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-verify-layers.svg",
        alt: "COA TDS SDS 文件包分工",
        caption: "COA 对批次，TDS 对规格，SDS 对危害沟通。三份用同一个品名。",
      },
    ],
  },
  {
    slug: 'medicine-food-homology-extract',
    title: '药食同源原料的提取物化：功能食品配方中的落地考量',
    excerpt:
      '食药物质目录写的是名称和部位。做成高含量提取物之后，配方要重核法律身份、每份标志成分、工艺适配和标签名称。',
    category: 'insight',
    categoryLabel: '行业洞察',
    date: '2026-11-10',
    image: '/images/news/news-extract-formulation.jpg',
    imageAlt: '药食同源提取物落地考量',
    inquiryProduct: '植物提取物',
    inquiryIntent: '索取报价',
    related: [
      { title: '绿原酸', href: '/products/chlorogenic-acid-powder/' },
      { title: '灵芝提取物', href: '/products/reishi-mushroom-extract/' },
      { title: '姜黄素', href: '/products/curcumin-powder/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '「药食同源」在监管文本里的正式说法，是按照传统既是食品又是中药材的物质。目录给出名称、拉丁学名和食用部位，有的还给出污染物限量。功能食品配方真正买到的，往往已经是提取、浓缩、干燥后的粉末，带一个标志成分百分比。从目录物质到这袋粉末，中间多了溶剂、浓缩倍数和标签名称。目录上有这个名字，只完成了核对的第一项。',
      },
      { type: 'h2', text: '一、目录锁的是物质和部位' },
      {
        type: 'p',
        text: '2002 年原卫生部公布的既是食品又是药品的物品名单包含金银花。国家卫生健康委 2019 年第 8 号公告纳入姜黄等物质，公开文本把姜黄的使用范围放在香辛料和调味品。2023 年第 9 号公告纳入灵芝和杜仲叶等 9 种物质：灵芝对应赤芝、紫芝的子实体，目录限量为例行的铅 ≤1.0 mg/kg、镉 ≤0.5 mg/kg、砷 ≤1.0 mg/kg、汞 ≤0.1 mg/kg；杜仲叶对应杜仲的干燥叶，铅限量为 ≤2.0 mg/kg，镉、砷、汞分别为 ≤0.5、≤1.0、≤0.1 mg/kg。这些限量写在目录物质上。',
      },
      {
        type: 'p',
        text: '提取物把可溶性成分浓缩之后，标志成分升高，部分污染物也可能升高。子实体公告限量要经过提取物自己的规格复核，再写入 COA。菌丝体不在 2023 年第 9 号公告写明的子实体部位里，身份单独确认。高含量绿原酸是一个纯化成分。金银花或杜仲叶在目录中，说明花或叶有传统食用背景；规格仍要写来源、部位和 HPLC 含量。',
      },
      { type: 'h2', text: '二、提取物化之后，配方要重算的四件事' },
      {
        type: 'p',
        text: '第一是法律身份。普通食品、保健食品、出口膳食补充剂用的是不同名单和文件。商业语境里的「功能食品」要先落到其中一种身份上。普通食品的标签和说明书不涉及疾病预防、治疗功能；保健食品的功能声称以注册或备案范围为准。品牌选定销售身份之后，供应商按该身份准备规格和批次文件。',
      },
      {
        type: 'p',
        text: '第二是每份里的标志成分。绿原酸按 HPLC，目录规格可以写到不低于 98%；灵芝多糖按紫外法（如苯酚-硫酸法），β-葡聚糖或其他标志物若要控制则按 HPLC，指标以合同为准。配方师用「每份含绿原酸多少毫克」或「每份含多糖多少毫克」折算投料，百分比和每份剂量要能互算。',
      },
      {
        type: 'p',
        text: '第三是工艺。绿原酸易溶于热水和乙醇，微溶于冷水，水溶液偏酸，对碱不稳定。灵芝提取物为棕黄至棕褐色粉末，多糖部分溶于热水，容易吸湿。姜黄素几乎不溶于水。固体饮料、茶饮、胶囊对溶解、颜色和吸湿的容忍度不同，规格要连同成品形态一起选。',
      },
      {
        type: 'p',
        text: '第四是标签名称。配料表写「金银花」、写「杜仲叶提取物」还是写「绿原酸」，对应的原料身份不同。灵芝子实体提取物与灵芝菌丝体提取物分两行写。姜黄作为香辛料，与高含量姜黄素用于补充剂，也分两行写。',
      },
      {
        type: 'table',
        caption: '目录物质与新维禾可询盘提取物的对应关系',
        headers: ['目录中的物质', '公告里的部位', '提取物化之后要另写的', '目录中的相关规格'],
        rows: [
          ['金银花（2002 年名单）', '花', '来源改为杜仲叶时重新确认；绿原酸 HPLC 含量', '绿原酸，HPLC ≥98%'],
          ['杜仲叶（2023 年第 9 号）', '叶', '叶的污染物限量与提取物规格分开', '绿原酸，来源可写杜仲叶'],
          ['灵芝（2023 年第 9 号）', '子实体（赤芝、紫芝）', '多糖方法；菌丝体单独确认身份', '灵芝提取物，多糖按紫外法'],
          ['姜黄（2019 年第 8 号）', '根茎，香辛料和调味品用途', '高含量姜黄素的销售身份按目的市场确认', '姜黄素，HPLC，含量按合同'],
        ],
        note: '限量摘自相应公告对目录物质的规定，单位 mg/kg。提取物的放行限度以书面规格和批次 COA 为准。本表不构成某一市场的原料批准。',
      },
      {
        type: 'figure',
        src: '/images/news/news-extract-formulation.jpg',
        alt: '药食同源提取物落地考量',
        caption: '先对名称和部位，再写提取物的含量、溶剂和标签名。',
      },
      { type: 'h2', text: '三、询盘里把身份和配方写在一起' },
      {
        type: 'ul',
        items: [
          '写销售地，以及普通食品、保健食品或出口膳食补充剂中的哪一种。',
          '写拉丁学名和部位，灵芝请标明子实体或菌丝体。',
          '写标志成分、方法和每份目标毫克数，便于折算投料。',
          '写成品形态（茶饮、固体饮料、胶囊），以便核对溶解、颜色和吸湿。',
        ],
      },
      {
        type: 'p',
        text: '新维禾按约定范围回复绿原酸、灵芝提取物和姜黄素的规格与批次 COA。目录身份和标签文本由品牌按目的市场确认。指标以书面报价和该批 COA 为准。',
      },
    ],
  },
  {
    slug: 'extract-category-layout-growth',
    title: '营养保健品市场增速下，哪些植物提取物品类值得提前布局',
    excerpt:
      '营养保健品仍在增长。值得先备规格的是能把检测方法写进合同的品类：标志成分提取物、姜黄素类和菌物多糖。',
    category: 'insight',
    categoryLabel: '行业洞察',
    date: '2026-11-10',
    image: '/images/news/infographic-cagr.svg',
    imageAlt: '植提品类布局观察',
    inquiryProduct: '植物提取物',
    inquiryIntent: '商务合作',
    related: [
      { title: '白藜芦醇', href: '/products/resveratrol-powder/' },
      { title: '姜黄素', href: '/products/curcumin-powder/' },
      { title: '灵芝提取物', href: '/products/reishi-mushroom-extract/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '营养保健和功能食品的公开讨论仍把这个市场放在增长区间。对原料企业，增速回答的是询盘会不会继续来，规格回答的是询盘来了能不能对上检测方法。值得提前布局的品类，是买家已经习惯用标志成分、方法和批次文件下单的那些。新名词在合同里写不出检测项目时，备货只增加库存。',
      },
      { type: 'h2', text: '一、先布局能写进合同的三类' },
      {
        type: 'p',
        text: '第一类是 HPLC 可以定量的标志成分。白藜芦醇按反式体 HPLC，规格带 50%–98%，顺式体按合同控制。芹菜素、迷迭香酸、绿原酸的目录规格是 HPLC 不低于 98%。芒果苷按 HPLC，规格带 60%–98%。水飞蓟素要写明紫外法还是六个黄酮木脂素的 HPLC 加和。这些品类的共同特点是：百分比旁边有对照品和色谱条件，样品与大货可以用同一把尺子复验。提前布局指的是方法、杂质或溶剂残留、批间色谱图先准备好，客户一锁含量就能放行。',
      },
      {
        type: 'p',
        text: '第二类是姜黄素类。它同时走食品着色和补充剂。标准化粉末用 HPLC 锁姜黄素、脱甲氧基姜黄素和双脱甲氧基姜黄素的合计或单体。配方需要在水里分散时，目录里对应的是脂质体姜黄素，合同改写成品粉含量、包封率和粒径。一个品类备两套规格，比临时把普通粉改名叫纳米化更稳。',
      },
      {
        type: 'p',
        text: '第三类是菌物多糖，重点是灵芝和蛹虫草。询盘在增加，但「多糖」可以是苯酚-硫酸紫外法的总糖，也可以是进一步约定的 β-葡聚糖。蛹虫草若要控制虫草素，则另按 HPLC。方法先写进规格，不同供应商的同一百分比才能比价，库存也才能按同一标准周转。布局这一类，先锁定测定方法和原料部位（灵芝要区分子实体与菌丝体），再谈放量。',
      },
      {
        type: 'table',
        caption: '三类适合提前准备规格的植物提取物',
        headers: ['品类', '目录里可询盘的例子', '布局时先准备的', '放量前要锁的一句'],
        rows: [
          ['HPLC 标志成分', '白藜芦醇、芹菜素、绿原酸、迷迭香酸、芒果苷、水飞蓟素', '方法、对照品、溶剂残留、批间色谱', '成分名 + HPLC 或紫外法 + 目标含量'],
          ['姜黄素类', '姜黄素、脂质体姜黄素', '三类姜黄素的计算口径；载体规格另页', '合计或单体；水分散则写包封率与粒径'],
          ['菌物多糖', '灵芝提取物、蛹虫草提取物', '多糖方法、部位、吸湿与微生物', '紫外法多糖，或另加 HPLC 标志物'],
        ],
        note: '品类取自新维禾产品目录中的规格写法。市场增速不是某一 SKU 的销量预测，含量以批次 COA 为准。',
      },
      {
        type: 'figure',
        src: '/images/news/infographic-cagr.svg',
        alt: '植提品类布局观察',
        caption: '增长说明询盘还在。能提前放上桌的，是方法和文件已经齐的品类。',
      },
      { type: 'h2', text: '二、布局是方法和文件，备货排在后面' },
      {
        type: 'p',
        text: '同一品类里，50% 与 98% 服务的剂型和成本结构不同，两档都要有自己的放行范围，客户换规格时处方按新含量重算。出口项目还要按收货市场准备 COA、TDS、SDS 和用途说明。公司持有的 ISO 9001、ISO 22000、清真和有机资质是企业资质，某一批货是否随附相应声明，以报价确认为准。',
      },
      {
        type: 'p',
        text: '只有商品名、没有标志成分的粉末，可以先用样品沟通外观和溶解。正式布局等检测方法写得出来再开始。把目录里已有 HPLC 或紫外法的规格先做深，比同时铺开多个新名字更接近增长带来的订单。',
      },
      { type: 'h2', text: '三、想对一下布局，询盘可以这样写' },
      {
        type: 'ul',
        items: [
          '点名品类：标志成分、姜黄素类或菌物多糖。',
          '写目标含量和方法，多糖请写紫外法或约定的葡聚糖方法。',
          '写主要成品形态和目的市场，便于确认文件清单。',
          '写未来六到十二个月的数量级，用于安排规格。',
        ],
      },
      {
        type: 'p',
        text: '新维禾按目录规格回复可供给的含量和文件。具体批次指标以书面报价和 COA 为准。',
      },
    ],
  },
  {
    slug: 'extract-claims-evidence',
    title: '从“有添加”到“有证据”：植物提取物在功能食品宣称中的角色演变',
    excerpt:
      '“有添加”说明配方里有这个名字。“有证据”要求物质、每份剂量和规格对得上。声称文本由品牌按销售市场确认。',
    category: 'insight',
    categoryLabel: '行业洞察',
    date: '2026-11-09',
    image: '/images/news/infographic-watershed.svg',
    imageAlt: '植提在宣称中的角色演变',
    inquiryProduct: '植物提取物',
    inquiryIntent: '商务合作',
    related: [
      { title: '植物提取物', href: '/products/botanical-extract/' },
      { title: '绿原酸', href: '/products/chlorogenic-acid-powder/' },
      { title: '白藜芦醇', href: '/products/resveratrol-powder/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '早年的功能食品包装常在配料附近写「添加某某提取物」。买家和审核现在接着问：添加的是哪一个物种、哪一个部位、每份里有多少标志成分、这句标签在销售市场是否允许出现。植物提取物在这套问题里的角色，从配方表上的一个名字，变成证据链里可以被复验的那一环。声称句子本身仍然由品牌撰写，并按市场法规确认。',
      },
      { type: 'h2', text: '一、「有添加」核对的是名字在不在' },
      {
        type: 'p',
        text: '有添加，指配料表或配方单能指出这袋粉末的商品名。它回答仓储和投料。后面还有四项要单独核对：拉丁学名和部位是否与标签一致，标志成分用什么方法定量，每一份成品折合多少毫克，销售地是否允许把这个含量写成一句功能或健康声称。白藜芦醇 50% 与 98%、绿原酸的不同检测方法、灵芝多糖的紫外总糖与另行约定的 β-葡聚糖，在「有添加」这一层可以共用一个商品名，在证据这一层是不同对象。',
      },
      { type: 'h2', text: '二、「有证据」要把四个对象对上' },
      {
        type: 'p',
        text: '品牌若引用一份资料来支持标签，资料里的原料和配方里的原料需要对上。对得上的四项是：物质（种与部位）、剂量（每份成品中的标志成分）、该市场允许的声称类型、资料所依据的那一个规格。资料用 HPLC 98% 的绿原酸，配方改投其他含量或换了植物来源，剂量和身份都要重算，原资料要按新规格重新核对。供应商交出的，是让这四项能被核对的规格、方法和批次 COA。',
      },
      {
        type: 'p',
        text: '市场把声称放在品牌一侧。中国《食品安全法》要求食品标签、说明书不涉及疾病预防、治疗功能，保健食品按其专门规定执行，功能声称以注册或备案范围为准。欧盟营养和健康声称由条例 (EC) No 1924/2006 管理，大量植物类声称仍在待定清单上，论文结果印上包装之前要先看该声称是否被允许。美国膳食补充剂的结构/功能声称由品牌负责，并与疾病声称区分。三套规则里，提取物的检测报告证明成分和含量；某句广告是否获准，由品牌按销售市场确认。',
      },
      {
        type: 'table',
        caption: '从标签用语看，提取物提供什么、品牌确认什么',
        headers: ['标签上的话', '提取物规格需要提供的', '品牌按市场确认的'],
        rows: [
          ['添加了某种提取物', '种名、部位、含量、方法', '这个名字能否标在该市场的配料表'],
          ['每份含标志成分若干毫克', 'HPLC 或紫外法，便于折算投料', '成品检测是否达到标示量'],
          ['一句功能或健康声称', '与所引资料相同的规格说明', '该市场是否允许这句声称'],
          ['更换纯度或载体后沿用原资料', '新旧规格的含量对照', '剂量和身份是否仍然对得上'],
        ],
        note: '新维禾提供书面规格和批次 COA。声称文本、广告和注册备案由品牌按其销售市场办理。',
      },
      {
        type: 'figure',
        src: '/images/news/infographic-watershed.svg',
        alt: '植提在宣称中的角色演变',
        caption: '提取物负责把成分和含量做成可复验的规格。声称是否能上包装，按销售市场确认。',
      },
      { type: 'h2', text: '三、询盘时写上标签准备怎么用' },
      {
        type: 'ul',
        items: [
          '写这批原料准备支持配料表名称、每份含量，还是一句已经拟定的声称。',
          '写销售地，以及普通食品、保健食品或出口膳食补充剂。',
          '写标志成分、方法和成品中的目标毫克数。',
          '若已有外部资料，写明资料所用的规格，便于核对是否为同一物质。',
        ],
      },
      {
        type: 'p',
        text: '新维禾按约定范围提供植物提取物的规格说明和批次文件，便于品牌把配方和资料对齐。技术名词和含量结果保持在规格之内，不写成健康功效承诺。',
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
    imageAlt: '草莓冻干与喷雾粉差异',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '索取报价',
    related: [
      { title: "冻干草莓粉", href: "/products/fruit-veg-powder/" },
      { title: "草莓粉", href: "/products/strawberry-powder/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "目录里的冻干草莓粉和草莓粉可以按同一水果对照。冻干路径常用来保留草莓香气和红色，喷雾路径更偏向产量，并可能带有载体。颜色、风味和分散要在同一水温、同一克重下并排看。",
      },
      {
        type: 'h2',
        text: "草莓两种工艺分列比较",
      },
      {
        type: 'table',
        caption: "草莓冻干粉与喷雾粉",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["颜色","同一光源下并排看红色","色泽照片与批号"],
          ["风味","草莓香气和熟味分栏","感官记录"],
          ["分散","同一克重、同一水温的沉淀","冲调记录"],
          ["规格","冻干单列；喷雾写明载体","两份COA"],
        ],
      },
      {
        type: 'p',
        text: "报价按工艺分成两行，避免一个价格对应两种粉。冻干粉更蓬松，同样重量占用更大体积，内袋尺寸单独确认。喷雾粉的载体会影响标签。水分和微生物按各自书面规格放行，两份上限只有合同写明共用时才共用。试喝表写水量、温度和静置分钟数。香气弱、颜色褐、杯底沉淀多，分别对应风味、色泽和分散三列，方便决定保留哪一条工艺。复购订单引用试喝表编号。若香气和颜色都倾向冻干，而预算倾向喷雾，把两列报价和试喝分数放在同一页交给决策。订单只保留最终选定的工艺名称。",
      },
      {
        type: 'p',
        text: "用同一饮料骨架只替换草莓粉工艺，记录颜色、香气和杯底沉淀。复购时按这张表指定工艺。",
      },
      {
        type: 'figure',
        src: "/images/news/news-powder-liquid.jpg",
        alt: "草莓冻干与喷雾粉差异",
        caption: "草莓冻干粉与喷雾粉按颜色、风味和分散并排报价。",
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
    imageAlt: '蓝莓汁粉与果粉应用区别',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '索取报价',
    related: [
      { title: "蓝莓汁粉", href: "/products/fruit-veg-powder/" },
      { title: "蓝莓粉", href: "/products/blueberry-powder/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "蓝莓汁粉的目录规格是果汁粉，蓝莓粉是天然果粉，另有冻干蓝莓粉。汁粉来自果汁干燥，果粉带有更多果肉成分，杯中的酸度、色泽和悬浮感需要分开试。三种形态的COA不互换。",
      },
      {
        type: 'h2',
        text: "汁粉、果粉、冻干粉",
      },
      {
        type: 'table',
        caption: "蓝莓三种形态",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["果汁粉","强调汁感、酸度和可溶成分","蓝莓汁粉COA"],
          ["果粉","保留果肉质地，适合烘焙点缀","蓝莓粉COA"],
          ["冻干果粉","受热历史更短的风味方案","冻干蓝莓粉COA"],
          ["应用","饮料、烘焙或营养粉写进询盘","对应形态的小试"],
        ],
      },
      {
        type: 'p',
        text: "深紫色在酸性饮料里仍要记录pH和是否见光。汁粉和果粉的沉淀高度分开写。复配粉里更换形态后，色差试验重做。询价写明是汁、果还是冻干，到货品名与询价行一致。烘焙用果粉时看烤箱后的紫色是否发灰；饮料用汁粉时看酸度和澄清度。两种小试的照片与批号放在同一页，采购选定形态后，规格名称里写上汁粉、果粉或冻干粉。选定形态后，在规格名称中写上汁粉、果粉或冻干粉。后续复购、标签和COA都使用这一全称，避免三种蓝莓粉在仓库里混放。",
      },
      {
        type: 'p',
        text: "澄清或高酸饮料优先评估汁粉。需要果肉颗粒时评估果粉和冻干粉，并把形态写进规格名称。",
      },
      {
        type: 'figure',
        src: "/images/news/news-powder-liquid.jpg",
        alt: "蓝莓汁粉与果粉应用区别",
        caption: "蓝莓汁粉、果粉和冻干粉按应用场景分开报价。",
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
    imageAlt: '甜菜根粉色泽保持因素',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "甜菜根粉", href: "/products/beetroot-powder/" },
      { title: "甜菜根红", href: "/products/food-additive/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "甜菜根的红色对热、光、pH和金属离子敏感。甜菜根粉是全粉规格，甜菜根红是色素规格，保持色泽前先写清用的是哪一个。干燥、杀菌和包装透光都会留在成品颜色里。",
      },
      {
        type: 'h2',
        text: "色泽要一起看的环节",
      },
      {
        type: 'table',
        caption: "甜菜根色泽",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["规格","全粉或甜菜根红","品名与COA"],
          ["受热","干燥、巴氏或烘焙的温度时间","加热前后色泽"],
          ["pH与金属","饮料pH、是否接触铁铜","变色工序"],
          ["储存","避光、密封、防潮","留样色泽"],
        ],
      },
      {
        type: 'p',
        text: "运动配方常用甜菜根全粉，调色配方可能用甜菜根红，标签上的名称不同。高温烘焙会改变红色，烘焙应用单独打样。色泽限度若写入合同，同时写观察光源和对照样编号。生产当日留一份避光样，货架周期再并排看。若成品是透明瓶，增加光照留样；若经过热灌装，增加受热前后的色泽照片。金属罐或含铁水质在中试里单独观察。对照样的保存条件写在规格附件。透明包装增加光照留样，热灌装增加受热前后照片。两份留样的保存条件写进规格附件，货架投诉时按同一光源并排复核。投诉样品与留样使用同一编号，并记录开袋日期。",
      },
      {
        type: 'p',
        text: "褪色出现在受热工序还是仓库，决定下一步是调工艺还是换包装。两份留样放在同一光源下比较。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-powder-liquid-risk.svg",
        alt: "甜菜根粉色泽保持因素",
        caption: "甜菜根色泽由规格、受热、pH、金属和光照共同记录。",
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
    imageAlt: '羽衣甘蓝粉与菠菜粉应用',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '索取报价',
    related: [
      { title: "羽衣甘蓝粉", href: "/products/fruit-veg-powder/" },
      { title: "菠菜粉", href: "/products/spinach-powder/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "羽衣甘蓝粉和菠菜粉都是绿色菜粉，风味和纤维感不同。配方要分开记录绿色是否发黄、青草味或叶片味，以及固体饮料里的沉淀。本文不编造维生素或矿物质的毫克数，营养数据以检测报告为准。",
      },
      {
        type: 'h2',
        text: "两种绿粉分栏打分",
      },
      {
        type: 'table',
        caption: "羽衣甘蓝粉与菠菜粉",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["色泽","并排看绿色是否发黄","照片与批号"],
          ["气味","青草味、叶片味分栏","感官记录"],
          ["分散","同一克重下的沉淀","冲调条件"],
          ["规格","两种品名各自的COA","水分与微生物"],
        ],
      },
      {
        type: 'p',
        text: "与蛋白同杯时，沉淀可能来自菜粉纤维，记录里写明完整配方。酸性饮品会改变绿色，单独打样。报价写清用途是固体饮料、压片还是烘焙。选定一种后，配料名称与到货品名一致。压片看绿色在压力和辅料中的变化，固体饮料看静置后的分层。两套结果不要互相代替。报价单上的品名与试喝使用的粉一致，避免标签写甘蓝、到货是菠菜。压片看片芯绿色，固体饮料看静置分层，两套结果分开归档。报价品名、试喝样品和到货品名使用同一个名称，防止甘蓝与菠菜装错。到货按报价品名核对内外包装，不一致则整批隔离。",
      },
      {
        type: 'p',
        text: "先固定饮料骨架，再分别加入两种菜粉，比较颜色和气味。试喝表随报价归档。",
      },
      {
        type: 'figure',
        src: "/images/news/news-powder-liquid.jpg",
        alt: "羽衣甘蓝粉与菠菜粉应用",
        caption: "羽衣甘蓝粉和菠菜粉按色泽、气味和分散分别报价。",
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
    imageAlt: '番茄粉色泽风味分散平衡',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '索取报价',
    related: [
      { title: "番茄粉", href: "/products/tomato-powder/" },
      { title: "果蔬粉", href: "/products/fruit-veg-powder/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "番茄粉要同时看红色、番茄甜酸和在饮料或酱体里的分散。目录规格是天然果蔬粉，用于调味和固体饮料。干燥路径若规格未写明，询盘里确认是喷雾还是冻干，受热历史会改变颜色和风味。",
      },
      {
        type: 'h2',
        text: "色泽、风味、分散一起试",
      },
      {
        type: 'table',
        caption: "番茄粉应用",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["色泽","红色或橙红，记录褐变","加热前后对照"],
          ["风味","番茄甜酸和焦糊味分栏","感官记录"],
          ["分散","饮料沉淀或酱体结块","应用小试"],
          ["工艺","询盘确认干燥路径","COA与工艺说明"],
        ],
      },
      {
        type: 'p',
        text: "调味酱侧重风味和色泽，固体饮料还要看杯底沉淀。金属离子和长时间受热会把红色推向褐色。与其他果粉复配时，番茄比例影响整批色差。若有盐或载体，写进规格再上标签。固体饮料记录杯底沉淀高度，酱体记录是否结块和甜酸是否还在。褐变出现在干燥工序还是客户加热工序，用两份照片区分。确认后再把干燥路径写进订单。杯底沉淀和酱体褐变用两张照片记录。褐变若出现在客户加热步骤，在规格里增加应用提示；若出现在干燥步骤，则回到工艺记录复查该批。订单写明喷雾或冻干，与COA工艺说明一致后再排产。",
      },
      {
        type: 'p',
        text: "留一杯冲调样品和一份酱体小试。报价按更接近成品的那份工艺确认。",
      },
      {
        type: 'figure',
        src: "/images/news/news-powder-liquid.jpg",
        alt: "番茄粉色泽风味分散平衡",
        caption: "番茄粉用小试平衡色泽、番茄风味和分散。",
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
    imageAlt: '灵芝多糖不同规格对开发的含义',
    inquiryProduct: '植物提取物',
    inquiryIntent: '索取报价',
    related: [
      { title: "灵芝提取物", href: "/products/reishi-mushroom-extract/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "灵芝提取物的多糖规格直接决定投料量。目录中的测定是紫外分光光度法，例如苯酚-硫酸法；若合同要 β-葡聚糖或其他标志物，再按 HPLC 或相应专属方法，限度以合同为准。棕黄至棕褐色粉末，多糖部分溶于热水，容易吸湿。子实体与菌丝体是两种原料，多糖数字不能互相代替。",
      },
      {
        type: 'h2',
        text: "一、多糖专属检测要先选口径",
      },
      {
        type: 'p',
        text: "苯酚-硫酸法测的是水解后能与试剂反应的总糖，蛋白、其他糖和一些辅料都可能贡献读数。β-葡聚糖专属方法只计算约定的葡聚糖结构，百分比通常低于同一份样品的总糖紫外结果。开发前把口径写成一句：灵芝子实体提取物，多糖 ≥ 约定值，苯酚-硫酸法，以葡萄糖计；或者另写 β-葡聚糖方法和对照。没有这句，30% 与 50% 无法比较，处方也无法缩放。",
      },
      {
        type: 'table',
        caption: "不同多糖规格对开发的含义",
        headers: ["规格口径","投料","还要一起定的"],
        rows: [
          ["紫外法总多糖，较低百分比","同样毫克多糖需要更多粉末","吸湿、颜色、微生物"],
          ["紫外法总多糖，较高百分比","粉末用量下降","纯化是否改变溶解和气味"],
          ["β-葡聚糖或其他 HPLC 标志物","按该标志物的毫克数投料","与总多糖分列，不互相折算"],
        ],
        note: "工艺路径为子实体提取、浓缩、醇沉或纯化、干燥。菌丝体提取物单独建规格。含量以 COA 为准。",
      },
      {
        type: 'figure',
        src: "/images/news/news-extract-formulation.jpg",
        alt: "灵芝多糖不同规格对开发的含义",
        caption: "先锁定多糖测定方法，再比较百分比和投料量。",
      },
      {
        type: 'h2',
        text: "二、用在哪种成品",
      },
      {
        type: 'p',
        text: "茶饮和固体饮料看热水分散和吸湿。胶囊和片剂看堆密度和颜色。功能食品标签若写多糖毫克数，用的必须是合同里的那一种方法，成品检测与原料 COA 使用同一口径。新维禾按书面规格提供灵芝提取物，多糖结果留在检测项里，不写成功效。",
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
    imageAlt: '蛹虫草与冬虫夏草区别示意',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "蛹虫草提取物", href: "/products/cordyceps-militaris-extract/" },
      { title: "冬虫夏草提取物", href: "/products/cordyceps-sinensis-extract/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "蛹虫草是 Cordyceps militaris，冬虫夏草是 Ophiocordyceps sinensis。两者都可以被叫做虫草，物种、栽培方式和标志物并不相同。询盘只写「虫草提取物」，供应商无法判断该按哪一套指标报价。目录中的虫草提取物默认对应蛹虫草子实体；冬虫夏草提取物按单独品名询盘。",
      },
      {
        type: 'h2',
        text: "一、来源、指标和用途对照",
      },
      {
        type: 'p',
        text: "蛹虫草可以人工栽培子实体。多糖按紫外法；需要控制虫草素（cordycepin，CAS 73-03-0）时按 HPLC，限度以 COA 为准。冬虫夏草是另一种真菌，野生资源与栽培菌丝或子实体的商品路径不同，历史上常用腺苷等核苷作参照，虫草素并不是它的典型高含量标志物。用虫草素高低判断「是不是冬虫夏草」，会把两个物种混成一个规格。",
      },
      {
        type: 'table',
        caption: "蛹虫草与冬虫夏草",
        headers: ["项目","蛹虫草 Cordyceps militaris","冬虫夏草 Ophiocordyceps sinensis"],
        rows: [
          ["原料","栽培子实体，目录工艺为提取、浓缩、干燥","单独品名，不与蛹虫草共用规格"],
          ["常见指标","多糖（紫外法）；虫草素可按 HPLC 另控","按该物种约定的核苷或多糖，不默认虫草素"],
          ["粉末","黄褐色，部分溶于热水，吸湿","以外观和该批 COA 为准"],
          ["询盘写法","写明蛹虫草子实体和指标","写明冬虫夏草和指标，不写笼统的虫草"],
        ],
        note: "两种原料的价格和市场认知不同。指标以各自书面规格和批次 COA 为准，不延伸为功效比较。",
      },
      {
        type: 'figure',
        src: "/images/news/news-extract-formulation.jpg",
        alt: "蛹虫草与冬虫夏草区别示意",
        caption: "下单前写拉丁学名。蛹虫草的虫草素规格不能套到冬虫夏草上。",
      },
      {
        type: 'p',
        text: "应用定位也分开写。蛹虫草提取物按多糖或虫草素进入膳食补充剂和功能食品的配方计算。冬虫夏草相关原料在标签、价格和文件上单独成行。同一配方里如果两种都用，配料表写两个名称。",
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
    imageAlt: '云芝多糖标准化示意',
    inquiryProduct: '植物提取物',
    inquiryIntent: '索取报价',
    related: [
      { title: "云芝提取物", href: "/products/coriolus-versicolor-extract/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "云芝提取物进入功能食品，核心规格是多糖标准化。目录测定为紫外分光光度法。合同若要求多糖肽，则同时约定蛋白和多糖的方法，限度以 COA 为准。原料是云芝子实体，棕黄色粉末，多糖部分溶于热水，容易吸湿。",
      },
      {
        type: 'h2',
        text: "一、多糖标准化写进开发规格",
      },
      {
        type: 'p',
        text: "功能食品配方需要的是每份多少毫克多糖，或每份多少毫克多糖肽。紫外法多糖以葡萄糖或合同指定的对照计算。多糖肽不是「多糖再取一个昵称」，它要求蛋白与多糖两个结果同时成立。开发时选定一种口径，投料、成品检测和标签用同一个数。",
      },
      {
        type: 'table',
        caption: "云芝提取物在配方里要先定的项目",
        headers: ["项目","规格写法","配方上的用途"],
        rows: [
          ["多糖","紫外法，目标百分比，对照品","折算每份多糖毫克数"],
          ["多糖肽","蛋白方法 + 多糖方法","两个结果都进入放行"],
          ["粉体","80 目，吸湿，密封","固体饮料和胶囊分别看分散和水分"],
          ["卫生","微生物、重金属","按目的市场的书面限度"],
        ],
        note: "工艺为子实体提取、浓缩纯化、干燥、过筛、包装。含量以批次 COA 为准。",
      },
      {
        type: 'figure',
        src: "/images/news/news-extract-formulation.jpg",
        alt: "云芝多糖标准化示意",
        caption: "云芝先写多糖方法。需要多糖肽时，蛋白和多糖一起放行。",
      },
      {
        type: 'p',
        text: "批次一致性看多糖结果是否落在目标带内，以及颜色、水分是否可接受。更换纯化步骤后重新打样。规格名词留在检测和投料，不写成功能声称。",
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
    imageAlt: '绿茶EGCG含量与稳定性关注点',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "绿茶提取物 EGCG", href: "/products/egcg-powder/" },
      { title: "抹茶粉", href: "/products/matcha-powder/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "EGCG 是表没食子儿茶素没食子酸酯，CAS 989-51-5，来自绿茶叶。目录含量按 HPLC，可同时报告其他儿茶素；咖啡因如需控制，按合同限度。类白至浅褐色粉末，溶于水、乙醇和 DMSO。中性和碱性水溶液中不稳定，对光、氧和高温敏感。",
      },
      {
        type: 'h2',
        text: "一、儿茶素含量与加工稳定性分开写",
      },
      {
        type: 'p',
        text: "HPLC 规格写 EGCG 单酯的目标值，还是写儿茶素合计，合同里选一种作为投料依据，另一种可以作为组成信息。抹茶粉是茶叶粉末，EGCG 提取物是纯化后的成分，两者的添加量和颜色不在一条规格上比较。饮料和烘焙会遇到热、氧和 pH。询盘写加工最高温度、成品 pH 和是否需要避光包装，供应端才能确认这一档 HPLC 含量是否还要配合更严的咖啡因、水分和残留溶剂。",
      },
      {
        type: 'table',
        caption: "EGCG 规格在应用里要追加的条件",
        headers: ["应用","含量怎么写","稳定性上要问的"],
        rows: [
          ["胶囊、片剂","EGCG HPLC 目标值","避光、干燥、咖啡因是否设限"],
          ["功能饮料","同上，并写每份毫克数","pH、加热工序、溶解后的颜色"],
          ["与抹茶同时使用","提取物与茶粉分两行","颜色和咖啡因不要混在一个百分比里"],
        ],
        note: "含量以批次 COA 为准。稳定性结论以约定试验为准，不由含量百分比自动推出。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-verify-metrics.svg",
        alt: "绿茶EGCG含量与稳定性关注点",
        caption: "EGCG 用 HPLC 写含量。加工温度、pH 和咖啡因是另一组合同字段。",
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
    imageAlt: 'HPLC与UV检测选择示意',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "白藜芦醇", href: "/products/resveratrol-powder/" },
      { title: "葡萄籽 OPC", href: "/products/grape-seed-extract/" },
      { title: "绿原酸", href: "/products/chlorogenic-acid-powder/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "HPLC 先把成分在色谱柱上分开，再按对照品计算指定峰的含量。紫外分光光度法测量溶液在某一波长的吸收，或经过显色后的吸收，凡在该条件下有响应的物质都进入结果。两个百分比可以印在同一份报价上，却不能当作同一个数。采购按要锁住的对象选择方法，并把方法名称写进规格。",
      },
      {
        type: 'h2',
        text: "一、两种检测各回答什么",
      },
      {
        type: 'p',
        text: "需要区分异构体、相近黄酮或「这一个峰」时，用 HPLC。反式白藜芦醇与顺式体、芹菜素与木犀草素、绿原酸的 5-位异构体与其他咖啡酰奎尼酸，都靠色谱分开。需要控制一大类的总量时，紫外法更常见：灵芝和云芝的多糖可用苯酚-硫酸法，葡萄籽原花青素可用香草醛-盐酸法。高纯度单体规格，例如芹菜素、迷迭香酸、绿原酸的 98%，目录采用 HPLC。",
      },
      {
        type: 'table',
        caption: "采购时按目标选 HPLC 或紫外法",
        headers: ["合同要锁的","更匹配的方法","目录中的例子"],
        rows: [
          ["某一个峰或异构体","HPLC，对照品","白藜芦醇反式体、芹菜素、EGCG、绿原酸"],
          ["一大类的总量","紫外法或显色法","多糖的苯酚-硫酸法、OPC 的香草醛-盐酸法"],
          ["两种都要","分列两个结果","葡萄籽可按合同选紫外法或 HPLC"],
        ],
        note: "方法不同的百分比不能换算。样品和大货使用同一方法。结果以批次 COA 为准。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-verify-metrics.svg",
        alt: "HPLC与UV检测选择示意",
        caption: "HPLC 锁指定峰。紫外法锁约定条件下的总响应。规格里写明是哪一种。",
      },
      {
        type: 'h2',
        text: "二、写进询盘的一句",
      },
      {
        type: 'p',
        text: "可以写成：标志成分名称，目标百分比，HPLC 或紫外法，对照品，检测波长或显色条件，按干燥品或按原样。只写「≥98%」或「高含量」，实验室无法选择积分方式。新维禾按书面方法出具 COA。",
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
    imageAlt: '有机与普通植提采购区别',
    inquiryProduct: '植物提取物',
    inquiryIntent: '商务合作',
    related: [
      { title: "植物提取物", href: "/products/botanical-extract/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "有机植物提取物和普通植物提取物可以具有同一个标志成分和同一个 HPLC 百分比。差别在认证范围和这批原料是否落在证书覆盖的产品里。普通规格不能通过更换标签变成有机。新维禾的 USDA 有机资质是企业资质，不能自动套到每一个 SKU、每一批货。",
      },
      {
        type: 'h2',
        text: "一、采购审核看证书范围，不看纯度形容词",
      },
      {
        type: 'table',
        caption: "有机提取物与普通提取物",
        headers: ["审核项","有机规格","普通规格"],
        rows: [
          ["原料","来自认证范围内的有机原料","按常规原料规格"],
          ["证明","证书覆盖该产品名称，批次按约定提供声明","COA 与 TDS，不声称有机"],
          ["含量","方法与普通规格一样要写清","方法与目标含量"],
          ["换证或过期","重新确认范围和有效期","不受有机证书影响"],
        ],
        note: "证书编号、范围和有效期以在期证书为准。含量以批次 COA 为准。",
      },
      {
        type: 'p',
        text: "下单前核对证书覆盖的产品名单是否包含该SKU。不在名单内的批次按普通规格放行，标签不使用有机字样。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-us-questions.svg",
        alt: "有机与普通植提采购区别",
        caption: "有机是认证链。含量方法两条路线都要写。改标签不会把普通货变成有机货。",
      },
      {
        type: 'ul',
        items: [
          "询盘写明必须是有机，并写销售国接受的认证类型。",
          "核对证书上的产品名称与订单品名一致。",
          "要求该批随附的声明在报价里确认，不默认每批都有。",
          "有机与普通货分批储存、分批出 COA。",
        ],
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
    imageAlt: '欧盟重金属要求应对要点',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "植物提取物", href: "/products/botanical-extract/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "欧盟食品中某些污染物的最高限量由法规 (EU) 2023/915 规定，它取代了 (EC) No 1881/2006。法规要求，附件列出的食品若污染物超过相应最高限量，不得投放市场，也不得作为食品原料或食品配料使用。植物提取物出口到欧盟食品用途时，要先确认限量落在成品上还是落在某一类原料上，再把检测项目写进规格。",
      },
      {
        type: 'h2',
        text: "一、食品补充剂条目里与金属有关的限量",
      },
      {
        type: 'p',
        text: "附件对食品补充剂单列了铅和镉。铅的最高限量是 3.0 mg/kg。镉对一般食品补充剂是 1.0 mg/kg；若产品至少 80% 由干燥海藻、海藻制品或干燥双壳贝类构成，镉的最高限量是 3.0 mg/kg。汞在同一附件中对食品补充剂另有最高限量 0.10 mg/kg。这些数字针对的是投放到市场的食品补充剂。提取物作为配料时，品牌按添加量核算成品是否仍不超过相应条目；原料规格是双方为了守住成品限量而约定的控制线，通常按每公斤提取物单独书写，不把成品限量原样抄成原料放行线。",
      },
      {
        type: 'table',
        caption: "(EU) 2023/915 与提取物询盘直接相关的金属条目",
        headers: ["条目","对象","最高限量"],
        rows: [
          ["铅，食品补充剂","作为食品补充剂投放市场的产品","3.0 mg/kg"],
          ["镉，食品补充剂","一般食品补充剂","1.0 mg/kg"],
          ["镉，特定构成","至少 80% 为干燥海藻、海藻制品或干燥双壳贝类","3.0 mg/kg"],
          ["汞，食品补充剂","作为食品补充剂投放市场的产品","0.10 mg/kg"],
        ],
        note: "限量摘自 (EU) 2023/915 附件中食品补充剂的相应规定，适用于投放市场的补充剂。提取物原料的合同限度另议，检测结果以批次 COA 为准。法规如有修订，以欧盟官方文本为准。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-us-questions.svg",
        alt: "欧盟重金属要求应对要点",
        caption: "先确认限量适用的是补充剂成品还是某一类原料，再定提取物的检测项目。",
      },
      {
        type: 'h2',
        text: "二、出口规格里建议写上的句子",
      },
      {
        type: 'ul',
        items: [
          "写用途是欧盟食品补充剂的配料，并写预计添加量，便于核算成品。",
          "写铅、镉、汞的检测方法和合同限度，方法与欧盟官方抽样检测可以对照。",
          "海藻类提取物单独确认是否落入镉的 3.0 mg/kg 那一档。",
          "法规修订后更新规格版本，不用旧报价里的限量覆盖新批次。",
        ],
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
    imageAlt: '中美植提合规文件准备示意',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "植物提取物", href: "/products/botanical-extract/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "中美植物提取物贸易里，供应商准备的是能对上订单用途的文件，而不是把档案室里所有扫描件一次寄出。出口侧通常包括商业发票、装箱单、提单或空运单、原产地证，以及该批的 COA、规格书和按需要提供的 SDS。美国进口侧的食品安全责任主要在美国进口商：食品设施注册、预先通知、境外供应商验证（FSVP）由法规分配给相应的美国主体。供应商提供的是让这些义务能够被核对的规格、批次记录说明和检测报告。",
      },
      {
        type: 'h2',
        text: "一、按订单用途准备的文件",
      },
      {
        type: 'table',
        caption: "植提出口美国时常见的文件分工",
        headers: ["文件","谁通常出具或持有","里面必须和订单一致的"],
        rows: [
          ["发票、箱单、提单、原产地证","出口方与承运人","品名、数量、批次、原产国"],
          ["COA、TDS、SDS","生产或供应方","成分定义、方法、含量、版本"],
          ["预先通知、FSVP、设施注册","美国进口商或法规指定的主体","供应商提供规格和批次信息供其完成"],
          ["新膳食成分通知（NDI）","美国的膳食补充剂责任方，在原料属于需要通知的情形时","供应商提供成分身份和规格，通知本身不是每批货的随附单据"],
        ],
        note: "税则号和加征关税以进口商按当时税号确认为准。本表不构成法律意见。批次指标以 COA 为准。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-us-questions.svg",
        alt: "中美植提合规文件准备示意",
        caption: "文件按这一票货的用途来组。美国进口商的法定义务，用供应商的规格和批次报告去配合。",
      },
      {
        type: 'p',
        text: "询盘写收货州、用途是普通食品、膳食补充剂还是化妆品，以及是否需要有机或清真随货声明。公司体系证书可以先在关于我们页面核对。某一批的有机或清真声明，以报价确认的范围为准。",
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
    imageAlt: '标准化与可追溯性差异化示意',
    inquiryProduct: '植物提取物',
    inquiryIntent: '商务合作',
    related: [
      { title: "植物提取物", href: "/products/botanical-extract/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "植物提取物的含量百分比接近之后，采购还能比较的是两件事：标准是否写到可以复验，批次是否能从成品包追回到原料。新名词不会拉开差距。能拉开差距的是同一套方法和一条不断的批号。",
      },
      {
        type: 'h2',
        text: "一、标准化和可追溯各管一段",
      },
      {
        type: 'p',
        text: "标准化把标志成分、检测方法、对照品、目标值和载体写进规格，样品与大货用这套规格放行。可追溯给每一批一个批号，连接原料来源、生产记录、检验结果和发货。客户看到的是 COA 上的批号；审核时要能顺着这个批号找到对应的原料批和检验记录。",
      },
      {
        type: 'table',
        caption: "同质化报价里可以继续比较的项目",
        headers: ["项目","看得到的","追问的"],
        rows: [
          ["标准","成分名、方法、目标含量","对照品和色谱或紫外条件"],
          ["批次","COA 批号","原料批、生产日期、留样"],
          ["变更","规格版本号","换来源或换溶剂后是否重新打样"],
        ],
        note: "追溯深度以双方约定的记录范围为准。含量以该批 COA 为准。",
      },
      {
        type: 'p',
        text: "复验看的是方法能否被另一间实验室按同一版本重复。追溯看的是成品批号能否回到原料批。两件事都写进质量协议附件，销售和采购使用同一份附件。",
      },
      {
        type: 'p',
        text: "质量协议附件的版本号写在每批COA的备注里。附件更新后，新批次才使用新版本，旧批次保持原附件。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-capability-steps.svg",
        alt: "标准化与可追溯性差异化示意",
        caption: "百分比接近时，比较的是方法和批号能不能往回追。",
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
    imageAlt: '提取物成本预期管理示意',
    inquiryProduct: '植物提取物',
    inquiryIntent: '索取报价',
    related: [
      { title: "植物提取物", href: "/products/botanical-extract/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "农产品原料和提取加工的成本会随采收、溶剂和汇率变动。标题里的一年 15%–20% 是做年度预算时使用的波动区间，用来安排合同和库存，不是某一 SKU 的报价，也不是对下一年价格的预测。供应商能做的是把成本预期写进交付方式，而不是承诺一个永远不变的单价。",
      },
      {
        type: 'h2',
        text: "一、用交付方式管理预期",
      },
      {
        type: 'table',
        caption: "价格波动下可以写进合同的做法",
        headers: ["做法","锁住什么","仍然随市场变的"],
        rows: [
          ["冻结规格","含量、方法、载体不再中途改","原料采购成本"],
          ["分批交付","每一批的数量和交期","下一批报价按当时成本确认"],
          ["拆开成本","加工和检测相对清楚","植物原料那一部分"],
          ["提前给数量级","未来一个季度或半年的需求","实际下单仍以书面报价为准"],
        ],
        note: "15%–20% 是预算区间，不是新维禾的挂牌价。成交价以每批书面报价为准。",
      },
      {
        type: 'p',
        text: "预算使用15%–20%作为波动区间来安排合同和库存。具体SKU的价格只出现在报价单。报价单的有效期写清楚，过期后重新询价。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-cagr.svg",
        alt: "提取物成本预期管理示意",
        caption: "规格可以冻结。单价按批次报价。数量预报用来安排原料，不代替报价单。",
      },
      {
        type: 'p',
        text: "询盘写规格、数量级和希望覆盖的月份。新维禾按这个范围回复有效期明确的报价。有效期内的价格以报价单为准；过期后重新确认，不用口头的年度锁价代替书面文件。",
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
    imageAlt: 'GEP与采购关注点示意',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "植物提取物", href: "/products/botanical-extract/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "植物提取物的良好生产规范，行业里常称作 GEP，关心的是提取过程能否被记录和复核：原料是哪一种植物的哪一个部位，用什么溶剂，关键步骤有没有记录，成品按哪份规格放行。对采购方，GEP 不是一句资质口号，而是审核时能抽到的记录。",
      },
      {
        type: 'h2',
        text: "一、采购审核可以抽查的节点",
      },
      {
        type: 'table',
        caption: "GEP 对采购方意味着可以核对的记录",
        headers: ["节点","记录里应有的","和订单的关系"],
        rows: [
          ["原料","种名、部位、进厂批号","与规格书的来源一致"],
          ["提取","溶剂、关键工艺参数","残留溶剂项目能对上所用溶剂"],
          ["检验放行","方法、结果、放行人","COA 项目与合同一致"],
          ["留样与变更","留样、偏离和变更","换来源或换溶剂后重新确认样品"],
        ],
        note: "新维禾同时按 ISO 9001 与 ISO 22000 的体系运行。某一客户审核要看的记录范围，在审核计划里约定。",
      },
      {
        type: 'p',
        text: "审核抽查植物部位、溶剂、关键步骤记录和放行规格。四项都能抽到，GEP才对采购方有意义。本文不编造标准号。记录缺失的步骤先补记，再讨论资质表述。",
      },
      {
        type: 'p',
        text: "抽查记录拍照或复印进审核卷宗。卷宗里没有的步骤，不写入对外的GEP说明。补记完成前，审核结论写未关闭。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-capability-steps.svg",
        alt: "GEP与采购关注点示意",
        caption: "GEP 落在原料、溶剂、记录和放行上。审核抽的是批次记录，不是宣传语。",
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
    imageAlt: '标准化植提全链路质控节点',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "植物提取物", href: "/products/botanical-extract/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "一批标准化植物提取物的质控，从原料进厂延续到成品放行。客户打开的是 COA。COA 背后是原料鉴别、过程记录、成品检验和留样都挂在同一个批号上。",
      },
      {
        type: 'h2',
        text: "一、从筛选到放行的节点",
      },
      {
        type: 'table',
        caption: "一批提取物的质控节点",
        headers: ["节点","控制什么","留下的记录"],
        rows: [
          ["原料筛选","物种、部位、外观和约定的污染物","进厂批号"],
          ["提取与纯化","溶剂、浓缩和干燥","过程记录、残留溶剂"],
          ["成品检验","含量方法、水分、微生物、重金属","COA"],
          ["放行","结果对照书面规格","放行决定和留样"],
        ],
        note: "检测项目以该产品的书面规格为准。未写入规格的项目不作为放行条件。",
      },
      {
        type: 'p',
        text: "原料鉴别、过程记录、成品检验和留样使用同一个批号。客户打开COA时，可以按批号要到这四类记录的索引。索引缺失的类别在放行前补上。",
      },
      {
        type: 'p',
        text: "索引按鉴别、过程、成品、留样四行排列。客户索取时按行提供，不把无关批次的记录混进同一封邮件。缺行先补，再发送COA以外的档案。补行使用同一批号，不借用其他批次的页面。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-capability-steps.svg",
        alt: "标准化植提全链路质控节点",
        caption: "COA 是链条的末端。批号把原料、过程和检验连在一起。",
      },
      {
        type: 'p',
        text: "询盘时列出必须放行的项目。新维禾按这份清单出具批次 COA。临时增加的检测，在报价里确认后再做，避免样品按 A 清单、大货按 B 清单。",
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
    imageAlt: '清真与有机认证出口关注点',
    inquiryProduct: '植物提取物',
    inquiryIntent: '合作咨询',
    related: [
      { title: '关于我们', href: '/about/' },
      { title: '产品目录', href: '/products/' },
      { title: '在线询盘', href: '/contact/' }
    ],
    blocks: [
      {
        type: 'p',
        text: '清真认证和有机认证是两套标准、两套申请路径，不能互相替代。清真回答的是原料和工艺是否符合伊斯兰饮食要求；有机回答的是农业来源和加工是否符合有机法规。出口营养原料前，要先确认目的市场要哪一套、证书是否覆盖本产品与本工厂、认可机构客户是否接受，再安排审核和换证节奏。',
      },
      {
        type: 'h2',
        text: '一、清真认证：标准看什么、申请通常要交什么',
      },
      {
        type: 'p',
        text: '清真审核的核心是成分和交叉污染。植物提取物、氨基酸、甜味剂本身多为植物或合成来源，仍要证明：配方和加工助剂不含猪肉及其衍生物、不含酒精作为残留问题（提取溶剂若用乙醇，需说明是否残留及客户市场是否接受）、生产线和仓储是否与非清真物料隔离、清洁剂和润滑剂是否在允许清单内。动物来源原料（如明胶、部分酶）还要核屠宰与来源证明。',
      },
      {
        type: 'p',
        text: '申请一般向目的市场承认的认证机构提交：产品清单、配方或物料表、工艺简述、工厂平面与仓储分区、上一年度审核不符合项关闭情况。现场看仓库标识、生产线切换清洁、酒精类溶剂管理和包装材料。证书上必须列出产品名称或产品组；只写“工厂已清真认证”但附录没有你这只 SKU，出口时客户会退件。不同市场认的机构不同，例如部分东南亚客户认本国或区域机构，北美客户可能认 IFANCA 等，下单前应把机构名称写进询盘。',
      },
      {
        type: 'h2',
        text: '二、有机认证：标准看什么、申请通常要交什么',
      },
      {
        type: 'p',
        text: '有机认证管的是地块、投入品和加工。出口到美国常见 NOP，到欧盟走欧盟有机法规，到中国有国内有机认证，三者不能默认互通。农业原料要能追溯到获证地块，禁用物质、缓冲带和平行生产要说清；加工厂要证明有机与常规物料分存、分产或有效清洁，并做质量平衡：有机投入量与有机产出量对得上。提取溶剂、载体（如麦芽糊精）是否允许，按目标法规的加工助剂清单核对，不是“天然”就能当有机。',
      },
      {
        type: 'p',
        text: '申请通常包括：有机体系计划、地块或供应商有机证书、物料平衡表、加工描述、标签样张。现场抽批次：从成品批号倒推有机原料批号和供应商证书有效期。出口美国有机产品还涉及进口与证书交易规则，欧盟有机出口常要配套证书和追溯文件。证书过期、产品未列名、或只用常规原料做“有机风味”声称，都过不了客户审核。',
      },
      {
        type: 'table',
        caption: '清真认证与有机认证：标准和申请要求对照',
        headers: ['项目', '清真认证', '有机认证'],
        rows: [
          ['核心问题', '成分与工艺是否符合清真要求', '农业来源与加工是否符合有机法规'],
          ['常见依据', '各认证机构的清真标准及目的市场承认情况', 'NOP、欧盟有机、中国有机等，按收货市场选'],
          ['申请材料', '产品清单、物料表、工艺、仓储分区、清洁与溶剂说明', '有机体系计划、供应商/地块证书、物料平衡、标签'],
          ['现场重点', '隔离、切换清洁、酒精溶剂、动物源辅料', '分存分产、质量平衡、禁用物质、有机原料批号'],
          ['证书必须写清', '产品名称或产品组、工厂、机构、有效期', '产品、标准（NOP/EU 等）、工厂、机构、有效期'],
          ['不能替代的', '不能证明有机来源', '不能证明清真身份'],
        ],
        note: '机构是否被目的市场接受，以进口商和当地主管要求为准；证书范围以正本附录为准。',
      },
      {
        type: 'figure',
        src: '/images/news/infographic-us-questions.svg',
        alt: '清真认证与有机认证：标准、申请材料和证书范围对照',
        caption: '两套认证分开申请、分开列名，出口前核对目的市场承认的机构。',
      },
      {
        type: 'h2',
        text: '三、出口询盘时把认证种类和机构写死',
      },
      {
        type: 'p',
        text: '请写清要清真、有机还是两者都要，收货国，以及客户指定的认证机构（如有）。新维禾按证书附录上的产品范围提供扫描件和批次对应关系，不把清真证书解释成有机，也不把有机证书解释成目的市场的自动准入。',
      },
      {
        type: 'ul',
        items: [
          '清真：核产品是否列名、机构是否被收货市场承认、溶剂和隔离怎么写。',
          '有机：核标准是 NOP、欧盟还是其他，产品是否在证书上，原料能否质量平衡。',
          '两套认证都要时，分别提供证书，不要用一张体系证书代替。',
          '声称“有机”或“清真”必须与证书范围一致，不能只改标签。',
        ],
      }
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
    imageAlt: '海外客户审核植提供应商要点',
    inquiryProduct: '植物提取物',
    inquiryIntent: '商务合作',
    related: [
      { title: "关于新维禾", href: "/about/" },
      { title: "联系新维禾", href: "/contact/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "海外客户审核植物提取物供应商时，材料集中在质量体系、追溯、检验放行和变更控制。规格、批记录、COA、留样和不合格处理可以被抽查。宣传页只作目录索引，不代替一份批档案。",
      },
      {
        type: 'h2',
        text: "审核时的四组材料",
      },
      {
        type: 'table',
        caption: "海外供应商审核",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["质量体系","ISO 9001、ISO 22000及证书范围","证书与覆盖说明"],
          ["追溯","成品批号回到投料批","一份完整批档案"],
          ["放行","规格版本与COA一致","放行记录"],
          ["变更","含量、产地、包材、方法的通知","变更单"],
        ],
      },
      {
        type: 'p',
        text: "IFANCA、MUI、USDA organic在适用时说明范围，每一批仍附COA。清真清单上的证书编号以证书正本为准。远程审核可以先传脱敏批档案，现场再看留样。审核发现的规格缺口，用新版本规格关闭，并留下书面记录。抽查时看留样标签、不合格品隔离和变更单日期。三份记录与COA批号对得上，审核意见就可以关闭。对不上时，先补批档案，再约下一次抽样。现场优先抽留样、批记录和变更单。产品介绍留在目录备查。证书覆盖范围与本次品类不一致时，先确认范围再继续抽样。",
      },
      {
        type: 'p',
        text: "审前先提供资质范围、一份批档案和现行规格目录。审核问题就落在这三份材料上。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-capability-steps.svg",
        alt: "海外客户审核植提供应商要点",
        caption: "海外审核按体系、追溯、放行和变更四组材料抽批。",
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
    imageAlt: '批次追溯体系节点示意',
    inquiryProduct: '植物提取物',
    inquiryIntent: '合作咨询',
    related: [
      { title: '关于我们', href: '/about/' },
      { title: '产品目录', href: '/products/' },
      { title: '在线询盘', href: '/contact/' }
    ],
    blocks: [
      {
        type: 'p',
        text: '批次追溯要能做两件事：拿到一个成品批号，能往前找到关键原料批号和工艺记录；拿到一个原料批号，能往后找到用过它的成品批号、COA 和发货去向。体系不是证书名称，而是批号在每一步都换得清楚、找得到。下面按原料采购到客户交付把链路拆开。',
      },
      {
        type: 'h2',
        text: '一、追溯链路：从供应商批号到客户交付',
      },
      {
        type: 'p',
        text: '第一步，原料采购。供应商批号写入采购订单和收货单，来料检验按该批号出报告，合格后赋内部原料批号或沿用供应商批号，库存货位与批号绑定。第二步，投料。配料单记录每个内部批号的投料量，一锅或一罐生成过程批号。提取、浓缩、干燥、混合、包衣等关键步骤，过程批号与设备、日期、操作人写在同一张工艺卡上。',
      },
      {
        type: 'p',
        text: '第三步，包装放行。过程批号转入成品批号，贴在内袋和外箱；留样按成品批号存放。实验室 COA 只对应这一个成品批号。第四步，交付。出库单、发票、箱单和唛头都印该成品批号和数量，客户收货后可用箱单批号对 COA。中间任何一环只写“日期”不写批号，链路就会断。',
      },
      {
        type: 'h2',
        text: '二、正向、反向各怎么查，审核时抽哪几张纸',
      },
      {
        type: 'p',
        text: '反向：客户拿出成品批号 → 包装记录找到过程批号 → 配料单找到原料内部批号 → 收货单找到供应商批号和供应商名称 → 来料检验报告。正向：供应商召回某一原料批号 → 库存看还剩多少 → 配料历史找出所有过程批号 → 对应成品批号 → 出库记录找出已发运的客户和数量。两条路都要在合理时间内走通，而不是只在体系手册里画一张流程图。',
      },
      {
        type: 'p',
        text: '现场审核不要先看 ISO 证书。抽一个最近发出的成品批号，要配料单、工艺卡、COA、箱单；再抽一个来料批号，要收货单和“用到了哪些成品批”。留样标签上的批号必须与 COA 一致。混合、返工、并批如果发生，必须有新批号规则，不能把两个原料批 silently 合成一个成品批还声称可追溯。',
      },
      {
        type: 'table',
        caption: '从原料采购到成品交付的批号链路',
        headers: ['节点', '这一步的批号', '必须留下的记录', '断了会怎样'],
        rows: [
          ['原料采购 / 收货', '供应商批号 → 内部原料批号', '订单、收货单、来料检验', '无法回答原料从哪来'],
          ['投料 / 配制', '内部原料批号 → 过程批号', '配料单、称量记录', '无法做正向召回'],
          ['提取 / 干燥 / 混合等', '过程批号（可分段）', '工艺卡、关键参数', '偏差无法定位到锅次'],
          ['包装 / 放行', '过程批号 → 成品批号', '包装记录、留样、COA', 'COA 对不上实物'],
          ['出库 / 交付', '成品批号 + 数量', '出库单、发票、箱单、唛头', '客户批次与工厂批次对不上'],
        ],
        note: '批号编码规则由工厂书面规定。审核看的是给定批号能否走通，而不是编码好不好看。',
      },
      {
        type: 'figure',
        src: '/images/news/infographic-capability-steps.svg',
        alt: '原料批号到成品批号再到客户交付的追溯链路',
        caption: '追溯是批号接力：供应商批号、过程批号、成品批号、发货批号要能互相找到。',
      },
      {
        type: 'h2',
        text: '三、建立体系时优先冻结的规则',
      },
      {
        type: 'p',
        text: '先写批号规则：什么时候必须换号（并批、返工、换包装）。再规定每一步最低记录字段：批号、数量、日期、操作人。然后做一次桌面演练：随机抽成品批号走反向，抽原料批号走正向，记下卡住的环节再补表单。证书、实验室和交期很重要，但补不了断掉的批号链。新维禾按合同约定的批次文件提供 COA 与发货批号对应关系，具体编码以工厂书面程序为准。',
      },
      {
        type: 'ul',
        items: [
          '收货即绑定供应商批号与内部原料批号。',
          '配料单必须列出所投原料批号，并生成过程批号。',
          '成品批号出现在 COA、留样、箱单和发票上。',
          '定期用一个批号做正反向演练，确认链路没有断点。',
        ],
      }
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
    imageAlt: '样品规格放行衔接示意',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "产品目录", href: "/products/" },
      { title: "在线询盘", href: "/contact/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "国际采购里，样品测试、规格确认和批次放行是前后相接的三步。样品按 A 方法合格，大货按 B 方法放行，两份合格可以同时成立，成品却不是客户批过的那一个规格。",
      },
      {
        type: 'h2',
        text: "一、三步用同一份规格",
      },
      {
        type: 'table',
        caption: "从样品到放行",
        headers: ["步骤","产出","进入下一步的条件"],
        rows: [
          ["样品测试","外观、溶解、含量","方法写进待确认规格"],
          ["规格确认","带版本号的书面规格","双方确认后才下大货"],
          ["批次放行","大货 COA","项目和限度与已确认规格一致"],
        ],
        note: "变更溶剂、载体、来源或方法时，回到样品测试，不沿用旧版本放行。",
      },
      {
        type: 'p',
        text: "三步用同一个方法名称。样品报告、冻结规格和大货COA的方法栏并排检查。方法栏不同，即使三份都写合格，也不要合并成一个放行结论。国际订单把这三份文件放在同一文件夹，文件名带步骤名称。",
      },
      {
        type: 'p',
        text: "文件夹名使用订单号加步骤。样品步骤、冻结步骤和放行步骤各一份PDF。三份PDF的方法栏用荧光笔或批注标出，便于法务和质检同时查看。方法栏有一处不同，文件夹退回质量，不进入放行。国际客户收到的链接只指向这一个文件夹。文件夹外的聊天记录不作为放行依据。",
      },
      {
        type: 'p',
        text: "三份PDF缺任何一份，该订单不标记为已放行。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-capability-steps.svg",
        alt: "样品规格放行衔接示意",
        caption: "样品方法、冻结的规格、大货 COA 使用同一版本号。",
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
    imageAlt: '植提与营养原料国际供应链示意',
    inquiryProduct: '植物提取物',
    inquiryIntent: '商务合作',
    related: [
      { title: "植物提取物", href: "/products/botanical-extract/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "西安在这条供应链里的角色，是把植物提取物和营养原料做成可以跨境核对的规格，再交付出去。物流只完成运输。规格语言、批次文件和目的市场要求对不齐，货到港仍然进不了客户的放行。新维禾的办公地点在陕西省西安市雁塔区万科汇智中心 1204 室，供货范围包括植物提取物、果蔬粉、植物蛋白和脂质体原料。",
      },
      {
        type: 'h2',
        text: "一、从西安发出的一批货要带上的对齐项",
      },
      {
        type: 'table',
        caption: "国际供应里和物流并列的三件事",
        headers: ["事项","具体内容","没有对齐时发生什么"],
        rows: [
          ["规格语言","成分、方法、目标含量、载体","样品合格的项目和大货 COA 对不上"],
          ["文件包","COA、TDS、SDS，以及发票、箱单、提单","进口清关或客户审核缺页"],
          ["目的市场","食品、补充剂或化妆品的用途","限度和声明用错文本"],
        ],
        note: "公司持有的 ISO 9001、ISO 22000、清真和有机资质是企业资质。某一批是否随附相应声明，以报价确认为准。",
      },
      {
        type: 'p',
        text: "规格语言、批次文件和目的市场要求写在发货前的核对表。核对表未完成时，不把运输订舱当作已经放行。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-na-share.svg",
        alt: "植提与营养原料国际供应链示意",
        caption: "西安负责把规格和文件准备好。目的市场的准入由收货方按当地规则完成。",
      },
      {
        type: 'p',
        text: "询盘写收货国家、用途和需要的文件清单。新维禾按书面规格安排样品和批次 COA，不把产地写成某一个市场的自动批准。",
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
    imageAlt: '海外客户技术支持路径示意',
    inquiryProduct: '植物提取物',
    inquiryIntent: '商务合作',
    related: [
      { title: "联系新维禾", href: "/contact/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "海外客户的技术支持，是把选型、样品和规格冻结做成可以远程交接的节奏。产品手册介绍目录，项目文件把含量、方法、包装和目的国写清楚。支持从询盘开始，按联系表单里的事项分流。",
      },
      {
        type: 'h2',
        text: "远程支持的四项交付",
      },
      {
        type: 'table',
        caption: "海外选型与样品",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["选型","对照目录规格和客户剂型","选型备忘"],
          ["样品","按草稿规格寄样并附检测","样品批号"],
          ["定制","走「定制规格 / OEM」","新版本规格"],
          ["资料","走「技术资料 / COA」","TDS、COA、SDS版本号"],
        ],
      },
      {
        type: 'p',
        text: "时差下的节点用邮件确认，本文不承诺回复小时数。目的国法规由品牌和进口商确认，原料侧提供规格和检测。样品评价表按客户的剂型条件填写。规格冻结之后若要改含量或包材，重新编号再安排大货。邮件附件按「规格草稿、样品检测、文件版本」分三个文件名，避免多轮邮件里指标互相覆盖。冻结版本的文件名带日期或版号，大货COA引用这个版号。规格冻结邮件作为大货生产的依据。此后样品阶段的口头调整，要写进新版本才生效。文件名带版号，避免旧附件被误当作现行规格。",
      },
      {
        type: 'p',
        text: "第一封邮件写产品名和目的国，正文分开选型、样品和文件。技术支持按这三类回复。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-capability-steps.svg",
        alt: "海外客户技术支持路径示意",
        caption: "海外支持按选型、样品、定制规格和文件版本远程交接。",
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
    imageAlt: '白藜芦醇不同纯度规格选择示意',
    inquiryProduct: '白藜芦醇',
    inquiryIntent: '索取报价',
    related: [
      { title: "白藜芦醇", href: "/products/resveratrol-powder/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "目录里的白藜芦醇是反式体，CAS 501-36-0，含量按 HPLC，规格带 50%–98%，顺式体按合同控制。50% 与 98% 是两档投料方案：同一胶囊里要达到同样毫克数的反式白藜芦醇，50% 规格用的粉末更多，非目标成分也更多；98% 规格粉末用量小，颜色和杂质背景更适合写进高含量标签。类白色至淡黄色结晶性粉末，溶于乙醇，微溶于水，反式体见光可转成顺式体，储存要避光。",
      },
      {
        type: 'h2',
        text: "一、两档纯度各自适合的用法",
      },
      {
        type: 'p',
        text: "50% 规格适合成本敏感、允许更高添加量的配方，例如每份目标毫克数不高、片重还有余量的片剂或硬胶囊。98% 规格适合每粒要标出较高反式白藜芦醇、又不希望填充剂和植物背景把片重撑大的配方，也更常被问到化妆品原料的颜色。来源可以是虎杖或葡萄，换来源时蒽醌类等背景成分的控制项目要重新写入规格，不能沿用上一档的 COA 项目。",
      },
      {
        type: 'table',
        caption: "白藜芦醇 50% 与 98% 的选型",
        headers: ["比较项","50% HPLC","98% HPLC"],
        rows: [
          ["达到同样毫克数所需粉末","更多","更少"],
          ["非目标成分所占重量","更高","更低"],
          ["更常见的成品","添加量有余量的片剂、硬胶囊","高标示量胶囊、对颜色更敏感的用途"],
          ["合同里一并写上的","反式体 HPLC、顺式体是否控制、植物来源","同上，并写避光与残留溶剂"],
        ],
        note: "含量以书面规格和批次 COA 为准。吸收率不在这两档规格的承诺里。",
      },
      {
        type: 'figure',
        src: "/images/news/news-extract-formulation.jpg",
        alt: "白藜芦醇不同纯度规格选择示意",
        caption: "先写反式体 HPLC 和顺式体是否控制，再比较 50% 与 98% 的投料量。",
      },
      {
        type: 'h2',
        text: "二、询盘时把用途和含量写在一句里",
      },
      {
        type: 'ul',
        items: [
          "写成品是胶囊、片剂还是化妆品原料，以及每份目标毫克数。",
          "写反式白藜芦醇 HPLC 目标值，并写顺式体是否设限。",
          "写植物来源。从来源更换时重新确认样品。",
          "要求避光包装，样品与大货使用同一套 HPLC 方法。",
        ],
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
    imageAlt: '芹菜素高纯度检测与质控示意',
    inquiryProduct: '芹菜素',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "芹菜素", href: "/products/apigenin-powder/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "芹菜素的目录规格是 HPLC 不低于 98%。CAS 520-36-5，分子式 C15H10O5，淡黄色结晶性粉末，熔点约 347–350 ℃，几乎不溶于水，溶于稀碱、乙醇和 DMSO。高纯度放行看的是这一个峰是否与对照品对齐，以及木犀草素等相近黄酮有没有被算进 98%。",
      },
      {
        type: 'h2',
        text: "一、98% 要靠专属色谱，而不是总吸收",
      },
      {
        type: 'p',
        text: "专属检测是 HPLC：对照品确认保留时间，含量按芹菜素峰面积计算。紫外分光光度计在黄酮的吸收波长上读到的是溶液里所有有吸收的成分，木犀草素、芹菜苷和工艺里带来的其他酚类都会抬高读数。合同写「芹菜素 ≥98%，HPLC」，并写对照品、色谱条件和按干燥品还是按原样计算。身份项目至少包括保留时间与对照品一致；需要时加紫外光谱或熔点作辅助。",
      },
      {
        type: 'table',
        caption: "芹菜素 98% 的放行项目",
        headers: ["项目","写进规格的方式","批次上核对什么"],
        rows: [
          ["含量","HPLC ≥98%，对照芹菜素","主峰与对照品保留时间、积分方法"],
          ["相近黄酮","木犀草素等按合同设限或不计入含量","色谱图上主峰前后的杂质峰"],
          ["干燥与溶剂","干燥失重、残留溶剂","每批 COA，不沿用上一批"],
          ["卫生与元素","微生物、重金属","与目的市场约定的限度"],
        ],
        note: "限度以书面规格和该批 COA 为准。新维禾不把含量写成功效承诺。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-verify-metrics.svg",
        alt: "芹菜素高纯度检测与质控示意",
        caption: "98% 绑定 HPLC 主峰。相近黄酮是否计入，要在规格里写明。",
      },
      {
        type: 'h2',
        text: "二、批次一致性",
      },
      {
        type: 'p',
        text: "同一句「≥98%」下面，杂质谱仍可能不同。放行时保留色谱图，约定主要杂质峰的上限或「不大于对照色谱」。植物来源写明。样品用的色谱条件与大货放行用的条件保持同一套，中途改波长或改对照品等于换规格。粉末几乎不溶于水，固体饮料若要求分散，要在询盘里另写，不要默认 98% 粉末可以直接冲调。",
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
    imageAlt: '芒果苷不同含量规格示意',
    inquiryProduct: '植物提取物',
    inquiryIntent: '索取报价',
    related: [
      { title: "芒果苷", href: "/products/botanical-extract/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "芒果苷来自芒果叶，CAS 4773-96-0，含量按 HPLC，目录规格带是 60%–98%，以合同指定的那一档为准。淡黄色至黄色粉末，微溶于水和冷乙醇，溶于热乙醇和稀碱，熔点约 271 ℃ 并伴随分解。换档会改变达到同一毫克数所需的粉末重量，也会改变颜色和片重，所以开发期先锁定含量，再锁处方。",
      },
      {
        type: 'h2',
        text: "一、同一标志物，不同含量对应不同处方",
      },
      {
        type: 'p',
        text: "配方若要求每份 100 mg 芒果苷，60% 规格大约需要 167 mg 粉末，98% 规格大约需要 102 mg 粉末。低含量档把更多芒果叶提取背景带进成品，适合片重有余量、成本优先的片剂。高含量档适合胶囊装量紧、标签要写较高芒果苷的配方。两档都用 HPLC，百分比才可以拿来算投料；没有方法的百分比不能互相比。",
      },
      {
        type: 'table',
        caption: "芒果苷含量档与配方的关系",
        headers: ["规格档","达到同样毫克数的粉末量","配方上更明显的差别"],
        rows: [
          ["60% HPLC","更高","片重、颜色和植物背景更多"],
          ["中间档（按合同，如 80%、90%）","居中","在成本和装量之间取一档，中途不再改"],
          ["98% HPLC","更低","胶囊装量更紧，颜色通常更浅"],
        ],
        note: "投料按该批 COA 的实际 HPLC 结果计算。中间档的具体百分比以报价为准。",
      },
      {
        type: 'figure',
        src: "/images/news/news-extract-formulation.jpg",
        alt: "芒果苷不同含量规格示意",
        caption: "先定 HPLC 目标含量，再算粉末重量。换档就要重算处方。",
      },
      {
        type: 'h2',
        text: "二、询盘一次写清的档位",
      },
      {
        type: 'ul',
        items: [
          "写芒果叶来源、HPLC 目标含量和每份芒果苷毫克数。",
          "写成品是片剂、胶囊还是化妆品，便于看颜色和装量。",
          "开发期选定一档后，大货沿用同一方法和同一目标。",
          "残留溶剂、水分和重金属与含量写在同一份规格里。",
        ],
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
    imageAlt: '迷迭香酸高纯度质控示意',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "迷迭香酸", href: "/products/botanical-extract/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "迷迭香酸 98% 的目录规格按 HPLC，来源是迷迭香。CAS 20283-92-5，分子式 C18H16O8，浅黄至黄褐色粉末，熔点约 171–175 ℃，溶于乙醇和热水，略溶于冷水，具酚类反应，宜避光防氧化。从植株到这袋高含量粉末，规格要能追溯来源、提取与纯化，而不是只剩一个百分比。",
      },
      {
        type: 'h2',
        text: "一、来源、提取和纯化分别锁什么",
      },
      {
        type: 'p',
        text: "来源写植物种名和部位：迷迭香地上部分或叶。不同部位和不同采收，迷迭香酸在原料里的起点不同，后续纯化倍数也不同。提取常用水或含水乙醇把酚酸提出来，浓缩后用树脂、萃取或结晶把迷迭香酸提到 HPLC 98% 附近，再干燥、过筛、包装。新维禾按书面规格确认具体溶剂和纯化步骤是否随货说明；没有写进合同的工艺细节，不以营销稿代替。",
      },
      {
        type: 'table',
        caption: "从迷迭香到 98% 规格要核对的环节",
        headers: ["环节","规格里写什么","批次文件里看什么"],
        rows: [
          ["原料","迷迭香，部位","进厂鉴别记录或来料说明"],
          ["提取","溶剂种类","残留溶剂项目与限度"],
          ["纯化","目标是 HPLC ≥98%","对照品、色谱条件、是否按干燥品"],
          ["成品","外观、水分、避光","COA 与留样"],
        ],
        note: "工艺步骤以双方确认的流程说明为准。含量以该批 COA 为准。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-verify-metrics.svg",
        alt: "迷迭香酸高纯度质控示意",
        caption: "98% 是纯化之后的 HPLC 结果。来源和溶剂与含量写在同一份规格里。",
      },
      {
        type: 'h2',
        text: "二、高纯度批次还要守住的项目",
      },
      {
        type: 'p',
        text: "酚酸容易氧化，储存和运输避光、密封。批与批之间除了含量不低于 98%，还要看水分、残留溶剂和色谱上主要杂质是否落在约定范围。更换原料产地或更换溶剂，重新打样，不用上一批的 98% 直接代表新工艺。",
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
    imageAlt: '绿原酸检测与批次一致性示意',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "绿原酸", href: "/products/chlorogenic-acid-powder/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "绿原酸在目录里按 HPLC，规格不低于 98%，化学上对应 5-O-咖啡酰奎尼酸，CAS 327-97-9。类白色至淡黄色结晶性粉末，易溶于热水和乙醇，微溶于冷水，水溶液偏酸，对碱不稳定。来源可以是杜仲叶或金银花。来源一变，异构体背景可能变，98% 的定义也要重新确认。",
      },
      {
        type: 'h2',
        text: "一、检测方法决定 98% 算的是哪一个成分",
      },
      {
        type: 'p',
        text: "HPLC 可以把 5-咖啡酰奎尼酸与 3-位、4-位异构体以及二咖啡酰奎尼酸分开，含量按指定的那个峰计算。紫外法在咖啡酰类的吸收波长上读总吸收，其他咖啡酰奎尼酸会进入同一个数。合同写「5-O-咖啡酰奎尼酸 ≥98%，HPLC」，并写对照品。若客户文件写的是「总绿原酸」，那是另一份规格，数字通常高于单一 5-位异构体，两套结果分开归档。",
      },
      {
        type: 'table',
        caption: "绿原酸 98% 的方法与批次",
        headers: ["要锁定的","HPLC 单一异构体","紫外法或总绿原酸"],
        rows: [
          ["98% 的含义","指定峰，通常为 5-O-咖啡酰奎尼酸","若干咖啡酰类的合计或总吸收"],
          ["来源","杜仲叶或金银花，写明一种","换来源后重新确认峰的构成"],
          ["批次","保留色谱图，杂质峰按约定","波长、对照品、溶剂写进方法"],
          ["应用","热水可溶，碱中不稳定","固体饮料和茶饮要写 pH 与温度"],
        ],
        note: "目录规格是 HPLC ≥98%。其他口径需在合同里另写。指标以批次 COA 为准。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-verify-metrics.svg",
        alt: "绿原酸检测与批次一致性示意",
        caption: "先写清是 5-O-咖啡酰奎尼酸还是总绿原酸，再谈 98% 和批次。",
      },
      {
        type: 'h2',
        text: "二、批次控制",
      },
      {
        type: 'p',
        text: "同一来源、同一异构体定义、同一套 HPLC 条件，才能把多批 98% 放在一起比较。水分、颜色、残留溶剂每批单列。杜仲叶与金银花互换时，重新取样，并核对标签上的原料名称是否还成立。",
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
    imageAlt: '葡萄籽OPC含量与方法选择示意',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "葡萄籽 OPC", href: "/products/grape-seed-extract/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "葡萄籽 OPC 是低聚原花青素的混合物，红棕色粉末，溶于水和乙醇，水溶液久置颜色会加深。目录允许紫外法（如香草醛-盐酸法）或 HPLC，规格按合同选择的那一种含量。两种方法回答的问题不同，百分比不能直接换算。",
      },
      {
        type: 'h2',
        text: "一、选方法，就是选合同锁住的那个数",
      },
      {
        type: 'p',
        text: "紫外法用显色反应读一组原花青素的总响应，贸易里常见的高百分比多半来自这条路，操作快，适合作为总量控制。HPLC 把可分离的单体或低聚体分开定量，百分比通常低于同一份样品的紫外结果，因为没有被色谱认定的成分不再进入加和。采购要的是总量控制，就写紫外法和显色条件；要的是可与对照品对应的低聚体，就写 HPLC 和参与计算的峰。",
      },
      {
        type: 'table',
        caption: "葡萄籽原花青素：方法选择",
        headers: ["合同目标","更匹配的方法","规格句子里要有的"],
        rows: [
          ["控制原花青素总量","紫外法，如香草醛-盐酸法","方法名、波长或显色条件、对照品"],
          ["控制可色谱分离的低聚体","HPLC","对照品、加和哪些峰"],
          ["化妆品与口服同时询盘","两种用途分开建规格","口服写卫生项目，化妆品写颜色和溶剂"],
        ],
        note: "紫外结果与 HPLC 结果分开归档。含量以批次 COA 为准。",
      },
      {
        type: 'figure',
        src: "/images/news/news-extract-formulation.jpg",
        alt: "葡萄籽OPC含量与方法选择示意",
        caption: "OPC 百分比旁边必须写紫外法或 HPLC。两个数不能互相代替。",
      },
      {
        type: 'p',
        text: "粉末易氧化，规格里写避光和密封。批次之间除了含量，还要看色差是否超出约定。换方法等于换规格，已批准的样品不能自动覆盖新方法的大货。",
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
    imageAlt: '植物蛋白过敏原与交叉污染关注点',
    inquiryProduct: '植物蛋白',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "豌豆蛋白", href: "/products/pea-protein-powder/" },
      { title: "水解小麦蛋白", href: "/products/plant-protein/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "植物蛋白采购要同时看蛋白含量和过敏原声明。目录里的豌豆、大米蛋白参考含量 ≥80%；同时还有大豆蛋白、水解小麦蛋白、杏仁蛋白等独立规格。标签上的植物来源必须和品名一致。小麦、大豆、坚果是否存在交叉，以工厂的过敏原声明为准，本文不把任何规格写成零过敏原。",
      },
      {
        type: 'h2',
        text: "来源、交叉与标签三列",
      },
      {
        type: 'table',
        caption: "植物蛋白的过敏原核对",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["植物来源","豌豆、大米、大豆、小麦、杏仁等写全称","与 COA 品名一致的标签草稿"],
          ["蛋白含量","写方法和目录参考，豌豆与大米为 ≥80%","该批蛋白检测"],
          ["交叉污染","共线品种写进声明","工厂过敏原控制说明"],
          ["出口标签","按销售市场的过敏原标注规则","标签审核记录"],
        ],
      },
      {
        type: 'ul',
        items: [
          "水解小麦蛋白含小麦来源，不能用「植物蛋白」四个字代替。",
          "杏仁蛋白按坚果相关要求单独标注。",
          "更换原料工厂或共线品种时，更新声明再出货。",
          "审核时抽一批，能看到品名、检测和声明是同一版本。",
        ],
      },
      {
        type: 'h2',
        text: "审厂时可以抽查的记录",
      },
      {
        type: 'p',
        text: "抽查清线记录、共线品种清单和最近一批的 COA 品名。三项一致，标签才和货物一致。",
      },
      {
        type: 'p',
        text: "清线记录、共线品种和COA品名抽同一批核对。三项一致后再批准标签稿。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-verify-metrics.svg",
        alt: "植物蛋白过敏原与交叉污染关注点",
        caption: "过敏原核对从植物来源全称和共线声明开始。",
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
    imageAlt: '多果蔬复配粉均匀度与色差控制示意',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "蓝莓粉", href: "/products/blueberry-powder/" },
      { title: "草莓粉", href: "/products/strawberry-powder/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "多果蔬复配粉的难度，在混合之后的均匀度、色差和批间一致。单一蓝莓或草莓的含量合格，不代表复配粉每一勺的颜色和风味相同。规格里要把「复配」本身写成控制项。",
      },
      {
        type: 'h2',
        text: "复配粉要单列的控制项",
      },
      {
        type: 'table',
        caption: "多果蔬复配的均匀与色差",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["配方比例","各果蔬的质量百分比","配料表与投料记录"],
          ["混合均匀","混合时间和取样点","不同位置样品的色差或标志成分"],
          ["色差","约定的色泽范围或色差方法","批间对照样"],
          ["批间一致","原料批次更换时重新确认色泽","原料批号清单"],
        ],
      },
      {
        type: 'ul',
        items: [
          "深色果粉比例的微小波动，在浅色基底里会更明显。",
          "标志成分若用于均匀度，方法要写进规格。",
          "喷雾粉和冻干粉密度不同，混合方式需要试。",
          "客户看到的「一批一个颜色」，来自对照样制度。",
        ],
      },
      {
        type: 'h2',
        text: "放行前可以保留的实物",
      },
      {
        type: 'p',
        text: "每批留一份混合后的对照样，下一批并排观察。色差超出约定范围时，先查投料比例和原料批，再决定是否放行。",
      },
      {
        type: 'p',
        text: "对照样保留到下一批并排看完。深色果粉的比例写在投料单上，色差超出约定时先查投料，再决定放行。",
      },
      {
        type: 'p',
        text: "不同取样位置的色差记录附在混合批记录后。只测一个点时，在记录上标明不能代表整批均匀度。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-powder-liquid.svg",
        alt: "多果蔬复配粉均匀度与色差控制示意",
        caption: "复配粉的规格要写比例、混合均匀和批间色泽。",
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
    imageAlt: '果蔬粉水分与aw控制示意',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "果蔬粉", href: "/products/fruit-veg-powder/" },
      { title: "冻干草莓粉", href: "/products/fruit-veg-powder/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "果蔬粉结块和货架表现，同时受水分和水分活度（aw）影响。水分是总量，aw 描述可被微生物和结块利用的那部分水的活泼程度。只写一个水分上限、不写包装和储存，客户端仍可能结块。",
      },
      {
        type: 'h2',
        text: "水分、aw 与包装一起写",
      },
      {
        type: 'table',
        caption: "果蔬粉水分与水分活度",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["水分","检测方法与上限","该批水分结果"],
          ["aw","若写入合同，同时写测定温度","aw 原始记录"],
          ["包装","内袋阻湿能力、是否加干燥剂","包材规格"],
          ["储存","开袋后的再密封要求","仓库湿度说明"],
        ],
      },
      {
        type: 'ul',
        items: [
          "本文不给通用的 aw 上限，数值由规格和产品类型约定。",
          "冻干粉蓬松，同样的环境湿度下更容易回潮，包装要单独评估。",
          "结块样品测水分和 aw，判断是入库时已高还是运输中吸湿。",
          "更换内袋作为变更，重新看结块。",
        ],
      },
      {
        type: 'h2',
        text: "结块投诉怎么回看",
      },
      {
        type: 'p',
        text: "回看该批的水分、aw（若有）、内袋和到货日期。四项对齐后，才能判断下一班是收紧干燥、还是加强运输防潮。",
      },
      {
        type: 'p',
        text: "结块样品同时送测水分和已约定的aw。内袋规格写在同一张异常单上，便于判断是干燥不足还是运输吸湿。",
      },
      {
        type: 'p',
        text: "aw未写入合同的品种，异常单只记录水分和包装。不要临时增加未约定的限度作为拒收依据。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-powder-liquid-risk.svg",
        alt: "果蔬粉水分与aw控制示意",
        caption: "水分和 aw 与包装、储存写在同一份果蔬粉规格里。",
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
    imageAlt: '植物蛋白清饮粉感改善思路',
    inquiryProduct: '植物蛋白',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "豌豆蛋白", href: "/products/pea-protein-powder/" },
      { title: "大米蛋白", href: "/products/plant-protein/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "清饮里的粉感，来自蛋白颗粒、未分散的团块和口腔里的残留。提高蛋白含量不会自动消除粉感。豌豆蛋白和大米蛋白的目录参考都是蛋白 ≥80%，清饮选型还要看粒度、剪切条件和是否与其他粉体一起分散。",
      },
      {
        type: 'h2',
        text: "粉感从粒度、剪切和复配看",
      },
      {
        type: 'table',
        caption: "清饮中植物蛋白的粉感",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["粒度","用样品在同一目或同一分散条件下比较","粒度或过筛记录"],
          ["剪切","记录搅拌速度和时间","中试的分散照片"],
          ["蛋白来源","豌豆与大米的风味不同，粉感也分开记","来源与含量 COA"],
          ["复配","与果粉、矿物质的加入顺序","顺序试验记录"],
        ],
      },
      {
        type: 'ul',
        items: [
          "清饮目标写成「入口颗粒感可接受」，由感官小样判定。",
          "大米蛋白颜色偏浅，豌豆蛋白偏黄，色泽和粉感分栏。",
          "水解规格可能改变溶解，同时带来不同风味，需要另评。",
          "含量放行仍按凯氏或 Dumas 等约定方法，与感官结论分页。",
        ],
      },
      {
        type: 'h2',
        text: "感官小样怎么做才可重复",
      },
      {
        type: 'p',
        text: "固定克重、水温和搅拌时间，由同一组人按同一套词语打分。粉感结论附在规格附件里，下一批按同一方法复核。",
      },
      {
        type: 'p',
        text: "感官词语使用固定的四档或书面描述，并注明克重和水温。下一班更换描述用语之前，先完成与本批的对照。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-powder-liquid.svg",
        alt: "植物蛋白清饮粉感改善思路",
        caption: "清饮粉感同时看粒度、剪切和蛋白来源。",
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
    imageAlt: '多SKU样品与文件组织示意',
    inquiryProduct: '植物提取物',
    inquiryIntent: '申请样品',
    related: [
      { title: "产品目录", href: "/products/" },
      { title: "在线询盘", href: "/contact/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "一次要多个 SKU 的样品时，每个 SKU 单独成套：品名、规格版本、样品批号、对应 COA。把几种提取物的结果印在同一份没有批号区分的 PDF 里，评估时无法知道哪个数字属于哪一袋。",
      },
      {
        type: 'h2',
        text: "一、多 SKU 样品包怎么分",
      },
      {
        type: 'table',
        caption: "一套样品和文件的分法",
        headers: ["层级","包含","避免"],
        rows: [
          ["一个 SKU","规格版本、样品批号、COA","与另一个含量档共用一份 COA"],
          ["一种剂型","提取物、脂质体、微丸分开列","用脂质体的包封率描述普通粉"],
          ["一次寄送","装箱单列出每个批号","只写「样品若干」"],
        ],
        note: "样品批号与日后大货批号不同。大货放行使用大货自己的 COA。",
      },
      {
        type: 'p',
        text: "每个SKU一个文件夹，文件夹名用料号加样品批号。文件夹内只放该料号的规格版本和COA。总清单列出全部料号，但不把检测数字印在总清单上。缺文件夹的料号视为样品包不完整，不进入统一评估。",
      },
      {
        type: 'p',
        text: "总清单只做索引，列料号、批号和文件夹名。检测数字只出现在各文件夹的COA里。寄样装箱单与总清单的料号数量一致，少一袋就整单标为不完整。收到不完整样品包时，先通知补齐，再开始评估。补齐前不把已到的几袋提前下结论。",
      },
      {
        type: 'p',
        text: "补齐的袋子单独登记到总清单，再开始整单评估。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-capability-steps.svg",
        alt: "多SKU样品与文件组织示意",
        caption: "一个 SKU 一套文件。批号写在袋上，也写在 COA 上。",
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
    imageAlt: '出口原料包文件版本管理示意',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "产品目录", href: "/products/" },
      { title: "在线询盘", href: "/contact/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "出口项目的原料包里，COA、TDS、SDS 使用同一个品名、同一个含量定义和同一个版本号。某一页更新了溶剂或含量口径，其他页还停在旧版本，进口审核会把它们当成两种原料。",
      },
      {
        type: 'h2',
        text: "一、版本对齐",
      },
      {
        type: 'table',
        caption: "原料包里每页都要相同的字段",
        headers: ["字段","COA","TDS 与 SDS"],
        rows: [
          ["品名和规格","该批实际检测的对象","与 COA 同一名称"],
          ["含量定义","方法、单位、结果","目标值与 COA 的方法一致"],
          ["版本和日期","报告日期、批号","文件版本号，变更后整体换版"],
        ],
        note: "发票和箱单上的品名与技术文件使用同一写法。语言可以有译文，版本以约定的主文本为准。",
      },
      {
        type: 'p',
        text: "版本号打印在COA、TDS、SDS的页眉。三页页眉不同时，整包退回重出。更新溶剂或含量口径时，三页同一天升版，并在变更单写明旧版作废。进口审核只接收页眉一致的那一包。",
      },
      {
        type: 'p',
        text: "升版当天回收旧的PDF链接或标明作废。客户已下载的旧包，用邮件通知停止使用，并附上新包的版本号。三页之中任何一页仍是旧版，整包按未完成处理，不随货发出。新包发出后，旧包停止作为审核附件。",
      },
      {
        type: 'p',
        text: "随货只放页眉版本号一致的一套PDF，旧链接在邮件里声明作废。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-us-questions.svg",
        alt: "出口原料包文件版本管理示意",
        caption: "改了一页的含量定义，整套原料包一起换版本号。",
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
    imageAlt: '食品级饲料级医药级原料区别示意',
    inquiryProduct: '食品添加剂',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "植物提取物", href: "/products/botanical-extract/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "食品级、饲料级和医药级是三条用途路径。同一个化学名称下，纯度数字不会自动把原料分进其中一条。食品用途看食品污染物、添加剂和标签规则；饲料用途看饲料法规；医药用途看药典和相应的生产质量规范。新维禾按食品和营养原料的书面规格供货。医药级是否可供，要按具体品名单独确认，不由「高纯度」三个字代替。",
      },
      {
        type: 'h2',
        text: "一、按用途判断，不按形容词判断",
      },
      {
        type: 'table',
        caption: "三种路径分别核对什么",
        headers: ["路径","规格里典型的内容","采购时避免的做法"],
        rows: [
          ["食品 / 营养原料","含量方法、污染物、微生物、用途","把饲料规格直接用于食品"],
          ["饲料","饲料法规下的指标和标签","用食品 COA 声称已经满足饲料登记"],
          ["医药","药典项目和生产质量要求","用 98% 含量代替药典全检"],
        ],
        note: "具体供货范围以书面报价为准。",
      },
      {
        type: 'p',
        text: "询盘第一行写用途是食品还是饲料。医药用途需要药典和相应生产质量规范时，不把食品规格自动写成医药级。新维禾按食品和营养原料的书面规格供货，用途栏与规格版本保持一致。",
      },
      {
        type: 'p',
        text: "饲料规格和食品规格分开编号。编号不互换。标签和COA的用途栏与询盘第一行一致，不一致的文件整套退回重出。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-misread.svg",
        alt: "食品级饲料级医药级原料区别示意",
        caption: "先写用途。纯度是规格中的一项，不负责分配食品、饲料或医药路径。",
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
    imageAlt: '缓释微丸与普通粉末差异示意',
    inquiryProduct: '脂质体与微丸',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "缓释微丸", href: "/products/liposome-pellet/" },
      { title: "维生素C微丸", href: "/products/vitamin-c-pellets/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "缓释微丸由丸芯和包衣组成，用衣膜把活性物的释放拉开时间。普通粉末没有这层衣膜，入水后的释放行为不同。目录中的平台可做速释、肠溶和缓释三种包衣，粒径和释放曲线按活性物与剂型定制。选型前先确认配方确实需要一条时间曲线。",
      },
      {
        type: 'h2',
        text: "微丸和粉末差在衣膜与曲线",
      },
      {
        type: 'table',
        caption: "缓释微丸与普通粉末",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["结构","丸芯加包衣","工艺说明中的包衣类型"],
          ["释放","按约定介质和取样点","溶出原始数据"],
          ["粉末对照","无衣膜时的溶出作为参照","同一活性物的粉末数据"],
          ["定制","速释、肠溶或缓释三选一写明","该活性物的 COA"],
        ],
      },
      {
        type: 'ul',
        items: [
          "维生素 C 微丸是具体品种，通用平台的曲线不能直接抄到这个品种上。",
          "时间点百分比由合同列出，本文不给模板曲线。",
          "包衣类型一旦从缓释改成肠溶，规格版本升级。",
          "含量和释放是两项，都写入放行的才用于拒收判断。",
        ],
      },
      {
        type: 'h2',
        text: "第一份询盘可以怎么写",
      },
      {
        type: 'p',
        text: "写明活性物、希望的包衣类型（速释、肠溶或缓释）、目标剂型。供应商按这三项给出粒径和溶出方法的草稿，再进入样品。",
      },
      {
        type: 'p',
        text: "询盘写明活性物、包衣类型和剂型。供应商据此起草粒径和溶出方法。草稿未确认前，不把平台的通用描述写进合同。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-verify-layers.svg",
        alt: "缓释微丸与普通粉末差异示意",
        caption: "缓释微丸用丸芯和包衣做出约定的释放曲线。",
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
    imageAlt: '西安作为植提与营养原料供应基地的观察',
    inquiryProduct: '植物提取物',
    inquiryIntent: '商务合作',
    related: [
      { title: "关于新维禾", href: "/about/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "西安办公室在陕西省西安市雁塔区万科汇智中心1204室。产品线覆盖植物提取物、果蔬粉、植物蛋白、脂质体与微丸，介绍中的年供应能力为3000吨以上。把询盘、书面规格和批次COA放在同一套流程里，基地选择才和到货放行连得上。",
      },
      {
        type: 'h2',
        text: "供应基地要核对的四项",
      },
      {
        type: 'table',
        caption: "西安供应配套",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["产品线","提取物、果蔬粉、蛋白、脂质体与微丸","目录分类与报价范围"],
          ["地址","雁塔区万科汇智中心1204室","联系表单与邮件"],
          ["放行","书面规格加该批COA","冻结后的规格版本"],
          ["规模口径","年供应3000吨以上为介绍口径","订单数量以报价单为准"],
        ],
      },
      {
        type: 'p',
        text: "客户比较基地时，可以同时看三件事：目录里有没有目标规格、样品能否按该规格检测、大货COA是否回到同一个版本号。ISO 9001、ISO 22000以及适用时的清真与有机资质，用来说明公司体系，不填进某一批的含量栏。单笔交期仍以报价单填写的日期为准。伙伴数量和覆盖国家以公司介绍当页为准。样品、规格冻结和大货放行可以写进客户的项目计划，日期留空，等报价单填上。",
      },
      {
        type: 'p',
        text: "介绍供应基地时，把地址、产品线和放行方式写在同一段。商务沟通走联系表单中的「商务合作」。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-capability-steps.svg",
        alt: "西安作为植提与营养原料供应基地的观察",
        caption: "西安办公室与规格、批次COA一起构成可核对的供应说明。",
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
    imageAlt: '从原料入库到成品包装的流程示意',
    inquiryProduct: '植物提取物',
    inquiryIntent: '商务合作',
    related: [
      { title: "关于新维禾", href: "/about/" },
      { title: "联系新维禾", href: "/contact/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "从原料入库到成品包装，对外说明的是质量节点：来料登记品名和批号，按书面规格加工，按合同方法检验，包装后用该批COA放行。现场产线名称和参观路线以审厂记录为准，本文只写这四个可抽查的节点。",
      },
      {
        type: 'h2',
        text: "入库到包装的四个节点",
      },
      {
        type: 'table',
        caption: "生产放行节点",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["入库","品名、批号、供应商、请验","来料台账"],
          ["加工","提取、干燥、复配或包埋，视品类","工艺批记录"],
          ["检验","含量方法与合同一致","原始记录与COA"],
          ["包装","包材、批号、COA三者对应","放行清单"],
        ],
      },
      {
        type: 'p',
        text: "果蔬粉要在批记录里写明喷雾干燥或真空冻干。脂质体的包封率、微丸的溶出曲线，只有写入规格才出现在放行栏。含量、载体或包材变更时，先升级规格版本再包装。远程审核和现场审核抽的是同一条批号链。审厂时指定一个成品批号，核对来料台账、工艺记录、检验记录和包装清单是否同一链条。果蔬粉写喷雾或冻干，提取物写溶剂与规格版本，脂质体写包封率是否为放行项。断在任一节点，先补记录再讨论放行。客户收货时核对外箱标签、放行清单和COA三处批号。三处一致再入库；任一处不一致，先隔离该箱，对照工艺记录确认是贴标问题还是混批。",
      },
      {
        type: 'p',
        text: "能从入库批号走到该批COA，流程说明就和货物一致。沟通地址仍是西安办公室。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-capability-steps.svg",
        alt: "从原料入库到成品包装的流程示意",
        caption: "生产流程说明停在入库、加工、检验和包装放行四个节点。",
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
    imageAlt: '植提供应商基础检测能力示意',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "植物提取物", href: "/products/botanical-extract/" },
      { title: "联系新维禾", href: "/contact/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "植物提取物实验室的基础能力，要能完成合同里的含量、水分、重金属和微生物。含量常见HPLC；多糖若按目录约定，可采用UV（苯酚-硫酸法）。方法名称与合同一致，比仪器品牌清单更能决定这批货能否放行。",
      },
      {
        type: 'h2',
        text: "四个基础项目对应合同方法",
      },
      {
        type: 'table',
        caption: "实验室与合同方法",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["含量","HPLC、UV或规格写明的方法","COA方法栏"],
          ["水分","干燥失重或其他约定方法","水分原始记录"],
          ["重金属","规格列出的元素和限度","重金属报告"],
          ["微生物","菌落、大肠菌群、致病菌按规格","微生物报告"],
        ],
      },
      {
        type: 'p',
        text: "仪器出现在实验室清单上，只说明具备相应手段，放行仍看该批数据。ISO 9001与ISO 22000是公司资质，不写入含量结果。客户指定药典或国标方法时，把方法编号写进规格再检测。索取资料时用「技术资料 / COA」点名项目。多糖和黄酮、多酚的方法不同，报告分栏。留样编号与COA批号一致，方便客户复测时对准同一袋货。方法变更走规格版本，不沿用旧报告模板。客户复测时在委托单上填写原批号、规格版本和方法编号。实验室按同一方法出具数据，两份报告才能并排放在放行档案里。",
      },
      {
        type: 'p',
        text: "按合同方法出具的报告，才能和规格并排验收。缺方法名称的百分比先补方法再比较。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-verify-metrics.svg",
        alt: "植提供应商基础检测能力示意",
        caption: "基础检测看含量、水分、重金属和微生物能否按合同方法出具。",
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
    imageAlt: 'ISO9001与ISO22000审核关注点',
    inquiryProduct: '植物提取物',
    inquiryIntent: '合作咨询',
    related: [
      { title: '关于我们', href: '/about/' },
      { title: '产品目录', href: '/products/' },
      { title: '在线询盘', href: '/contact/' }
    ],
    blocks: [
      {
        type: 'p',
        text: 'ISO 9001 和 ISO 22000 都是管理体系标准，管的问题不一样。9001 问的是：质量怎么策划、怎么控制、出了偏差怎么改。22000 问的是：食品链上哪些危害要管、关键控制点在哪、不安全的货怎么拦住。原料采购审核不能只收两张 PDF，而要看证书范围是否覆盖你要买的产品和工厂，以及现场记录是不是按对应体系在跑。',
      },
      {
        type: 'h2',
        text: '一、两个体系分别回答什么问题',
      },
      {
        type: 'p',
        text: 'ISO 9001 是质量管理体系，适用于各行各业。核心是顾客要求、过程方法、文件与记录控制、不合格品、纠正措施和管理评审。落到原料厂，它管的是：规格怎么评审、来料怎么检、工艺变更谁批准、客户投诉怎么闭环。它不自动等于食品安全，也不替代 HACCP。',
      },
      {
        type: 'p',
        text: 'ISO 22000 是食品安全管理体系，建立在食品链上。它要求危害分析、前提方案（PRP）、操作性前提方案和必要时的关键控制点（CCP），以及食品防护、过敏原、召回和食品链沟通。落到原料厂，它管的是：微生物和化学危害怎么识别、金属探测或筛分算不算 CCP、清洁和交叉污染怎么验证、不合格品会不会流入下一环节。有 9001 没有 22000，只能说明质量过程可能受控，不能说明食品安全计划覆盖了你这只 SKU。',
      },
      {
        type: 'h2',
        text: '二、区别对照：范围、记录、审核时看哪几页',
      },
      {
        type: 'p',
        text: '证书上的“覆盖范围”比标志更重要。9001 可能写“植物提取物的生产和销售”，22000 可能写得更窄，只含某些剂型或厂区。范围不含你的产品或地址，现场再整齐也帮不上这张订单。认证机构、证书编号和有效期要能在官网或认可查询里核对，过期或暂停的证书不能当有效体系。',
      },
      {
        type: 'table',
        caption: 'ISO 9001 与 ISO 22000：采购审核用的区别',
        headers: ['维度', 'ISO 9001', 'ISO 22000', '原料采购应核对'],
        rows: [
          ['管什么', '质量过程是否受控', '食品危害是否受控', '两套问题不要互相替代'],
          ['典型工具', '不合格、纠正措施、管理评审', '危害分析、PRP/OPRP、CCP、召回', '要对应产品的程序和记录，不是通用手册封面'],
          ['证书范围', '产品类别、过程、地址', '产品类别、过程、地址，且须与食品链相关', '是否包含本 SKU 和本工厂'],
          ['现场抽样', '规格变更单、来料检验、投诉闭环', 'HACCP 表、CCP 监控、清洁验证、金属探测记录', '抽你要买的那条产线，不抽展示线'],
          ['不能证明的', '不能证明已做危害分析', '不能证明交期或文件版本一定受控', '体系证书 ≠ 某一批次合格'],
        ],
        note: '证书范围、认可状态和现场记录以正本和审核当日为准。',
      },
      {
        type: 'figure',
        src: '/images/news/infographic-capability-steps.svg',
        alt: 'ISO 9001 质量管理与 ISO 22000 食品安全管理体系对照',
        caption: '9001 管质量过程，22000 管食品危害。采购审核要分开抽记录。',
      },
      {
        type: 'h2',
        text: '三、原料采购审核建议怎么做',
      },
      {
        type: 'p',
        text: '先要证书正本或清晰扫描件，核对产品范围、地址、有效期和认证机构。再按你的风险抽记录：含量和规格变更走 9001 的文件控制与不合格流程；微生物、过敏原、交叉污染、金属异物走 22000 的危害分析和 CCP/OPRP 记录。实验室能力、追溯和英文 COA 是加分项，但不能用来填两个体系之间的空。两张证书都有，仍要看这只产品有没有被写进范围，以及放行记录是否对应该批号。',
      },
      {
        type: 'ul',
        items: [
          '核对证书范围是否包含本产品和本厂址，并查有效期。',
          '9001：抽规格变更、来料检验、不合格和投诉闭环。',
          '22000：抽该产品的危害分析、CCP/OPRP 监控和召回演练记录。',
          '不要用实验室清单或交期承诺代替体系记录。',
        ],
      }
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
    imageAlt: '甜味剂出口文件与标签材料示意',
    inquiryProduct: '食品添加剂',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '食品添加剂', href: '/products/food-additive/' },
      { title: '产品目录', href: '/products/' },
      { title: '在线询盘', href: '/contact/' }
    ],
    blocks: [
      {
        type: 'p',
        text: '甜味剂出口不能只交规格书和含量 COA。目的市场要核对的是：这种甜味剂能不能用、用什么法定名称、标签上要不要警示语、纯度之外还要哪些残留和鉴别。规格书回答“这是什么纯度的粉”；法规和标签材料回答“到岸后配方和包装能不能写上去”。两者缺一，客户审核或清关就会退回补件。',
      },
      {
        type: 'h2',
        text: '一、先锁定身份：哪一种甜味剂、哪个市场',
      },
      {
        type: 'p',
        text: '询盘必须写全化学名或法定名称，而不是只写“甜味剂”或商品名。三氯蔗糖、阿斯巴甜、安赛蜜、赤藓糖醇、甜菊糖苷、罗汉果甜苷，准入、限量和标签完全不同。阿斯巴甜在多个市场要求标明苯丙氨酸来源；糖醇类常有过量食用可能引起胃肠不适的提示；甜菊糖苷要写清苷的组成和再苷含量口径。收货国不同，同一物质可能在欧盟用 E 编号，在美国走食品添加剂或 GRAS 路径，在中国对 GB 标准。',
      },
      {
        type: 'p',
        text: '供应商提供的是原料规格、批次 COA 和可公开的标准对照说明。成品配方的使用量、食品类别和标签文案，由进口商和品牌按目的市场法规自行核对。原料文件不能代替成品标签责任。',
      },
      {
        type: 'h2',
        text: '二、规格书之外，出口常见还要哪些法规与标签材料',
      },
      {
        type: 'p',
        text: '法规侧：目的市场添加剂清单或标准编号、法定名称、纯度最低值、鉴别试验、干燥失重、比旋光度（如适用）、残留溶剂（例如甜菊提取工艺中的甲醇或乙醇）、重金属。部分市场还要非转基因声明、过敏原声明、清真或有机证书——这些不是甜味剂特有，但客户审核表经常和甜味剂一起要。',
      },
      {
        type: 'p',
        text: '标签侧：原料包装标签至少与发票、COA 品名一致，并标明批号、净重、贮存条件。给品牌做成品标签时，他们会再问：配料表用哪个法定名称、是否标注“甜味剂”、阿斯巴甜是否加苯丙氨酸警示、糖醇是否加过量食用提示。这些成品标签句，原料厂可以提供法规出处或惯用英文名称，但不能代客户决定最终包装文案。',
      },
      {
        type: 'table',
        caption: '甜味剂出口：规格书之外的法规与标签材料',
        headers: ['材料', '用来回答什么', '常见适用', '谁负责最终合规'],
        rows: [
          ['法定名称 / E 编号或标准号', '到岸后按哪种物质申报', '欧盟、中国、美国路径不同', '进口商核对清单'],
          ['纯度、鉴别、残留溶剂 COA', '这一批是不是合同里的那种甜味剂', '甜菊糖苷、三氯蔗糖等', '供应商按书面规格放行'],
          ['使用限量与食品类别说明', '成品能加多少', '按目的市场食品分类', '品牌/配方方'],
          ['标签警示语备查', '阿斯巴甜、糖醇等是否要提示', '含苯丙氨酸、糖醇缓泻提示', '品牌定稿，原料厂提供惯用表述'],
          ['GMO / 过敏原 / 清真等声明', '客户审核表上的附加项', '按订单要，不是每种甜味剂默认都有', '按合同提供'],
        ],
        note: '具体限量、E 编号和警示语以目的市场现行法规和双方合同为准。',
      },
      {
        type: 'figure',
        src: '/images/news/infographic-us-questions.svg',
        alt: '甜味剂出口：规格、法规身份与标签材料分层',
        caption: '规格书管纯度，法规和标签材料管到岸后怎么命名、怎么提示。',
      },
      {
        type: 'h2',
        text: '三、询盘时把市场和甜味剂种类写死',
      },
      {
        type: 'p',
        text: '请写清具体物质名称、收货国、食品用途还是原料再加工、需要哪些声明。不要只寄一份通用 TDS。新维禾按约定提供规格、COA 和文件清单，不代替进口商做成品标签批准，也不把某一市场的限量表抄成对所有国家有效。',
      },
      {
        type: 'ul',
        items: [
          '写全甜味剂法定名称，避免只写商品名。',
          '写收货国，以便对照添加剂清单和标签习惯。',
          '列出需要的附加声明：溶剂残留、GMO、过敏原、清真等。',
          '阿斯巴甜、糖醇类请提前说明成品是否需要警示语备查材料。',
        ],
      }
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
    imageAlt: '食品级氨基酸 COA 阅读要点',
    inquiryProduct: '食品添加剂',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '牛磺酸粉', href: '/products/taurine-powder/' },
      { title: 'L-谷氨酰胺粉', href: '/products/l-glutamine-powder/' },
      { title: 'L-肉碱粉', href: '/products/l-carnitine-powder/' },
      { title: '食品添加剂', href: '/products/food-additive/' }
    ],
    blocks: [
      {
        type: 'p',
        text: '食品级氨基酸的 COA 不能只看含量一行。含量说明这一批有多少目标氨基酸；旋光用来核对是 L 型、D 型还是外消旋；重金属和微生物决定食品用途能不能放行。四项里任何一项缺方法或越窗，都不宜只凭“含量合格”收货。',
      },
      {
        type: 'h2',
        text: '一、含量：看方法和干基还是原样',
      },
      {
        type: 'p',
        text: '含量常见用 HPLC 或滴定，必须和合同方法一致。还要分清是按原样计还是按干燥品计。干燥失重高时，原样含量会偏低，并不一定是掺假。COA 上应同时出现含量、干燥失重和计算方法。不同氨基酸的规格窗不同，例如合同写 ≥98.5%，就要看实测值、方法和单位是否与 TDS 同一口径。',
      },
      {
        type: 'h2',
        text: '二、旋光：用来确认异构体，不是装饰项',
      },
      {
        type: 'p',
        text: '比旋光度 [α]D 是氨基酸 COA 里最容易被跳过、又最能发现问题的一行。食品和营养用途绝大多数要 L 型。旋光方向和数值落在文献或药典/食品标准窗口内，才能支持“这是 L-氨基酸”而不是混了外消旋或其它异构体。读这一行时，必须连温度、波长（通常 589 nm）、浓度和溶剂一起看；条件与方法不一致，数值不能拿来比。',
      },
      {
        type: 'p',
        text: '旋光越窗或接近零，需要停下来查：是否测错样品、是否吸潮改变浓度、是否批次异构体比例异常。甘氨酸没有手性，COA 上不应拿“有旋光”当合格项；牛磺酸也不是 α-氨基酸那一套旋光口径。看 COA 前先确认这一品种该不该有旋光项。',
      },
      {
        type: 'h2',
        text: '三、重金属与微生物：食品放行的门槛',
      },
      {
        type: 'p',
        text: '重金属至少核对铅、砷，合同有要求时再加上镉、汞，单位 mg/kg，限度以合同和目的市场为准。微生物看菌落总数、霉菌和酵母、大肠菌群，致病菌（如沙门氏菌）不得检出。氨基酸作为发酵或合成来的高纯度粉，微生物通常不高，但包装破损、吸潮结块后仍可能超标，所以这一页不能用“高含量”代替。',
      },
      {
        type: 'p',
        text: '其它常见行：pH、透光率或溶液澄清度、氯化物、铵盐、炽灼残渣。它们帮助判断精制程度，一般作为内控或合同附录，是否进放行以书面规格为准。',
      },
      {
        type: 'table',
        caption: '食品级氨基酸 COA 建议这样读',
        headers: ['项目', '在问什么', '读 COA 时核对', '常见误读'],
        rows: [
          ['含量', '目标氨基酸有多少', '方法、原样/干基、是否落在规格窗', '只看百分比、不看方法'],
          ['比旋光度', '是不是约定的 L/D 异构体', '数值、温度、波长、浓度、溶剂', '把甘氨酸、牛磺酸也按有旋光来收'],
          ['重金属', '食品用途的污染物门槛', 'Pb/As 等项目、单位、限度', '用“食品级”三个字代替实测'],
          ['微生物', '卫生放行', '菌落总数、霉菌酵母、致病菌', '高含量粉就默认无菌'],
          ['干燥失重', '水分是否影响含量口径', '与含量计方式一致', '失重高只当成运输受潮，不回头核含量口径'],
        ],
        note: '项目、方法和限度以合同、适用标准和该批次 COA 为准。',
      },
      {
        type: 'figure',
        src: '/images/news/infographic-verify-metrics.svg',
        alt: '食品级氨基酸 COA：含量、旋光、重金属、微生物',
        caption: '四项分开读，含量合格不能带过旋光和卫生项。',
      },
      {
        type: 'h2',
        text: '四、询盘时把 COA 项目一次写进规格',
      },
      {
        type: 'p',
        text: '请写清氨基酸名称（含 L-/D-）、含量方法、是否要求旋光项及窗口、重金属和微生物清单、目的市场。新维禾按书面规格提供批次 COA，不把某一氨基酸的旋光窗口套用到所有品种上，也不用色素或甜味剂的色价口径来读氨基酸。',
      },
      {
        type: 'ul',
        items: [
          '含量与干燥失重一起看，确认原样还是干基。',
          '有手性的品种必须核对比旋光度及测定条件。',
          '重金属和微生物按食品用途进放行，不要只收含量。',
          '样品 COA 项目应与大货合同项目一致。',
        ],
      }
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
    imageAlt: '防腐剂与酸度调节剂配方验证顺序示意',
    inquiryProduct: '食品添加剂',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "食品添加剂", href: "/products/food-additive/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "防腐剂和酸度调节剂经常出现在同一配方里，两件事仍要分开验证。苯甲酸盐、山梨酸盐的抑菌表现与体系 pH 有关，因为起作用的主要是未解离部分。酸度调节剂先把 pH 定在目标区间，再谈防腐剂的添加量。添加量执行目的国法规，本文不提供通用剂量。",
      },
      {
        type: 'h2',
        text: "先定 pH，再定防腐方案",
      },
      {
        type: 'table',
        caption: "防腐剂与酸度调节剂的验证顺序",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["目标 pH","写出成品 pH 区间","调酸后的实测 pH"],
          ["酸度调节剂","名称、添加目的、对风味的影响","中试的口感记录"],
          ["防腐剂","名称、目的国允许的范围和食品类别","法规核对表"],
          ["协同观察","在目标 pH 下做挑战或保质观察","微生物与外观记录"],
        ],
      },
      {
        type: 'ul',
        items: [
          "国内食品添加剂使用常参照 GB 2760，出口项目另附目的国清单。",
          "pH 测一次不够，热灌装或存放后可以再测。",
          "清洁标签若减少防腐剂，微生物指标和包装要同时收紧，指标仍按书面规格。",
          "酸度调节剂的口感变化和防腐效果分两栏记录。",
        ],
      },
      {
        type: 'h2',
        text: "文件里建议拆开的两页",
      },
      {
        type: 'p',
        text: "一页是酸度曲线和目标 pH，一页是防腐剂的法规类别与用量核对。两页都附在配方档案里，到岸抽查时可以按页回答。",
      },
      {
        type: 'p',
        text: "法规核对表写明食品类别和目的国。类别未填时，防腐剂用量不写入配方正本。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-verify-metrics.svg",
        alt: "防腐剂与酸度调节剂配方验证顺序示意",
        caption: "防腐方案从目标 pH 写起，添加量回到当地法规。",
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
    imageAlt: '同名添加剂不同规格识别示意',
    inquiryProduct: '食品添加剂',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "姜黄素", href: "/products/curcumin-powder/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "同一个中文品名下面，可能是不同含量、不同载体、不同溶剂残留要求，或食品级与其他用途规格。识别可用规格，靠用途、检测方法和文件版本。姜黄素在目录里就是含量可定制，询盘只写「姜黄素」时，报价无法唯一对应。",
      },
      {
        type: 'h2',
        text: "同名规格靠四列信息分开",
      },
      {
        type: 'table',
        caption: "同一品名下的规格识别",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["用途","食品、膳食补充剂或饲料，用途写进询盘","与用途匹配的规格版本"],
          ["含量与方法","百分比旁边写 HPLC、UV 或其他约定方法","该批 COA 的方法栏"],
          ["载体或溶剂","有载体时写名称和比例，残留溶剂按合同","配方或工艺说明"],
          ["文件版本","TDS、COA 模板和规格书用同一版号","放行时的版本核对记录"],
        ],
      },
      {
        type: 'ul',
        items: [
          "食品级叶黄素、甜菜红、栀子黄等添加剂，色价方法和使用范围也要单列。",
          "植物提取物还要写植物来源和部位，避免同名不同植物。",
          "百分比相同而方法不同，按两份规格对待。",
          "换载体、换方法、换含量，都走规格变更，不沿用旧 COA 模板。",
        ],
      },
      {
        type: 'h2',
        text: "询盘句子怎么写才对得上货",
      },
      {
        type: 'p',
        text: "用「品名 + 含量 + 方法 + 载体 + 用途」写成一行。供应商按这一行报价，到货后按同一行验收。",
      },
      {
        type: 'p',
        text: "报价、合同和COA使用同一行「品名加方法加载体」。三处不一致时，先改文件再收货。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-misread.svg",
        alt: "同名添加剂不同规格识别示意",
        caption: "品名相同的时候，把方法、载体和用途写进同一行规格。",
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
    imageAlt: '肠溶微丸适用场景示意',
    inquiryProduct: '脂质体与微丸',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "缓释微丸", href: "/products/liposome-pellet/" },
      { title: "脂质体与微丸", href: "/products/liposome-pellet/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "肠溶微丸解决的是释放位置：让活性物少在胃液条件释放，更多在肠液条件释放。目录中的缓释微丸平台可以做速释、肠溶和缓释包衣，粒径和释放曲线按活性物定制。只为了在标签上多一个技术词，就上肠溶，成本和工艺复杂度会先增加。",
      },
      {
        type: 'h2',
        text: "什么场景值得评估肠溶",
      },
      {
        type: 'table',
        caption: "肠溶微丸的适用判断",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["胃酸敏感","活性物在胃液条件下降解或刺激感明显","胃液条件的释放数据"],
          ["定位释放","配方目标写明肠溶","溶出方法和介质写进规格"],
          ["速释即可","活性物对胃液稳定，且希望尽快释放","可评估速释包衣或粉末"],
          ["概念叠加","没有释放位置目标","先用普通粉末完成含量规格"],
        ],
      },
      {
        type: 'ul',
        items: [
          "释放曲线按活性物定制，本文不列通用的时间点百分比。",
          "溶出方法、介质和取样点写进合同，换方法等于换规格。",
          "维生素 C 微丸等具体品种，含量和释放以该品种 COA 为准。",
          "肠溶数据用于剂型设计，不写成人体功效结论。",
        ],
      },
      {
        type: 'h2',
        text: "决定之前可以问的三个问题",
      },
      {
        type: 'p',
        text: "活性物是否怕胃酸，标签是否需要定位释放，产线是否具备微丸灌装。三个回答都指向需要时，再冻结肠溶曲线。",
      },
      {
        type: 'p',
        text: "三个问题的答案写在选型单上。只有需要定位释放时，才冻结肠溶曲线。选型单随规格版本保存。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-verify-layers.svg",
        alt: "肠溶微丸适用场景示意",
        caption: "肠溶对应释放位置，曲线按活性物和约定方法定制。",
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
    imageAlt: '微丸包衣缺陷常见表现示意',
    inquiryProduct: '脂质体与微丸',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "缓释微丸", href: "/products/liposome-pellet/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "微丸包衣的缺陷会反映到释放和灌装。来料和过程里值得写成共同语言的现象有三类：颗粒互相粘连、衣膜破裂，以及在预定介质里释放提前。能描述现象，才能和检测数据对齐。",
      },
      {
        type: 'h2',
        text: "三类缺陷分别看什么",
      },
      {
        type: 'table',
        caption: "微丸包衣缺陷的现场描述",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["粘连","结块、双联丸、筛分后的团块比例","过筛照片与批次"],
          ["破裂","衣膜裂纹、碎丸、细粉增多","显微镜或放大检查记录"],
          ["释放提前","在胃液或约定介质中提前溶出","溶出曲线与衣膜完好批次的对照"],
          ["灌装影响","粘连导致装量波动","胶囊填充的装量记录"],
        ],
      },
      {
        type: 'ul',
        items: [
          "描述时写批次、工序和发现位置，方便追溯到包衣或干燥。",
          "释放提前要附上方法、介质和取样点，单独一句「释放快了」无法复测。",
          "细粉增多可能同时影响含量均匀和装量。",
          "缺陷样品单独留样，不与合格批混装。",
        ],
      },
      {
        type: 'h2',
        text: "来料检查可以怎么记录",
      },
      {
        type: 'p',
        text: "来料表增加粘连、破裂、细粉和溶出四格。任一格异常，先暂停放行，对照该批的包衣记录和溶出原始数据。",
      },
      {
        type: 'p',
        text: "来料表的四格都要填写，没有异常时写「未发现」并签名。空白格不代表合格。异常格对应的留样单独装袋，袋上写缺陷名称和批号。",
      },
      {
        type: 'p',
        text: "签名和日期写在四格表的页脚。没有页脚的记录视为未完成来料检查。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-misread.svg",
        alt: "微丸包衣缺陷常见表现示意",
        caption: "粘连、破裂和释放提前，用同一套词语写进来料记录。",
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
    imageAlt: '脂质体与微丸组合使用边界示意',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "脂质体维生素C", href: "/products/liposomal-vitamin-c/" },
      { title: "缓释微丸", href: "/products/liposome-pellet/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "脂质体粉末和微丸可以出现在同一个终端产品里，例如一粒胶囊里两种内容物，或一条产线上的两个原料。组合要有明确目标：一个解决分散或吸潮，一个解决释放位置或口感掩蔽。没有这个分工，两种工艺的成本和水分控制会叠在一起。",
      },
      {
        type: 'h2',
        text: "组合之前先写分工",
      },
      {
        type: 'table',
        caption: "脂质体粉末与微丸同用",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["脂质体负责","分散、油脂体系或约定的包封率","脂质体规格和 COA"],
          ["微丸负责","释放曲线、掩味或防胃酸","微丸溶出和含量"],
          ["同胶囊灌装","两种颗粒的流动性不要互相带起分层","装量与混合均匀记录"],
          ["水分","两边的水分上限分别写","合仓或合囊前的水分"],
        ],
      },
      {
        type: 'ul',
        items: [
          "把脂质体再包成肠溶丸，属于新的工艺规格，小试数据要重做。",
          "两种原料的批号在成品记录里都能追到。",
          "目录平台支持按活性物定制包衣，具体曲线以该活性物的规格为准。",
          "只为宣传叠两个技术名，会增加放行项目。",
        ],
      },
      {
        type: 'h2',
        text: "什么时候维持单一技术",
      },
      {
        type: 'p',
        text: "若痛点只是水中分散，先评估脂质体粉末。若痛点只是释放位置，先评估微丸。两个痛点同时存在，再写组合规格。",
      },
      {
        type: 'p',
        text: "分工写在同一张规格封面上：脂质体负责哪一项，微丸负责哪一项。封面没有分工时，不安排两种原料同时灌装。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-liposome-logic.svg",
        alt: "脂质体与微丸组合使用边界示意",
        caption: "脂质体和微丸同用时，各自写清要解决的剂型问题。",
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
    imageAlt: '微丸储存运输与释放性能关系示意',
    inquiryProduct: '脂质体与微丸',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "缓释微丸", href: "/products/liposome-pellet/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "微丸的释放性能可能随温度、湿度和运输中的摩擦变化。出厂时的一条溶出曲线，代表的是检测当时的状态。储存条件和运输包装写进沟通，到货后按同一方法抽查，曲线才有可比性。",
      },
      {
        type: 'h2',
        text: "温湿度与振动写进运输条件",
      },
      {
        type: 'table',
        caption: "微丸储存与运输",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["温度","仓储和柜内的约定范围","记录仪或到货温度说明"],
          ["湿度","防潮内袋、干燥剂是否使用","到货水分或外观结块"],
          ["摩擦与堆码","避免重压导致衣膜损伤","破损袋和细粉观察"],
          ["到货复核","按出厂同一溶出方法抽查","出厂曲线与到货曲线"],
        ],
      },
      {
        type: 'ul',
        items: [
          "本文不规定通用的摄氏度上限，范围以规格书和报价运输条款为准。",
          "衣膜在高湿下发黏时，先隔离该箱，再决定是否复测溶出。",
          "换了内袋材质，作为包装变更记录。",
          "释放数据与批号、检测日期放在同一页。",
        ],
      },
      {
        type: 'h2',
        text: "到货后优先看的三件事",
      },
      {
        type: 'p',
        text: "看包装是否完好、细粉是否异常增多、约定的溶出点是否仍在规格内。三件事都记录后，再入库。",
      },
      {
        type: 'p',
        text: "到货检查表固定为包装完好、细粉、溶出三点。三点都记录后入库。温度记录仪的文件与溶出图谱放在同一批档案。",
      },
      {
        type: 'p',
        text: "溶出复测使用出厂同一方法。方法不一致时，先统一方法再比较曲线，不把两条曲线直接叠在一起下结论。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-powder-liquid-risk.svg",
        alt: "微丸储存运输与释放性能关系示意",
        caption: "微丸的释放曲线要和运输、仓储条件一起归档。",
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
    imageAlt: '询盘到放行服务节点示意',
    inquiryProduct: '植物提取物',
    inquiryIntent: '商务合作',
    related: [
      { title: "联系新维禾", href: "/contact/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "从询盘到批次放行，对外可以说明的是节点顺序，供客户排项目计划。节点包括：询盘要素收齐、规格澄清、报价、样品、样品评价、规格冻结、订单、该批 COA 放行。每个节点的日历天数以当次报价和项目沟通为准，本文不承诺工作日。",
      },
      {
        type: 'h2',
        text: "对外说明的响应节点",
      },
      {
        type: 'table',
        caption: "询盘到放行的顺序",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["询盘","品名、含量、方法、数量、目的国、剂型","缺项时先补齐再报价"],
          ["规格澄清","把口头指标写成版本","规格草稿的版号"],
          ["样品","按草稿检测外观和关键指标","样品批记录"],
          ["放行","大货 COA 与冻结版本一致","订单批号"],
        ],
      },
      {
        type: 'ul',
        items: [
          "技术资料走联系表单中的「技术资料 / COA」。",
          "要改含量或包材，走「定制规格 / OEM」，并重新冻结版本。",
          "商务对接走「商务合作」。",
          "公司资质如 ISO 9001、ISO 22000 用于说明体系，不替代某一批的 COA。",
        ],
      },
      {
        type: 'h2',
        text: "客户计划表上可以怎么用",
      },
      {
        type: 'p',
        text: "在内部计划里把上述节点排成一列，日期空着，等报价单和样品安排填上。这样双方说的「下一步」指向同一个节点。",
      },
      {
        type: 'p',
        text: "项目表的日期栏先留空，等报价和样品安排填上。节点名称使用询盘、规格澄清、样品、冻结、订单、放行，避免每人一套说法。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-capability-steps.svg",
        alt: "询盘到放行服务节点示意",
        caption: "响应节点用于排期沟通，具体日期以报价和项目邮件为准。",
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
    imageAlt: 'COA 之外的技术支持内容示意',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "产品目录", href: "/products/" },
      { title: "在线询盘", href: "/contact/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "COA 证明这一批的检测结果。审核有时还要方法说明、对照品信息和留样政策。这些材料按产品约定提供，不是每一份 COA 都自动附带完整的稳定性研究。",
      },
      {
        type: 'h2',
        text: "一、COA 之外可以单独约定的材料",
      },
      {
        type: 'table',
        caption: "批次 COA 与额外技术材料",
        headers: ["材料","回答的问题","是否每批自动附带"],
        rows: [
          ["COA","这一批的结果","随放行批次提供"],
          ["方法摘要","含量怎么测","按规格约定"],
          ["稳定性数据","约定条件下能放多久","有约定的试验才提供，不由含量推测"],
          ["留样说明","异常时能否复核","按质量体系的留样规则"],
        ],
        note: "未开展的试验不写成已有数据。需要哪一份，在询盘里点名。",
      },
      {
        type: 'p',
        text: "需要稳定性数据时，在询盘里写明温度、时间和指标。未写明的条件，实验室不默认附带完整稳定性报告。方法说明包括对照品来源和版本。留样政策写明保存期限和调用方式，期限以质量文件为准，本文不另写月数。这些材料与COA使用同一个批号。",
      },
      {
        type: 'p',
        text: "调用留样时写明批号和用途。稳定性报告若只覆盖某一温度，报告标题写上该温度，避免被理解成全部储存条件都已考察。对照品信息变更时，方法说明同步升版。升版前的稳定性报告标明所依据的旧方法。",
      },
      {
        type: 'p',
        text: "批号在COA、方法说明和留样标签上保持一致。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-verify-layers.svg",
        alt: "COA 之外的技术支持内容示意",
        caption: "COA 覆盖这一批。方法、稳定性和留样按约定另附。",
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
    imageAlt: '固体饮料多原料相容与分散示意',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "果蔬粉", href: "/products/fruit-veg-powder/" },
      { title: "豌豆蛋白", href: "/products/pea-protein-powder/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "固体饮料把果蔬粉、植物蛋白和甜味剂放在同一杯里时，沉淀、分层、结块和甜感后味会一起出现。询盘按整杯体系来谈，单料的蛋白含量或果粉色泽只回答其中一列。",
      },
      {
        type: 'h2',
        text: "按一整杯来写相容",
      },
      {
        type: 'table',
        caption: "固体饮料中的果蔬粉、蛋白与甜味剂",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["果蔬粉","工艺是喷雾还是冻干，色泽和风味目标","冲调后的沉淀"],
          ["植物蛋白","来源和蛋白含量，豌豆、大米目录参考 ≥80%","粉感和分层"],
          ["甜味剂","甜菊糖苷或其他，写名称","后味和甜度的小试记录"],
          ["一起冲调","水温、克重、搅拌时间","同一条件下的照片"],
        ],
      },
      {
        type: 'ul',
        items: [
          "甜叶菊提取物在目录中按 COA 报价，复配比例由配方试验确定。",
          "蛋白先分散再加入果粉，和一次性混合，结果可能不同，试验里写清顺序。",
          "结块同时检查水分和内袋。",
          "营养声称按销售市场的法规另页处理。",
        ],
      },
      {
        type: 'h2',
        text: "样品寄评时附带的冲调条件",
      },
      {
        type: 'p',
        text: "写上每份的克数、水温和是否加冰。供应商按这个条件看分层和甜感，反馈才能回到同一杯产品。",
      },
      {
        type: 'p',
        text: "冲调条件写在样品评估表头，包括克数、水温和是否加冰。条件不同的两杯结果不并排下结论。甜叶菊的后味单独一列。",
      },
      {
        type: 'p',
        text: "蛋白、果粉和甜味剂的加入顺序写在表头下面。顺序改变后，沉淀和后味重新记录。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-powder-liquid.svg",
        alt: "固体饮料多原料相容与分散示意",
        caption: "固体饮料把果蔬粉、蛋白和甜味剂放在同一次冲调里评价。",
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
    imageAlt: '抗氧化配方与脂质体化选择示意',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '索取报价',
    related: [
      { title: "脂质体维生素C", href: "/products/liposomal-vitamin-c/" },
      { title: "脂质体谷胱甘肽", href: "/products/liposomal-glutathione/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "抗氧化配方里常同时出现维生素 C、谷胱甘肽和植物多酚。是否做成脂质体，看的是该成分在目标剂型里的稳定、气味或分散痛点。目录已列脂质体维生素 C（包封率参考 ≥85%，粒径约 100–150 nm）和脂质体谷胱甘肽（标准含量 50%，可提供 70% 及以上）。植物多酚是否包埋，要单列成分名再报价。",
      },
      {
        type: 'h2',
        text: "三种原料分别判断要不要包埋",
      },
      {
        type: 'table',
        caption: "维生素 C、谷胱甘肽与植物多酚",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["维生素 C","氧化变色、金属离子、固体饮料分散","脂质体维生素 C 的含量与包封率 COA"],
          ["谷胱甘肽","还原型是否单列、气味、避光防潮","脂质体谷胱甘肽的含量规格"],
          ["植物多酚","写明是哪一个成分，例如姜黄素或白藜芦醇","该成分自己的含量方法"],
          ["合并配方","三种同时存在时做变色小试","预混顺序记录"],
        ],
      },
      {
        type: 'ul',
        items: [
          "三份目录都写明不给出吸收率，包埋决定不依据吸收倍数。",
          "谷胱甘肽粉和脂质体谷胱甘肽是两条规格，询盘写全称。",
          "多酚若只需要含量，可以保持提取物规格。",
          "报价按每一个料号分开，方便冻结。",
        ],
      },
      {
        type: 'h2',
        text: "报价单上建议拆开的行",
      },
      {
        type: 'p',
        text: "每一行写成分、形态（粉末提取物或脂质体）、含量和包封率是否进合同。需要哪几行走脂质体，在询盘里勾选，其余保持原规格。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-vc-gsh-pain.svg",
        alt: "抗氧化配方与脂质体化选择示意",
        caption: "维生素 C、谷胱甘肽和多酚是否脂质体化，按各自的稳定和分散痛点填写。",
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
    imageAlt: '果蔬粉固体饮料常见问题对照',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "草莓粉", href: "/products/strawberry-powder/" },
      { title: "果蔬粉", href: "/products/fruit-veg-powder/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "固体饮料里的果蔬粉出现沉淀、分层或变色时，原因通常落在三组：原料本身的粒度和工艺，冲调的水温和顺序，以及包装储存中的吸潮和氧化。先对照这三组，再决定换规格还是改工艺。",
      },
      {
        type: 'h2',
        text: "沉淀、分层、变色的对照",
      },
      {
        type: 'table',
        caption: "果蔬粉在固体饮料中的常见现象",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["沉淀","粒度、不溶纤维、冲调后静置时间","同一克重下的沉淀高度"],
          ["分层","与蛋白、矿物质的密度差","搅拌停止后的分层时间"],
          ["变色","光、热、pH、金属离子","灌装前后的色泽"],
          ["结块","水分、内袋、仓库湿度","开袋照片"],
        ],
      },
      {
        type: 'ul',
        items: [
          "草莓粉目录可选冻干或喷雾，两种工艺的复水性不同，现象记录要注明工艺。",
          "果粉沉淀和蛋白分层分两行写，方便各自调整。",
          "变色先查是原料批次还是饮料 pH。",
          "换工艺之前，用同一冲调条件留一份对照。",
        ],
      },
      {
        type: 'h2',
        text: "问题反馈最少包含的信息",
      },
      {
        type: 'p',
        text: "反馈时写现象、出现工序、水温、存放天数和批号。有批号才能回到该批的水分和工艺路径。",
      },
      {
        type: 'p',
        text: "反馈邮件按原料、冲调、包装三组填写，并附批号。只有现象、没有批号的反馈，先补批号再判断是换规格还是改工艺。",
      },
      {
        type: 'p',
        text: "三组原因里若两组同时异常，先处理包装吸潮，再决定是否更换果粉规格。处理顺序写在反馈的回复里。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-powder-liquid-risk.svg",
        alt: "果蔬粉固体饮料常见问题对照",
        caption: "沉淀、分层和变色先按原料、冲调和包装三组对照。",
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
    imageAlt: '冻干与喷雾干燥选择示意',
    inquiryProduct: '果蔬粉',
    inquiryIntent: '索取报价',
    related: [
      { title: "冻干草莓粉", href: "/products/fruit-veg-powder/" },
      { title: "草莓粉", href: "/products/strawberry-powder/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "冻干的成本主要来自冻结、真空升华和更长的设备占用；喷雾干燥的成本结构更偏向蒸发效率和连续产量。风味和热敏色泽优先时，值得评估冻干。以色泽稳定、成本或产量为主时，喷雾干燥往往能满足固体饮料。草莓在目录里两条都有，可以按同一水果对照报价。",
      },
      {
        type: 'h2',
        text: "用产品定位选干燥路径",
      },
      {
        type: 'table',
        caption: "冻干与喷雾的取舍",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["风味优先","评估冻干草莓粉等冻干规格","感官小试"],
          ["热敏色泽","缩短受热历史，冻干作为候选","加热前后色差"],
          ["成本与产量","评估喷雾路径","报价单上的工艺栏"],
          ["同一原料对照","草莓可同时询冻干与喷雾","两份 COA 的水分和微生物"],
        ],
      },
      {
        type: 'ul',
        items: [
          "本文不列单价和能耗数字，价格以报价单为准。",
          "冻干粉通常更蓬松，灌装和内袋体积要一起看。",
          "喷雾粉可能带载体，载体名称写入规格。",
          "两条路径的微生物和水分都按各自书面规格放行。",
        ],
      },
      {
        type: 'h2',
        text: "询价时并列的两个规格",
      },
      {
        type: 'p',
        text: "询价写「同一水果、两种工艺、目标用途」。采购拿到两列报价后，用风味小试和预算一起做决定。",
      },
      {
        type: 'p',
        text: "两列报价使用同一数量级，工艺名称写在价格旁边。试喝表编号写入订单备注，防止生产使用另一条干燥路径。",
      },
      {
        type: 'p',
        text: "订单备注同时写工艺名称和试喝表编号。仓库按备注拣货，不按水果名称笼统发货。",
      },
      {
        type: 'figure',
        src: "/images/news/news-powder-liquid.jpg",
        alt: "冻干与喷雾干燥选择示意",
        caption: "冻干对应风味和热敏，喷雾对应产量和成本结构。",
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
        text: '脂质体询盘里常有一种期待：包进囊泡之后，身份、宣称和吸收数据会一起升级。工艺上，磷脂双层可以改善稳定、分散和部分加工损失；法规与证据上，它改变不了三件事——成分在目的市场的身份、成品允许的功效宣称、以及把文献或体外数据直接外推成合同条款。把这三件事和包封率写在同一句承诺里，样品阶段往往还能过，放行与上市沟通时容易停住。',
      },
      {
        type: 'h2',
        text: '一、法规身份：包进囊泡，过不了准入这一关',
      },
      {
        type: 'p',
        text: '成分能不能作为食品、保健原料或膳食补充剂讨论，由目的市场的清单、通报或注册路径决定，不由剂型名词决定。脂质体 NMN 类讨论已经反复说明这一点：稳定问题可以用载体回应，身份问题必须先按市场核对。',
      },
      {
        type: 'h2',
        text: '二、功效宣称：原料规格不是成品宣称',
      },
      {
        type: 'p',
        text: '原料端可以约定含量、方法、包封率是否写入合同；成品端的功能声称、广告用语和标签，属于品牌在目的市场的合规责任。供应商提供的是可核对的原料文件，不是替客户完成宣称评估。',
      },
      {
        type: 'h2',
        text: '三、吸收数据外推：文献与批次文件不是同一层',
      },
      {
        type: 'p',
        text: '公开文献、体外或动物数据可以支持研发讨论，但不能直接等同于某一批次 COA 上的保证。原料放行看的是约定规格与该批次检测结果；吸收与临床结论需要另立试验与法规路径。',
      },
      {
        type: 'table',
        caption: '脂质体能做与不能替代的边界',
        headers: ['事项', '脂质体通常能参与的', '不能替代的'],
        rows: [
          ['法规身份', '在已允许成分上做可规格化载体', '未获批或不允许的成分身份'],
          ['功效宣称', '提供可核对的原料规格', '成品宣称的法规与证据责任'],
          ['吸收外推', '沟通稳定性与工艺逻辑', '把文献写成批次保证']
        ],
        note: '具体成分与市场以目的地法规和双方书面确认为准。',
      },
      {
        type: 'figure',
        src: '/images/news/infographic-liposome-logic.svg',
        alt: '脂质体能力边界示意（配图占位）',
        caption: '稳定与分散可讨论，身份与宣称需单独路径',
      },
      {
        type: 'ul',
        items: [
          '先确认成分在目的市场的身份，再讨论脂质体规格。',
          '包封率与含量写方法与区间；功效语句不进原料合同。',
          '文献与营销材料单独管理，不与 COA 混用。',
          '样品评价项与大货放行项提前写清。'
        ],
      },
      {
        type: 'p',
        text: '新维禾在脂质体原料上能稳定参与的，是约定用途下的规格、包封率沟通与批次文件。身份、宣称与人体数据需按市场与项目单独判断。本文为原则说明，不构成准入或功效承诺。',
      }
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
    imageAlt: 'NAD+与NMN在询盘与法规边界上需分开写',
    inquiryProduct: '脂质体 NAD+',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "脂质体 NAD+", href: "/products/liposomal-nad/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "目录里可以按脂质体 NAD+ 询盘，公开参考规格是含量 50% 与 70%、粒径 ≤300 nm，保质期约 24 个月，页面写明不给出吸收率。NMN 是另一个成分名称。两行必须分开：一行是已列规格的含量、粒径和是否把包封率写入合同，另一行是收货市场对 NMN 的原料身份。用商品名互相顶替，报价和 COA 会对不上号。",
      },
      {
        type: 'h2',
        text: "脂质体 NAD+ 与 NMN 各写一行",
      },
      {
        type: 'table',
        caption: "NAD+ 规格与 NMN 身份",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["成分名称","NAD+ 与 NMN 各占一个规格编号","报价品名与 COA 品名一致"],
          ["脂质体 NAD+","含量按 50% 或 70%，粒径按合同核对 ≤300 nm 这一参考","该批含量方法与粒径记录"],
          ["包封率","只有写入合同才进入放行","注明方法名称的检测记录"],
          ["NMN","写明销售市场，由品牌确认当地身份","品牌侧的法规备忘，不进 NAD+ 的 COA"],
        ],
      },
      {
        type: 'ul',
        items: [
          "Liposomal 只说明走磷脂载体，不把 NMN 自动改写成 NAD+。",
          "同一张订单若两种都要，分成两个料号，避免混批。",
          "吸收数据留在品牌自己的证据夹，目录规格不收录吸收率。",
          "技术资料按已列的脂质体 NAD+ 出具；NMN 项目请在询盘里单列成分名。",
        ],
      },
      {
        type: 'h2',
        text: "文件上如何防止串名",
      },
      {
        type: 'p',
        text: "先发成分名称、目标含量和收货国，再讨论包封率进不进合同。身份未确认的 NMN 项目，可以先做资料对照，不与 NAD+ 的大货放行绑在同一份 COA 上。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-nmn-policy.svg",
        alt: "NAD+与NMN在询盘与法规边界上需分开写",
        caption: "询盘拆成 NAD+ 规格行和 NMN 身份行。",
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
    imageAlt: '脂质体从样品到首单的流程节点示意',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '索取报价',
    related: [
      { title: "脂质体维生素C", href: "/products/liposomal-vitamin-c/" },
      { title: "脂质体与微丸", href: "/products/liposome-pellet/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "脂质体样品用来看颜色、气味，以及在目标剂型里的分散和吸潮。首单放行看冻结后的书面规格和该批 COA。打样周期、最小起订都写在报价单上，本文不列天数和公斤数。样品阶段改过的含量或包封率，要重新冻结一版，再安排大货。",
      },
      {
        type: 'h2',
        text: "样品、冻结、首单三条线",
      },
      {
        type: 'table',
        caption: "从脂质体样品到首单",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["样品评价","分散、色泽、气味、开袋后是否结块","样品批的外观记录，单独存档"],
          ["规格冻结","含量、水分、包封率是否进合同、包装与储存","双方确认的规格版本号"],
          ["起订与周期","以报价单填写的数量和交期为准","订单行与报价版本对应"],
          ["首单放行","大货按冻结版本出具 COA","大货批号，不用样品批检测单覆盖"],
        ],
      },
      {
        type: 'ul',
        items: [
          "手感合适只说明样品可以进入下一轮配方，含量仍以检测为准。",
          "口头同意改指标后，补一版书面规格再下单。",
          "包封率若从「研发参考」改成「放行项」，方法名称一并写入。",
          "报价请写清剂型，固体饮料和压片对吸潮的要求不同。",
        ],
      },
      {
        type: 'h2',
        text: "计划里建议标出的节点",
      },
      {
        type: 'p',
        text: "把询盘、报价、样品评价、规格冻结、订单、该批 COA 按这个顺序排进项目表。周期和起订以当次报价为准，节点本身用来减少返工。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-capability-steps.svg",
        alt: "脂质体从样品到首单的流程节点示意",
        caption: "样品看手感，首单看冻结规格和该批 COA。",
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
    imageAlt: '粉末脂质体在不同剂型中的分散与吸潮关注点',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "脂质体维生素C", href: "/products/liposomal-vitamin-c/" },
      { title: "脂质体与微丸", href: "/products/liposome-pellet/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "粉末脂质体进入固体饮料、胶囊或压片时，先暴露的常常是冲调后的浑浊、沉淀，以及开袋后的吸潮结块。名称里有脂质体，并不自动给出这三项的结果。选型时把剂型和储存写进询盘，再对照含量与包封率。",
      },
      {
        type: 'h2',
        text: "三种剂型分开记录",
      },
      {
        type: 'table',
        caption: "粉末脂质体的分散与吸潮",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["固体饮料","水温、搅拌时间、静置后的沉淀高度","冲调照片或简短记录"],
          ["胶囊","流动性、堆密度、水分","灌装前的粉体记录"],
          ["压片","可压性、片重波动、含量保留","小试压片的外观与检测"],
          ["储存","密封、避光、防潮的书面条件","包材规格与开袋后的结块观察"],
        ],
      },
      {
        type: 'ul',
        items: [
          "可分散写成「在水中形成均匀分散」，澄清溶液需要另做试验才能写。",
          "饮料里的冲调结果不能直接代表压片后的含量保留。",
          "水分上限写进规格，同时写包装形式。",
          "目录中的脂质体维生素 C 为粉末，公开参考粒径约 100–150 nm，具体仍以该批 COA 为准。",
        ],
      },
      {
        type: 'h2',
        text: "询盘里最少带上的使用场景",
      },
      {
        type: 'p',
        text: "写明是固体饮料、胶囊还是压片，以及客户仓库的大致温湿度。有了场景，样品才能按同一条件比较分散和吸潮。",
      },
      {
        type: 'p',
        text: "三种剂型的记录分开归档。固体饮料保存冲调照片，胶囊保存流动性备注，压片保存片剂外观。下一班只复用与本次剂型相同的那一页。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-powder-liquid.svg",
        alt: "粉末脂质体在不同剂型中的分散与吸潮关注点",
        caption: "先定剂型和储存，再比较包封率。",
      },
    ],
  },
  {
    slug: 'extract-carrier-excipient',
    title: '提取物载体与赋形剂：麦芽糊精、硅胶等如何影响标签与下游工艺',
    excerpt:
      '麦芽糊精会进入配料表，并改变同样标志成分所需的粉末重量。硅胶（常标成二氧化硅）主要改变流动和吸湿。标签与下游试验按载体种类分开写。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-12-11',
    image: '/images/news/news-extract-formulation.jpg',
    imageAlt: '提取物载体与赋形剂对标签和工艺的影响示意',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "植物提取物", href: "/products/botanical-extract/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "两批提取物的标志成分可以写成同一个百分比。一袋是纯化粉末，另一袋加了麦芽糊精或硅胶。配料表、每份成品要称多少粉、溶解和压片都会分开。询盘先写清有没有载体、载体名称和大约比例，样品与大货才用同一套预期。",
      },
      {
        type: 'h2',
        text: "一、麦芽糊精和硅胶改的不是同一处",
      },
      {
        type: 'p',
        text: "麦芽糊精占的重量通常更大。它要写进配料表；客户标签若区分玉米、木薯等淀粉来源，询盘里就要问来源。同样多的标志成分，含麦芽糊精的粉末要称得更多，在水里往往更好分散。硅胶在粉末规格里常写成二氧化硅，多用作抗结剂，用量通常较低，几乎不提供标志成分，主要让粉末更好流动、不那么容易结块。它在水里一般不溶。饮料里若看到少量不溶点，先核对是不是硅胶，不直接判成提取物没有溶解。",
      },
      {
        type: 'table',
        caption: "麦芽糊精与硅胶对标签和下游的影响",
        headers: ["载体","标签上要写清的","下游工艺里会变的"],
        rows: [
          ["无载体","配料名称更接近提取物本身","高纯度粉末可能结块，流动性要单独试"],
          ["麦芽糊精","配料表写出麦芽糊精；需要时写明淀粉来源","更易分散；同样标志成分要增加粉末投料，并重看片重"],
          ["硅胶（二氧化硅）","按抗结剂或合同里的载体名称标示","改善流动和结块；胶囊填充和压片要重试；水中不溶点单独记录"],
        ],
        note: "是否含载体、名称和大约比例以书面规格为准。含量按合同写明的分母计算：整袋粉末，或扣除载体后的提取物。",
      },
      {
        type: 'h2',
        text: "二、标签和下游试验分别怎么写",
      },
      {
        type: 'p',
        text: "标签先定三句。配料表写载体的名称：麦芽糊精不要写成淀粉或省略；硅胶不要只写助流剂，而要写二氧化硅或合同里的名称。含量写明分母，是占整袋粉末，还是占去掉载体之后的提取物。分母不同，同一个标志成分毫克数会算出两个投料重量。客户标签要区分麦芽糊精来源时，来源写在询盘里，不留到大货再改标签。",
      },
      {
        type: 'p',
        text: "下游按剂型各留一页。固体饮料记录麦芽糊精粉末在约定水温下能否分散，投料按标志成分毫克反推整袋粉末的重量。胶囊记录加入硅胶之后的流动和堆密度，填充量按新的堆密度重算。压片分开看：麦芽糊精变多，片重和可压性会变；硅胶改变流动之后，片重波动要重新试。样品用哪一种载体、大约什么比例，大货保持同一条比例带。放大时不把麦芽糊精换成硅胶，也不把有载体的粉换成无载体粉。",
      },
      {
        type: 'ul',
        items: [
          "询盘写无载体，或写麦芽糊精、硅胶（二氧化硅）及大约比例。",
          "含量标明占整袋粉末，还是占提取物部分。",
          "固体饮料记录分散，胶囊记录流动，压片记录片重，三项不互相代替。",
          "样品与大货使用同一种载体和同一比例带。",
        ],
      },
      {
        type: 'figure',
        src: "/images/news/news-extract-formulation.jpg",
        alt: "提取物载体与赋形剂对标签和工艺的影响示意",
        caption: "先分清是麦芽糊精还是硅胶，再写配料表和投料重量。",
      },
    ],
  },
  {
    slug: 'sample-evaluation-checklist',
    title: '样品评估清单：颜色、气味、溶解、含量复测怎么排期',
    excerpt:
      '样品按收样当天看颜色和气味、下一班做溶解、溶解记录完成后再复测含量来排期。四项分开下结论，颜色不过关就不占用后面的检测档期。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-12-11',
    image: '/images/news/infographic-verify-metrics.svg',
    imageAlt: '原料样品评估清单示意',
    inquiryProduct: '植物提取物',
    inquiryIntent: '申请样品',
    related: [
      { title: "产品目录", href: "/products/" },
      { title: "在线询盘", href: "/contact/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "样品到了不要四项一起开做。颜色和气味在开封当天完成，通过后再做溶解，溶解条件记完再送含量复测。顺序排反了，颜色已经不对的样品仍会占用溶解和检测档期，含量数字也解释不了前面的异常。",
      },
      {
        type: 'h2',
        text: "一、四项各自排在哪一天",
      },
      {
        type: 'table',
        caption: "颜色、气味、溶解、含量复测的排期",
        headers: ["项目","排在何时","通过才进入下一项"],
        rows: [
          ["颜色","收样当天，开封后立即对照规格里的色泽描述","与描述不符就停，不拆溶解样品"],
          ["气味","与颜色同一时段，开封后马上闻，避免在有其他气味的房间里放久","异味先隔离，不进入溶解"],
          ["溶解或分散","颜色和气味都通过之后的下一班","写明溶剂、水温、搅拌和静置时间；沉淀单独记录"],
          ["含量复测","溶解记录完成后送检","送检单标题写合同里的方法名称；方法不一致时先对齐，再比数字"],
        ],
        note: "四项各有日期和结论，不并成一句“样品合格”。含量以合同方法的结果为准。",
      },
      {
        type: 'h2',
        text: "二、排期表怎么填",
      },
      {
        type: 'p',
        text: "一张表只跟一个样品批号。收样当天先填颜色、气味两格，两格分别写“通过”或“停”，不合成一个外观结论。颜色停了，气味仍然要记，溶解和含量两格保持空白，不预约检测。",
      },
      {
        type: 'p',
        text: "外观两格都通过，下一班只做一种溶解体系。客户做固体饮料，就用水或约定的饮料基料；做胶囊或压片，就按规格里的溶剂。同一天不连换三种溶剂。记录写下水温、搅拌时间和静置后有没有沉淀。不溶或沉淀不改写成含量不合格，含量那一格等溶解记录交齐再填。",
      },
      {
        type: 'p',
        text: "含量复测排在溶解之后。送检单第一行写合同方法，例如规格里的 HPLC 或紫外法。实验室若用了另一种方法，结果先不填进评估表，等方法改回合同方法再复测。四格都有日期并且都是通过，这一批才进入可以下首单的清单。下一次复购沿用同一张表的顺序，不把四项改成同一天完成。",
      },
      {
        type: 'ul',
        items: [
          "颜色、气味放在收样当天，两项分开勾。",
          "溶解只排一种溶剂或一种饮料体系，条件写进表内。",
          "含量复测排在溶解记录之后，标题用合同方法名称。",
          "任何一格是“停”，后面的格子留空，不并行补做。",
        ],
      },
      {
        type: 'figure',
        src: "/images/news/infographic-verify-metrics.svg",
        alt: "原料样品评估清单示意",
        caption: "先排颜色和气味，再排溶解，最后排含量复测。四项不并成一个合格。",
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
    imageAlt: '标准化植物提取物询盘结构变化示意',
    inquiryProduct: '植物提取物',
    inquiryIntent: '索取报价',
    related: [
      { title: "姜黄素", href: "/products/curcumin-powder/" },
      { title: "白藜芦醇", href: "/products/resveratrol-powder/" },
      { title: "绿原酸", href: "/products/chlorogenic-acid-powder/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "水飞蓟、姜黄和葡萄籽仍然是询盘里的经典名称。同一时期变多的，是能把检测方法写进合同的其他规格：白藜芦醇按反式体 HPLC，芹菜素、迷迭香酸、绿原酸按 HPLC 高含量，芒果苷按 60%–98% 的约定档，EGCG 按儿茶素 HPLC，灵芝按多糖方法。增长的是可复验的标准化，新名字本身不会形成订单。",
      },
      {
        type: 'h2',
        text: "一、经典大单品之外，规格已经能写清的品类",
      },
      {
        type: 'table',
        caption: "询盘里更容易写成合同的标准化提取物",
        headers: ["品类","目录中的含量写法","下单前多写的一句"],
        rows: [
          ["水飞蓟、姜黄、葡萄籽","水飞蓟素方法、姜黄素类 HPLC、OPC 紫外或 HPLC","方法名称，避免只有百分比"],
          ["白藜芦醇、芹菜素、绿原酸、迷迭香酸","HPLC，白藜芦醇有 50%–98%","异构体或来源是否锁定"],
          ["芒果苷、EGCG","HPLC，芒果苷按档，EGCG 可加咖啡因限度","成品 pH、温度或装量"],
          ["灵芝等多糖","紫外法多糖，或另加专属葡聚糖","子实体或菌丝体"],
        ],
        note: "品类来自新维禾目录的规格写法。某一种是否放量，以书面报价为准。",
      },
      {
        type: 'figure',
        src: "/images/news/news-extract-formulation.jpg",
        alt: "标准化植物提取物询盘结构变化示意",
        caption: "经典品类继续供货。新增询盘优先给已经有检测方法的规格。",
      },
      {
        type: 'p',
        text: "若清单上的名字还没有对照品和色谱或紫外条件，先做样品的外观和溶解评估，正式规格等方法写得出来再冻结。新维禾按目录中的方法回复含量和文件。",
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
    imageAlt: '营养强化剂复配相容性关注点',
    inquiryProduct: '食品添加剂',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "脂质体铁", href: "/products/liposome-pellet/" },
      { title: "脂质体维生素C", href: "/products/liposomal-vitamin-c/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "维生素和矿物质放在同一配方里时，常见的麻烦出在变色、结块和某一成分的含量下降。抗坏血酸遇到铁、铜等金属离子时更容易被氧化；吸湿性强的矿物质和喷雾粉堆在一起时更容易结块。先做两两对照，再上全配方。",
      },
      {
        type: 'h2',
        text: "常见组合先做小样对照",
      },
      {
        type: 'table',
        caption: "营养强化剂的不相容观察",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["抗坏血酸与铁盐","记录色泽变化和抗坏血酸保留","同一时间点的两份小样"],
          ["抗坏血酸与铜、铁离子","观察氧化变色的速度","投料顺序的试验记录"],
          ["吸湿矿物质与喷雾粉","观察结块和流动性","水分与包装对照"],
          ["全配方","在两两试验之后再混合","加速观察的外观与含量"],
        ],
      },
      {
        type: 'ul',
        items: [
          "人体吸收不写进原料 COA，原料侧记录的是粉体和含量。",
          "脂质体铁的目录参考为浅黄色粉末、铁含量 50%–65% 可定制，本页不给出生物利用度倍数。",
          "把易氧化的维生素和金属盐分成两个预混，常常比一次投完更容易看清问题。",
          "限度和添加量按目的地法规与配方试验确定，本文不列通用剂量。",
        ],
      },
      {
        type: 'h2',
        text: "试验顺序怎么排",
      },
      {
        type: 'p',
        text: "先单料的水分和色泽，再两两混合，最后才是全配方。每一步留下时间和外观，方便判断是哪一组先发生变化。",
      },
      {
        type: 'p',
        text: "两两小样的照片按组合命名，例如抗坏血酸与铁。全配方试验开始前，先确认这组照片已经归档。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-verify-metrics.svg",
        alt: "营养强化剂复配相容性关注点",
        caption: "不相容先在小样里看见，再决定是否调整预混。",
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
    imageAlt: '天然色素在酸性体系中的稳定性关注点',
    inquiryProduct: '食品添加剂',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: "甜菜根红", href: "/products/food-additive/" },
      { title: "姜黄素", href: "/products/curcumin-powder/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "酸性饮料里的天然色素，要同时看 pH、金属离子、受热时间和光照。甜菜红对热和 pH 敏感，花色苷在不同 pH 下色调会变，姜黄素在水体系里还要解决分散。只比较色价，到灌装线上仍可能变色或沉淀。",
      },
      {
        type: 'h2',
        text: "酸性饮料里先写清的工艺窗口",
      },
      {
        type: 'table',
        caption: "天然色素在酸性饮料中的观察项",
        headers: ["核对项","写入规格或询盘","放行一起看"],
        rows: [
          ["pH 区间","成品目标 pH，以及调酸前后各看一次色","pH 计记录与照片"],
          ["金属离子","水质、设备材质、是否接触铁铜","变色出现的工序"],
          ["热与光","巴氏或热灌装的温度时间，成品是否见光","加热前后的色差记录"],
          ["色素规格","甜菜红、姜黄素、栀子黄等写明来源和色价方法","该批 COA 的色价"],
        ],
      },
      {
        type: 'ul',
        items: [
          "甜菜根全粉和甜菜根红是两种规格，饮料调色时写清用的是哪一种。",
          "姜黄素目录为姜黄来源，含量可定制，水分散需要在目标酸度下试。",
          "护色思路包括避光包装、缩短受热、控制金属接触，具体参数由中试确定。",
          "色价方法写进合同，不同方法的数字不横向比较。",
        ],
      },
      {
        type: 'h2',
        text: "选型时建议一起寄送的信息",
      },
      {
        type: 'p',
        text: "询盘附上饮料的 pH、是否含果汁、杀菌方式和包材透光情况。样品在同一套条件下比较，色泽结论才能回到同一条产线。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-cagr.svg",
        alt: "天然色素在酸性体系中的稳定性关注点",
        caption: "酸性饮料的色素选型，把 pH、金属和热光写在同一张表上。",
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
    imageAlt: '缓释微丸释放曲线读取要点',
    inquiryProduct: '脂质体与微丸',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '缓释微丸', href: '/products/liposome-pellet/' },
      { title: '维生素C微丸', href: '/products/vitamin-c-pellets/' },
      { title: '丁酸钠微丸', href: '/products/sodium-butyrate-pellets/' },
      { title: '产品目录', href: '/products/' }
    ],
    blocks: [
      {
        type: 'p',
        text: '缓释微丸的释放曲线，横轴是时间，纵轴是累计释放百分数。读图不是看“曲线好不好看”，而是看每个取样点是否落在规格上下限之间。研发用这条曲线判断包衣机制和处方是否成立；采购用同一张表判断能不能写进合同、样品和大货能不能按同一方法放行。',
      },
      {
        type: 'h2',
        text: '一、先读坐标和取样点，再谈机制',
      },
      {
        type: 'p',
        text: '一张可用的释放曲线，至少要写清：溶出装置（桨法或篮法）、转速、介质（例如 pH 1.2 或 pH 6.8）、体积、取样时间点和累计释放量。常见时间点是 1、2、4、8、12 小时，具体以双方书面方法为准。前几个点偏高，往往是包衣破损或剂量突释；后面的点一直上不去，可能是包衣过厚、增塑剂不合适，或活性物在该介质里溶不出。',
      },
      {
        type: 'p',
        text: '曲线旁边通常还有规格窗：例如 2 小时释放 20%—40%，8 小时 50%—75%，12 小时不低于 80%。点在窗内，这一针才算对上规格。只有终点、没有中间点，看不出是缓释还是“先不溶、后一下子全溶”。',
      },
      {
        type: 'h2',
        text: '二、研发看机制，采购看能不能写进规格',
      },
      {
        type: 'p',
        text: '研发读曲线，关心的是形状和条件：是接近匀速释放，还是先快后慢；换介质或换转速后曲线是否跟着变；包衣增重差 2% 时，2 小时点会不会越窗。他们还会看批间相似度（如 f2），用来判断放大后是否还是同一条处方。这些列对改处方有用，但不一定都要进采购合同。',
      },
      {
        type: 'p',
        text: '采购读曲线，关心的是哪些列能放行：方法编号、介质和转速是否写死、规格窗是否进合同、COA 上出现哪几个时间点、样品曲线和大货曲线是否用同一方法。没有方法的“缓释合格”无法验收。湿热储存后曲线前移，说明包衣在运输条件下会变，储存条件也要写进规格沟通。',
      },
      {
        type: 'table',
        caption: '同一张释放曲线，研发和采购各自先看哪几列',
        headers: ['列 / 信息', '研发优先看', '采购优先看', '不写时会发生什么'],
        rows: [
          ['方法（装置、转速、介质）', '条件是否能区分处方', '能否写进规格和 COA', '两家实验室曲线对不上'],
          ['取样时间点', '能否看出突释或拖尾', '合同里列哪几个点', '只剩终点，缓释无从核对'],
          ['累计释放 % 与上下限', '点是否落在设计窗内', '该批是否放行', '口头“释放正常”无法验收'],
          ['包衣增重 / 丸径', '曲线漂移的工艺原因', '是否作为内控还是放行', '样品合格、大货提前释放'],
          ['批间相似度或重复性', '放大是否仍是同一处方', '是否要求提供，通常不作唯一放行项', '把研发工具误当成验收条款'],
        ],
        note: '时间点、介质和限度以双方书面溶出方法和批次记录为准，本文不构成某一 SKU 的保证。',
      },
      {
        type: 'figure',
        src: '/images/news/infographic-verify-layers.svg',
        alt: '缓释微丸释放曲线：时间点、累计释放与规格窗',
        caption: '先核对方法、时间点和规格窗，再讨论包衣机制。',
      },
      {
        type: 'h2',
        text: '三、询盘时把曲线读法写成可执行字段',
      },
      {
        type: 'p',
        text: '若要评估缓释微丸，请一次写清：活性物、目标释放类型（缓释而非肠溶）、建议的介质和取样点、下游是灌胶囊还是压片。需要把释放曲线写进放行时，请标明哪几个时间点进合同、哪一些只作研发参考。新维禾按书面方法和批次数据沟通，不把曲线形状写成功效承诺。',
      },
      {
        type: 'ul',
        items: [
          '写明溶出方法：装置、转速、介质和取样点。',
          '给出每个关键时间点的释放上下限，而不是只写“缓释”。',
          '说明 COA 上要出现哪些时间点，其余是否仅作内控。',
          '样品曲线合格后冻结包衣增重与方法，再安排大货。',
        ],
      }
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
    imageAlt: '多原料询盘按剂型拆分示意',
    inquiryProduct: '植物提取物',
    inquiryIntent: '索取报价',
    related: [
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
      { title: '植物提取物', href: '/products/botanical-extract/' },
      { title: '缓释微丸', href: '/products/liposome-pellet/' },
      { title: '产品目录', href: '/products/' }
    ],
    blocks: [
      {
        type: 'p',
        text: '功能食品一封邮件里同时问脂质体维生素 C、水飞蓟提取物和缓释微丸，很常见。三种原料不是同一套规格语言。混在一段话里，回复只能给一个含糊的“请提供 COA”，交期和样品评估也会缠在一起。按剂型拆成三条规格线：脂质体、提取物、微丸，对方才能按各自的方法、文件和产线来答。',
      },
      {
        type: 'h2',
        text: '一、按剂型拆，不按商品名堆',
      },
      {
        type: 'p',
        text: '提取物的核心是植物来源、标志性成分和 HPLC/UV；脂质体还要加包封率、粉末或液体、分散和储存；微丸要加释放类型、丸径和溶出曲线。把这三类写进同一句“请报规格和价格”，供应商只能猜你要含量、要载体还是要释放。成品若是同一瓶固体饮料或同一粒胶囊，询盘仍应分三块，因为放行项目不同。',
      },
      {
        type: 'h2',
        text: '二、三条规格线各自写什么',
      },
      {
        type: 'p',
        text: '脂质体线：活性物名称、目标含量与方法、包封率是否进合同及方法概述、粉末还是液体、成品形态（胶囊、固体饮料、滴剂）、目的市场。不要只写“要脂质体 VC”。',
      },
      {
        type: 'p',
        text: '提取物线：植物种名与部位、标志性成分、HPLC 还是 UV、目标含量、提取溶剂与载体（如是否含麦芽糊精）、农残重金属是否按收货国筛查。不要只写“水飞蓟 80%”。',
      },
      {
        type: 'p',
        text: '微丸线：活性物、缓释还是肠溶、目标丸径、下游灌胶囊还是压片、溶出介质与取样点、包衣增重是否进规格。不要只写“要微丸”。三条线可以放在同一封邮件里，但请用三个小标题分开，样品和交期也会按三条线排。',
      },
      {
        type: 'table',
        caption: '一次询盘三种剂型时，规格字段对照',
        headers: ['字段', '脂质体', '提取物', '微丸'],
        rows: [
          ['身份', '活性物 + 脂质体粉末/液体', '植物种名 + 部位 + 标志物', '活性物 + 缓释/肠溶/速释'],
          ['含量', '活性物含量 + 方法', '标志物含量 + HPLC/UV', '含量 + 整丸或分层口径'],
          ['剂型专有项', '包封率、粒径或分散、储存', '溶剂、载体、指纹或鉴别', '丸径、包衣、释放曲线'],
          ['样品先看', '分散、色泽、水分', '含量复核、色泽、气味', '外观、装量、溶出时间点'],
          ['文件', 'COA + 方法说明 + 目的市场声明', 'COA/TDS/SDS + 溶剂残留', 'COA + 溶出方法 + 释放限度'],
        ],
        note: '同一成品配方可以同时用三条线，但合同和放行仍按原料分别写。',
      },
      {
        type: 'figure',
        src: '/images/news/infographic-capability-steps.svg',
        alt: '功能食品多原料询盘拆成脂质体、提取物、微丸三条规格线',
        caption: '一封邮件可以问三种原料，规格必须分成三块写。',
      },
      {
        type: 'h2',
        text: '三、邮件结构：三个小标题，一份共同的用途和市场',
      },
      {
        type: 'p',
        text: '开头用三五行写清成品形态、收货国、预计年用量。然后分别列出脂质体、提取物、微丸的规格字段。需要一起交货时，在最后写清是否允许分批、是否要求同一文件版本格式。新维禾可以按三条线分别回复样品和文件，不把提取物的含量口径套到脂质体或微丸上。',
      },
      {
        type: 'ul',
        items: [
          '脂质体：活性物、含量方法、包封率是否进合同、粉末或液体。',
          '提取物：种名、标志物、HPLC/UV、溶剂与载体。',
          '微丸：缓释或肠溶、丸径、溶出时间点与限度。',
          '用途和收货国写一次即可，不要在三个 SKU 上各写一套互相矛盾的市场。',
        ],
      }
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
    imageAlt: '出口单据与技术文件对齐示意',
    inquiryProduct: '植物提取物',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '产品目录', href: '/products/' },
      { title: '在线询盘', href: '/contact/' },
      { title: '关于我们', href: '/about/' }
    ],
    blocks: [
      {
        type: 'p',
        text: '出口放行不是只寄一张 COA。发票管报关和货款，箱单管件数和净重，COA 管这一批的检测结果，TDS 管规格版本，SDS 管运输和安全信息。五份文件对不齐，清关和客户审核会在品名、批号或重量上卡住。本文只谈核对流程：哪些字段必须跨文件一致，谁在装柜前签字。',
      },
      {
        type: 'h2',
        text: '一、五份文件各管什么，不能互相替代',
      },
      {
        type: 'p',
        text: '商业发票：英文品名、规格简述、数量、单价、总价、贸易术语、合同号。箱单：件数、每件净重/毛重、包装形式、批次号、唛头。COA：与该批号对应的检测项目和结果。TDS：当前有效的规格版本，不是某一批的实测。SDS：危险性分类、运输信息和紧急处理，版本日期要有效。',
      },
      {
        type: 'p',
        text: 'TDS 写 ≥98%，COA 写 97.2%，不一定是造假，但发票如果仍印 98% 规格品名，客户会按规格不符拒收。箱单净重合计必须等于发票数量。SDS 品名与发票不一致，货代和港口可能退单。',
      },
      {
        type: 'h2',
        text: '二、装柜前按同一张核对表对齐',
      },
      {
        type: 'p',
        text: '建议用一张表把五份文件的关键字段排开，逐项打勾：中英文品名、CAS 或内部料号、批号、规格版本号、净重、包装规格、合同号、HS 编码（如需）。发票与箱单先对齐重量和件数；COA 批号必须出现在箱单和发票备注或唛头上；TDS 版本号与合同附件一致；SDS 品名与发票英文名一致，修订日期未过期。',
      },
      {
        type: 'p',
        text: '常见差错：COA 用中文商品名、发票用另一套英文商品名；箱单漏批号；把样品 COA 误装进大货文件包；SDS 仍是两年前的旧版；TDS 已升版，发票还印旧规格。出口项目应指定一个文件版本负责人，装柜当天再核一次扫描件。',
      },
      {
        type: 'table',
        caption: '发票、箱单、COA、TDS、SDS 字段对齐表',
        headers: ['字段', '发票', '箱单', 'COA', 'TDS', 'SDS'],
        rows: [
          ['英文品名', '必须一致', '必须一致', '必须可对应', '必须可对应', '必须可对应'],
          ['批号', '建议注明', '每件或每批列出', '本页唯一批号', '不写实测批号', '不写批号'],
          ['数量 / 净重', '与箱单合计一致', '分件合计=发票', '可注明本批数量', '不写本批重量', '不写重量'],
          ['规格 / 含量口径', '与合同、TDS 一致', '可简写', '实测值落在 TDS 窗内', '规格窗与方法', '不替代规格'],
          ['版本 / 日期', '发票日期', '箱单日期', '检测日期', '规格版本号', '修订日期有效'],
        ],
        note: 'HS 编码、原产地和贸易术语按合同和报关行要求补充，不以本文为准。',
      },
      {
        type: 'figure',
        src: '/images/news/infographic-us-questions.svg',
        alt: '出口文件包：发票、箱单、COA、TDS、SDS 字段对齐',
        caption: '先对齐品名、批号、净重和规格版本，再发扫描件。',
      },
      {
        type: 'h2',
        text: '三、文件包发出顺序和建议责任人',
      },
      {
        type: 'p',
        text: '样品阶段先发 TDS、SDS 和样品 COA，确认品名和规格版本。大货放行：质检出 COA → 单证按合同出发票和箱单 → 对照表核对 → 将五份 PDF 打成一个压缩包，文件名含合同号和批号。客户审核要原件的，再按约定随货或快递。新维禾按书面合同提供对应批次文件，不把某一市场的清关结论写进原料规格。',
      },
      {
        type: 'ul',
        items: [
          '装柜前用对齐表核品名、批号、净重、规格版本。',
          'COA 批号必须能在箱单上找到。',
          'TDS 版本与合同附件一致，COA 实测值落在该版本窗口内。',
          'SDS 英文品名与发票一致，并核修订日期。',
        ],
      }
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
      { title: '姜黄素', href: '/products/curcumin-powder/' },
      { title: '白藜芦醇', href: '/products/resveratrol-powder/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '同一植物提取物在目录里往往只显示一个含量规格，但进入食品、保健原料与化妆品原料三条路径后，合规要求、文件清单、指标侧重点和合同写法会明显分叉。供应商能提供的是可按用途沟通的规格与批次文件；采购端若把三条路径混成一句“要食品级提取物”，样品阶段可能过得去，放行与上市沟通时却容易卡住。本文只做原则性说明：先分清用途与市场，再谈含量与价格。',
      },
      {
        type: 'h2',
        text: '一、三条路径分别在回答什么问题',
      },
      {
        type: 'p',
        text: '食品路径关心的是：该成分能否作为食品或食品添加剂相关用途讨论、限量与命名是否匹配目的市场、微生物与污染物项目是否覆盖约定清单。保健或膳食补充剂路径还要叠加身份、宣称边界与更多用途文件。化妆品原料路径则更关注外用安全性资料、杂质与溶剂、以及客户配方体系是否接受该规格。',
      },
      {
        type: 'p',
        text: '三条路径可以共用同一提取工艺的产出，但不会自动共用同一套放行标准。脂质体化或高纯度同样不能把食品身份升级成其他路径的通行证。',
      },
      {
        type: 'h2',
        text: '二、规格与文件为什么要对着用途写',
      },
      {
        type: 'p',
        text: '含量与 HPLC 方法是多数植提的共同语言，但食品用途可能更强调溶剂残留与微生物；化妆品用途可能增加特定杂质或外用相关说明；出口补充剂用途则常按收货国追加声明。合同应写清用途、收货国、含量方法与文件清单，避免用一份通用 COA 应对所有场景。',
      },
      {
        type: 'table',
        caption: '同一提取物三条路径的原则差异',
        headers: ['维度', '食品相关', '保健/补充剂相关', '化妆品原料相关'],
        rows: [
          ['核心问题', '能否按食品用途使用', '身份与宣称边界', '外用规格与资料'],
          ['指标侧重点', '含量、残留、微生物', '含量方法、用途文件', '纯度、杂质、体系适配'],
          ['文件', 'COA 与市场要求声明', '更完整的技术包', '按客户审核清单'],
          ['合同写法', '用途+市场+规格', '先身份后规格', '外用规格单独约定']
        ],
        note: '表内为原则归纳。具体以目的地法规与双方书面规格为准。',
      },
      {
        type: 'figure',
        src: '/images/news/news-extract-formulation.jpg',
        alt: '同一提取物食品、保健与化妆品路径差异示意（配图占位）',
        caption: '用途不同，规格与文件侧重点不同',
      },
      {
        type: 'ul',
        items: [
          '询盘第一句写用途与收货国家，而不是只写品名。',
          '含量方法与合同一致，变更方法视为规格变更。',
          '不要默认高纯度等于已可进入所有路径。',
          '样品评价项尽量与拟用大货放行项一致。'
        ],
      },
      {
        type: 'p',
        text: '新维禾按约定用途与规格提供植物提取物及批次文件。路径选择与成品合规由客户确认。本文为原则性说明，不构成对任何市场的准入或功效承诺。具体批次以书面规格和 COA 为准。',
      }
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
        text: '植物提取物询盘最常见的返工，不是价格谈不拢，而是信息不足导致规格对不上。只发一个品名和请报价，供应端只能回笼统区间；一旦涉及方法、溶剂、载体与目的市场，样品与合同又要重来。把询盘写成可执行模板，是降低沟通成本最有效的一步。对工厂与品牌采购而言，模板的价值在于让双方在同一套字段上对话，而不是在邮件里反复追问。',
      },
      {
        type: 'h2',
        text: '一、模板里必须出现的字段',
      },
      {
        type: 'p',
        text: '建议固定六类信息：成分与目标含量、检测方法、用途与收货国、形态与包装、文件需求、样品量与预计用量。缺任一字段，回复都只能停留在可沟通而不是可下单。用途与市场尤其关键，因为同一提取物在不同路径下的文件与限度可能完全不同。',
      },
      {
        type: 'h2',
        text: '二、方法与含量为什么要绑在一起写',
      },
      {
        type: 'p',
        text: '同一含量数字在不同方法下可能不是同一个结果。UV 与 HPLC、不同对照品与计算方式，都会造成数值差。模板里写含量加方法，等于提前消除最大争议源。样品复测也应使用拟用大货方法，否则合格样品无法保护首单。',
      },
      {
        type: 'h2',
        text: '三、多 SKU 与定制需求怎么写',
      },
      {
        type: 'p',
        text: '多规格时按行拆分，一行一个可报价 SKU。涉及无载体、特定残留或定制含量时，单独声明，不要埋在备注里。预计用量与时间窗口有助于判断是否需要备料与分批交付。',
      },
      {
        type: 'table',
        caption: '植提询盘模板字段',
        headers: ['字段', '写什么', '不写的后果'],
        rows: [
          ['成分与含量', '名称与目标含量', '只能给目录笼统价'],
          ['方法', 'HPLC 或 UV 等', '样品与大货无法对齐'],
          ['用途市场', '食品或补充剂与国家', '文件与限度可能不符'],
          ['形态文件', '粉末与 COA 等', '交期与资料反复确认']
        ],
        note: '按项目可增减字段；以能一次回复规格为准。',
      },
      {
        type: 'figure',
        src: '/images/news/infographic-verify-metrics.svg',
        alt: '植物提取物询盘关键字段示意（配图占位）',
        caption: '含量与方法应写在同一条需求里',
      },
      {
        type: 'ul',
        items: [
          '一份询盘只锁定一个主规格，多规格分行写。',
          '需要无载体或特定溶剂残留时单独声明。',
          '样品评价标准尽量书面化。',
          '预计用量有助于判断交期与包装。'
        ],
      },
      {
        type: 'p',
        text: '新维禾按完整询盘字段回复可执行规格与样品安排。本文为询盘组织方式说明，具体报价与交期以书面确认为准。含量、微生物与法规状态以书面规格及批次 COA 为准。',
      }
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
      { title: '白藜芦醇', href: '/products/resveratrol-powder/' },
      { title: '芹菜素', href: '/products/apigenin-powder/' },
      { title: '合作咨询', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '采购合同里只写含量不低于某百分比而不写测定方法，是植物提取物争议的高发结构。数字看起来清晰，实际上没有方法绑定就无法复测、无法仲裁，也无法判断样品与大货是否同一标准。把 HPLC 或其他约定方法写进合同，是把含量从宣传语变成可执行条款。对高纯度规格而言，方法比口号更重要。',
      },
      {
        type: 'h2',
        text: '一、只有含量数字时缺了什么',
      },
      {
        type: 'p',
        text: '缺方法、缺计算口径、缺是否按干基、缺对照品与关键条件时，任何一方的复测都可能得到不同数字。争议发生后，双方拿着各自报告对质，合同却给不出裁决依据。这不是实验室能力问题，而是合同语言不完整。',
      },
      {
        type: 'h2',
        text: '二、合同最低应固定的分析要素',
      },
      {
        type: 'p',
        text: '建议至少固定：测定方法名称或要点、报告含量的定义、合格限度、必要时的溶剂残留与水分。不必把完整方法学论文贴进合同，但必须让双方实验室能按同一口径工作。变更方法应视为规格变更。',
      },
      {
        type: 'h2',
        text: '三、样品、大货与 COA 如何对齐',
      },
      {
        type: 'p',
        text: '样品复测、大货放行与 COA 展示项目应使用同一方法口径。客户审核时，常见问题是 COA 方法与合同附件不一致，或历史批次用旧方法、新批次用新方法却未通知。',
      },
      {
        type: 'table',
        caption: '含量条款写法对照',
        headers: ['写法', '可执行性', '风险'],
        rows: [
          ['仅写含量百分比', '低', '复测争议'],
          ['含量加 HPLC', '中', '仍需方法要点'],
          ['含量加方法要点与限度', '高', '变更需受控']
        ],
        note: '具体方法以双方确认文本为准。',
      },
      {
        type: 'figure',
        src: '/images/news/infographic-verify-metrics.svg',
        alt: '含量与方法绑定示意（配图占位）',
        caption: '数字必须能被同一方法复现',
      },
      {
        type: 'ul',
        items: [
          '样品复测使用拟用大货方法。',
          '方法变更按规格变更流程走。',
          'COA 展示项目与合同条款对应。',
          '高纯度规格更要写清计算口径。'
        ],
      },
      {
        type: 'p',
        text: '新维禾按书面约定的含量方法出具批次 COA。本文为合同写法提示，不构成统一检测方法的强制标准。具体以双方书面规格为准。',
      }
    ,
      {
        type: 'p',
        text: '在实际项目中，建议把上述原则写进询盘表或质量协议附件，使销售、质量与采购使用同一套语言。能减少样品合格后合同仍无法签署的情况，也能让批次 COA 与放行标准始终对齐。',
      }],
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
        text: '脂质体原料询盘如果只写要脂质体维生素 C，回复只能停在产品是否存在。真正决定能否报价、打样与放行的，是一组可核对参数：活性物与含量、形态、包封率是否进合同、目的市场、文件、样品评价项、用量与时间。把关键参数写全，沟通会从概念变成项目，也避免样品合格后合同条款仍空缺。',
      },
      {
        type: 'h2',
        text: '一、参数分别解决什么',
      },
      {
        type: 'p',
        text: '活性物与含量定义买什么；形态决定运输与剂型；包封率方法决定能否写进合同；市场与文件决定合规沟通；样品评价项决定什么叫合格；用量与时间决定供应节奏。任一长期缺失，都会在首单前暴露为返工。',
      },
      {
        type: 'h2',
        text: '二、包封率为什么要单独问',
      },
      {
        type: 'p',
        text: '包封率不是装饰性数字。是否写入合同、用什么方法测、合格区间多少，会直接改变工艺与检测成本。不需要进合同的，可以只作过程参考；需要进合同的，必须方法与限度齐全。',
      },
      {
        type: 'h2',
        text: '三、如何把参数变成内部询盘表',
      },
      {
        type: 'p',
        text: '建议把参数做成固定表格，销售与技术共用。多 SKU 时一行一个活性物，不把维生素 C 与谷胱甘肽写在同一句含糊需求里。',
      },
      {
        type: 'table',
        caption: '脂质体询盘关键参数',
        headers: ['参数', '示例问题'],
        rows: [
          ['活性物', '维生素C还是谷胱甘肽'],
          ['含量', '目标含量与方法'],
          ['形态', '粉末还是液体'],
          ['包封率', '是否进合同与方法'],
          ['市场', '收货国与用途'],
          ['文件', 'COA、TDS、声明'],
          ['评价项', '分散、色泽等'],
          ['用量时间', '样品量与预计订单']
        ],
        note: '可按项目增减。',
      },
      {
        type: 'figure',
        src: '/images/news/infographic-liposome-logic.svg',
        alt: '脂质体询盘参数结构示意（配图占位）',
        caption: '先参数后报价',
      },
      {
        type: 'ul',
        items: [
          '参数可以制成内部询盘表。',
          '多 SKU 时按行拆分参数。',
          '变更包封率约定需重新确认。',
          '样品评价项与大货放行项尽量一致。'
        ],
      },
      {
        type: 'p',
        text: '新维禾按完整参数回复脂质体规格与样品安排。本文为询盘结构说明，具体指标以书面规格为准。不构成功效承诺。',
      }
    ,
      {
        type: 'p',
        text: '在实际项目中，建议把上述原则写进询盘表或质量协议附件，使销售、质量与采购使用同一套语言。能减少样品合格后合同仍无法签署的情况，也能让批次 COA 与放行标准始终对齐。',
      }],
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
        text: '包封率、载药量与含量经常被写在同一句广告语里，但它们描述的不是同一件事。含量是配方与放行的基础；包封率描述包裹比例且强依赖方法；载药量更多反映单位载体或体系的负载效率。合同若混用三个词，验收时会对不上。把定义写清楚，是脂质体项目少争议的前提。',
      },
      {
        type: 'h2',
        text: '一、三个指标的分工',
      },
      {
        type: 'p',
        text: '含量回答这批货里目标活性物有多少；包封率回答在约定方法下有多少处于包裹状态；载药量回答负载效率如何，未必都进入放行。采购应先定哪些进合同，哪些仅作研发参考。',
      },
      {
        type: 'h2',
        text: '二、怎样写进合同更稳妥',
      },
      {
        type: 'p',
        text: '建议含量必须进合同并绑定方法；包封率按需进合同并写方法与区间；载药量如无统一行业放行口径，可作为内控或开发数据，避免与含量混写为同一合格线。',
      },
      {
        type: 'h2',
        text: '三、宣传材料与合同为什么要分家',
      },
      {
        type: 'p',
        text: '宣传页可以使用便于理解的表述，但合同与 COA 必须使用可测定义。客户审核与入库复核只认书面规格与批次结果。',
      },
      {
        type: 'table',
        caption: '三指标合同建议',
        headers: ['指标', '是否建议进合同', '关键点'],
        rows: [
          ['含量', '是', '方法与限度'],
          ['包封率', '按需', '方法与区间'],
          ['载药量', '慎入放行', '定义先约定']
        ],
        note: '以双方书面规格为准。',
      },
      {
        type: 'figure',
        src: '/images/news/infographic-verify-metrics.svg',
        alt: '含量包封率载药量关系示意（配图占位）',
        caption: '先定义再写限度',
      },
      {
        type: 'ul',
        items: [
          '宣传材料与合同用语分开。',
          'COA 只展示约定项目。',
          '方法变更按变更控制执行。',
          '样品与大货使用同一套定义。'
        ],
      },
      {
        type: 'p',
        text: '新维禾按约定指标与方法沟通脂质体原料。本文为指标区分说明，不构成统一行业标准。具体以书面规格和批次 COA 为准。',
      }
    ,
      {
        type: 'p',
        text: '在实际项目中，建议把上述原则写进询盘表或质量协议附件，使销售、质量与采购使用同一套语言。能减少样品合格后合同仍无法签署的情况，也能让批次 COA 与放行标准始终对齐。',
      },
      {
        type: 'p',
        text: '若客户审计提出载药量数据需求，应先书面定义计算方式与取样方法，再决定是否进入该项目的放行文件。',
      }],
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
        text: '脂质体原料的 COA 不应只有一个 Liposomal 字样。完整的批次报告应让接收方能核对：这是什么规格、测了哪些项、结果是多少、依据什么方法。推荐项目因产品而异，但含量、关键物性、微生物与约定的包封率相关项是常见骨架。缺项会让客户入库复核与国际订单审核受阻。',
      },
      {
        type: 'h2',
        text: '一、推荐项目骨架',
      },
      {
        type: 'p',
        text: '基础层包括品名、批号、含量及方法、外观。质量层包括水分、粒度或分散相关约定、微生物。约定层是指若合同包含包封率，则方法与结果应出现在 COA 或附件。缺层会让客户无法完成入库复核。',
      },
      {
        type: 'h2',
        text: '二、COA 与规格书的关系',
      },
      {
        type: 'p',
        text: '规格书或 TDS 定义应该是什么；COA 证明这批是什么。两者品名、项目与方法必须能对应。只有 COA 没有规格，或规格与 COA 项目不一致，是审核常见问题。',
      },
      {
        type: 'h2',
        text: '三、出口与多文件场景',
      },
      {
        type: 'p',
        text: '当订单同时需要 TDS、SDS 与声明时，品名与批号应与 COA 勾稽。版本过旧的 SDS 与新限度规格并存，是典型的文件混乱来源。',
      },
      {
        type: 'table',
        caption: '脂质体 COA 常见项目方向',
        headers: ['层级', '项目方向'],
        rows: [
          ['基础', '品名批号、含量方法、外观'],
          ['质量', '水分、微生物、约定物性'],
          ['约定', '包封率等合同项']
        ],
        note: '具体清单以合同为准。',
      },
      {
        type: 'figure',
        src: '/images/news/infographic-verify-layers.svg',
        alt: '脂质体COA项目层级示意（配图占位）',
        caption: '规格定义目标，COA 证明批次',
      },
      {
        type: 'ul',
        items: [
          '一批一报告，批号贯穿单据。',
          '外协项目应可追溯。',
          '客户特殊项目提前写进合同。',
          '文件版本与规格变更同步。'
        ],
      },
      {
        type: 'p',
        text: '新维禾按书面规格出具批次 COA。本文为项目建议，不构成对所有产品统一模板的承诺。具体以订单约定为准。',
      }
    ,
      {
        type: 'p',
        text: '在实际项目中，建议把上述原则写进询盘表或质量协议附件，使销售、质量与采购使用同一套语言。能减少样品合格后合同仍无法签署的情况，也能让批次 COA 与放行标准始终对齐。',
      }],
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
      { title: '白藜芦醇', href: '/products/resveratrol-powder/' },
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
    title: '含量规格接近之后，制剂路径怎么写进询盘',
    excerpt:
      '这篇不判断植提行业是否竞争加剧，也不把制剂能力写成已经证实的行业门槛。它只对照三种可下单形态：标准化粉末、脂质体粉末和微丸。',
    category: 'insight',
    categoryLabel: '行业洞察',
    date: '2026-09-15',
    image: '/images/news/infographic-capability-steps.svg',
    imageAlt: '三级阶梯：提取车间、制剂与载体、批次文件。含量规格在第一级，剂型路径在后两级',
    inquiryProduct: '白藜芦醇',
    inquiryIntent: '索取报价',
    related: [
      { title: "植物提取物", href: "/products/botanical-extract/" },
      { title: "脂质体姜黄素", href: "/products/liposomal-curcumin/" },
      { title: "产品目录", href: "/products/" },
    ],
    blocks: [
      {
        type: 'p',
        text: "植物提取物的含量可以写成同一句 HPLC 规格附近。询盘里接着要写的，是这袋粉末能不能进客户的剂型：溶解、分散、吸湿，以及在需要时做成脂质体或微丸。这是一份可下单形态的对照。本页没有市场调查，也不把“竞争加剧”或“制剂能力已经是新的行业门槛”当成已经证实的结论。含量检测仍然留在放行清单里。",
      },
      {
        type: 'h2',
        text: "一、制剂能力体现在哪几种可下单的形态",
      },
      {
        type: 'table',
        caption: "含量之外，制剂路径各自解决的问题",
        headers: ["路径","解决的配方问题","合同里新增的项目"],
        rows: [
          ["标准化粉末","按毫克投料","HPLC 或紫外法、载体"],
          ["脂质体粉末","难溶或需在水中分散的成分","成品中的含量、包封率、粒径"],
          ["微丸","释放部位或释放时间","包衣类型和释放数据是否进合同"],
        ],
        note: "路径按剂型选择。功效声称和吸收数据不由形态名称自动成立，需另有约定的证据并由品牌按市场确认。",
      },
      {
        type: 'p',
        text: "制剂能力用溶解、分散、吸湿三项小试来展示。需要脂质体或微丸时，另附对应规格。含量检测仍保留在放行清单的第一行。",
      },
      {
        type: 'p',
        text: "小试三项的原始记录随报价附件发送。没有小试数据时，制剂能力只表述为可以按项目评估，不写成已经具备某项结果。",
      },
      {
        type: 'figure',
        src: "/images/news/infographic-capability-steps.svg",
        alt: "三级阶梯：提取车间、制剂与载体、批次文件。含量规格在第一级，剂型路径在后两级",
        caption: "含量规格继续有效。剂型过不去时，再单列脂质体或微丸。",
      },
      {
        type: 'p',
        text: "询盘写成品形态和过不去的那一项，例如姜黄素在水里沉淀，或成分需要避开胃酸释放。新维禾按这一项回复对应规格。",
      },
    ],
  },
{
    slug: 'liposome-vc-and-nadh',
    title: '脂质体在原料端能验证什么：以维生素C与NAD相关原料为例',
    excerpt:
      '原料端能核对的是隔氧隔湿、水中分散和包封率。以目录里的脂质体维生素C和NAD相关原料为例。包封率不是人体吸收率。',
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
        text: '这篇只写原料端能核对的三件事：把活性物和外界的氧、光、水分隔开，改善它在水体系里的分散，以及按约定方法测包封率。这三件可以用样品和批次文件核对。它们不是人体吸收率，也不能写成功效广告。脂质体是磷脂双层围成的囊泡。水溶性成分可以停在囊泡内水相，脂溶性成分可以嵌在双层里。下面用新维禾目录里已经有的脂质体维生素 C，以及 NAD 相关原料（客户询盘里常写成 NAD+ 或 NADH），把这三件事落到可核对的参数上。',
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
      { title: '脂质体维生素D3', href: '/products/liposome-pellet/' },
      { title: '复合维生素微丸', href: '/products/liposome-pellet/' },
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
    title: '活性物包裹后，原料与配方要核对哪些质量指标',
    excerpt:
      '包裹之后先核对含量、包封率、粒径、含量保留和分散。这些是原料和配方层面的质量指标。人体功效研究另立项目，不能用商品名代替。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-06-12',
    image: '/images/news/infographic-verify-layers.svg',
    imageAlt: '三层验证框架：原料层由供应商出具，配方层由客户中试，产品层由品牌或第三方，每层写明回答什么问题',
    inquiryProduct: '脂质体谷胱甘肽',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '脂质体谷胱甘肽', href: '/products/liposomal-glutathione/' },
      { title: '脂质体铁', href: '/products/liposome-pellet/' },
      { title: '认证资质', href: '/about/#certs' },
    ],
    blocks: [
      {
        type: 'p',
        text: '包裹之后，这篇核对的是原料和配方层面的质量：活性物是不是还在，囊泡是不是还在，放到配方里会不会马上散掉。这些指标可以进规格书、批次 COA 和中试记录。人体功效研究是另一层，不在这篇范围里，也不能用商品名代替。“功效验证”四个字容易被读成已经证明对人体有效，所以本页不用它做标题。原料层看工艺和质控，配方层看加工和货架期。客户把这两层和人体试验写进同一封邮件，回复就会变慢。',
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
        text: '如果内部立项仍把这一步叫作“功效验证”，建议在立项书写两行：原料与配方层由供应商和客户中试核对含量、包封率和稳定性；人体功效由品牌按目标市场委托试验。两行都有负责人，项目才不会卡在“请供应商先证明吸收更好”。原料厂核对的是工艺能不能重复，品牌核对的是成品能不能说。',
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
    title: '新维禾参加中美植物提取物产业座谈会：公开记录能对上的要素',
    excerpt:
      '当地时间2026年5月2日，陕西省贸促会在中国驻美国大使馆开放日期间组织中美植物提取物产业座谈会。公开报道写了会议名称、组织方和交流对象，没有企业名录和现场照片。',
    category: 'company',
    categoryLabel: '企业动态',
    date: '2026-05-20',
    image: '/images/news/infographic-us-questions.svg',
    imageAlt: '美国终端采购在问的五个问题',
    inquiryProduct: '',
    inquiryIntent: '商务合作',
    related: [
      { title: '关于我们', href: '/about/' },
      { title: '产品目录', href: '/products/' },
      { title: '在线询盘', href: '/contact/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '新维禾参加的是中美植物提取物产业座谈会。公开记录能对上的要素是：当地时间2026年5月2日，中国驻美国大使馆举办主题为“丝路起点 大美陕西”的开放日暨陕西省推介活动；陕西省贸促会依托使馆组织了这场座谈会，交流对象包括行业协会、企业和美国马里兰州商务厅、食品药品管理部门，并组建“中美植提行业桥梁交流群”。《中国贸易报》2026年5月28日《陕西省贸促会推动企业对接美国工商界》写了上述安排。华商网2026年5月11日的开放日报道写陕西省贸促会组织36家企业参展。两篇都没有逐一点名参会企业，也没有刊出新维禾的现场照片。本页不补发言、签约或合影。',
      },
      {
        type: 'h2',
        text: '一、公开报道里这场会是哪一场',
      },
      {
        type: 'table',
        caption: '能对上公开报道的要素',
        headers: ['要素', '公开记录', '本页不写的'],
        rows: [
          ['会议名称', '中美植物提取物产业座谈会', '未报道的发言摘要'],
          ['时间', '使馆开放日当天，当地时间2026年5月2日', '另一场5月4日纽约经贸对接会的参会名单'],
          ['组织方与地点', '陕西省贸促会，中国驻美国大使馆', '现场照片'],
          ['报道中的交流对象', '行业协会、企业，马里兰州商务厅、食品药品管理部门', '未经点名的企业名录'],
        ],
        note: '依据《中国贸易报》2026年5月28日报道，以及华商网2026年5月11日对使馆开放日的报道。5月4日纽约的中国（陕西）—美国经贸对接会是另一场活动，公开报道没有把新维禾列入名单。',
      },
      {
        type: 'p',
        text: '会后若继续询盘，准备的是可核对的规格和文件，不是把参会写成市场批准。下面的问题清单是供应端常用的核对项，不是这次座谈的会议纪要。',
      },
      {
        type: 'h2',
        text: '二、美国终端询盘里反复出现的文件与规格问题',
      },
      {
        type: 'p',
        text: '常见问题包括：标志性成分用 HPLC 还是 UV、载体是不是麦芽糊精、是否有过敏原声明、COA 项目是否覆盖对方审核表、中英文品名和 CAS 是否一致。植物提取物同名不同规的情况很多，美国审核更习惯按批次文件说话。',
      },
      {
        type: 'table',
        caption: '对接美国终端时，供应端建议提前备好的',
        headers: ['对方常问', '供应端对应材料', '说明'],
        rows: [
          ['用途与市场', '食品 / 补充剂路径说明', '不替代对方合规判断'],
          ['含量方法', 'HPLC/UV 方法概述', '合同写方法，不只写百分比'],
          ['溶剂与残留', '工艺溶剂清单与限度', '按目的市场核对'],
          ['批次文件', 'COA、TDS、SDS 英文版', '版本号与品名对齐'],
        ],
        note: '法规状态以目的市场主管机构和双方书面约定为准。',
      },
      {
        type: 'figure',
        src: '/images/news/infographic-us-questions.svg',
        alt: '美国终端采购在问的五个问题',
        caption: '会后询盘仍核对规格和文件。这张图不是座谈纪要，也不是现场照片。',
      },
      {
        type: 'h2',
        text: '三、会后若要继续询盘，建议这样写',
      },
      {
        type: 'p',
        text: '写清目标提取物、含量与方法、用途、收货州、需要的声明清单。新维禾按约定范围提供样品、COA 和规格沟通，不把座谈理解成已获某一市场批准。',
      },
      {
        type: 'ul',
        items: [
          '写明收货州和用途，避免一份通用资料打天下。',
          '含量请带来源方法和目标值。',
          '需要的声明（溶剂、过敏原、非GMO 等）请列清单。',
          '样品评估标准与大货放行标准尽量一次对齐。',
        ],
      },
      {
        type: 'p',
        text: '新维禾按合同约定的规格与文件范围支持询盘、样品和放行沟通。参加上述座谈不构成对某一批次或某一市场的批准。体系与检测能力以书面确认和现场审核为准。',
      },
    ],
  }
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

/** 资讯列表每页篇数。分页路由和 sitemap 与此保持一致。 */
export const NEWS_PAGE_SIZE = 8;

export function newsListHref(category: NewsCategory | 'all', page = 1) {
  const base = newsCategoryHref(category);
  return page <= 1 ? base : `${base}page/${page}/`;
}

export function sliceNewsPage(items: NewsArticle[], page = 1) {
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / NEWS_PAGE_SIZE));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const start = (currentPage - 1) * NEWS_PAGE_SIZE;
  return {
    items: items.slice(start, start + NEWS_PAGE_SIZE),
    total,
    totalPages,
    currentPage,
  };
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
