/**
 * 20 个核心产品的技术资料补强。
 *
 * 用法（在 src/data/products.ts 中）：
 *   import { coreProductEnrichment } from './coreProductEnrichment';
 *   // 在 identities 定义之后：
 *   Object.assign(identities, coreProductEnrichment);
 *
 * 或在 baseDetail 中：
 *   ...coreProductEnrichment[partial.slug],
 *   ...identities[partial.slug],
 *   ...partial,
 *
 * 说明：内容基于公开原料常识与行业通用规格写法，所有放行指标仍以批次 COA 与书面合同为准。
 * 不包含医疗功效宣称或未经验证的吸收率倍数。
 */

import type { Product } from './products';

type Enrichment = Partial<Product>;

/** 脂质体类通用检测项（在 commonIndex 基础上补充） */
const liposomeIndex = [
  '活性成分含量：以 HPLC 或合同方法，以批次 COA 为准',
  '包封率：按合同约定方法（如超滤 / 透析后测定），以批次 COA 为准',
  '粒径（D50 或报告值）：以合同与 COA 为准',
  '干燥失重：≤ 5.0%（以批次 COA 为准）',
  '重金属（Pb / As / Cd / Hg）：符合目的市场与合同限度',
  '微生物：菌落总数、霉菌酵母、致病菌按 COA；沙门氏菌不得检出',
];

const extractIndex = [
  '标志性成分含量：HPLC，规格按合同',
  '干燥失重：≤ 5.0%（以批次 COA 为准）',
  '灰分：≤ 5.0%（以批次 COA 为准）',
  '重金属（Pb / As）：符合合同与目的市场限度',
  '溶剂残留：符合目的市场对食品或保健原料的要求',
  '微生物：菌落总数、大肠菌群、霉菌酵母按 COA；沙门氏菌不得检出',
];

export const CORE_PRODUCT_SLUGS = [
  'liposomal-vitamin-c',
  'liposomal-glutathione',
  'liposomal-curcumin',
  'liposomal-nad',
  'liposomal-iron',
  'liposomal-magnesium',
  'liposomal-coq10',
  'resveratrol',
  'apigenin',
  'curcumin',
  'green-tea-egcg',
  'chlorogenic-acid',
  'rosmarinic-acid',
  'mangiferin',
  'grape-seed-opc',
  'reishi-extract',
  'pea-protein',
  'rice-protein',
  'beet-red',
  'phycocyanin',
] as const;

