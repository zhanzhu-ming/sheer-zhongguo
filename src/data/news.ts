export type NewsCategory = 'insight' | 'knowledge' | 'company';

export type NewsBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] };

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
    slug: 'prepare-an-inquiry',
    title: '一次有效的原料询盘，需要准备哪些信息',
    excerpt: '姓名、邮箱和原料名称只是起点。规格、数量、收货国家和你要的下一步，决定我们能不能直接给出可执行的回复。',
    category: 'insight',
    categoryLabel: '行业洞察',
    date: '2026-05-16',
    image: '/images/office.jpg',
    imageAlt: '办公与商务沟通',
    inquiryProduct: '',
    inquiryIntent: '索取报价',
    related: [
      { title: '植物提取物', href: '/products/?cat=botanical-extract' },
      { title: '脂质体与微丸', href: '/products/?cat=liposome-pellet' },
      { title: '果蔬粉', href: '/products/?cat=fruit-veg-powder' },
    ],
    blocks: [
      {
        type: 'p',
        text: '原料询盘来回最久的，常常不是价格，而是第一封信息里没有规格。表单必填只有姓名、邮箱和产品。这三项足够让我们收到询盘，不够让我们直接报出一个可以执行的价格。下面按表单从上到下说明：每一栏写到什么程度，回复就能从“请再补充”变成“按这个规格报价”。',
      },
      { type: 'h2', text: '产品栏要把名称和规格写在一起' },
      {
        type: 'p',
        text: '不要只写“提取物”或“维生素”。植物提取物请同时写目标含量和检测方法。目录里白藜芦醇是 50%–98%，芹菜素和迷迭香酸的展示规格是 98% HPLC，芒果苷是 60%–98%。这些数字用来选品，不是你这一票货的放行标准。放行以书面规格和该批次 COA 为准。',
      },
      {
        type: 'p',
        text: '果蔬粉更常写原料来源、干燥方式和目数。草莓粉在目录里就是“冻干 / 喷雾干燥可选”，两种工艺的色泽和风味不一样，需要先选一种。脂质体粉末要写活性成分含量，并说明包封率要不要写进合同。微丸要写含量、包衣和目标剂型，例如胶囊、片剂或固体饮料。规格还没定时，直接写“待评估”，再补一句成品形态。不必为了填表编一个精确含量。',
      },
      { type: 'h2', text: '意向和数量决定我们先回什么' },
      {
        type: 'p',
        text: '“我要”这一栏决定回复顺序。索取报价时，数量用表单里的档位即可：样品（100 g–1 kg）、1–25 kg、25–100 kg、100–500 kg、500 kg 以上，或待评估。样品价和大货价通常不是同一个口径。数量空着时，我们只能先问你要哪一档。',
      },
      {
        type: 'ul',
        items: [
          '索取报价：写含量或特征指标、检测方法、包装和数量档。',
          '申请样品：写检测或打样用途，以及要不要随样的规格说明。样品用来看外观、风味、分散和配方手感，不自动等于大货放行标准。',
          '定制规格 / OEM：写目标含量、载体或包衣、包装和预计年用量。没有年用量就选“待评估”。',
          '技术资料 / COA：点名要核对的指标，例如含量方法、微生物、溶剂残留或包封率，而不是只写“请发全部资料”。',
          '商务合作：写渠道、市场和希望对接的产品线，例如植物提取物、果蔬粉或脂质体。',
        ],
      },
      { type: 'h2', text: '留言里值得多写的四件事' },
      {
        type: 'ul',
        items: [
          '收货国家。同一规格的溶剂残留、微生物和随货声明，会按目的市场变化。',
          '用途：食品、保健食品、化妆品或功能饮料。用途不同，需要确认的文件也不同。',
          '成品形态，以及不能接受的问题，例如颜色、气味、水中沉淀或吸潮。',
          '时间：是在做打样评估，还是已经有到货窗口。没有把握时写预计月份即可。',
        ],
      },
      {
        type: 'p',
        text: '公司、电话和 WhatsApp 可以不填。有公司名时，报价说明可以按企业抬头来写。电话方便核对一两个规格细节，邮箱仍然是书面往来的主渠道。同意联系的勾选是必选项，没有勾选的提交不会进入询盘。',
      },
      { type: 'h2', text: '一份写完整的询盘长什么样' },
      {
        type: 'p',
        text: '例如：“白藜芦醇，目标 98%，HPLC，用于固体饮料，收货美国，先要 1 kg 样品做含量和微生物核对，随后评估 25–100 kg。请同时给出该规格要检测的项目。”这条信息已经包含原料、含量、方法、用途、国家、数量和下一步。我们可以按这个范围准备报价说明，而不是先发一封追问。',
      },
      {
        type: 'p',
        text: '企业证书不能代替这封询盘。网站上的 ISO 9001、ISO 22000、IFANCA 清真、MUI 清真和 USDA 有机是公司资质。某一批原料的含量、微生物和溶剂残留，仍以书面规格和该批次 COA 为准。常见包装口径是 25 kg/纸板桶，样品常见 1 kg/袋，仍可按你的打样量调整。',
      },
    ],
  },
  {
    slug: 'reading-extract-specs',
    title: '读懂一份植物提取物规格：含量、检测与批次文件',
    excerpt: '含量百分比、HPLC 和紫外分光光度法并不互换。下单前先分清目录规格、合同规格和批次 COA。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-04-22',
    image: '/images/categories/extract.jpg',
    imageAlt: '植物提取物原料',
    inquiryProduct: '白藜芦醇',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '白藜芦醇', href: '/products/resveratrol/' },
      { title: '芹菜素', href: '/products/apigenin/' },
      { title: '芒果苷', href: '/products/mangiferin/' },
      { title: '迷迭香酸', href: '/products/rosmarinic-acid/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '打开一页植物提取物，通常会同时看到含量、检测方式和一组常规限度。这三层文件的用途不同。目录帮助你判断有没有这个规格；合同规格约定这一次交付什么；批次 COA 证明这一桶原料测出来是什么。三者不要互相替代。下面用目录里已经在展示的品种，说明采购时怎么读。',
      },
      { type: 'h2', text: '先分清目录、合同和 COA' },
      {
        type: 'p',
        text: '目录上的白藜芦醇是 50%–98%，芒果苷是 60%–98%，芹菜素和迷迭香酸的展示规格是 98% HPLC。你选 98% 还是 50%，价格、色泽和配方添加量都会变。把目录数字直接当成已成交规格，是最常见的误会。询盘确认之后，才有一份针对这次订单的书面规格。货到以后，再拿该批次 COA 和这份规格逐项对照。',
      },
      {
        type: 'p',
        text: '详情页上的别名、CAS 和分子式用来识别商品。反式白藜芦醇的 CAS 是 501-36-0，芹菜素是 520-36-5，芒果苷是 4773-96-0，迷迭香酸是 20283-92-5。商品如果是多组分提取物，页面会写明不以单一化学单体放行。CAS 对上了，也不等于含量和微生物已经合格。',
      },
      { type: 'h2', text: '含量必须连同方法一起看' },
      {
        type: 'p',
        text: '同一个中文品名，HPLC 测单体和紫外分光光度法测色价或总成分，数字不能横向比较。白藜芦醇、芹菜素、芒果苷和迷迭香酸的含量按 HPLC。姜黄素如果按合同计算，可能是姜黄素、脱甲氧基姜黄素和双脱甲氧基姜黄素合计，也可能只算指定单体。甜菜红、栀子黄这类色素则常用紫外分光光度法看色价。询盘时请写明目标含量，以及能不能接受页面上的那种方法。',
      },
      {
        type: 'p',
        text: '溶解性也会影响你怎么用这个含量。芹菜素几乎不溶于水，白藜芦醇微溶于水、溶于乙醇。如果成品是清水饮料，只写“98%”不够，还要说明你准备怎么分散，或者要不要改成脂质体等其他形态。这属于配方问题，不是把含量再提高几个点就能解决的。',
      },
      { type: 'h2', text: '常规指标怎么读' },
      {
        type: 'p',
        text: '含量合格，不代表整份规格合格。目录里一组常见展示限度如下，真正放行仍看该批次 COA 和合同。',
      },
      {
        type: 'ul',
        items: [
          '干燥失重、灰分：常见展示限度为 ≤ 5.0%。粉末吸潮后，干燥失重可能比小样阶段更高。',
          '铅、砷：常见展示限度分别为 ≤ 2.0 mg/kg、≤ 1.0 mg/kg。',
          '溶剂残留：按目的市场对食品或保健品原料的要求核对，不同国家的清单不一样。',
          '微生物：菌落总数、大肠菌群、霉菌和酵母按 COA；沙门氏菌不得检出。',
          '粒度：多数粉末的展示口径是通过 80 目筛。压片或灌装如果对流动性敏感，要把目数写进询盘。',
        ],
      },
      { type: 'h2', text: '外观、包装和你该要的文件' },
      {
        type: 'p',
        text: '提取物多为粉末，色泽会随原料批次和干燥条件变化。页面上的“淡黄色”“橙黄色”用来识别商品，不作为唯一放行标准。成品对色泽敏感时，请在询盘里写明，并要求把可接受的色差写进规格。',
      },
      {
        type: 'p',
        text: '需要方法细节时，选择“技术资料 / COA”，写上原料名称、目标含量、检测项目和收货国家。常见包装口径是 25 kg/纸板桶、内衬食品级塑料袋，样品常见 1 kg/袋。未开封、按标签避光干燥储存时，页面常见货架期是 24 个月，仍以批次文件为准。',
      },
    ],
  },
  {
    slug: 'liposome-delivery',
    title: '脂质体递送技术如何服务活性营养成分',
    excerpt: '磷脂双分子层把活性成分包进囊泡。采购时要同时看含量、包封率、粒径和目的市场文件，而不是只看品名。',
    category: 'insight',
    categoryLabel: '行业洞察',
    date: '2026-03-18',
    image: '/images/news-liposome.jpg',
    imageAlt: '脂质体原料',
    inquiryProduct: '脂质体维生素C',
    inquiryIntent: '索取报价',
    related: [
      { title: '脂质体维生素C', href: '/products/liposomal-vitamin-c/' },
      { title: '脂质体谷胱甘肽', href: '/products/liposomal-glutathione/' },
      { title: '脂质体姜黄素', href: '/products/liposomal-curcumin/' },
      { title: '脂质体 NAD', href: '/products/liposomal-nad/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '脂质体是由磷脂形成的囊泡。双分子层把囊泡和外面的水隔开：脂溶性成分更多停留在膜里，水溶性成分可以进入内水相。干燥之后，它在仓库里是粉末，使用时再分散到水里。下游品牌选用这种形态，通常是为了改善分散、掩蔽一部分原料特性，或把原本不易配进水相的成分做成可以称量的粉末。',
      },
      {
        type: 'p',
        text: '原料页可以说明工艺和需要确认的规格，不能代替吸收或生物利用度数据。这类数据要由客户自己的研究和目的市场的法规评估来证明。采购时真正要锁定的，是含量、包封率、粒径、载体和储存条件。',
      },
      { type: 'h2', text: '水溶性成分和脂溶性成分不是同一道题' },
      {
        type: 'p',
        text: '目录里的脂质体原料包括维生素 C、谷胱甘肽、姜黄素、铁、NAD 和维生素 D3。维生素 C、谷胱甘肽和铁偏水溶。维生素 C 的展示规格是粉末，并支持按包封率定制，含量用 HPLC。谷胱甘肽同样按 HPLC 看含量。铁看的是铁含量，检测方式可以是原子吸收或 ICP，外观是浅褐到褐色，和另外几种类白色粉末不一样。',
      },
      {
        type: 'p',
        text: '姜黄素和维生素 D3 本身更偏脂溶。普通姜黄素几乎不溶于水，做成脂质体粉末后可以分散在水里，含量仍按 HPLC。维生素 D3 的含量按 HPLC，单位用 IU 或 μg，以 COA 为准；它对光和氧敏感，做成粉末之后仍然要避光、防氧化储存。NAD 相关原料在目录里支持定制沟通，询盘时请写明你要的具体形态和目标含量，不要只写缩写。',
      },
      { type: 'h2', text: '包封率、粒径和载体分别约束什么' },
      {
        type: 'p',
        text: '含量回答“里面有多少活性成分”。包封率回答“这些成分有多少被包在囊泡里，而不是游离在外面”。两者都写进合同时，检测方法和限度要一起写。维生素 C 的产品页已经把“支持定制包封率”作为规格的一部分，其他品种是否把包封率列入放行，以双方书面确认为准。',
      },
      {
        type: 'ul',
        items: [
          '粒径：影响分散后的外观、口感和灌装。需要范围时请在询盘里提出。',
          '载体：这些粉末的来源栏写的是活性成分加磷脂载体。如果成品对载体来源或过敏原有要求，要单独说明。',
          '成品形态：直接分装、再压片，还是做成饮料，决定我们怎么回规格。',
          '储存：避光、防氧化、防潮。未开封货架期的常见口径是 24 个月，仍以批次文件为准。',
          '目的市场：微生物、溶剂残留和随货声明按收货国家确认。',
        ],
      },
      { type: 'h2', text: '样品阶段看什么，大货阶段看什么' },
      {
        type: 'p',
        text: '样品适合先做三件事：在你的配方里能不能分散开，口感和颜色能不能接受，以及短时间放置后有没有分层、变色或结块。样品上的含量和包封率可以用来核对方向，不自动成为大货放行标准。正式订单仍以书面规格、数量和该批次 COA 为准。',
      },
      {
        type: 'p',
        text: '如果犹豫的是“要粉末里的囊泡，还是要一颗有包衣的微丸”，那是两种原料。微丸看的是包衣、释放和灌装粒径，丁酸钠微丸和复合维生素微丸属于这一类。比较之前，先写明成品是固体饮料、胶囊还是片剂，以及最不能接受的是气味、颜色还是沉淀。',
      },
    ],
  },
  {
    slug: 'fruit-vegetable-powders',
    title: '果蔬粉原料：从自然来源到多元应用',
    excerpt: '喷雾干燥和真空冷冻干燥保留原料的风味与营养特性。选品时把来源、色泽、目数和微生物一起写进询盘。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2026-02-12',
    image: '/images/categories/fruit.jpg',
    imageAlt: '天然果蔬原料',
    inquiryProduct: '甜菜根粉',
    inquiryIntent: '申请样品',
    related: [
      { title: '甜菜根粉', href: '/products/beet-root-powder/' },
      { title: '番茄粉', href: '/products/tomato-powder/' },
      { title: '羽衣甘蓝粉', href: '/products/kale-powder/' },
      { title: '抹茶粉', href: '/products/matcha-powder/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '果蔬粉把果实、根或叶片做成可以储存、可以称量的粉末，供食品、饮料和营养产品使用。它和植物提取物不是同一类原料。提取物通常用一个含量数字描述活性成分；果蔬粉保留的是原料本身的风味、颜色和营养特性，规格里更常出现来源、干燥方式、色泽和微生物。',
      },
      {
        type: 'p',
        text: '新维禾的果蔬粉采用喷雾干燥和真空冷冻干燥。两条路线都为了保留风味与营养特性，但粉末的溶解速度、色泽和风味强度不会一样。草莓粉在目录里直接写成“冻干 / 喷雾干燥可选”。询盘如果只写“草莓粉”，我们还是要先问工艺。',
      },
      { type: 'h2', text: '目录里的粉，各自承担的角色不同' },
      {
        type: 'p',
        text: '草莓粉是粉红色到红色，用于饮料、烘焙、固体饮料和营养粉。甜菜根粉是紫红色，来源是甜菜根，常见于运动营养、固体饮料和烘焙。番茄粉是橙红色，更多承担调味、固体饮料和方便食品里的番茄风味。这三种都容易被当成“红色粉”，但风味和热加工后的颜色变化并不相同。',
      },
      {
        type: 'p',
        text: '菠菜粉和羽衣甘蓝粉是绿色粉末，分别来自菠菜叶和羽衣甘蓝，用于固体饮料、营养粉、面食或代餐。抹茶粉来自绿茶叶，目录规格写作速溶茶粉，用于饮品、烘焙和甜品。绿色粉之间也不能互相替换：菠菜和羽衣甘蓝是蔬菜来源，抹茶带茶味。成品如果要宣称某一种原料，请写明原料部位，以及是否接受复配载体。',
      },
      { type: 'h2', text: '分散、目数和热加工' },
      {
        type: 'p',
        text: '这些粉末的溶解性栏写的是“分散于水”，不是完全溶解成澄清溶液。饮料里要同时看沉淀、色泽，以及加热之后颜色会不会发暗。固体饮料和压片则要看目数、流动性、吸湿性和堆密度。多数粉末的展示粒度是通过 80 目筛；如果灌装机对细粉或吸潮敏感，把设备约束写进留言。',
      },
      {
        type: 'ul',
        items: [
          '饮料：先看冷水和热水里的分散、沉淀，再看杀菌或热灌装之后的颜色。',
          '固体饮料和压片：看目数、流动性、吸潮和与其他粉混合后的分层。',
          '烘焙和食品：看风味强度，以及烤箱温度下颜色还能不能认出来。',
          '出口：把收货国家要求的微生物，以及是否需要核对农残，写进留言。',
        ],
      },
      { type: 'h2', text: '样品怎么评，大货怎么放行' },
      {
        type: 'p',
        text: '样品阶段请同时看色泽、气味和在你配方里的表现，不要只盯一个含量或色价。同一原料的不同批次允许有合理色差。如果品牌对颜色窗口很窄，把可以接受的范围写进规格，而不是等大货到了再比对照片。',
      },
      {
        type: 'p',
        text: '批量交付时，色价或特征指标、水分、灰分、重金属和微生物以该批次 COA 为准。常见展示限度里，干燥失重和灰分是 ≤ 5.0%，铅 ≤ 2.0 mg/kg，砷 ≤ 1.0 mg/kg，沙门氏菌不得检出。包装的常见口径是 25 kg/纸板桶，样品常见 1 kg/袋。未开封并按标签避光干燥储存时，页面常见货架期是 24 个月，仍以批次文件为准。',
      },
    ],
  },
  {
    slug: 'quality-and-service',
    title: '品质文件与客户服务，分别确认什么',
    excerpt: '企业证书说明体系，批次 COA 说明这一桶原料。报价、样品、定制和文件，对应四种不同的询问方式。',
    category: 'company',
    categoryLabel: '企业动态',
    date: '2026-01-20',
    image: '/images/about/laboratory-benches.jpg',
    imageAlt: '实验室工作台',
    inquiryProduct: '',
    inquiryIntent: '技术资料 / COA',
    related: [
      { title: '公司简介', href: '/about/#profile' },
      { title: '认证资质', href: '/about/#certs' },
      { title: '工厂实景', href: '/about/#factory' },
    ],
    blocks: [
      {
        type: 'p',
        text: '客户一次邮件里最常一起要的，是证书和 COA。这两样回答的是两个问题。企业证书回答工厂按什么体系运行，覆盖哪些已公布的资质。批次文件回答这一桶原料测了什么。可以在同一封询盘里一起要，但不要把证书扫描件当成某一批货的检测报告。',
      },
      { type: 'h2', text: '网站上能直接看到的，是公司资质' },
      {
        type: 'p',
        text: '关于我们公布的扫描件包括 ISO 9001、ISO 22000、IFANCA 清真、MUI 清真和 USDA 有机。ISO 9001 对应质量管理体系，ISO 22000 对应食品安全管理。两份清真证书和 USDA 有机说明公司已取得这些资质。某一款原料、某一个批次能不能随货提供对应声明，要在报价时按产品和目的市场确认。有机资质不等于目录里每个 SKU 都是有机规格。',
      },
      {
        type: 'p',
        text: '业务自 2010 年起在西安开展，办公地址在雁塔区。果蔬粉采用喷雾干燥和真空冷冻干燥。脂质体粉末和微丸按规格、包衣和目的市场报价。这些是公司介绍里的事实，用来判断合作范围；具体一票货仍要落到书面规格上。',
      },
      { type: 'h2', text: '一票货真正落在纸面上的内容' },
      {
        type: 'p',
        text: '报价确认之后，交付文件通常围绕下面几项。缺少其中一项时，到货放行就会停下来核对。',
      },
      {
        type: 'ul',
        items: [
          '书面规格：品名、含量或特征指标、检测方法、粒度、包装和数量。',
          '批次 COA：这一批的检测结果。含量、干燥失重、灰分、重金属、溶剂残留和微生物，限度以合同为准。',
          '储存与货架期：密封、避光、干燥阴凉。未开封时页面常见口径是 24 个月，以批次文件为准。',
          '样品记录：样品用于外观、风味、分散或打样。样品检测不自动等于大货放行标准。',
        ],
      },
      {
        type: 'p',
        text: '常规展示限度可以作为阅读 COA 的参照：干燥失重和灰分 ≤ 5.0%，铅 ≤ 2.0 mg/kg，砷 ≤ 1.0 mg/kg，沙门氏菌不得检出。提取物含量看 HPLC 或紫外，果蔬粉还要看色泽和风味，脂质体还可能包含包封率，微丸还可能包含释放度。不同品类的 COA 项目不会是同一张表。',
      },
      { type: 'h2', text: '询盘时怎么把两类材料分开要' },
      {
        type: 'p',
        text: '需要价格和交期，选择“索取报价”，并写上规格和数量档。需要核对检测项目或看一份示例性的文件结构，选择“技术资料 / COA”，点名原料和指标。两条可以写在同一条留言里，但请标明先回复哪一项。例如：“先发 98% 白藜芦醇的检测项目和包装，价格按 25–100 kg 一起给；公司证书我们已在网站查看，不必重复发送。”',
      },
      {
        type: 'p',
        text: '工厂实景和参观说明的是产线和车间，不能代替 COA。如果需要安排看厂，在商务合作或留言里写明时间和想看的环节，例如提取、干燥、包埋或包装。看厂之前把规格问题先写清楚，现场才对得上你要的那条产品线。',
      },
    ],
  },
  {
    slug: 'liposome-and-pellets',
    title: '脂质体粉末与微丸：询盘时该分开写的参数',
    excerpt: '粉末看包封、粒径和分散；微丸还要看包衣、目数和目标剂型。丁酸钠微丸与复合维生素微丸不是脂质体的另一种叫法。',
    category: 'knowledge',
    categoryLabel: '产品知识',
    date: '2025-11-08',
    image: '/images/categories/liposome.jpg',
    imageAlt: '脂质体与微丸原料',
    inquiryProduct: '丁酸钠微丸',
    inquiryIntent: '定制规格 / OEM',
    related: [
      { title: '丁酸钠微丸', href: '/products/sodium-butyrate-pellets/' },
      { title: '复合维生素微丸', href: '/products/multivitamin-pellets/' },
      { title: '脂质体铁', href: '/products/liposomal-iron/' },
      { title: '脂质体维生素 D3', href: '/products/liposomal-vitamin-d3/' },
    ],
    blocks: [
      {
        type: 'p',
        text: '产品中心把脂质体和微丸放在同一分类，是为了按剂型浏览。采购时请把它们当成两类原料。脂质体粉末的核心是磷脂包埋之后的粉末，使用时分散到水或配方里。微丸的核心是颗粒、包衣，以及在胶囊、片剂里的释放或掩味。参数抄错一类，样品往往会做错方向：你要的是可分散的粉末，送来的却是一颗需要完整吞服的微丸。',
      },
      { type: 'h2', text: '脂质体粉末要写的参数' },
      {
        type: 'p',
        text: '目录里的脂质体粉末有维生素 C、谷胱甘肽、姜黄素、铁、NAD 和维生素 D3。询盘至少写三件事：目标含量、包封率要不要进合同、成品是直接分装还是再加工。维生素 C 的页面已写明支持定制包封率，含量用 HPLC。谷胱甘肽和姜黄素也按 HPLC。铁用原子吸收或 ICP 看铁含量。维生素 D3 用 HPLC，单位是 IU 或 μg。',
      },
      {
        type: 'p',
        text: '粉末的展示粒度多是通过 80 目筛，外观除了铁是浅褐到褐色、姜黄素是黄到橙黄，其余多为类白色。它们可以分散在水里，但不是澄清溶液。维生素 D3 等脂溶性成分做成粉末后，仍然要避光、防氧化。如果你的问题是口感掩蔽或在肠道定位释放，先看下面的微丸，而不是把包封率再提高。',
      },
      { type: 'h2', text: '微丸要写的参数' },
      {
        type: 'p',
        text: '丁酸钠微丸的展示规格是缓释微丸，外观为类白色到类球形，检测看含量和释放度，包衣后在肠道环境释放，用于胶囊和膳食补充剂。复合维生素微丸的展示规格是缓释或肠溶可选，检测看含量均匀度和释放度，按包衣类型在相应介质中释放，用于胶囊、片剂和其他固体剂型。',
      },
      {
        type: 'ul',
        items: [
          '丁酸钠：写含量、是否确认缓释、用于胶囊还是其他固体剂型，以及能不能接受原料本身的气味。',
          '复合维生素：写维生素组合、每粒或每份的目标剂量、要缓释还是肠溶，以及目的市场。',
          '两者都要粒径或目数。灌装机和与其他颗粒的混合，都依赖这个范围。',
          '定制请给预计年用量。用量不明时选“待评估”，并说明是打样还是已经有配方。',
        ],
      },
      { type: 'h2', text: '怎么决定走哪一条' },
      {
        type: 'p',
        text: '成品要冲调、分散或再混合成粉剂时，优先描述脂质体粉末，并写明水里能不能有可见颗粒。成品是胶囊或片剂，而且需要包衣、缓释或肠溶时，优先描述微丸，并写明释放介质和目标时间。两条都还在比较时，不要只写“做成高级剂型”。写下成品形态，以及最不能接受的问题：气味、颜色、沉淀，还是释放位置。我们按这个约束回规格建议。',
      },
      {
        type: 'p',
        text: '无论哪一类，样品只负责确认方向。含量、包封率、释放度、微生物和包装，在大货上以书面规格和该批次 COA 为准。常见包装口径是 25 kg/纸板桶，样品常见 1 kg/袋，微丸的样品量可以按打样胶囊数另行说明。',
      },
    ],
  },
];

const byDateDesc = (a: NewsArticle, b: NewsArticle) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0);

export const allNews: NewsArticle[] = [...articles].sort(byDateDesc);

const homeOrder = ['liposome-delivery', 'fruit-vegetable-powders', 'quality-and-service'];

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

export function inquiryHref(article: Pick<NewsArticle, 'inquiryProduct' | 'inquiryIntent'>) {
  const params = new URLSearchParams();
  if (article.inquiryProduct) params.set('product', article.inquiryProduct);
  if (article.inquiryIntent) params.set('intent', article.inquiryIntent);
  const query = params.toString();
  return query ? `/contact/?${query}` : '/contact/';
}