export const coreProductEnrichment: Record<string, Enrichment> = {
  'liposomal-vitamin-c': {
    alias: '脂质体抗坏血酸、Liposomal Ascorbic Acid、Liposomal VC',
    cas: '活性成分维生素 C：CAS 50-81-7；成品为磷脂载体复合物',
    formula: '维生素 C：C6H8O6；成品无单一分子式',
    molecularWeight: '维生素 C：176.12',
    appearance: '类白色至浅黄色细粉',
    particleSize: '报告粒径约 100–150 nm（以批次与合同为准）',
    source: '维生素 C + 磷脂载体',
    testMethod: 'HPLC（含量）/ 包封率按合同方法',
    solubility: '可分散于水，形成乳状分散体系',
    overview:
      '脂质体维生素 C 粉末，面向膳食补充剂与功能食品配方。公开规格参考：报告粒径约 100–150 nm，包封率 ≥85%，保质期 24 个月（未开封、按标签储存）。支持散装与规格沟通。含量、包封率、粒径与微生物以批次 COA 为准；本页不给出吸收率倍数或功效宣称。',
    testIndex: liposomeIndex,
    testMethodDetail:
      '维生素 C 含量建议 HPLC 或碘量法/滴定法（以合同为准）。包封率采用双方确认的分离手段（超滤、透析等）后测定游离与总含量。粒径可用动态光散射（DLS）报告。',
    physicalChemical:
      '类白至浅黄细粉，可分散于水。维生素 C 对氧、热、光及金属离子敏感；脂质体粉末宜密封、避光、干燥存放，开封后尽快使用。',
    meltingPoint: '维生素 C 约 190–192 ℃（分解）；成品不以熔点放行',
    packSpec: '标准：25 kg/纸板桶（内衬食品级袋）；样品：1 kg/袋；可按合同调整',
    process: '维生素 C 与磷脂混合包埋 → 均质/挤出 → 干燥 → 过筛 → 金属检测 → 包装',
    storage: '密封、避光，贮存在干燥阴凉处；避免高温与强氧化环境',
    shelfLife: '24 个月（未开封，按标签储存；以批次 COA 为准）',
    applications: ['膳食补充剂', '功能食品', '固体饮料', '硬胶囊', '粉剂复配'],
  },

  'liposomal-glutathione': {
    alias: '脂质体谷胱甘肽、Liposomal GSH、Liposomal L-Glutathione',
    cas: '活性成分谷胱甘肽：CAS 70-18-8；成品为磷脂载体复合物',
    formula: '谷胱甘肽：C10H17N3O6S；成品无单一分子式',
    molecularWeight: '谷胱甘肽：307.32',
    appearance: '类白色至近白色粉末',
    particleSize: '以合同与 COA 报告值为准',
    source: '还原型谷胱甘肽 + 磷脂载体',
    testMethod: 'HPLC（含量）/ 包封率按合同方法',
    solubility: '可分散于水',
    overview:
      '脂质体还原型谷胱甘肽粉末，常用于营养保健配方。目录规格可参考含量 50%，更高规格（如 70%+）需合同确认。谷胱甘肽易氧化，脂质体工艺用于改善稳定性与分散性，不替代目的市场的法规身份与功效验证。所有放行数据以批次 COA 为准。',
    testIndex: [
      ...liposomeIndex,
      '氧化型谷胱甘肽（如合同要求）：按方法控制限度',
    ],
    testMethodDetail:
      '还原型谷胱甘肽含量按 HPLC。包封率方法须双方书面确认，不同分离手段结果不可直接横比。注意与维生素 C 等强还原/氧化体系的复配相容性。',
    physicalChemical:
      '近白色粉末，可分散于水。还原型谷胱甘肽对氧敏感，粉末吸潮后更易变质；宜密封、干燥、避光保存。',
    meltingPoint: '成品不以熔点放行',
    packSpec: '标准：25 kg/纸板桶；样品：1 kg/袋；以合同为准',
    process: '还原型谷胱甘肽与磷脂包埋 → 均质 → 干燥 → 过筛 → 包装',
    storage: '密封、避光、防潮；建议阴凉处存放',
    shelfLife: '以批次 COA 与标签为准（通常参考 24 个月未开封）',
    applications: ['膳食补充剂', '抗氧化配方原料', '粉剂与胶囊'],
  },

  'liposomal-curcumin': {
    alias: '脂质体姜黄素、Liposomal Curcumin',
    cas: '活性成分姜黄素：CAS 458-37-7；成品为磷脂载体复合物',
    formula: '姜黄素：C21H20O6；成品无单一分子式',
    molecularWeight: '姜黄素：368.38',
    appearance: '黄色至橙黄色粉末',
    source: '姜黄素 + 磷脂载体',
    testMethod: 'HPLC（含量）/ 包封率按合同方法',
    solubility: '可分散于水（相对原料姜黄素显著改善水相分散）',
    overview:
      '脂质体姜黄素粉末，用于改善姜黄素在水相体系中的分散与配方可操作性。含量、包封率与粒径按合同与批次 COA。不替代目的市场对色素/营养原料的准入要求，也不提供吸收率倍数宣称。',
    testIndex: liposomeIndex,
    testMethodDetail:
      '姜黄素类含量按 HPLC（可按总量或指定单体）。包封率与粒径方法以合同为准。注意光敏与碱条件下色变。',
    physicalChemical:
      '黄至橙黄粉末，可分散于水。姜黄素对光敏感，碱性条件下易变色；粉末宜避光密封。',
    meltingPoint: '成品不以熔点放行',
    packSpec: '25 kg/纸板桶；样品 1 kg/袋',
    process: '姜黄素与磷脂包埋 → 均质 → 干燥 → 过筛 → 包装',
    storage: '密封、避光、干燥阴凉处',
    shelfLife: '以批次 COA 为准',
    applications: ['膳食补充剂', '功能食品', '固体饮料', '胶囊'],
  },

  'liposomal-nad': {
    alias: '脂质体 NAD+、Liposomal NAD+、Liposomal Nicotinamide Adenine Dinucleotide',
    cas: '活性成分 NAD+ 相关：以合同指定化合物为准；成品为磷脂载体复合物',
    formula: '成品无单一分子式',
    molecularWeight: '以活性成分与 COA 为准',
    appearance: '类白色至浅色粉末',
    source: 'NAD+（或合同指定形式）+ 磷脂载体',
    testMethod: 'HPLC（含量）/ 包封率按合同方法',
    solubility: '可分散于水',
    overview:
      '脂质体 NAD+ 相关原料粉末，用于营养保健配方沟通。目录可询盘规格与包封率需书面确认。成分法规身份因目的市场而异，脂质体仅解决载体与分散问题，不改变准入与宣称边界。指标以批次 COA 为准。',
    testIndex: liposomeIndex,
    testMethodDetail: '含量按 HPLC；包封率与粒径按合同方法。询盘时请写清目的市场与剂型。',
    physicalChemical: '浅色粉末，可分散于水；宜密封防潮避光。',
    meltingPoint: '成品不以熔点放行',
    packSpec: '按合同；样品通常 1 kg 级可沟通',
    process: '活性成分与磷脂包埋 → 均质 → 干燥 → 过筛 → 包装',
    storage: '密封、避光、干燥',
    shelfLife: '以批次 COA 为准',
    applications: ['膳食补充剂', '粉剂与胶囊配方'],
  },

  'liposomal-iron': {
    alias: '脂质体铁、Liposomal Iron',
    cas: '以合同指定铁盐为准；成品为磷脂载体复合物',
    formula: '成品无单一分子式',
    appearance: '类白至浅黄/浅棕粉末（随铁盐而异）',
    source: '铁盐 + 磷脂载体',
    testMethod: '原子吸收 / ICP（铁含量）/ 包封率按合同',
    solubility: '可分散于水',
    overview:
      '脂质体铁粉末，用于营养强化与补充剂配方。铁含量、铁盐类型、包封率与感官（色、味）需在合同中明确。脂质体有助于改善部分铁盐的分散与配方体验，不替代各国营养强化法规与限量要求。',
    testIndex: [
      '铁含量：原子吸收或 ICP，以批次 COA 为准',
      '包封率：按合同方法',
      '干燥失重、重金属、微生物：按 COA',
    ],
    testMethodDetail: '铁用 AAS 或 ICP；包封率方法双方确认。注意与维生素 C 等还原剂的复配与色泽变化。',
    physicalChemical: '色泽随铁盐变化；可分散于水；部分铁盐有金属味，配方中需评估。',
    meltingPoint: '成品不以熔点放行',
    packSpec: '25 kg/纸板桶；样品可沟通',
    process: '铁盐与磷脂包埋 → 均质 → 干燥 → 过筛 → 包装',
    storage: '密封干燥；避免强还原/强酸环境长期敞开',
    shelfLife: '以批次 COA 为准',
    applications: ['膳食补充剂', '营养强化食品原料', '胶囊与粉剂'],
  },

  'liposomal-magnesium': {
    alias: '脂质体镁、Liposomal Magnesium',
    cas: '以合同指定镁盐为准；成品为磷脂载体复合物',
    formula: '成品无单一分子式',
    appearance: '类白色粉末',
    source: '镁盐 + 磷脂载体',
    testMethod: '原子吸收 / ICP（镁含量）/ 包封率按合同',
    solubility: '可分散于水',
    overview:
      '脂质体镁粉末，用于补充剂与功能食品。镁盐种类（如柠檬酸镁等）、镁含量与包封率以合同和 COA 为准。请在询盘中写明目的市场与剂型。',
    testIndex: [
      '镁含量：AAS 或 ICP',
      '包封率：按合同方法',
      '干燥失重、重金属、微生物：按 COA',
    ],
    testMethodDetail: '镁含量用原子吸收或 ICP。包封率方法书面确认。',
    physicalChemical: '类白粉末，可分散于水；吸潮性与镁盐种类有关。',
    meltingPoint: '成品不以熔点放行',
    packSpec: '25 kg/纸板桶；样品可沟通',
    process: '镁盐与磷脂包埋 → 均质 → 干燥 → 过筛 → 包装',
    storage: '密封、干燥、阴凉',
    shelfLife: '以批次 COA 为准',
    applications: ['膳食补充剂', '功能食品', '胶囊与粉剂'],
  },

  'liposomal-coq10': {
    alias: '脂质体辅酶 Q10、Liposomal CoQ10、Liposomal Ubiquinone',
    cas: '活性成分辅酶 Q10：CAS 303-98-0；成品为磷脂载体复合物',
    formula: '辅酶 Q10：C59H90O4；成品无单一分子式',
    molecularWeight: '辅酶 Q10：863.34',
    appearance: '黄色至橙黄色粉末',
    source: '辅酶 Q10 + 磷脂载体',
    testMethod: 'HPLC（含量）/ 包封率按合同方法',
    solubility: '可分散于水（改善脂溶性成分在水相中的分散）',
    overview:
      '脂质体辅酶 Q10 粉末，用于改善 CoQ10 在水相配方中的分散。含量、包封率与粒径以合同和批次 COA 为准。不提供未经验证的吸收率倍数。',
    testIndex: liposomeIndex,
    testMethodDetail: 'CoQ10 含量按 HPLC。包封率与粒径按合同。对光敏感，注意避光操作与包装。',
    physicalChemical: '黄至橙黄粉末，可分散于水；对光敏感，宜避光密封。',
    meltingPoint: '成品不以熔点放行',
    packSpec: '25 kg/纸板桶；样品可沟通',
    process: '辅酶 Q10 与磷脂包埋 → 均质 → 干燥 → 过筛 → 包装',
    storage: '密封、避光、干燥阴凉处',
    shelfLife: '以批次 COA 为准',
    applications: ['膳食补充剂', '胶囊', '粉剂复配'],
  },

  resveratrol: {
    alias: '反式白藜芦醇、3,5,4′-三羟基芪、trans-Resveratrol',
    cas: '501-36-0',
    formula: 'C14H12O3',
    molecularWeight: '228.24',
    appearance: '类白色至淡黄色结晶性粉末',
    particleSize: '通过 80 目筛',
    source: '葡萄皮 / 虎杖等植物来源（以合同为准）',
    testMethod: 'HPLC（反式白藜芦醇）',
    solubility: '溶于乙醇、DMSO、丙酮；微溶于水',
    overview:
      '标准化反式白藜芦醇，规格常见 50%–98%（HPLC）。用于膳食补充剂与化妆品原料沟通。反式体见光可异构，生产与储存宜避光。含量、溶剂残留、重金属与微生物以批次 COA 为准；用途与可宣称范围取决于目的市场法规。',
    testIndex: extractIndex,
    testMethodDetail: '反式白藜芦醇按 HPLC；顺式体按合同控制。溶剂残留符合目的市场要求。',
    physicalChemical:
      '类白至淡黄结晶性粉末。溶于乙醇等有机溶剂，微溶于水。反式体光敏，宜避光密封。',
    meltingPoint: '253–255 ℃',
    packSpec: '25 kg/纸板桶；样品 1 kg/袋',
    process: '植物原料提取 → 纯化/结晶 → 干燥 → 过筛 → 包装',
    storage: '密封、避光、干燥阴凉处',
    shelfLife: '24 个月（未开封；以 COA 为准）',
    applications: ['膳食补充剂', '功能食品原料', '化妆品原料（按市场合规）'],
  },

  apigenin: {
    alias: '芹菜苷元、4′,5,7-三羟基黄酮、Apigenin',
    cas: '520-36-5',
    formula: 'C15H10O5',
    molecularWeight: '270.24',
    appearance: '淡黄色结晶性粉末',
    particleSize: '通过 80 目筛',
    source: '芹菜等植物来源（以合同为准）',
    testMethod: 'HPLC ≥ 98%（常见规格）',
    solubility: '几乎不溶于水；溶于稀碱、乙醇、DMSO',
    overview:
      '高纯度芹菜素（常见 ≥98% HPLC），用于补充剂与化妆品原料选型。几乎不溶于水，配方时需关注溶剂与载体。指标以批次 COA 为准。',
    testIndex: extractIndex,
    testMethodDetail: '含量按 HPLC，规格通常不低于 98%。',
    physicalChemical: '淡黄色结晶性粉末；几乎不溶于水，溶于稀碱与部分有机溶剂。',
    meltingPoint: '347–350 ℃',
    packSpec: '25 kg/纸板桶；样品可沟通',
    process: '植物提取 → 纯化 → 干燥 → 过筛 → 包装',
    storage: '密封、避光、干燥',
    shelfLife: '以批次 COA 为准',
    applications: ['膳食补充剂', '化妆品原料（按合规）'],
  },

  curcumin: {
    alias: '姜黄色素、二阿魏酰甲烷、Curcumin',
    cas: '458-37-7',
    formula: 'C21H20O6',
    molecularWeight: '368.38',
    appearance: '橙黄色结晶性粉末',
    particleSize: '通过 80 目筛',
    source: '姜黄根茎',
    testMethod: 'HPLC（总量或指定单体）',
    solubility: '几乎不溶于水与乙醚；溶于乙醇、冰醋酸与碱液',
    overview:
      '姜黄来源姜黄素，含量可按合同定制（常见按姜黄素类总量计）。广泛用于食品着色与膳食补充剂原料。几乎不溶于水，对光敏感；碱液中呈红棕色。色价/含量、溶剂残留与微生物以批次 COA 为准。',
    testIndex: extractIndex,
    testMethodDetail:
      '含量按 HPLC，可按姜黄素、脱甲氧基姜黄素与双脱甲氧基姜黄素合计，或按合同指定单体。',
    physicalChemical:
      '橙黄色结晶性粉末。几乎不溶于水，溶于乙醇与碱液；碱性溶液呈红棕色。对光敏感。',
    meltingPoint: '约 183 ℃',
    packSpec: '25 kg/纸板桶；样品 1 kg/袋',
    process: '姜黄根茎提取 → 浓缩结晶或纯化 → 干燥 → 过筛 → 包装',
    storage: '密封、避光、干燥阴凉处',
    shelfLife: '以批次 COA 为准',
    applications: ['食品着色', '膳食补充剂', '功能食品'],
  },

  'green-tea-egcg': {
    alias: '表没食子儿茶素没食子酸酯、EGCG、绿茶提取物 EGCG',
    cas: 'EGCG：989-51-5',
    formula: 'EGCG：C22H18O11',
    molecularWeight: 'EGCG：458.37',
    appearance: '浅黄至浅棕黄色粉末',
    particleSize: '通过 80 目筛',
    source: '绿茶叶',
    testMethod: 'HPLC（EGCG 及茶多酚相关指标）',
    solubility: '溶于热水与乙醇；水溶液易氧化变色',
    overview:
      '绿茶来源高纯度 EGCG / 儿茶素提取物，食品与保健原料级可沟通。EGCG 对热、pH 与氧化敏感，加工与储存需控制条件。含量、溶剂残留与微生物以批次 COA 为准。',
    testIndex: extractIndex,
    testMethodDetail: 'EGCG 与相关儿茶素按 HPLC；咖啡因如合同要求一并报告。',
    physicalChemical:
      '浅黄至浅棕黄粉末。溶于热水；水溶液在高温、高 pH 下易氧化变色，宜避光防潮。',
    meltingPoint: '以 COA/文献为准；商品常不以熔点放行',
    packSpec: '25 kg/纸板桶；样品可沟通',
    process: '绿茶叶提取 → 纯化 → 干燥 → 过筛 → 包装',
    storage: '密封、避光、干燥、阴凉；避免高温高湿',
    shelfLife: '以批次 COA 为准',
    applications: ['膳食补充剂', '功能饮料原料', '食品'],
  },

  'chlorogenic-acid': {
    alias: '绿原酸、5-O-咖啡酰奎尼酸、Chlorogenic Acid',
    cas: '327-97-9',
    formula: 'C16H18O9',
    molecularWeight: '354.31',
    appearance: '类白色至淡黄色结晶性粉末',
    particleSize: '通过 80 目筛',
    source: '杜仲 / 金银花 / 咖啡绿原等（以合同来源为准）',
    testMethod: 'HPLC ≥ 98%（常见规格）',
    solubility: '易溶于热水与乙醇；微溶于冷水',
    overview:
      '高纯度绿原酸（常见 ≥98% HPLC），用于补充剂与功能食品原料。水溶液偏酸，对碱不稳定。含量与杂质控制以批次 COA 为准。',
    testIndex: extractIndex,
    testMethodDetail: '含量按 HPLC，规格通常不低于 98%。',
    physicalChemical: '类白至淡黄结晶性粉末；易溶于热水与乙醇；对碱不稳定。',
    meltingPoint: '约 208 ℃',
    packSpec: '25 kg/纸板桶；样品可沟通',
    process: '植物原料提取 → 纯化 → 干燥 → 过筛 → 包装',
    storage: '密封、避光、干燥',
    shelfLife: '以批次 COA 为准',
    applications: ['膳食补充剂', '功能食品'],
  },

  'rosmarinic-acid': {
    alias: '迷迭香酸、Rosmarinic Acid',
    cas: '20283-92-5',
    formula: 'C18H16O8',
    molecularWeight: '360.31',
    appearance: '浅黄至黄褐色粉末',
    particleSize: '通过 80 目筛',
    source: '迷迭香',
    testMethod: 'HPLC ≥ 98%（常见规格）',
    solubility: '溶于乙醇与热水；略溶于冷水',
    overview:
      '迷迭香来源高纯度迷迭香酸（常见 ≥98% HPLC），用于膳食补充剂、食品与化妆品原料沟通。具酚类性质，宜避光防氧化。指标以批次 COA 为准。',
    testIndex: extractIndex,
    testMethodDetail: '含量按 HPLC，规格通常不低于 98%。',
    physicalChemical: '浅黄至黄褐粉末；溶于乙醇与热水；宜避光防氧化。',
    meltingPoint: '171–175 ℃',
    packSpec: '25 kg/纸板桶；样品可沟通',
    process: '迷迭香提取 → 纯化 → 干燥 → 过筛 → 包装',
    storage: '密封、避光、干燥阴凉处',
    shelfLife: '以批次 COA 为准',
    applications: ['膳食补充剂', '食品', '化妆品原料（按合规）'],
  },

  mangiferin: {
    alias: '芒果甙、知母宁、Mangiferin',
    cas: '4773-96-0',
    formula: 'C19H18O11',
    molecularWeight: '422.34',
    appearance: '淡黄色针状结晶或粉末',
    particleSize: '通过 80 目筛',
    source: '芒果叶等（以合同为准）',
    testMethod: 'HPLC（60%–98% 等多规格）',
    solubility: '微溶于水与乙醇；溶于热乙醇与稀碱',
    overview:
      '芒果叶来源芒果苷，提供 60%–98% 等多档 HPLC 规格。微溶于水，配方时需关注溶剂体系。含量与杂质以批次 COA 为准。',
    testIndex: extractIndex,
    testMethodDetail: '含量按 HPLC，规格按合同指定。',
    physicalChemical: '淡黄色结晶或粉末；微溶于水，溶于热乙醇与稀碱。',
    meltingPoint: '约 271 ℃（分解）',
    packSpec: '25 kg/纸板桶；样品可沟通',
    process: '芒果叶提取 → 纯化 → 干燥 → 过筛 → 包装',
    storage: '密封、干燥、避光',
    shelfLife: '以批次 COA 为准',
    applications: ['保健原料', '功能食品', '化妆品原料（按合规）'],
  },

  'grape-seed-opc': {
    alias: '葡萄籽提取物、原花青素、OPC、Grape Seed Extract',
    cas: NOT_SINGLE_PLACEHOLDER(),
    formula: NOT_SINGLE_PLACEHOLDER(),
    molecularWeight: NOT_SINGLE_PLACEHOLDER(),
    appearance: '红棕至棕褐色粉末',
    particleSize: '通过 80 目筛',
    source: '葡萄籽',
    testMethod: 'UV（如香草醛法）或 HPLC（按合同）',
    solubility: '溶于水与乙醇（随规格与工艺而异）',
    overview:
      '葡萄籽来源原花青素（OPC）标准化提取物，规格按 UV 或 HPLC 合同约定。用于膳食补充剂与化妆品原料沟通。色泽深、易吸潮，储存需防潮。指标以批次 COA 为准。',
    testIndex: extractIndex,
    testMethodDetail:
      '原花青素按紫外法（如香草醛-盐酸法）或 HPLC；规格按合同的 UV 或 OPC 含量表述，不同方法不可直接横比。',
    physicalChemical: '红棕至棕褐粉末；易吸潮；宜密封干燥。',
    meltingPoint: '提取物不以熔点放行',
    packSpec: '25 kg/纸板桶；样品可沟通',
    process: '葡萄籽提取 → 浓缩纯化 → 干燥 → 过筛 → 包装',
    storage: '密封、防潮、避光、阴凉',
    shelfLife: '以批次 COA 为准',
    applications: ['膳食补充剂', '功能食品', '化妆品原料（按合规）'],
  },

  'reishi-extract': {
    alias: '灵芝多糖、赤芝提取物、Ganoderma Lucidum Extract',
    cas: NOT_SINGLE_PLACEHOLDER(),
    formula: NOT_SINGLE_PLACEHOLDER(),
    molecularWeight: NOT_SINGLE_PLACEHOLDER(),
    appearance: '棕黄至棕褐色粉末',
    particleSize: '通过 80 目筛',
    source: '灵芝子实体',
    testMethod: '多糖（如苯酚-硫酸法）/ 其他标志物按合同',
    solubility: '多糖部分溶于热水',
    overview:
      '灵芝子实体标准化提取物，多糖含量等指标按合同（可沟通有机相关要求）。用于膳食补充剂与功能食品。吸湿性强，须密封干燥保存。检测方法与限度以合同和批次 COA 为准。',
    testIndex: [
      '多糖：紫外分光光度法（如苯酚-硫酸法），以合同为准',
      '干燥失重、灰分、重金属、微生物：按 COA',
    ],
    testMethodDetail:
      '多糖常用苯酚-硫酸法；β-葡聚糖或其他标志物可按 HPLC，须在合同中写明方法与计算方式。',
    physicalChemical: '棕黄至棕褐粉末，有菌物特征气味；吸湿，宜密封干燥。',
    meltingPoint: '多糖提取物不以熔点放行',
    packSpec: '25 kg/纸板桶；样品可沟通',
    process: '灵芝子实体提取 → 浓缩 → 醇沉或纯化 → 干燥 → 过筛 → 包装',
    storage: '密封、防潮、阴凉干燥处',
    shelfLife: '以批次 COA 为准',
    applications: ['膳食补充剂', '功能食品'],
  },

  'pea-protein': {
    alias: '豌豆分离蛋白、Pea Protein Isolate',
    cas: NOT_SINGLE_PLACEHOLDER(),
    formula: NOT_SINGLE_PLACEHOLDER(),
    molecularWeight: NOT_SINGLE_PLACEHOLDER(),
    appearance: '浅黄至米色粉末',
    particleSize: '通过 80 目筛',
    source: '豌豆',
    testMethod: '蛋白质（凯氏定氮或杜马斯法）',
    solubility: '可分散于水；溶解行为受 pH 影响',
    overview:
      '豌豆分离蛋白，蛋白含量常见 ≥80%（干基、合同方法）。用于蛋白粉、运动营养、代餐与植物基食品。过敏原与交叉污染声明、水分与微生物是出口与品牌审核常见关注点。指标以批次 COA 为准。',
    testIndex: [
      '蛋白质：≥ 80%（干基，凯氏或杜马斯，换算系数按合同）',
      '水分、灰分：按 COA',
      '重金属与微生物：按 COA',
      '过敏原与交叉污染：按工厂声明与合同',
    ],
    testMethodDetail:
      '蛋白质按凯氏定氮或杜马斯燃烧法，氮换算系数按合同。粒度、分散性可按应用额外约定。',
    physicalChemical:
      '浅黄至米色粉末，具豆类气味。可分散于水；溶解度、起泡性随 pH 变化。',
    meltingPoint: '蛋白质不以熔点放行',
    packSpec: '25 kg/袋或纸板桶；以合同为准',
    process: '豌豆去杂 → 分离蛋白 → 中和干燥 → 过筛 → 包装',
    storage: '密封、干燥、阴凉；防潮防虫',
    shelfLife: '以批次 COA 为准',
    applications: ['蛋白粉', '运动营养', '代餐', '植物基食品'],
  },

  'rice-protein': {
    alias: '大米分离蛋白、Rice Protein',
    cas: NOT_SINGLE_PLACEHOLDER(),
    formula: NOT_SINGLE_PLACEHOLDER(),
    molecularWeight: NOT_SINGLE_PLACEHOLDER(),
    appearance: '类白至浅米色粉末',
    particleSize: '通过 80 目筛',
    source: '大米或米渣',
    testMethod: '蛋白质（凯氏定氮或杜马斯法）',
    solubility: '可分散于水',
    overview:
      '大米分离蛋白，蛋白含量常见 ≥80%（干基、合同方法）。气味相对清淡，用于蛋白粉、婴童与特需配方需额外评估目的市场法规。指标以批次 COA 为准。',
    testIndex: [
      '蛋白质：≥ 80%（干基，方法与系数按合同）',
      '水分、灰分、重金属、微生物：按 COA',
    ],
    testMethodDetail: '蛋白质按凯氏或杜马斯法；换算系数按合同。',
    physicalChemical: '类白至浅米色粉末，气味淡；可分散于水。',
    meltingPoint: '蛋白质不以熔点放行',
    packSpec: '25 kg/袋或纸板桶',
    process: '大米或米渣提取分离蛋白 → 干燥 → 过筛 → 包装',
    storage: '密封、干燥、阴凉',
    shelfLife: '以批次 COA 为准',
    applications: ['蛋白粉', '植物基食品', '营养粉'],
  },

  'beet-red': {
    alias: '甜菜红、甜菜苷、Betanin、Beet Red',
    cas: '主色素甜菜苷 CAS 7659-95-2；商品为混合物',
    formula: '主色素甜菜苷 C24H26N2O13；商品为混合物',
    molecularWeight: '主色素甜菜苷 550.47',
    appearance: '紫红色至深红色粉末',
    particleSize: '通过 80 目筛',
    source: '甜菜根',
    testMethod: '紫外分光光度法 / HPLC（甜菜苷）',
    solubility: '溶于水，溶液呈红色至紫红色',
    overview:
      '甜菜根来源天然红色素（食品级），适用于饮料、糖果、烘焙与营养产品着色。色泽受 pH、热、光与金属离子影响，配方中需做稳定性评估。色价/含量与微生物以批次 COA 为准。',
    testIndex: [
      '色价或甜菜苷含量：紫外或 HPLC，以 COA 为准',
      '干燥失重、重金属、微生物：按 COA',
    ],
    testMethodDetail: '色价用紫外分光光度法；甜菜苷含量可用 HPLC。限度以批次 COA 为准。',
    physicalChemical:
      '水溶性天然红色素；水溶液红至紫红，色泽受 pH 影响；对光、热和金属离子敏感。',
    meltingPoint: '商品为混合物，不以熔点放行',
    packSpec: '25 kg/纸板桶；样品 1 kg/袋',
    process: '甜菜根挑选清洗 → 压榨或提取 → 过滤浓缩 → 干燥 → 过筛 → 包装',
    storage: '密封、避光、干燥阴凉处',
    shelfLife: '以批次 COA 为准',
    applications: ['饮料', '糖果', '烘焙', '营养健康产品'],
  },

  phycocyanin: {
    alias: '藻蓝素、C-藻蓝蛋白、C-Phycocyanin',
    cas: 'CAS 11016-15-2（C-藻蓝蛋白）',
    formula: '蛋白质色素，无小分子式',
    molecularWeight: '约 7 万–11 万 Da（随亚基聚集状态变化）',
    appearance: '蓝色粉末',
    particleSize: '通过 80 目筛',
    source: '螺旋藻',
    testMethod: '紫外分光光度法（色价 A620 等）',
    solubility: '溶于水',
    overview:
      '螺旋藻来源 C-藻蓝蛋白，食品级天然蓝色色素，亦可用于营养产品。对热、光与极端 pH 敏感，建议冷链或低温避光储存与加工评估。色价、蛋白相关指标与微生物以批次 COA 为准。',
    testIndex: [
      '色价（如 A620）：紫外分光光度法',
      '蛋白相关指标：按合同',
      '重金属与微生物：按 COA',
    ],
    testMethodDetail: '色价 A620 与蛋白含量按紫外分光光度法；重金属与微生物见 COA。',
    physicalChemical:
      '蓝色水溶性蛋白色素；可见光最大吸收约 615–620 nm；对热、光和极端 pH 敏感。',
    meltingPoint: '蛋白质，受热变性，不以熔点放行',
    packSpec: '按合同；常需冷藏或阴凉避光条件沟通',
    process: '螺旋藻破壁提取 → 盐析或层析 → 干燥 → 过筛 → 包装',
    storage: '密封、避光；建议冷藏或按标签阴凉存放',
    shelfLife: '以批次 COA 与储存条件为准',
    applications: ['饮料', '糖果', '营养补充剂', '食品着色'],
  },
};

function NOT_SINGLE_PLACEHOLDER() {
  return '不适用（多组分原料，无单一化学单体）';
}
