// data/products.js - 电脑配件商品数据（完整版）
// 实际使用时请替换为真实的淘宝联盟/京东联盟推广链接

const products = [

  // ========== 整机/台式主机 ==========
  {
    id: 'pc001', category: 'pc', brand: '联想',
    name: '联想拯救者 R9000P 2024',
    subtitle: 'AMD R9-8945HX / RTX 4060 / 16G+512G',
    price: 6999, originalPrice: 8499,
    tags: ['爆款', '游戏本', 'RTX4060'], rating: 4.8, sales: 3200,
    image: '',
    specs: { '处理器': 'AMD Ryzen 9 8945HX', '显卡': 'NVIDIA RTX 4060 8G', '内存': '16GB DDR5', '硬盘': '512GB PCIe 4.0', '屏幕': '16英寸 2.5K 240Hz', '重量': '2.5kg' },
    description: '联想拯救者R9000P搭载全新AMD锐龙9处理器，配备RTX 4060独显，2.5K高刷屏，性价比极高的游戏本选择。',
    taobaoKeyword: '联想拯救者R9000P 2024', jdKeyword: '联想拯救者R9000P',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'pc002', category: 'pc', brand: '华硕',
    name: '华硕天选5 Pro',
    subtitle: 'Intel i9-13980HX / RTX 4070 / 16G+1TB',
    price: 9999, originalPrice: 11999,
    tags: ['高性能', 'RTX4070', '旗舰'], rating: 4.9, sales: 1800,
    image: '',
    specs: { '处理器': 'Intel Core i9-13980HX', '显卡': 'NVIDIA RTX 4070 8G', '内存': '16GB DDR5', '硬盘': '1TB PCIe 4.0', '屏幕': '16英寸 2K 165Hz', '重量': '2.38kg' },
    description: '华硕天选5 Pro顶配版，i9处理器加持RTX 4070，旗舰级游戏体验。',
    taobaoKeyword: '华硕天选5 Pro i9', jdKeyword: '华硕天选5 Pro',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'pc003', category: 'pc', brand: '雷神',
    name: '雷神 911 Plus 冰刃版',
    subtitle: 'Intel i7-13700H / RTX 4060Ti / 32G+1TB',
    price: 8499, originalPrice: 9999,
    tags: ['大屏', '高刷', 'RTX4060Ti'], rating: 4.7, sales: 2100,
    image: '',
    specs: { '处理器': 'Intel Core i7-13700H', '显卡': 'NVIDIA RTX 4060Ti 8G', '内存': '32GB DDR5', '硬盘': '1TB PCIe 4.0', '屏幕': '17.3英寸 2K 165Hz', '重量': '2.8kg' },
    description: '雷神911 Plus大屏游戏本，32G大内存，畅玩3A大作无压力。',
    taobaoKeyword: '雷神911 Plus 冰刃版', jdKeyword: '雷神911Plus i7',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'pc004', category: 'pc', brand: '机械革命',
    name: '机械革命 蛟龙16K',
    subtitle: 'AMD R7-7745HX / RTX 4060 / 16G+512G',
    price: 5499, originalPrice: 6499,
    tags: ['性价比', '电竞', '高刷屏'], rating: 4.6, sales: 4100,
    image: '',
    specs: { '处理器': 'AMD Ryzen 7 7745HX', '显卡': 'NVIDIA RTX 4060 8G', '内存': '16GB DDR5', '硬盘': '512GB PCIe 4.0', '屏幕': '16英寸 2.5K 165Hz', '重量': '2.35kg' },
    description: '机械革命蛟龙16K，高性价比游戏本首选，电竞轻薄两不误。',
    taobaoKeyword: '机械革命蛟龙16K RTX4060', jdKeyword: '机械革命蛟龙16K',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'pc005', category: 'pc', brand: '微星',
    name: '微星 Titan GT77 HX',
    subtitle: 'Intel i9-13980HX / RTX 4090 / 64G+4TB',
    price: 29999, originalPrice: 34999,
    tags: ['旗舰', 'RTX4090', '桌面级'], rating: 5.0, sales: 320,
    image: '',
    specs: { '处理器': 'Intel Core i9-13980HX', '显卡': 'NVIDIA RTX 4090 16G', '内存': '64GB DDR5', '硬盘': '4TB PCIe 4.0 x4', '屏幕': '17.3英寸 4K 144Hz', '重量': '3.6kg' },
    description: '微星泰坦GT77，笔记本界的旗舰怪兽，RTX 4090满血版，4K游戏毫无压力。',
    taobaoKeyword: '微星Titan GT77 RTX4090', jdKeyword: '微星TitanGT77',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== CPU 处理器（旧数据，id加v2前缀区分）==========
  {
    id: 'cpuv201', category: 'cpu', brand: 'AMD',
    name: 'AMD 锐龙 R9-7950X3D',
    subtitle: '16核32线程 / 5.7GHz / 3D V-Cache',
    price: 3299, originalPrice: 4199,
    tags: ['旗舰CPU', '3D缓存', '游戏神器'], rating: 4.9, sales: 1200,
    image: '',
    specs: { '核心': '16核32线程', '主频': '4.2GHz', '睿频': '5.7GHz', '缓存': '144MB 3D V-Cache', '制程': 'TSMC 5nm', '接口': 'AM5', 'TDP': '120W' },
    description: 'AMD最强游戏CPU，配备3D V-Cache技术，游戏帧率领先Intel旗舰。',
    taobaoKeyword: 'AMD 7950X3D', jdKeyword: 'AMD锐龙7950X3D',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'cpuv202', category: 'cpu', brand: 'AMD',
    name: 'AMD 锐龙 R7-7800X3D',
    subtitle: '8核16线程 / 5.0GHz / 3D V-Cache / 最强游戏U',
    price: 2099, originalPrice: 2699,
    tags: ['游戏最强', '性价比', '3D缓存'], rating: 4.9, sales: 5600,
    image: '',
    specs: { '核心': '8核16线程', '主频': '4.5GHz', '睿频': '5.0GHz', '缓存': '96MB 3D V-Cache', '制程': 'TSMC 5nm', '接口': 'AM5', 'TDP': '120W' },
    description: 'R7-7800X3D是目前单核游戏性能最强的CPU，超过任何Intel型号。',
    taobaoKeyword: 'AMD R7 7800X3D', jdKeyword: 'AMD锐龙7800X3D',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'cpuv203', category: 'cpu', brand: 'Intel',
    name: 'Intel 酷睿 i9-14900KS',
    subtitle: '24核32线程 / 6.2GHz / DDR5',
    price: 3999, originalPrice: 4999,
    tags: ['超高主频', '多核怪兽', '旗舰'], rating: 4.8, sales: 980,
    image: '',
    specs: { '核心': '8P+16E 24核32线程', '主频': '3.2GHz', '睿频': '6.2GHz', '缓存': '36MB L3', '制程': 'Intel 7 (10nm)', '接口': 'LGA 1700', 'TDP': '150W' },
    description: '全球第一款6.2GHz官方频率CPU，多核性能王者，视频渲染/流媒体首选。',
    taobaoKeyword: 'Intel i9-14900KS', jdKeyword: 'Intel酷睿i9 14900KS',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'cpuv204', category: 'cpu', brand: 'Intel',
    name: 'Intel 酷睿 i7-14700K',
    subtitle: '20核28线程 / 5.6GHz / 性价比旗舰',
    price: 2699, originalPrice: 3299,
    tags: ['多核强', '性价比', '超频神U'], rating: 4.8, sales: 2300,
    image: '',
    specs: { '核心': '8P+12E 20核28线程', '主频': '3.4GHz', '睿频': '5.6GHz', '缓存': '33MB L3', '制程': 'Intel 7 (10nm)', '接口': 'LGA 1700', 'TDP': '125W' },
    description: 'i7-14700K提升了E核数量至12个，多线程性能大幅提升，超频潜力极大。',
    taobaoKeyword: 'Intel i7-14700K', jdKeyword: 'Intel酷睿i7 14700K',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'cpuv205', category: 'cpu', brand: 'AMD',
    name: 'AMD 锐龙 R5-7600X',
    subtitle: '6核12线程 / 5.3GHz / 入门高性价比',
    price: 1199, originalPrice: 1599,
    tags: ['入门首选', '超值', '小主机必备'], rating: 4.7, sales: 7800,
    image: '',
    specs: { '核心': '6核12线程', '主频': '4.7GHz', '睿频': '5.3GHz', '缓存': '38MB', '制程': 'TSMC 5nm', '接口': 'AM5', 'TDP': '105W' },
    description: '中端玩家首选，价格亲民，游戏帧率优秀，支持DDR5和PCIe 5.0。',
    taobaoKeyword: 'AMD R5 7600X', jdKeyword: 'AMD锐龙5 7600X',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== 显卡（brand字段为芯片平台：英伟达/AMD，用于平台筛选）==========
  {
    id: 'gpu001', category: 'gpu', brand: '英伟达',
    name: '华硕 ROG STRIX RTX 4090 OC',
    subtitle: '24GB GDDR6X / 三风扇 / 旗舰怪兽',
    price: 12999, originalPrice: 15999,
    tags: ['旗舰', 'RTX4090', '超频版'], rating: 5.0, sales: 450,
    image: '',
    specs: { '显存': '24GB GDDR6X', '核心频率': '2640MHz OC', '接口': 'PCIe 5.0 x16', '供电接口': '3x 8pin', '尺寸': '357mm三槽' },
    description: '华硕ROG STRIX RTX 4090 OC超频版，三风扇设计，静音强冷，游戏影视制作全能王。',
    taobaoKeyword: '华硕ROG RTX4090 OC', jdKeyword: '华硕ROG STRIX RTX 4090',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'gpu002', category: 'gpu', brand: '英伟达',
    name: '微星 RTX 4080 SUPER GAMING X TRIO',
    subtitle: '16GB GDDR6X / 三风扇 / 超频旗舰',
    price: 7499, originalPrice: 9299,
    tags: ['4K旗舰', 'DLSS3', '超频版'], rating: 4.9, sales: 780,
    image: '',
    specs: { '显存': '16GB GDDR6X', '核心频率': '2640MHz', '接口': 'PCIe 4.0 x16', '供电接口': '3x 8pin', '尺寸': '340mm三槽' },
    description: '微星RTX 4080 SUPER三风扇旗舰，4K游戏流畅无比，DLSS 3帧生成技术加持。',
    taobaoKeyword: '微星RTX 4080 SUPER TRIO', jdKeyword: '微星RTX4080SUPER',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'gpu003', category: 'gpu', brand: 'AMD',
    name: '蓝宝石 RX 7900 XTX 超白金 OC',
    subtitle: '24GB GDDR6 / N+1双BIOS / 4K游戏利器',
    price: 5799, originalPrice: 7499,
    tags: ['A卡旗舰', '4K游戏', '大显存'], rating: 4.8, sales: 620,
    image: '',
    specs: { '显存': '24GB GDDR6', '核心频率': '2615MHz OC', '接口': 'PCIe 4.0 x16', '供电接口': '2x 8pin', '尺寸': '330mm三槽' },
    description: '蓝宝石RX 7900 XTX超白金，24G超大显存，4K游戏和专业创作首选A卡。',
    taobaoKeyword: '蓝宝石RX 7900 XTX 超白金', jdKeyword: '蓝宝石7900XTX',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'gpu004', category: 'gpu', brand: '英伟达',
    name: '七彩虹 RTX 4070 SUPER Advanced OC',
    subtitle: '12GB GDDR6X / 三风扇 / 2K游戏最佳',
    price: 3799, originalPrice: 4599,
    tags: ['2K最强', '性价比', 'DLSS3'], rating: 4.8, sales: 3200,
    image: '',
    specs: { '显存': '12GB GDDR6X', '核心频率': '2565MHz OC', '接口': 'PCIe 4.0 x16', '供电接口': '3x 8pin', '尺寸': '320mm三槽' },
    description: '七彩虹RTX 4070 SUPER，2K分辨率神卡，性价比远超上一代4070。',
    taobaoKeyword: '七彩虹RTX 4070 SUPER OC', jdKeyword: '七彩虹RTX4070SUPER',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'gpu005', category: 'gpu', brand: '英伟达',
    name: '影驰 RTX 4060 金属大师 OC',
    subtitle: '8GB GDDR6 / 双风扇 / 1080P高帧率',
    price: 1899, originalPrice: 2299,
    tags: ['1080P神卡', '低功耗', '入门首选'], rating: 4.7, sales: 8900,
    image: '',
    specs: { '显存': '8GB GDDR6', '核心频率': '2505MHz OC', '接口': 'PCIe 4.0 x8', '供电接口': '1x 16pin', '尺寸': '240mm双槽' },
    description: '影驰RTX 4060金属大师，小机箱友好，1080P高帧率游戏性价比最高选择。',
    taobaoKeyword: '影驰RTX 4060 金属大师', jdKeyword: '影驰RTX4060',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== 显卡扩充：NVIDIA RTX 50系旗舰 ==========
  {
    id: 'gpu006', category: 'gpu', brand: '英伟达',
    name: '华硕 ROG STRIX RTX 5090 OC',
    subtitle: '32GB GDDR7 / Blackwell架构 / 史上最强消费级',
    price: 19999, originalPrice: 24999,
    tags: ['旗舰', 'RTX5090', '黑科技', 'Blackwell'], rating: 5.0, sales: 320,
    image: '',
    specs: { '显存': '32GB GDDR7', '核心频率': '2617MHz Boost', '接口': 'PCIe 5.0 x16', '功耗': '575W TDP', '供电接口': '1x 16pin', '尺寸': '340mm三槽' },
    description: '基于Blackwell架构，RTX 5090是NVIDIA史上性能最强的消费级显卡，DLSS4多帧生成技术让帧率倍增，4K/8K游戏终极之选。',
    taobaoKeyword: '华硕ROG RTX 5090', jdKeyword: 'ROG RTX5090',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'gpu007', category: 'gpu', brand: '英伟达',
    name: '微星 RTX 5080 SUPRIM X',
    subtitle: '16GB GDDR7 / Blackwell / 高端游戏旗舰',
    price: 9999, originalPrice: 12999,
    tags: ['RTX5080', '高端', 'DLSS4', '4K游戏'], rating: 4.9, sales: 680,
    image: '',
    specs: { '显存': '16GB GDDR7', '核心频率': '2617MHz Boost', '接口': 'PCIe 5.0 x16', '功耗': '360W TDP', '供电接口': '1x 16pin', '尺寸': '330mm三槽' },
    description: 'RTX 5080性能逼近上代4090，配备16GB GDDR7显存，DLSS4多帧生成，4K高画质游戏无压力。',
    taobaoKeyword: '微星RTX 5080 SUPRIM', jdKeyword: '微星RTX5080',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== NVIDIA RTX 40系完整线 ==========
  {
    id: 'gpu008', category: 'gpu', brand: '英伟达',
    name: '技嘉 RTX 4070 Ti SUPER GAMING OC',
    subtitle: '16GB GDDR6X / 三风扇 / 2K/4K均衡旗舰',
    price: 5299, originalPrice: 6499,
    tags: ['RTX4070TiS', '2K旗舰', '16G大显存'], rating: 4.9, sales: 2100,
    image: '',
    specs: { '显存': '16GB GDDR6X', '核心频率': '2670MHz OC', '接口': 'PCIe 4.0 x16', '功耗': '285W TDP', '供电接口': '1x 16pin', '尺寸': '340mm三槽' },
    description: 'RTX 4070 Ti SUPER拥有16GB GDDR6X大显存，性能大幅超越4070 Ti，2K最高画质、4K流畅运行的绝佳之选。',
    taobaoKeyword: '技嘉RTX 4070 Ti SUPER GAMING', jdKeyword: '技嘉RTX4070TiS',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'gpu009', category: 'gpu', brand: '英伟达',
    name: '华硕 DUAL RTX 4070 Ti OC',
    subtitle: '12GB GDDR6X / 双风扇 / 2K高帧率',
    price: 4499, originalPrice: 5799,
    tags: ['RTX4070Ti', '2K游戏', '超频版'], rating: 4.8, sales: 1560,
    image: '',
    specs: { '显存': '12GB GDDR6X', '核心频率': '2640MHz OC', '接口': 'PCIe 4.0 x16', '功耗': '285W TDP', '供电接口': '1x 16pin', '尺寸': '310mm双槽' },
    description: '华硕DUAL RTX 4070 Ti，双风扇紧凑设计，12GB GDDR6X显存，2K游戏性价比旗舰。',
    taobaoKeyword: '华硕DUAL RTX 4070 Ti OC', jdKeyword: '华硕RTX4070Ti',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'gpu010', category: 'gpu', brand: '英伟达',
    name: '七彩虹 iGame RTX 4070 SUPER Vulcan OC',
    subtitle: '12GB GDDR6X / 三风扇 / 2K主流首选',
    price: 3299, originalPrice: 3999,
    tags: ['RTX4070S', '2K主流', '超高性价比'], rating: 4.8, sales: 4200,
    image: '',
    specs: { '显存': '12GB GDDR6X', '核心频率': '2535MHz OC', '接口': 'PCIe 4.0 x16', '功耗': '220W TDP', '供电接口': '1x 16pin', '尺寸': '320mm三槽' },
    description: 'RTX 4070 SUPER性能大幅领先4070，是2K游戏的最佳性价比选择，Vulcan三风扇散热压制出众。',
    taobaoKeyword: '七彩虹iGame RTX 4070 SUPER Vulcan', jdKeyword: '七彩虹RTX4070S',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'gpu011', category: 'gpu', brand: '英伟达',
    name: '盈通 RTX 4070 游戏高手 OC',
    subtitle: '12GB GDDR6X / 三风扇 / 均衡游戏神卡',
    price: 2799, originalPrice: 3299,
    tags: ['RTX4070', '2K游戏', '稳定可靠'], rating: 4.7, sales: 3800,
    image: '',
    specs: { '显存': '12GB GDDR6X', '核心频率': '2520MHz OC', '接口': 'PCIe 4.0 x16', '功耗': '200W TDP', '供电接口': '1x 16pin', '尺寸': '308mm三槽' },
    description: '盈通RTX 4070游戏高手，低功耗高性能的完美平衡点，2K游戏高画质流畅运行。',
    taobaoKeyword: '盈通RTX 4070 游戏高手', jdKeyword: '盈通RTX4070',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'gpu012', category: 'gpu', brand: '英伟达',
    name: '铭瑄 RTX 4060 Ti CLASSIC OC',
    subtitle: '16GB GDDR6 / 双风扇 / 大显存主流卡',
    price: 2499, originalPrice: 2999,
    tags: ['RTX4060Ti', '16G大显存', '主流旗舰'], rating: 4.7, sales: 3100,
    image: '',
    specs: { '显存': '16GB GDDR6', '核心频率': '2535MHz OC', '接口': 'PCIe 4.0 x8', '功耗': '165W TDP', '供电接口': '1x 16pin', '尺寸': '280mm双槽' },
    description: 'RTX 4060 Ti 16GB拥有超大显存，在大型开放世界游戏和AI创作中优势明显，主流玩家的升级之选。',
    taobaoKeyword: '铭瑄RTX 4060 Ti 16GB', jdKeyword: '铭瑄RTX4060Ti16G',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'gpu013', category: 'gpu', brand: '英伟达',
    name: '微星 RTX 4060 Ti GAMING X',
    subtitle: '8GB GDDR6 / 三风扇 / 1080P/2K游戏',
    price: 2099, originalPrice: 2599,
    tags: ['RTX4060Ti', '1080P高帧', '2K中画质'], rating: 4.7, sales: 5600,
    image: '',
    specs: { '显存': '8GB GDDR6', '核心频率': '2625MHz OC', '接口': 'PCIe 4.0 x8', '功耗': '160W TDP', '供电接口': '1x 16pin', '尺寸': '310mm三槽' },
    description: '微星RTX 4060 Ti GAMING X，三风扇豪华散热，1080P无忧畅玩，2K中高画质流畅。',
    taobaoKeyword: '微星RTX 4060 Ti GAMING X', jdKeyword: '微星RTX4060Ti',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'gpu014', category: 'gpu', brand: '英伟达',
    name: '耕升 RTX 4060 追风 OC',
    subtitle: '8GB GDDR6 / 双风扇 / 1080P入门首选',
    price: 1699, originalPrice: 1999,
    tags: ['RTX4060', '1080P神卡', '低功耗', '入门'], rating: 4.8, sales: 9200,
    image: '',
    specs: { '显存': '8GB GDDR6', '核心频率': '2505MHz OC', '接口': 'PCIe 4.0 x8', '功耗': '115W TDP', '供电接口': '1x 8pin', '尺寸': '238mm双槽' },
    description: '耕升RTX 4060追风，超低功耗115W，小机箱完美适配，1080P高画质游戏的年度爆款神卡。',
    taobaoKeyword: '耕升RTX 4060 追风 OC', jdKeyword: '耕升RTX4060',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'gpu015', category: 'gpu', brand: '英伟达',
    name: '影驰 RTX 4050 黑将 OC',
    subtitle: '6GB GDDR6 / 双风扇 / 超低功耗入门级',
    price: 1299, originalPrice: 1599,
    tags: ['RTX4050', '入门级', '低功耗', '轻薄主机'], rating: 4.5, sales: 2800,
    image: '',
    specs: { '显存': '6GB GDDR6', '核心频率': '2475MHz OC', '接口': 'PCIe 4.0 x8', '功耗': '70W TDP', '供电接口': '1x 8pin', '尺寸': '200mm双槽' },
    description: '影驰RTX 4050黑将，超小体积超低功耗，无需外接供电即可使用，轻薄办公主机/HTPC的理想升级显卡。',
    taobaoKeyword: '影驰RTX 4050 黑将', jdKeyword: '影驰RTX4050',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== NVIDIA RTX 30系 ==========
  {
    id: 'gpu016', category: 'gpu', brand: '英伟达',
    name: '华硕 ROG STRIX RTX 3090 OC',
    subtitle: '24GB GDDR6X / 旗舰三风扇 / 创作/专业首选',
    price: 5999, originalPrice: 12999,
    tags: ['RTX3090', '24G显存', '创作神器', '大降价'], rating: 4.7, sales: 890,
    image: '',
    specs: { '显存': '24GB GDDR6X', '核心频率': '1890MHz OC', '接口': 'PCIe 4.0 x16', '功耗': '370W TDP', '供电接口': '3x 8pin', '尺寸': '358mm三槽' },
    description: 'ROG STRIX RTX 3090，24GB超大显存，AI训练/4K视频剪辑/渲染的专业级选择，现已大幅降价。',
    taobaoKeyword: '华硕ROG RTX 3090 OC', jdKeyword: 'ROG RTX3090',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'gpu017', category: 'gpu', brand: '英伟达',
    name: '微星 RTX 3080 GAMING X TRIO',
    subtitle: '10GB GDDR6X / 三风扇 / 4K游戏老将',
    price: 3299, originalPrice: 7999,
    tags: ['RTX3080', '4K游戏', '大幅降价', '性价比'], rating: 4.6, sales: 1200,
    image: '',
    specs: { '显存': '10GB GDDR6X', '核心频率': '1815MHz OC', '接口': 'PCIe 4.0 x16', '功耗': '340W TDP', '供电接口': '3x 8pin', '尺寸': '336mm三槽' },
    description: '微星RTX 3080 GAMING X TRIO，三风扇豪华散热，4K游戏依旧能打，大幅降价后极具性价比。',
    taobaoKeyword: '微星RTX 3080 GAMING X TRIO', jdKeyword: '微星RTX3080',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'gpu018', category: 'gpu', brand: '英伟达',
    name: '技嘉 RTX 3070 GAMING OC',
    subtitle: '8GB GDDR6 / 三风扇 / 2K性价比老将',
    price: 1999, originalPrice: 5499,
    tags: ['RTX3070', '2K游戏', '捡漏神卡', '性价比'], rating: 4.6, sales: 2300,
    image: '',
    specs: { '显存': '8GB GDDR6', '核心频率': '1815MHz OC', '接口': 'PCIe 4.0 x16', '功耗': '220W TDP', '供电接口': '2x 8pin', '尺寸': '285mm三槽' },
    description: '技嘉RTX 3070 GAMING OC，现价大幅跳水，2K游戏依旧强劲，是预算有限玩家的绝佳捡漏神卡。',
    taobaoKeyword: '技嘉RTX 3070 GAMING OC', jdKeyword: '技嘉RTX3070',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'gpu019', category: 'gpu', brand: '英伟达',
    name: '七彩虹 RTX 3060 Ultra W OC',
    subtitle: '12GB GDDR6 / 三风扇 / 大显存主流卡',
    price: 1499, originalPrice: 3499,
    tags: ['RTX3060', '12G大显存', '主流', '高性价比'], rating: 4.7, sales: 6800,
    image: '',
    specs: { '显存': '12GB GDDR6', '核心频率': '1837MHz OC', '接口': 'PCIe 4.0 x16', '功耗': '170W TDP', '供电接口': '2x 8pin', '尺寸': '295mm三槽' },
    description: '七彩虹RTX 3060，12GB超大显存，大幅降价后成为主流玩家的香饽饽，1080P高画质/2K中画质轻松应对。',
    taobaoKeyword: '七彩虹RTX 3060 Ultra W OC', jdKeyword: '七彩虹RTX3060',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'gpu020', category: 'gpu', brand: '英伟达',
    name: '铭瑄 RTX 3050 终结者 OC',
    subtitle: '8GB GDDR6 / 双风扇 / 入门独显',
    price: 899, originalPrice: 1999,
    tags: ['RTX3050', '入门独显', '超值捡漏'], rating: 4.4, sales: 4100,
    image: '',
    specs: { '显存': '8GB GDDR6', '核心频率': '1552MHz OC', '接口': 'PCIe 4.0 x8', '功耗': '130W TDP', '供电接口': '1x 8pin', '尺寸': '220mm双槽' },
    description: '铭瑄RTX 3050，大幅降价后成为超值入门独显，轻度游戏/办公设计的不二之选。',
    taobaoKeyword: '铭瑄RTX 3050 终结者', jdKeyword: '铭瑄RTX3050',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== AMD RX 9000系 ==========
  {
    id: 'gpu021', category: 'gpu', brand: 'AMD',
    name: '蓝宝石 RX 9070 XT 超白金 OC',
    subtitle: '16GB GDDR6 / RDNA4架构 / 2K/4K新旗舰',
    price: 4299, originalPrice: 5499,
    tags: ['RX9070XT', 'RDNA4', '4K游戏', '新旗舰'], rating: 4.9, sales: 1200,
    image: '',
    specs: { '显存': '16GB GDDR6', '核心频率': '2970MHz OC', '接口': 'PCIe 5.0 x16', '功耗': '304W TDP', '供电接口': '1x 16pin', '尺寸': '320mm三槽' },
    description: '蓝宝石RX 9070 XT超白金，采用全新RDNA4架构，性能对标RTX 4070 Ti SUPER，光追性能大幅提升，16GB大显存。',
    taobaoKeyword: '蓝宝石RX 9070 XT 超白金', jdKeyword: '蓝宝石RX9070XT',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'gpu022', category: 'gpu', brand: 'AMD',
    name: '迪兰 RX 9070 战神 OC',
    subtitle: '16GB GDDR6 / RDNA4 / 2K最强性价比',
    price: 3499, originalPrice: 4299,
    tags: ['RX9070', 'RDNA4', '2K神卡', '高性价比'], rating: 4.8, sales: 980,
    image: '',
    specs: { '显存': '16GB GDDR6', '核心频率': '2520MHz OC', '接口': 'PCIe 5.0 x16', '功耗': '220W TDP', '供电接口': '1x 16pin', '尺寸': '300mm三槽' },
    description: '迪兰RX 9070战神，RDNA4架构，16GB GDDR6显存，2K游戏的高性价比新标杆，光追与传统光栅性能全面均衡。',
    taobaoKeyword: '迪兰RX 9070 战神 OC', jdKeyword: '迪兰RX9070',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== AMD RX 7000系 ==========
  {
    id: 'gpu023', category: 'gpu', brand: 'AMD',
    name: '华硕 ROG STRIX RX 7900 XT OC',
    subtitle: '20GB GDDR6 / RDNA3 / 4K高端利器',
    price: 4999, originalPrice: 6999,
    tags: ['RX7900XT', '20G显存', '4K游戏', '高端'], rating: 4.8, sales: 760,
    image: '',
    specs: { '显存': '20GB GDDR6', '核心频率': '2475MHz OC', '接口': 'PCIe 4.0 x16', '功耗': '315W TDP', '供电接口': '2x 8pin', '尺寸': '350mm三槽' },
    description: '华硕ROG STRIX RX 7900 XT，20GB超大显存，4K游戏/AI推理/视频创作的全能高端利器。',
    taobaoKeyword: '华硕ROG RX 7900 XT OC', jdKeyword: 'ROG RX7900XT',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'gpu024', category: 'gpu', brand: 'AMD',
    name: '蓝宝石 RX 7800 XT 超白金 OC',
    subtitle: '16GB GDDR6 / 三风扇 / 2K性价比旗舰',
    price: 2799, originalPrice: 3699,
    tags: ['RX7800XT', '16G大显存', '2K旗舰', 'AMD高性价比'], rating: 4.8, sales: 2800,
    image: '',
    specs: { '显存': '16GB GDDR6', '核心频率': '2430MHz OC', '接口': 'PCIe 4.0 x8', '功耗': '263W TDP', '供电接口': '2x 8pin', '尺寸': '310mm三槽' },
    description: '蓝宝石RX 7800 XT超白金，16GB大显存+超强2K性能，是AMD面向2K游戏的最佳性价比选择。',
    taobaoKeyword: '蓝宝石RX 7800 XT 超白金', jdKeyword: '蓝宝石RX7800XT',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'gpu025', category: 'gpu', brand: 'AMD',
    name: '迪兰 RX 7700 XT 战神 OC',
    subtitle: '12GB GDDR6 / 三风扇 / 主流2K游戏',
    price: 1999, originalPrice: 2699,
    tags: ['RX7700XT', '2K主流', 'AMD', '高性价比'], rating: 4.7, sales: 3200,
    image: '',
    specs: { '显存': '12GB GDDR6', '核心频率': '2755MHz OC', '接口': 'PCIe 4.0 x8', '功耗': '245W TDP', '供电接口': '2x 8pin', '尺寸': '290mm三槽' },
    description: '迪兰RX 7700 XT战神，2K游戏主流高性价比之选，12GB显存应对未来大作游戏无压力。',
    taobaoKeyword: '迪兰RX 7700 XT 战神', jdKeyword: '迪兰RX7700XT',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'gpu026', category: 'gpu', brand: 'AMD',
    name: '蓝宝石 RX 7600 XT 超白金 OC',
    subtitle: '16GB GDDR6 / 三风扇 / 1080P大显存神卡',
    price: 1699, originalPrice: 2299,
    tags: ['RX7600XT', '16G大显存', '1080P神卡', '超值'], rating: 4.7, sales: 4500,
    image: '',
    specs: { '显存': '16GB GDDR6', '核心频率': '2855MHz OC', '接口': 'PCIe 4.0 x8', '功耗': '190W TDP', '供电接口': '2x 8pin', '尺寸': '268mm双槽' },
    description: '蓝宝石RX 7600 XT超白金，同级唯一16GB大显存，1080P极致高帧、轻松驾驭2K，绝对超值。',
    taobaoKeyword: '蓝宝石RX 7600 XT 超白金', jdKeyword: '蓝宝石RX7600XT',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'gpu027', category: 'gpu', brand: 'AMD',
    name: '华硕 DUAL RX 7600 OC',
    subtitle: '8GB GDDR6 / 双风扇 / 1080P入门甜品卡',
    price: 1299, originalPrice: 1699,
    tags: ['RX7600', '1080P', 'AMD入门', '甜品卡'], rating: 4.6, sales: 5100,
    image: '',
    specs: { '显存': '8GB GDDR6', '核心频率': '2755MHz OC', '接口': 'PCIe 4.0 x8', '功耗': '165W TDP', '供电接口': '1x 8pin', '尺寸': '240mm双槽' },
    description: '华硕DUAL RX 7600，RDNA3架构甜品卡，1080P高画质游戏的高性价比之选，高频小核超强IPC。',
    taobaoKeyword: '华硕DUAL RX 7600 OC', jdKeyword: '华硕RX7600',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'gpu028', category: 'gpu', brand: 'AMD',
    name: '蓝宝石 RX 6800 XT 超白金 OC',
    subtitle: '16GB GDDR6 / 三风扇 / 4K游戏性价比捡漏',
    price: 2499, originalPrice: 5499,
    tags: ['RX6800XT', '4K游戏', '大幅降价', '捡漏'], rating: 4.6, sales: 1500,
    image: '',
    specs: { '显存': '16GB GDDR6', '核心频率': '2310MHz OC', '接口': 'PCIe 4.0 x16', '功耗': '300W TDP', '供电接口': '2x 8pin', '尺寸': '310mm三槽' },
    description: '蓝宝石RX 6800 XT超白金，16GB超大显存，大幅跳水后的4K游戏性价比捡漏之选，传统光栅性能出色。',
    taobaoKeyword: '蓝宝石RX 6800 XT 超白金', jdKeyword: '蓝宝石RX6800XT',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'gpu029', category: 'gpu', brand: 'AMD',
    name: '迪兰 RX 6650 XT 战将 OC',
    subtitle: '8GB GDDR6 / 三风扇 / 1080P超高帧',
    price: 899, originalPrice: 1999,
    tags: ['RX6650XT', '1080P高帧', '超值捡漏', 'AMD'], rating: 4.5, sales: 3800,
    image: '',
    specs: { '显存': '8GB GDDR6', '核心频率': '2635MHz OC', '接口': 'PCIe 4.0 x8', '功耗': '176W TDP', '供电接口': '1x 8pin', '尺寸': '248mm三槽' },
    description: '迪兰RX 6650 XT战将，大幅降价后成为1080P高帧的超值神卡，电竞游戏的极佳性价比选择。',
    taobaoKeyword: '迪兰RX 6650 XT 战将', jdKeyword: '迪兰RX6650XT',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'gpu030', category: 'gpu', brand: 'AMD',
    name: '华硕 DUAL RX 6500 XT OC',
    subtitle: '4GB GDDR6 / 双风扇 / 轻量入门独显',
    price: 599, originalPrice: 1099,
    tags: ['RX6500XT', '超低价', '入门独显', '轻薄机箱'], rating: 4.2, sales: 2200,
    image: '',
    specs: { '显存': '4GB GDDR6', '核心频率': '2685MHz OC', '接口': 'PCIe 4.0 x4', '功耗': '107W TDP', '供电接口': '1x 6pin', '尺寸': '200mm双槽' },
    description: '华硕DUAL RX 6500 XT，超低价格无需外接供电，办公电脑独显需求入门之选，支持AV1编码。',
    taobaoKeyword: '华硕DUAL RX 6500 XT OC', jdKeyword: '华硕RX6500XT',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== Intel Arc显卡 ==========
  {
    id: 'gpu031', category: 'gpu', brand: 'Intel',
    name: '蓝戟 Intel Arc B580 ELF OC',
    subtitle: '12GB GDDR6 / Battlemage架构 / 2K主流黑马',
    price: 1999, originalPrice: 2399,
    tags: ['ArcB580', '12G大显存', '2K黑马', 'Intel'], rating: 4.8, sales: 3600,
    image: '',
    specs: { '显存': '12GB GDDR6', '核心频率': '2850MHz OC', '接口': 'PCIe 4.0 x8', '功耗': '190W TDP', '供电接口': '1x 8pin', '尺寸': '260mm双槽' },
    description: '蓝戟Arc B580 ELF，基于Battlemage架构，12GB大显存，2K游戏性能对标RTX 4060，价格更低，XeSS超采样技术。',
    taobaoKeyword: '蓝戟Intel Arc B580 ELF', jdKeyword: '蓝戟ArcB580',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'gpu032', category: 'gpu', brand: 'Intel',
    name: '讯景 Intel Arc B570 Black Wolf OC',
    subtitle: '10GB GDDR6 / Battlemage / 1080P高性价比',
    price: 1499, originalPrice: 1799,
    tags: ['ArcB570', '10G显存', '1080P', '高性价比'], rating: 4.6, sales: 1800,
    image: '',
    specs: { '显存': '10GB GDDR6', '核心频率': '2700MHz OC', '接口': 'PCIe 4.0 x8', '功耗': '150W TDP', '供电接口': '1x 8pin', '尺寸': '242mm双槽' },
    description: '讯景Arc B570，Battlemage架构，10GB显存，1080P游戏极佳性价比，XeSS超采样+AV1硬件编解码。',
    taobaoKeyword: '讯景Intel Arc B570', jdKeyword: '讯景ArcB570',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'gpu033', category: 'gpu', brand: 'Intel',
    name: '蓝戟 Intel Arc A770 LE 16GB',
    subtitle: '16GB GDDR6 / 大显存 / 视频编创利器',
    price: 1699, originalPrice: 2999,
    tags: ['ArcA770', '16G大显存', '大幅降价', '视频编码'], rating: 4.5, sales: 950,
    image: '',
    specs: { '显存': '16GB GDDR6', '核心频率': '2400MHz', '接口': 'PCIe 4.0 x16', '功耗': '225W TDP', '供电接口': '2x 8pin', '尺寸': '300mm双槽' },
    description: '蓝戟Arc A770 LE，16GB超大显存，硬件AV1编解码能力突出，大幅降价后是视频创作和学习AI推理的超值之选。',
    taobaoKeyword: '蓝戟Intel Arc A770 16GB', jdKeyword: '蓝戟ArcA770',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== 内存 ==========
  {
    id: 'ram001', category: 'ram', brand: '芝奇',
    name: '芝奇 幻锋戟 DDR5-6000 32GB',
    subtitle: '16Gx2 / RGB灯条 / XMP3.0自动超频',
    price: 799, originalPrice: 999,
    tags: ['高频', 'RGB', 'DDR5'], rating: 4.9, sales: 4500,
    image: '',
    specs: { '容量': '32GB (16GBx2)', '频率': 'DDR5-6000MHz', '时序': 'CL30', '电压': '1.35V', '规格': 'DIMM', '散热': '铝制散热片+RGB' },
    description: '芝奇幻锋戟DDR5-6000，支持XMP3.0一键超频，RGB灯效炫酷，AM5和LGA1700双平台通用。',
    taobaoKeyword: '芝奇幻锋戟DDR5 6000 32G', jdKeyword: '芝奇幻锋戟DDR5 6000',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'ram002', category: 'ram', brand: '金士顿',
    name: '金士顿 FURY Beast DDR5-5600 32GB',
    subtitle: '16Gx2 / XMP3.0 / 无RGB低调高性能',
    price: 629, originalPrice: 799,
    tags: ['超值', 'DDR5', '无RGB'], rating: 4.8, sales: 6700,
    image: '',
    specs: { '容量': '32GB (16GBx2)', '频率': 'DDR5-5600MHz', '时序': 'CL36', '电压': '1.25V', '规格': 'DIMM', '散热': '铝制散热片' },
    description: '金士顿FURY Beast，不花哨但可靠，DDR5入门首选，价格实惠。',
    taobaoKeyword: '金士顿FURY Beast DDR5 5600', jdKeyword: '金士顿DDR5 5600',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'ram003', category: 'ram', brand: '海盗船',
    name: '海盗船 Dominator Titanium DDR5-6400 64GB',
    subtitle: '32Gx2 / 顶级旗舰 / 铝制散热片',
    price: 2199, originalPrice: 2799,
    tags: ['旗舰内存', '64G大容量', '极限超频'], rating: 4.9, sales: 890,
    image: '',
    specs: { '容量': '64GB (32GBx2)', '频率': 'DDR5-6400MHz', '时序': 'CL32', '电压': '1.4V', '规格': 'DIMM', '散热': '厚铝散热片' },
    description: '海盗船Dominator Titanium顶级DDR5，64G超大容量，专业创作/AI训练必备。',
    taobaoKeyword: '海盗船Dominator DDR5 6400 64G', jdKeyword: '海盗船DDR5 6400 64G',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'ram004', category: 'ram', brand: '威刚',
    name: '威刚 XPG LANCER RGB DDR5-6000 32GB',
    subtitle: '16Gx2 / 白色版可选 / 性价比RGB首选',
    price: 699, originalPrice: 899,
    tags: ['RGB', '白色版', '超值'], rating: 4.7, sales: 3800,
    image: '',
    specs: { '容量': '32GB (16GBx2)', '频率': 'DDR5-6000MHz', '时序': 'CL30', '电压': '1.35V', '规格': 'DIMM', '散热': 'RGB灯条散热片' },
    description: '威刚XPG LANCER RGB，有黑白两色可选，颜值在线，RGB效果出众。',
    taobaoKeyword: '威刚XPG LANCER DDR5 6000 RGB', jdKeyword: '威刚DDR5 6000 LANCER',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== 固态硬盘 ==========
  {
    id: 'ssd001', category: 'storage', brand: '三星',
    name: '三星 990 Pro NVMe M.2 2TB',
    subtitle: '7450MB/s读速 / PCIe 4.0 / 旗舰SSD',
    price: 1099, originalPrice: 1499,
    tags: ['速度最快', 'PCIe4.0', '旗舰SSD'], rating: 4.9, sales: 3900,
    image: '',
    specs: { '容量': '2TB', '接口': 'M.2 NVMe PCIe 4.0 x4', '顺序读速': '7450MB/s', '顺序写速': '6900MB/s', '尺寸': 'M.2 2280', 'TBW': '1200TBW' },
    description: '三星990 Pro，PCIe 4.0旗舰固态，读写速度接近极限，5年质保放心用。',
    taobaoKeyword: '三星990 Pro 2TB', jdKeyword: '三星SSD 990 Pro 2TB',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'ssd002', category: 'storage', brand: '西部数据',
    name: '西部数据 WD_BLACK SN850X 2TB',
    subtitle: '7300MB/s / PCIe 4.0 / PS5官方推荐',
    price: 999, originalPrice: 1399,
    tags: ['PS5推荐', '游戏专用', 'PCIe4.0'], rating: 4.8, sales: 5200,
    image: '',
    specs: { '容量': '2TB', '接口': 'M.2 NVMe PCIe 4.0 x4', '顺序读速': '7300MB/s', '顺序写速': '6600MB/s', '尺寸': 'M.2 2280', 'TBW': '1200TBW' },
    description: 'WD_BLACK SN850X，PS5官方推荐扩容SSD，游戏加载超快，体验媲美PS5内置SSD。',
    taobaoKeyword: '西部数据SN850X 2TB', jdKeyword: '西部数据SN850X 2TB',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'ssd003', category: 'storage', brand: '致钛',
    name: '致钛 PC005 Active PCIe 5.0 1TB',
    subtitle: '10000MB/s / PCIe 5.0 / 国产旗舰',
    price: 799, originalPrice: 1199,
    tags: ['PCIe5.0', '国产旗舰', '超高速'], rating: 4.8, sales: 2100,
    image: '',
    specs: { '容量': '1TB', '接口': 'M.2 NVMe PCIe 5.0 x4', '顺序读速': '10000MB/s', '顺序写速': '9500MB/s', '尺寸': 'M.2 2280（带散热马甲）' },
    description: '致钛PC005 Active，国产首款量产PCIe 5.0 SSD，读速突破万兆，值得信赖。',
    taobaoKeyword: '致钛PC005 PCIe5.0', jdKeyword: '致钛PC005 Active 1TB',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'ssd004', category: 'storage', brand: '希捷',
    name: '希捷 酷玩520 SSD 4TB',
    subtitle: '5000MB/s / PCIe 4.0 / 大容量首选',
    price: 1899, originalPrice: 2599,
    tags: ['大容量', '4TB超值', 'PCIe4.0'], rating: 4.7, sales: 1800,
    image: '',
    specs: { '容量': '4TB', '接口': 'M.2 NVMe PCIe 4.0 x4', '顺序读速': '5000MB/s', '顺序写速': '4800MB/s', '尺寸': 'M.2 2280', 'TBW': '2400TBW' },
    description: '希捷酷玩520 4TB，大容量低价格，游戏+存储全搞定，官方3年保修。',
    taobaoKeyword: '希捷酷玩520 4TB SSD', jdKeyword: '希捷SSD 4TB PCIe4.0',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== 硬盘扩充（storage005~storage015）==========
  {
    id: 'storage005', category: 'storage', brand: '三星',
    name: '三星 990 PRO NVMe M.2 SSD 2TB',
    subtitle: 'PCIe 4.0 / 读7450MB/s / 2TB旗舰固态',
    price: 1099, originalPrice: 1499,
    tags: ['PCIe4.0旗舰', '2TB', '读7450M/s', '三星990PRO'], rating: 4.9, sales: 3200,
    image: '',
    specs: { '接口': 'M.2 NVMe PCIe 4.0 x4', '容量': '2TB', '读速': '7450 MB/s', '写速': '6900 MB/s', '缓存': '2GB LPDDR4', 'TBW': '1200 TBW', '尺寸': 'M.2 2280' },
    description: '三星990 PRO，PCIe 4.0旗舰SSD，2TB超大容量，读速7450MB/s，创作/游戏全能，3年品质保障。',
    taobaoKeyword: '三星990 PRO 2TB M.2 SSD', jdKeyword: '三星990PRO 2TB',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'storage006', category: 'storage', brand: '西部数据',
    name: '西数 WD_BLACK SN850X NVMe 2TB',
    subtitle: 'PCIe 4.0 / 读7300MB/s / 游戏加速存储',
    price: 999, originalPrice: 1399,
    tags: ['游戏SSD', 'PS5兼容', 'PCIe4.0', '大容量'], rating: 4.9, sales: 4100,
    image: '',
    specs: { '接口': 'M.2 NVMe PCIe 4.0 x4', '容量': '2TB', '读速': '7300 MB/s', '写速': '6600 MB/s', 'TBW': '1200 TBW', '尺寸': 'M.2 2280', '特色': 'PS5官方认证' },
    description: '西数WD_BLACK SN850X，读速7300MB/s，PS5官方认证SSD，游戏加速直连存储，DirectStorage加持游戏体验飞升。',
    taobaoKeyword: '西数WD BLACK SN850X 2TB', jdKeyword: 'WD SN850X 2TB',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'storage007', category: 'storage', brand: '铠侠',
    name: '铠侠 EXCERIA PRO NVMe M.2 SSD 1TB',
    subtitle: 'PCIe 4.0 / 读7300MB/s / 原厂颗粒',
    price: 499, originalPrice: 699,
    tags: ['PCIe4.0', '原厂颗粒', '1TB', '铠侠东芝'], rating: 4.8, sales: 6800,
    image: '',
    specs: { '接口': 'M.2 NVMe PCIe 4.0 x4', '容量': '1TB', '读速': '7300 MB/s', '写速': '6400 MB/s', '颗粒': '铠侠自研TLC', 'TBW': '600 TBW', '尺寸': 'M.2 2280' },
    description: '铠侠EXCERIA PRO，日系原厂闪存颗粒，PCIe 4.0超高速，读速7300MB/s，1TB够用容量，品质可靠。',
    taobaoKeyword: '铠侠EXCERIA PRO NVMe 1TB PCIe4.0', jdKeyword: '铠侠SSD 1TB PCIe4.0',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'storage008', category: 'storage', brand: '致态',
    name: '致态（ZhiTai）TiPlus7100 NVMe 1TB',
    subtitle: 'PCIe 4.0 / 读7000MB/s / 国产性价比王',
    price: 399, originalPrice: 599,
    tags: ['国产SSD', '高性价比', 'PCIe4.0', '长江存储'], rating: 4.8, sales: 22000,
    image: '',
    specs: { '接口': 'M.2 NVMe PCIe 4.0 x4', '容量': '1TB', '读速': '7000 MB/s', '写速': '6000 MB/s', '颗粒': '长江存储X3-9070 TLC', 'TBW': '640 TBW', '尺寸': 'M.2 2280' },
    description: '致态TiPlus7100，国产SSD性价比标杆，长江存储自研颗粒，PCIe 4.0读速7000MB/s，品质与价格完美平衡。',
    taobaoKeyword: '致态TiPlus7100 NVMe 1TB', jdKeyword: '致态SSD 1TB PCIe4.0',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'storage009', category: 'storage', brand: '三星',
    name: '三星 870 EVO SATA SSD 2TB',
    subtitle: 'SATA / 读560MB/s / 老机升级首选',
    price: 799, originalPrice: 1099,
    tags: ['SATA固态', '2TB', '老机升级', '三星870'], rating: 4.9, sales: 12000,
    image: '',
    specs: { '接口': 'SATA III 2.5英寸', '容量': '2TB', '读速': '560 MB/s', '写速': '530 MB/s', '颗粒': '三星V-NAND 3-bit MLC', 'TBW': '1200 TBW', '质保': '5年' },
    description: '三星870 EVO SATA SSD，没有M.2接口的老主机/笔记本升级首选，5年质保，2TB大容量，三星品质保证。',
    taobaoKeyword: '三星870 EVO SATA 2TB SSD', jdKeyword: '三星870EVO 2TB',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'storage010', category: 'storage', brand: '希捷',
    name: '希捷 酷鱼 2TB HDD 机械硬盘',
    subtitle: '7200转 / 256MB缓存 / 大容量仓储盘',
    price: 279, originalPrice: 369,
    tags: ['机械硬盘', '大容量仓储', '7200转', '希捷'], rating: 4.6, sales: 38000,
    image: '',
    specs: { '接口': 'SATA 6Gb/s', '容量': '2TB', '转速': '7200 RPM', '缓存': '256MB', '尺寸': '3.5英寸', '噪音': '<3.0 Bels' },
    description: '希捷酷鱼2TB机械硬盘，7200转高速，256MB大缓存，仓储/备份首选，性价比极佳的大容量方案。',
    taobaoKeyword: '希捷酷鱼 2TB 机械硬盘 7200转', jdKeyword: '希捷2TB机械硬盘',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'storage011', category: 'storage', brand: '西部数据',
    name: '西数 WD 蓝盘 4TB HDD',
    subtitle: '5400转 / 64MB缓存 / 冷备份低功耗',
    price: 499, originalPrice: 699,
    tags: ['4TB大容量', '低功耗', '静音备份', '西数蓝盘'], rating: 4.6, sales: 21000,
    image: '',
    specs: { '接口': 'SATA 6Gb/s', '容量': '4TB', '转速': '5400 RPM', '缓存': '64MB', '尺寸': '3.5英寸', '功耗': '待机仅0.4W' },
    description: '西数WD蓝盘4TB，低功耗低噪音，长期冷备份首选，NAS/桌面电脑资料库的理想伴侣。',
    taobaoKeyword: '西数蓝盘 4TB HDD 机械硬盘', jdKeyword: '西数4TB蓝盘',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'storage012', category: 'storage', brand: '三星',
    name: '三星 990 EVO NVMe M.2 SSD 2TB',
    subtitle: 'PCIe 4.0/5.0混合 / 读5000MB/s / 超值旗舰',
    price: 699, originalPrice: 999,
    tags: ['990EVO', 'PCIe5.0', '高性价比', '2TB'], rating: 4.8, sales: 8900,
    image: '',
    specs: { '接口': 'M.2 NVMe PCIe 4.0/5.0 x2', '容量': '2TB', '读速': '5000 MB/s', '写速': '4200 MB/s', 'TBW': '1200 TBW', '尺寸': 'M.2 2280' },
    description: '三星990 EVO，首款混合PCIe 4.0 x4/5.0 x2双协议，读速5000MB/s，2TB大容量，性价比旗舰之选。',
    taobaoKeyword: '三星990 EVO 2TB M.2 SSD', jdKeyword: '三星990EVO 2TB',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== 主板 ==========
  {
    id: 'mb001', category: 'motherboard', brand: '华硕',
    name: '华硕 ROG CROSSHAIR X670E EXTREME',
    subtitle: 'AM5 / X670E / DDR5 / PCIe 5.0 旗舰',
    price: 4999, originalPrice: 6499,
    tags: ['旗舰主板', 'X670E', 'AM5'], rating: 4.9, sales: 380,
    image: '',
    specs: { '芯片组': 'AMD X670E', '接口': 'AM5', '内存': 'DDR5 最高 6400MHz', 'PCIe': 'PCIe 5.0 x16', '形态': 'E-ATX', 'USB': 'USB 3.2 Gen2x2 / Thunderbolt 4' },
    description: '华硕ROG CROSSHAIR X670E至尊版，AM5平台旗舰，超频极限，支持全部AMD最新特性。',
    taobaoKeyword: '华硕ROG X670E CROSSHAIR', jdKeyword: '华硕ROG CROSSHAIR X670E',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'mb002', category: 'motherboard', brand: '微星',
    name: '微星 MAG Z790 TOMAHAWK WIFI',
    subtitle: 'LGA1700 / Z790 / DDR5 / 2.5G网卡',
    price: 1899, originalPrice: 2499,
    tags: ['中高端', '13代/14代', 'WiFi6E'], rating: 4.8, sales: 2800,
    image: '',
    specs: { '芯片组': 'Intel Z790', '接口': 'LGA 1700', '内存': 'DDR5 最高 7600MHz', 'PCIe': 'PCIe 5.0 x16', '形态': 'ATX', '网络': '2.5G有线 + WiFi 6E' },
    description: '微星MAG Z790战斧WIFI，Intel 13/14代处理器最佳搭档，性价比极高。',
    taobaoKeyword: '微星Z790 TOMAHAWK WIFI DDR5', jdKeyword: '微星MAG Z790 TOMAHAWK',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'mb003', category: 'motherboard', brand: '技嘉',
    name: '技嘉 B650 AORUS ELITE AX',
    subtitle: 'AM5 / B650 / DDR5 / WiFi6E 入门好板',
    price: 1299, originalPrice: 1699,
    tags: ['AM5性价比', 'B650', 'WiFi6E'], rating: 4.7, sales: 4500,
    image: '',
    specs: { '芯片组': 'AMD B650', '接口': 'AM5', '内存': 'DDR5 最高 6600MHz', 'PCIe': 'PCIe 4.0/5.0', '形态': 'ATX', '网络': '2.5G + WiFi 6E' },
    description: '技嘉B650 AORUS ELITE，AM5平台入门首选，支持R5/R7/R9全系锐龙，超值之选。',
    taobaoKeyword: '技嘉B650 AORUS ELITE AX', jdKeyword: '技嘉B650 AORUS ELITE',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== 电源 ==========
  {
    id: 'psu001', category: 'psu', brand: '海韵',
    name: '海韵 VERTEX GX-1200 白金全模组',
    subtitle: '1200W / 80PLUS白金 / 10年质保',
    price: 1299, originalPrice: 1699,
    tags: ['白金牌', '1200W', '10年质保'], rating: 4.9, sales: 2100,
    image: '',
    specs: { '功率': '1200W', '认证': '80PLUS 白金', '模组': '全模组', '质保': '10年', 'ATX版本': 'ATX 3.0', '16pin接口': '原生PCIe 5.0' },
    description: '海韵VERTEX GX-1200，白金级效率，原生ATX 3.0接口，10年质保，旗舰显卡首选电源。',
    taobaoKeyword: '海韵VERTEX GX-1200', jdKeyword: '海韵VERTEX 1200W',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'psu002', category: 'psu', brand: '鑫谷',
    name: '鑫谷 昆仑 KL-850W 金牌全模组',
    subtitle: '850W / 80PLUS金牌 / 5年质保 高性价比',
    price: 499, originalPrice: 699,
    tags: ['金牌', '高性价比', '5年质保'], rating: 4.8, sales: 8900,
    image: '',
    specs: { '功率': '850W', '认证': '80PLUS 金牌', '模组': '全模组', '质保': '5年', '风扇': '135mm静音风扇', '保护': '过压/欠压/过流保护' },
    description: '鑫谷昆仑850W，国产电源标杆，金牌效率，价格亲民，中高端平台首选。',
    taobaoKeyword: '鑫谷昆仑KL 850W 金牌', jdKeyword: '鑫谷昆仑850W金牌',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'psu003', category: 'psu', brand: '海盗船',
    name: '海盗船 HX1500i 白金全模组',
    subtitle: '1500W / 旗舰双路 / 数字电源',
    price: 2399, originalPrice: 3199,
    tags: ['超旗舰', '1500W', '数字电源'], rating: 5.0, sales: 290,
    image: '',
    specs: { '功率': '1500W', '认证': '80PLUS 白金', '模组': '全模组', '质保': '10年', '特性': '数字电源+iCUE监控', 'ATX版本': 'ATX 3.0' },
    description: '海盗船HX1500i，终极双卡SLI/多路工作站电源，iCUE实时功耗监控。',
    taobaoKeyword: '海盗船HX1500i 白金', jdKeyword: '海盗船HX1500i',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== 散热器 ==========
  {
    id: 'cool001', category: 'cooling', brand: '猫头鹰',
    name: '猫头鹰 NH-D15 G2 旗舰双塔散热',
    subtitle: '双塔双风扇 / 超静音 / 无RGB',
    price: 899, originalPrice: 1099,
    tags: ['散热之王', '超静音', '旗舰塔散'], rating: 5.0, sales: 2300,
    image: '',
    specs: { '高度': '168mm', '风扇': '两个 NF-A15 140mm', '最大TDP': '300W以上', '兼容': 'LGA1700/AM5全支持', 'RGB': '无' },
    description: '猫头鹰NH-D15 G2，风冷散热器天花板，压制i9/R9无压力，静音达到惊人水平。',
    taobaoKeyword: '猫头鹰NH-D15 G2', jdKeyword: '猫头鹰NH-D15 G2',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'cool002', category: 'cooling', brand: '乔思伯',
    name: '乔思伯 TG360 一体式水冷',
    subtitle: '360mm水冷排 / ARGB冷头 / 高颜值',
    price: 399, originalPrice: 599,
    tags: ['360水冷', 'ARGB', '高颜值'], rating: 4.7, sales: 6700,
    image: '',
    specs: { '冷排': '360mm', '冷头': 'ARGB可寻址', '兼容': 'LGA1700/AM5全支持', '水泵转速': '2200RPM', '风扇': '3x120mm ARGB' },
    description: '乔思伯TG360，国产水冷性价比标杆，ARGB灯效绚丽，散热效果媲美同价位进口产品。',
    taobaoKeyword: '乔思伯TG360 水冷 ARGB', jdKeyword: '乔思伯TG360 360水冷',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'cool003', category: 'cooling', brand: '海盗船',
    name: '海盗船 iCUE H170i ELITE LCD 420mm水冷',
    subtitle: '420mm水冷 / LCD屏幕冷头 / iCUE全套联动',
    price: 1999, originalPrice: 2699,
    tags: ['420水冷', 'LCD冷头', '旗舰水冷'], rating: 4.9, sales: 780,
    image: '',
    specs: { '冷排': '420mm', '冷头': '2.1英寸LCD彩色屏', '兼容': 'LGA1700/AM5全支持', 'RGB': 'iCUE ARGB联动', '风扇': '3x140mm QL RGB' },
    description: '海盗船iCUE H170i ELITE LCD，420mm冷排+LCD冷头，实时显示温度/频率，旗舰颜值选择。',
    taobaoKeyword: '海盗船H170i LCD 420mm', jdKeyword: '海盗船H170i ELITE LCD',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== 机箱 ==========
  {
    id: 'case001', category: 'case', brand: '联力',
    name: '联力 PC-O11D EVO XL 全塔机箱',
    subtitle: '双腔设计 / 支持360水冷 / 电竞颜值',
    price: 999, originalPrice: 1299,
    tags: ['经典', '双腔', '大板全兼容'], rating: 4.9, sales: 3200,
    image: '',
    specs: { '规格': '全塔', '主板': 'E-ATX/ATX/M-ATX', '水冷': '最大480mm水冷排', '硬盘位': '6x3.5" + 4x2.5"', '风扇': '最多10个', '尺寸': '285x580x460mm' },
    description: '联力O11D EVO XL，双腔走线经典设计，装机展示绝佳，支持超大主板和旗舰水冷。',
    taobaoKeyword: '联力O11D EVO XL 机箱', jdKeyword: '联力PC-O11D EVO XL',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'case002', category: 'case', brand: '乔思伯',
    name: '乔思伯 D31 MESH ARGB 中塔机箱',
    subtitle: '双面网孔 / ARGB风扇预装 / 高性价比',
    price: 299, originalPrice: 399,
    tags: ['网孔散热', 'ARGB预装', '高性价比'], rating: 4.7, sales: 9800,
    image: '',
    specs: { '规格': '中塔', '主板': 'ATX/M-ATX', '水冷': '最大360mm', '硬盘位': '2x3.5" + 4x2.5"', '预装风扇': '4个ARGB风扇', '前板': '双面网孔' },
    description: '乔思伯D31，超高性价比，预装4个ARGB风扇，双面网孔设计，国产机箱首选。',
    taobaoKeyword: '乔思伯D31 MESH ARGB', jdKeyword: '乔思伯D31 ARGB网孔',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== 显示器 ==========
  {
    id: 'mon001', category: 'monitor', brand: '三星',
    name: '三星 Odyssey G9 OLED 49英寸',
    subtitle: '240Hz / 0.03ms / 5120x1440 / 双屏体验',
    price: 9999, originalPrice: 13999,
    tags: ['超宽屏', 'OLED', '240Hz'], rating: 4.9, sales: 560,
    image: '',
    specs: { '尺寸': '49英寸', '分辨率': '5120x1440 (DQHD)', '面板': 'QD-OLED', '刷新率': '240Hz', '响应时间': '0.03ms GtG', '色域': 'DCI-P3 99%' },
    description: '三星Odyssey G9 OLED，超宽曲面，顶级QD-OLED面板，240Hz超高刷新，游戏+影音全能。',
    taobaoKeyword: '三星Odyssey G9 OLED 49英寸', jdKeyword: '三星G9 OLED',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'mon002', category: 'monitor', brand: '华硕',
    name: '华硕 ROG Swift PG32UQX 32英寸',
    subtitle: '4K 144Hz / Mini-LED / HDR1400 / 旗舰电竞',
    price: 12999, originalPrice: 16999,
    tags: ['4K旗舰', 'Mini-LED', 'HDR1400'], rating: 4.9, sales: 320,
    image: '',
    specs: { '尺寸': '32英寸', '分辨率': '3840x2160 (4K UHD)', '面板': 'Mini-LED IPS', '刷新率': '144Hz', '响应时间': '1ms', '亮度': '1400nits峰值HDR' },
    description: '华硕ROG Swift PG32UQX，32英寸4K+Mini-LED，HDR1400认证，专业游戏显示器天花板。',
    taobaoKeyword: '华硕ROG PG32UQX 4K Mini-LED', jdKeyword: '华硕ROG Swift PG32UQX',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'mon003', category: 'monitor', brand: 'LG',
    name: 'LG 27GP950-B UHD NanoIPS 27英寸',
    subtitle: '4K 160Hz / HDMI 2.1 / G-Sync兼容',
    price: 3299, originalPrice: 4599,
    tags: ['4K 160Hz', 'HDMI2.1', 'G-Sync'], rating: 4.8, sales: 2400,
    image: '',
    specs: { '尺寸': '27英寸', '分辨率': '3840x2160 (4K UHD)', '面板': 'Nano IPS', '刷新率': '160Hz', '响应时间': '1ms GtG', '接口': 'HDMI 2.1 x2 + DP 1.4' },
    description: 'LG 27GP950-B，27英寸4K 160Hz NanoIPS，HDMI 2.1支持PS5/XSX最高规格输入，性价比极佳。',
    taobaoKeyword: 'LG 27GP950-B 4K 160Hz', jdKeyword: 'LG显示器27GP950',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== 显示器扩充（mon004~mon015）==========
  {
    id: 'mon004', category: 'monitor', brand: '三星',
    name: '三星 Odyssey G7 27英寸 240Hz',
    subtitle: '2K QHD / 240Hz / 1ms / 1000R曲面',
    price: 3999, originalPrice: 5999,
    tags: ['240Hz电竞', '2K曲面', '1ms响应', '旗舰'], rating: 4.9, sales: 2800,
    image: '',
    specs: { '尺寸': '27英寸', '分辨率': '2560x1440 QHD', '刷新率': '240Hz', '响应时间': '1ms(GtG)', '面板': 'VA 1000R曲面', '接口': 'HDMI 2.0 x1 / DP 1.4 x1 / USB 3.0 Hub', '特色': 'G-SYNC Compatible / FreeSync Premium Pro' },
    description: '三星Odyssey G7，2K 240Hz 1000R超深曲面电竞显示器，极度沉浸感，VA面板色彩出众，顶级电竞配置。',
    taobaoKeyword: '三星Odyssey G7 27 2K 240Hz曲面', jdKeyword: '三星G7 27寸240Hz',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'mon005', category: 'monitor', brand: 'LG',
    name: 'LG UltraGear 27GP850-B 27英寸 165Hz',
    subtitle: '2K QHD / 165Hz / IPS / 1ms GTG',
    price: 1899, originalPrice: 2699,
    tags: ['2K IPS', '165Hz', '电竞', 'LG高性价比'], rating: 4.8, sales: 5200,
    image: '',
    specs: { '尺寸': '27英寸', '分辨率': '2560x1440 QHD', '刷新率': '165Hz', '响应时间': '1ms GTG', '面板': 'IPS Nano Color', '接口': 'HDMI 2.0 x2 / DP 1.4 x1 / USB 3.0 Hub', '特色': 'G-SYNC Compatible' },
    description: 'LG UltraGear 27GP850，2K 165Hz IPS电竞显示器，Nano Color色域增强，广视角+高响应速度，2K电竞标配。',
    taobaoKeyword: 'LG UltraGear 27GP850 2K 165Hz IPS', jdKeyword: 'LG 27GP850 2K电竞',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'mon006', category: 'monitor', brand: '华硕',
    name: '华硕 ROG SWIFT PG27AQN 27英寸 360Hz',
    subtitle: '2K QHD / 360Hz / 1ms / 顶级电竞',
    price: 6999, originalPrice: 9999,
    tags: ['360Hz旗舰', '2K顶级', 'ROG', '职业电竞'], rating: 4.9, sales: 680,
    image: '',
    specs: { '尺寸': '27英寸', '分辨率': '2560x1440 QHD', '刷新率': '360Hz', '响应时间': '1ms GTG', '面板': 'Fast IPS', '接口': 'HDMI 2.1 x1 / DP 1.4 x2', '特色': 'G-SYNC Ultimate / DisplayHDR 600' },
    description: '华硕ROG SWIFT 360Hz，2K分辨率下360Hz超高刷新，职业电竞选手御用，G-SYNC Ultimate终极游戏体验。',
    taobaoKeyword: '华硕ROG SWIFT PG27AQN 2K 360Hz', jdKeyword: 'ROG PG27AQN 360Hz',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'mon007', category: 'monitor', brand: '戴尔',
    name: '戴尔 U2722D 27英寸 4K IPS',
    subtitle: '4K UHD / IPS防眩光 / USB-C 90W充电',
    price: 2999, originalPrice: 3999,
    tags: ['4K办公', 'USB-C充电', 'IPS色准', '专业设计'], rating: 4.9, sales: 3800,
    image: '',
    specs: { '尺寸': '27英寸', '分辨率': '3840x2160 4K UHD', '刷新率': '60Hz', '响应时间': '5ms GTG', '面板': 'IPS 防眩光', '接口': 'USB-C 90W x1 / HDMI 2.0 x1 / DP 1.4 x1 / USB Hub', '色彩': 'sRGB 99% / DCI-P3 95%' },
    description: '戴尔U2722D，4K UHD IPS专业显示器，USB-C 90W笔记本充电+视频传输一线连，sRGB 99%精准色彩，设计师首选。',
    taobaoKeyword: '戴尔U2722D 27 4K IPS USB-C', jdKeyword: '戴尔U2722D 4K',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'mon008', category: 'monitor', brand: 'LG',
    name: 'LG 32UN880-B 32英寸 4K ErgoStand',
    subtitle: '4K UHD / USB-C / 人体工学支臂',
    price: 3499, originalPrice: 4999,
    tags: ['4K显示器', '人体工学', 'USB-C', 'LG32寸'], rating: 4.8, sales: 2100,
    image: '',
    specs: { '尺寸': '32英寸', '分辨率': '3840x2160 4K UHD', '刷新率': '60Hz', '面板': 'IPS HDR400', '接口': 'USB-C 96W / HDMI 2.0 x2 / DP 1.4', '色彩': 'sRGB 99%', '支架': '人体工学可折叠支臂' },
    description: 'LG 32UN880-B，32英寸4K+人体工学支臂，USB-C 96W一线连笔记本，可折叠摆放节省桌面空间。',
    taobaoKeyword: 'LG 32UN880 32寸 4K USB-C ErgoStand', jdKeyword: 'LG 32UN880 4K',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'mon009', category: 'monitor', brand: '小米',
    name: '小米 G27i 27英寸 180Hz IPS',
    subtitle: '1080P FHD / 180Hz / IPS / 百元电竞',
    price: 699, originalPrice: 999,
    tags: ['1080P电竞', '180Hz', '入门首选', '高性价比'], rating: 4.7, sales: 25000,
    image: '',
    specs: { '尺寸': '27英寸', '分辨率': '1920x1080 FHD', '刷新率': '180Hz', '响应时间': '1ms GTG', '面板': 'IPS', '接口': 'HDMI 1.4 x1 / DP 1.2 x1', '特色': 'AMD FreeSync Premium' },
    description: '小米G27i，27英寸1080P 180Hz IPS，入门电竞首选，高刷体验媲美高端，适合预算有限的玩家。',
    taobaoKeyword: '小米G27i 27英寸180Hz IPS显示器', jdKeyword: '小米G27i 180Hz',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'mon010', category: 'monitor', brand: '三星',
    name: '三星 ViewFinity S90PC 27英寸 5K',
    subtitle: '5K 5120x2880 / IPS / Mac专业外显',
    price: 5999, originalPrice: 7999,
    tags: ['5K超高清', 'Mac专属', 'USB-C雷电', '专业设计'], rating: 4.9, sales: 680,
    image: '',
    specs: { '尺寸': '27英寸', '分辨率': '5120x2880 5K', '刷新率': '60Hz', '面板': 'IPS HDR600', '接口': 'Thunderbolt 4 / HDMI 2.1 / USB 3.2 Hub', '色彩': 'DCI-P3 99%' },
    description: '三星ViewFinity S90PC 5K，5K超高清IPS，专为Mac用户设计，Thunderbolt 4雷电接口，DCI-P3 99%专业色域。',
    taobaoKeyword: '三星S90PC 5K IPS Thunderbolt4 外显', jdKeyword: '三星5K显示器 S90PC',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'mon011', category: 'monitor', brand: '华硕',
    name: '华硕 ProArt PA279CV 27英寸 4K',
    subtitle: '4K UHD / IPS / USB-C 65W / 色彩校准',
    price: 2299, originalPrice: 2999,
    tags: ['4K设计师', 'USB-C65W', '色彩校准', '高性价比'], rating: 4.9, sales: 4200,
    image: '',
    specs: { '尺寸': '27英寸', '分辨率': '3840x2160 4K UHD', '刷新率': '60Hz', '面板': 'IPS HDR', '接口': 'USB-C 65W / HDMI 2.0 / DP 1.2', '色彩': 'sRGB 100% / DCI-P3 95% / 出厂Delta E<2校准' },
    description: '华硕ProArt PA279CV，出厂Delta E<2色彩校准，USB-C 65W笔记本供电，sRGB 100%，摄影/设计师性价比首选。',
    taobaoKeyword: '华硕ProArt PA279CV 4K IPS USB-C', jdKeyword: '华硕PA279CV 4K',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== 键盘 ==========
  {
    id: 'kb001', category: 'keyboard', brand: '雷蛇',
    name: '雷蛇 猎魂光蛛 V3 Pro 无线三模',
    subtitle: '75% / 光学轴 / 无线2.4G / 超轻薄',
    price: 1299, originalPrice: 1699,
    tags: ['无线', '光学轴', '三模连接'], rating: 4.8, sales: 3800,
    image: '',
    specs: { '布局': '75%紧凑', '轴体': '雷蛇光学线性轴', '连接': '无线2.4G + 蓝牙 + USB', '电池': '40小时续航', '背光': 'RGB每键独立' },
    description: '雷蛇猎魂光蛛V3 Pro，超轻薄无线三模键盘，光学轴触感爽快，便携商务电竞两用。',
    taobaoKeyword: '雷蛇猎魂光蛛V3 Pro 三模', jdKeyword: '雷蛇猎魂光蛛V3 Pro',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'kb002', category: 'keyboard', brand: '罗技',
    name: '罗技 G Pro X TKL 有线电竞键盘',
    subtitle: 'TKL / 可换轴 / 职业选手御用',
    price: 799, originalPrice: 999,
    tags: ['可换轴', 'TKL紧凑', '职业选手御用'], rating: 4.9, sales: 5600,
    image: '',
    specs: { '布局': '87键TKL', '轴体': 'GX红轴/茶轴/蓝轴可选', '连接': 'USB有线', '背光': 'RGB每键独立', '特色': 'PRO玩家评分>80%' },
    description: '罗技G Pro X TKL，80%以上职业玩家在用的键盘，轴体可自行更换，赛场硬件标配。',
    taobaoKeyword: '罗技G Pro X TKL 键盘', jdKeyword: '罗技GPro X TKL',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'kb003', category: 'keyboard', brand: '杜伽',
    name: '杜伽 TAURUS K320W 无线三模',
    subtitle: '87键 / 热插拔轴 / 铝合金上盖',
    price: 399, originalPrice: 599,
    tags: ['热插拔', '铝合金', '三模无线'], rating: 4.8, sales: 12000,
    image: '',
    specs: { '布局': '87键TKL', '轴体': '线性/段落/点击多选', '连接': '三模（2.4G+蓝牙+USB）', '上盖': '铝合金阳极氧化', '背光': 'RGB背光' },
    description: '杜伽K320W，国产机械键盘中的颜值与手感双重标杆，热插拔换轴超方便。',
    taobaoKeyword: '杜伽K320W 三模热插拔', jdKeyword: '杜伽TAURUS K320W',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'kb004', category: 'keyboard', brand: '海盗船',
    name: '海盗船 K70 RGB PRO MX Speed',
    subtitle: '全尺寸 / MX Speed银轴 / 竞速利器',
    price: 899, originalPrice: 1299,
    tags: ['银轴极速', '全尺寸', '旗舰'], rating: 4.7, sales: 2900,
    image: '',
    specs: { '布局': '104键全尺寸', '轴体': 'Cherry MX Speed Silver', '连接': 'USB有线双接口', '背光': 'RGB每键独立', '特色': '磁吸腕托' },
    description: '海盗船K70 RGB PRO，Cherry MX Speed极速银轴，每键独立RGB，专为高速游戏设计。',
    taobaoKeyword: '海盗船K70 RGB PRO Speed', jdKeyword: '海盗船K70 PRO MX Speed',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== 键盘扩充（kb005~kb012）==========
  {
    id: 'kb005', category: 'keyboard', brand: '黑爵',
    name: '黑爵 AK35i Pro 机械键盘 有线',
    subtitle: '87键TKL / 青/茶/红轴可选 / 电竞背光',
    price: 129, originalPrice: 199,
    tags: ['TKL机械', '性价比', '背光', '多轴可选'], rating: 4.7, sales: 55000,
    image: '',
    specs: { '键位': '87键 TKL无数字区', '轴体': '青轴/茶轴/红轴可选', '连接': 'USB有线', '背光': 'RGB单键背光', '键帽': 'PBT二色注塑', '系统': 'Win/Mac兼容' },
    description: '黑爵AK35i Pro，87键TKL机械键盘，多轴可选，PBT键帽耐磨，入门机械键盘性价比之选。',
    taobaoKeyword: '黑爵AK35i Pro 机械键盘 TKL', jdKeyword: '黑爵机械键盘 TKL',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'kb006', category: 'keyboard', brand: '罗技',
    name: '罗技 MX Keys S 无线键盘',
    subtitle: '全尺寸 / 多设备切换 / 背光 / 办公精品',
    price: 599, originalPrice: 799,
    tags: ['办公精品', '无线', '多设备切换', 'Mac/Win'], rating: 4.9, sales: 28000,
    image: '',
    specs: { '键位': '全尺寸104键', '连接': 'Logi Bolt无线 + 蓝牙5.1', '充电': 'USB-C', '背光': '自适应背光', '多设备': '最多3台设备切换', '电池': '10天(开背光)/5个月(关背光)' },
    description: '罗技MX Keys S，办公键盘旗舰，球形键帽减少指尖疲劳，3台设备一键切换，Mac/Windows双系统布局可选。',
    taobaoKeyword: '罗技MX Keys S 无线键盘', jdKeyword: '罗技MX Keys S',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'kb007', category: 'keyboard', brand: '雷蛇',
    name: '雷蛇 黑寡妇蜘蛛V4 Pro 无线机械',
    subtitle: '全尺寸 / 绿轴 / 无线2.4G+蓝牙 / 旗舰',
    price: 1099, originalPrice: 1499,
    tags: ['无线机械旗舰', '绿轴', '雷蛇', '双模连接'], rating: 4.8, sales: 8900,
    image: '',
    specs: { '键位': '全尺寸104键', '轴体': '雷蛇绿轴/黄轴', '连接': '2.4G无线 + 蓝牙5.0 + USB有线三模', '背光': 'Razer Chroma RGB', '电池': '200小时(关灯)', '充电': 'USB-C' },
    description: '雷蛇黑寡妇蜘蛛V4 Pro，无线机械键盘旗舰，200小时超长续航，三模连接，Chroma RGB千灯璀璨。',
    taobaoKeyword: '雷蛇黑寡妇V4 Pro 无线机械键盘', jdKeyword: '雷蛇黑寡妇V4 Pro',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'kb008', category: 'keyboard', brand: '客制化',
    name: '腹灵 MK870 客制化套件',
    subtitle: '87键 / 热插拔 / 铝合金外壳 / Gasket结构',
    price: 399, originalPrice: 599,
    tags: ['客制化套件', '热插拔', 'Gasket', '铝合金'], rating: 4.8, sales: 16000,
    image: '',
    specs: { '键位': '87键 TKL', '轴体': '热插拔（自备轴）', '外壳': '铝合金多色可选', '结构': 'Gasket减震', '背光': 'RGB全键背光', '连接': 'USB-C有线' },
    description: '腹灵MK870，入门客制化套件性价比标杆，Gasket结构减震手感出众，铝合金外壳质感满满，热插拔自由换轴。',
    taobaoKeyword: '腹灵MK870 客制化 热插拔 Gasket', jdKeyword: '腹灵MK870客制化套件',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== 鼠标 ==========
  {
    id: 'ms001', category: 'mouse', brand: '雷蛇',
    name: '雷蛇 死亡蝰蛇 V3 HyperSpeed 无线',
    subtitle: '59g超轻 / 25K传感器 / 无线8000Hz',
    price: 599, originalPrice: 799,
    tags: ['超轻量', '无线高频', '赛场级'], rating: 4.9, sales: 8900,
    image: '',
    specs: { '重量': '59g', '传感器': 'Focus Pro 25K', '回报率': '8000Hz', '连接': '2.4G无线HyperSpeed', '按键': '左右对称', '续航': '90小时' },
    description: '雷蛇死亡蝰蛇V3 HyperSpeed，59g极致轻量，8000Hz超高回报率，竞技游戏顶级鼠标。',
    taobaoKeyword: '雷蛇死亡蝰蛇V3 HyperSpeed', jdKeyword: '雷蛇死亡蝰蛇V3 HyperSpeed',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'ms002', category: 'mouse', brand: '罗技',
    name: '罗技 G Pro X Superlight 2',
    subtitle: '60g / Hero 25K / 无线 / 职业选手首选',
    price: 799, originalPrice: 999,
    tags: ['超轻量', '职业选手', '无线旗舰'], rating: 5.0, sales: 11000,
    image: '',
    specs: { '重量': '60g', '传感器': 'HERO 25K', '回报率': '2000Hz', '连接': 'LIGHTSPEED无线', '按键': '左右对称6键', '续航': '95小时' },
    description: '罗技G Pro X Superlight 2，全球职业选手使用率第一，60g轻量+Hero 25K传感器完美组合。',
    taobaoKeyword: '罗技G Pro X Superlight 2', jdKeyword: '罗技GPro X Superlight 2',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'ms003', category: 'mouse', brand: '海盗船',
    name: '海盗船 SCIMITAR ELITE 无线游戏鼠标',
    subtitle: '17键 / MMO专用 / 可调节侧键',
    price: 499, originalPrice: 699,
    tags: ['17键MMO', '侧键可调', '无线'], rating: 4.7, sales: 2100,
    image: '',
    specs: { '重量': '120g', '传感器': 'PixArt 3395 26K', '回报率': '2000Hz', '连接': 'SLIPSTREAM 2.4G', '按键': '17个可编程', '续航': '100小时' },
    description: '海盗船SCIMITAR ELITE，MMO/MOBA游戏神器，17个可编程按键，侧键行列可调整。',
    taobaoKeyword: '海盗船SCIMITAR ELITE 无线', jdKeyword: '海盗船SCIMITAR ELITE',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'ms004', category: 'mouse', brand: '赛睿',
    name: '赛睿 Aerox 9 Wireless',
    subtitle: '89g / MMO / 蜂窝镂空 / 无线',
    price: 699, originalPrice: 899,
    tags: ['镂空轻量', 'MMO', '12侧键'], rating: 4.8, sales: 3300,
    image: '',
    specs: { '重量': '89g', '传感器': 'TrueMove Air 18K', '回报率': '1000Hz', '连接': '2.4G无线', '按键': '18个可编程', '特色': '蜂窝镂空防尘' },
    description: '赛睿Aerox 9无线，蜂窝镂空轻量设计，12个侧键布局，MMO/MOBA玩家完美选择。',
    taobaoKeyword: '赛睿Aerox 9 Wireless MMO', jdKeyword: '赛睿Aerox 9 Wireless',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== 鼠标扩充（ms005~ms012）==========
  {
    id: 'ms005', category: 'mouse', brand: '罗技',
    name: '罗技 G Pro X Superlight 2 无线鼠标',
    subtitle: '60g超轻 / 32K DPI / 无线旗舰 / 职业御用',
    price: 899, originalPrice: 1199,
    tags: ['超轻无线旗舰', '60g', '职业电竞', 'HERO25K'], rating: 5.0, sales: 9800,
    image: '',
    specs: { '重量': '60g', 'DPI': '100-32000', '传感器': 'HERO 25K', '连接': 'LIGHTSPEED无线', '电池': '95小时', '按键': '5键', '点击寿命': '9000万次' },
    description: '罗技G Pro X Superlight 2，60g超轻量电竞旗舰，HERO 25K顶级传感器，职业选手使用率最高的鼠标。',
    taobaoKeyword: '罗技G Pro X Superlight 2 无线鼠标', jdKeyword: '罗技GPX Superlight2',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'ms006', category: 'mouse', brand: '雷蛇',
    name: '雷蛇 DeathAdder V3 HyperSpeed 无线',
    subtitle: '59g轻量 / Focus Pro 30K / 无线', 
    price: 499, originalPrice: 699,
    tags: ['轻量无线', '人体工学', '30K传感器', '雷蛇'], rating: 4.8, sales: 12000,
    image: '',
    specs: { '重量': '59g', 'DPI': '100-30000', '传感器': 'Focus Pro 30K', '连接': '2.4G无线 + 蓝牙', '电池': '300小时(关灯)', '按键': '6键' },
    description: '雷蛇DeathAdder V3 HyperSpeed，59g轻量人体工学设计，Focus Pro 30K顶级传感器，双模无线，雷蛇大手鼠代表作。',
    taobaoKeyword: '雷蛇DeathAdder V3 HyperSpeed无线', jdKeyword: '雷蛇DA V3 HyperSpeed',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'ms007', category: 'mouse', brand: '赛睿',
    name: '赛睿 Aerox 9 Wireless 无线鼠标',
    subtitle: '多键MMO / 89g蜂巢 / 双无线 / 9个可编程键',
    price: 699, originalPrice: 999,
    tags: ['MMO多键', '蜂巢轻量', '9键可编程', '双无线'], rating: 4.7, sales: 4500,
    image: '',
    specs: { '重量': '89g', 'DPI': '100-18000', '传感器': 'TrueMove Air', '连接': 'Quantum 2.0 + 蓝牙', '电池': '180小时', '按键': '9个可编程', '外壳': '蜂巢镂空设计' },
    description: '赛睿Aerox 9 Wireless，9个可编程按键的蜂巢镂空轻量无线MMO鼠标，LOL/WOW多技能玩家的终极武器。',
    taobaoKeyword: '赛睿Aerox 9 Wireless 无线鼠标', jdKeyword: '赛睿Aerox9 Wireless',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'ms008', category: 'mouse', brand: '罗技',
    name: '罗技 MX Master 3S 无线鼠标',
    subtitle: '办公旗舰 / 8K DPI / 电磁滚轮 / 多设备',
    price: 499, originalPrice: 699,
    tags: ['办公旗舰', '电磁滚轮', '多设备切换', '人体工学'], rating: 4.9, sales: 35000,
    image: '',
    specs: { '重量': '141g', 'DPI': '200-8000', '传感器': 'Darkfield', '连接': 'Logi Bolt + 蓝牙5.0', '电池': '70天(USB-C)', '多设备': '3台切换', '滚轮': 'MagSpeed电磁精准滚轮' },
    description: '罗技MX Master 3S，办公鼠标旗舰，MagSpeed电磁滚轮1秒可滚1000行，3台设备切换，生产力神器。',
    taobaoKeyword: '罗技MX Master 3S 无线鼠标', jdKeyword: '罗技MX Master 3S',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== 耳机 ==========
  {
    id: 'hp001', category: 'headset', brand: '索尼',
    name: '索尼 INZONE H9 无线降噪电竞耳机',
    subtitle: '降噪 / 360度空间音效 / PS5深度集成',
    price: 1299, originalPrice: 1799,
    tags: ['降噪', '空间音效', 'PS5优化'], rating: 4.9, sales: 4200,
    image: '',
    specs: { '连接': '2.4G无线 + 蓝牙', '降噪': '主动降噪ANC', '续航': '32小时（关ANC）', '麦克风': '可拆卸指向性麦', '兼容': 'PC/PS5原生支持' },
    description: '索尼INZONE H9，PS5/PC双平台深度集成，360度空间音效+顶级主动降噪，电竞旗舰耳机。',
    taobaoKeyword: '索尼INZONE H9 无线降噪', jdKeyword: '索尼INZONE H9',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'hp002', category: 'headset', brand: '雷蛇',
    name: '雷蛇 梭鱼 X 超轻无线电竞耳机',
    subtitle: '250g超轻 / THX空间音效 / 70小时续航',
    price: 599, originalPrice: 799,
    tags: ['超轻量', '70h续航', 'THX认证'], rating: 4.8, sales: 6700,
    image: '',
    specs: { '重量': '250g', '连接': '2.4G无线 + 蓝牙5.0', '续航': '70小时', '麦克风': '超心型指向', '驱动': '40mm定制驱动单元', '音效': 'THX 7.1空间音效' },
    description: '雷蛇梭鱼X，轻量化旗舰，70小时超长续航，THX认证空间音效，长时间游戏无负担。',
    taobaoKeyword: '雷蛇梭鱼X 无线耳机', jdKeyword: '雷蛇梭鱼X Wireless',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'hp003', category: 'headset', brand: '罗技',
    name: '罗技 G535 LIGHTSPEED 无线电竞耳机',
    subtitle: '256g / DTS音效 / 超轻双模无线',
    price: 499, originalPrice: 699,
    tags: ['轻量', '双模无线', 'DTS音效'], rating: 4.7, sales: 5400,
    image: '',
    specs: { '重量': '256g', '连接': 'LIGHTSPEED + 蓝牙', '续航': '33小时', '麦克风': '双波束麦克风', '驱动': '40mm', '音效': 'DTS Headphone:X 2.0' },
    description: '罗技G535，256g超轻，同时支持LIGHTSPEED低延迟和蓝牙5.0，多设备切换无缝。',
    taobaoKeyword: '罗技G535 LIGHTSPEED 无线', jdKeyword: '罗技G535无线耳机',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== 耳机扩充（hp004~hp010）==========
  {
    id: 'hp004', category: 'headset', brand: '索尼',
    name: '索尼 WH-1000XM5 无线降噪耳机',
    subtitle: '旗舰主动降噪 / Hi-Res / 30小时续航',
    price: 2099, originalPrice: 2799,
    tags: ['旗舰降噪', '索尼', 'Hi-Res', '30小时续航'], rating: 4.9, sales: 28000,
    image: '',
    specs: { '类型': '头戴式无线', '连接': '蓝牙5.2 / 3.5mm', '降噪': '行业顶级ANC', '续航': '30小时(ANC开)', '充电': 'USB-C 快充(3分钟充=3小时)', '编解码': 'LDAC/AAC/SBC' },
    description: '索尼WH-1000XM5，行业旗舰降噪标杆，全新轻量化设计，30小时续航+LDAC高解析，通勤/出行绝对首选。',
    taobaoKeyword: '索尼WH-1000XM5 无线降噪耳机', jdKeyword: '索尼WH1000XM5',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'hp005', category: 'headset', brand: '赛睿',
    name: '赛睿 Arctis Nova Pro Wireless',
    subtitle: '双无线 / Hi-Res / 主动降噪 / 游戏旗舰',
    price: 1999, originalPrice: 2699,
    tags: ['游戏无线旗舰', '主动降噪', 'Hi-Res', '双无线'], rating: 4.9, sales: 4200,
    image: '',
    specs: { '类型': '头戴式无线', '连接': '2.4G + 蓝牙双无线', '降噪': 'ANC主动降噪+环境音', '续航': '22小时 + 备用电池', '充电': 'USB-C', '特色': 'ClearCast Gen2噪消麦克风' },
    description: '赛睿Arctis Nova Pro Wireless，游戏耳机旗舰，双无线同步PC+手机，主动降噪+高解析，配备备用电池可无限续航。',
    taobaoKeyword: '赛睿Arctis Nova Pro Wireless 游戏耳机', jdKeyword: '赛睿Nova Pro Wireless',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'hp006', category: 'headset', brand: '罗技',
    name: '罗技 G733 无线游戏耳机',
    subtitle: '29小时续航 / 2.4G无线 / RGB灯 / 轻量',
    price: 599, originalPrice: 899,
    tags: ['无线游戏耳机', 'RGB', '29小时', '轻量'], rating: 4.7, sales: 15000,
    image: '',
    specs: { '类型': '头戴式无线', '连接': 'LIGHTSPEED 2.4G无线', '续航': '29小时', '重量': '278g', '背光': 'RGB灯效', '麦克风': '可拆卸双向', '频响': '20Hz-20kHz' },
    description: '罗技G733，RGB无线游戏耳机，278g轻量，29小时超长续航，多种配色可选，性价比出众。',
    taobaoKeyword: '罗技G733 无线游戏耳机 RGB', jdKeyword: '罗技G733无线',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'hp007', category: 'headset', brand: '西伯利亚',
    name: '西伯利亚 S21 7.1环绕声游戏耳机',
    subtitle: '7.1虚拟环绕 / 超大耳罩 / 入门首选',
    price: 129, originalPrice: 199,
    tags: ['7.1环绕声', '入门游戏耳机', '大耳罩', '超值'], rating: 4.5, sales: 68000,
    image: '',
    specs: { '类型': '头戴式有线', '连接': 'USB', '音效': '7.1虚拟环绕声', '麦克风': '可调节降噪麦', '耳罩': '超大蛋白皮耳罩', '线长': '2m' },
    description: '西伯利亚S21，入门游戏耳机性价比标杆，7.1虚拟环绕声，超大舒适耳罩，129元享受畅爽游戏体验。',
    taobaoKeyword: '西伯利亚S21 7.1游戏耳机', jdKeyword: '西伯利亚S21游戏耳机',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== 网络设备 ==========
  {
    id: 'net001', category: 'network', brand: '华硕',
    name: '华硕 ROG Rapture GT-BE98 WiFi 7 路由器',
    subtitle: 'WiFi 7 / 万兆有线 / 电竞优化 / 旗舰',
    price: 3999, originalPrice: 5999,
    tags: ['WiFi7旗舰', '万兆', '电竞优化'], rating: 4.9, sales: 890,
    image: '',
    specs: { '协议': 'WiFi 7 (802.11be)', '频段': '三频 2.4G+5G+6GHz', '有线': '万兆 x2 + 2.5G x4', '加速': '电竞优先加速', '处理器': '四核2.0GHz', 'RAM': '2GB' },
    description: '华硕ROG GT-BE98，WiFi 7旗舰电竞路由，万兆有线，最低延迟保障高帧率游戏体验。',
    taobaoKeyword: '华硕ROG GT-BE98 WiFi7', jdKeyword: '华硕ROG GT-BE98',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'net002', category: 'network', brand: '小米',
    name: '小米 BE6500 Pro WiFi 7 路由器',
    subtitle: 'WiFi 7 / 2.5G宽带口 / 高性价比',
    price: 599, originalPrice: 799,
    tags: ['WiFi7性价比', '2.5G宽带', '全屋覆盖'], rating: 4.8, sales: 23000,
    image: '',
    specs: { '协议': 'WiFi 7 (802.11be)', '频段': '双频 2.4G+5GHz', '有线': '2.5G WAN + 2.5G LAN x3', '处理器': '四核1.8GHz', 'RAM': '512MB', '特色': '小米智能家居联动' },
    description: '小米BE6500 Pro，WiFi 7入门之选，2.5G宽带口支持千兆+宽带，家用性价比首选。',
    taobaoKeyword: '小米BE6500 Pro WiFi7', jdKeyword: '小米路由器BE6500 Pro',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'net003', category: 'network', brand: 'TP-Link',
    name: 'TP-Link Deco BE65 三频Mesh WiFi 7',
    subtitle: '组Mesh三只装 / 全屋无缝漫游 / WiFi 7',
    price: 1999, originalPrice: 2799,
    tags: ['Mesh组网', '全屋覆盖', 'WiFi7'], rating: 4.8, sales: 7600,
    image: '',
    specs: { '协议': 'WiFi 7 (802.11be)', '频段': '三频', '覆盖': '单台约200㎡，三台600㎡', '有线': '2.5G x2 每台', '特色': '无缝漫游+智能Mesh', '套装': '三只装' },
    description: 'TP-Link Deco BE65，三台Mesh组网覆盖600㎡，WiFi 7高速无缝漫游，别墅大户型首选。',
    taobaoKeyword: 'TP-Link Deco BE65 Mesh WiFi7三只', jdKeyword: 'TP-Link Deco BE65 Mesh',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== 鼠标垫 ==========
  {
    id: 'pad001', category: 'mousepad', brand: '雷蛇',
    name: '雷蛇 火神 XXL 超大鼠标垫',
    subtitle: '900x400mm / 速度控制表面 / 防滑底',
    price: 229, originalPrice: 299,
    tags: ['超大尺寸', '电竞级', 'XXL'], rating: 4.8, sales: 15000,
    image: '',
    specs: { '尺寸': '900x400x3mm', '表面': '速度控制纹理', '底部': '防滑橡胶', '边缘': '机缝防脱线', '颜色': '黑色/绿色标志' },
    description: '雷蛇火神XXL，900x400超大面积，键盘鼠标全覆盖，低摩擦表面助你精准瞄准。',
    taobaoKeyword: '雷蛇火神XXL鼠标垫 900x400', jdKeyword: '雷蛇火神XXL鼠标垫',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'pad002', category: 'mousepad', brand: '赛睿',
    name: '赛睿 QcK Heavy XXL 厚款鼠标垫',
    subtitle: '900x300x6mm / 6mm超厚 / 职业选手御用',
    price: 199, originalPrice: 259,
    tags: ['超厚6mm', '职业御用', '耐用'], rating: 4.9, sales: 18000,
    image: '',
    specs: { '尺寸': '900x300x6mm', '表面': '微织布均匀纹理', '底部': '防滑橡胶', '厚度': '6mm超厚缓冲', '颜色': '黑色' },
    description: '赛睿QcK Heavy XXL，6mm超厚设计提供额外手腕缓冲，均匀微织布表面，职业赛场必备。',
    taobaoKeyword: '赛睿QcK Heavy XXL 鼠标垫', jdKeyword: '赛睿QcK Heavy XXL',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== 鼠标垫扩充（pad003~pad009）==========
  {
    id: 'pad003', category: 'mousepad', brand: '雷蛇',
    name: '雷蛇 重装甲虫 V3 扩展版 XXL',
    subtitle: '900x420mm / 软垫 / 防滑底 / RGB边灯',
    price: 299, originalPrice: 399,
    tags: ['XXL超大垫', 'RGB边灯', '雷蛇', '极致顺滑'], rating: 4.8, sales: 22000,
    image: '',
    specs: { '尺寸': '900x420x3mm', '材质': '微纹布面', '底部': '防滑橡胶', '边缘': 'RGB灯条', '连接': 'USB供电灯效', '可洗': '否' },
    description: '雷蛇重装甲虫V3 XXL RGB，900mm超大版面+LED边灯，微纹布面极致顺滑，鼠标键盘一垫搞定。',
    taobaoKeyword: '雷蛇重装甲虫 V3 XXL RGB鼠标垫', jdKeyword: '雷蛇重装甲虫V3 XXL',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'pad004', category: 'mousepad', brand: '赛睿',
    name: '赛睿 QcK Prism Cloth XL RGB',
    subtitle: '900x300mm / 布面 / 双区RGB / 官方定制',
    price: 199, originalPrice: 299,
    tags: ['XL布垫', '双区RGB', '赛睿', '经典布垫'], rating: 4.8, sales: 18000,
    image: '',
    specs: { '尺寸': '900x300x4mm', '材质': 'QcK布面纹理', '底部': '防滑橡胶', '边缘': '双区域16.8M色RGB灯效', '连接': 'USB' },
    description: '赛睿QcK Prism XL RGB，双区域RGB灯效，QcK布面精准追踪，XL大面积，电竞桌面必备神垫。',
    taobaoKeyword: '赛睿QcK Prism XL RGB鼠标垫', jdKeyword: '赛睿QcK XL RGB',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'pad005', category: 'mousepad', brand: '海盗船',
    name: '海盗船 MM700 RGB 扩展版',
    subtitle: '930x400mm / 布面 / 全边RGB / 无线充电',
    price: 499, originalPrice: 699,
    tags: ['无线充电鼠标垫', 'RGB', '超大版', '海盗船'], rating: 4.7, sales: 8900,
    image: '',
    specs: { '尺寸': '930x400x4mm', '材质': '微纹布面', '底部': '防滑橡胶', '特色': '15W Qi无线充电区域', '连接': 'USB Type-C供电' },
    description: '海盗船MM700，集无线充电+RGB于一体，一个垫子给手机/鼠标无线充电，极致科技感桌面神器。',
    taobaoKeyword: '海盗船MM700 RGB无线充电鼠标垫', jdKeyword: '海盗船MM700 RGB',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'pad006', category: 'mousepad', brand: '洛菲',
    name: '洛菲 速度版 M 鼠标垫',
    subtitle: '450x400mm / 硬质速度垫 / 防水',
    price: 49, originalPrice: 79,
    tags: ['硬垫速度版', '防水', '超低阻力', '性价比'], rating: 4.7, sales: 88000,
    image: '',
    specs: { '尺寸': '450x400x4mm', '材质': '塑料纤维硬质', '底部': '防滑橡胶', '表面': '防水涂层', '清洁': '可擦拭' },
    description: '洛菲速度版硬质鼠标垫，极低摩擦力闪电速度，防水防污，适合FPS高敏玩家，性价比极高。',
    taobaoKeyword: '洛菲速度版 硬质鼠标垫 M号', jdKeyword: '洛菲鼠标垫速度版',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'cpu001', category: 'cpu', brand: 'Intel',
    name: 'Intel Core i9-14900K',
    subtitle: '24核32线程 / 6.0GHz睿频 / 不锁倍频',
    price: 3299, originalPrice: 4199,
    tags: ['旗舰性能', '不锁频', '超频神器'], rating: 4.9, sales: 3800,
    image: '',
    specs: { '架构': 'Raptor Lake Refresh', '核心': '8P+16E共24核', '睿频': '最高6.0GHz', '缓存': '36MB L3', '功耗': 'PBP 125W', '接口': 'LGA1700', '制程': 'Intel 7 (10nm)' },
    description: 'Intel第14代旗舰，i9-14900K，6GHz超高睿频，超频游戏/创作两不误，顶级单核性能。',
    taobaoKeyword: 'Intel i9-14900K 处理器', jdKeyword: 'i9-14900K',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'cpu002', category: 'cpu', brand: 'Intel',
    name: 'Intel Core i7-14700K',
    subtitle: '20核28线程 / 5.6GHz / 性价比旗舰',
    price: 2299, originalPrice: 2999,
    tags: ['高性价比', '20核', '不锁频'], rating: 4.8, sales: 7200,
    image: '',
    specs: { '架构': 'Raptor Lake Refresh', '核心': '8P+12E共20核', '睿频': '最高5.6GHz', '缓存': '33MB L3', '功耗': 'PBP 125W', '接口': 'LGA1700', '制程': 'Intel 7' },
    description: 'i7-14700K，20核心多线程旗舰，游戏和创作全能，性价比极高的高端平台首选。',
    taobaoKeyword: 'Intel i7-14700K 处理器', jdKeyword: 'i7-14700K',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'cpu003', category: 'cpu', brand: 'Intel',
    name: 'Intel Core i5-14600K',
    subtitle: '14核20线程 / 5.3GHz / 主流首选',
    price: 1599, originalPrice: 2099,
    tags: ['主流旗舰', '游戏神U', '不锁频'], rating: 4.9, sales: 12500,
    image: '',
    specs: { '架构': 'Raptor Lake Refresh', '核心': '6P+8E共14核', '睿频': '最高5.3GHz', '缓存': '24MB L3', '功耗': 'PBP 125W', '接口': 'LGA1700' },
    description: 'i5-14600K，游戏最强中端U，14核心，性价比无敌，是2024年装机最受欢迎处理器。',
    taobaoKeyword: 'Intel i5-14600K 处理器', jdKeyword: 'i5-14600K',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'cpu004', category: 'cpu', brand: 'AMD',
    name: 'AMD Ryzen 9 7950X',
    subtitle: '16核32线程 / 5.7GHz / 创作旗舰',
    price: 3699, originalPrice: 4999,
    tags: ['创作旗舰', '16核', 'PCIe5.0'], rating: 4.9, sales: 2100,
    image: '',
    specs: { '架构': 'Zen 4', '核心': '16核32线程', '睿频': '最高5.7GHz', '缓存': '64MB L3', '功耗': 'TDP 170W', '接口': 'AM5', '制程': 'TSMC 5nm' },
    description: 'AMD锐龙9 7950X，视频剪辑/3D渲染/AI创作旗舰，16核心，5nm工艺，性能吊打一切。',
    taobaoKeyword: 'AMD 锐龙9 7950X 处理器', jdKeyword: '锐龙9 7950X',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'cpu005', category: 'cpu', brand: 'AMD',
    name: 'AMD Ryzen 7 7800X3D',
    subtitle: '8核16线程 / 5.0GHz / 3D V-Cache游戏神U',
    price: 2599, originalPrice: 3299,
    tags: ['游戏最强', '3D堆栈缓存', 'AM5'], rating: 5.0, sales: 9800,
    image: '',
    specs: { '架构': 'Zen 4 + 3D V-Cache', '核心': '8核16线程', '睿频': '最高5.0GHz', '缓存': '96MB L3 3D堆栈', '功耗': 'TDP 120W', '接口': 'AM5' },
    description: 'Ryzen 7 7800X3D，3D堆栈缓存技术，游戏帧率碾压i9-13900K，游戏党终极神器。',
    taobaoKeyword: 'AMD 锐龙7 7800X3D 处理器', jdKeyword: '锐龙7 7800X3D',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'cpu006', category: 'cpu', brand: 'AMD',
    name: 'AMD Ryzen 5 7600X',
    subtitle: '6核12线程 / 5.3GHz / 入门AM5平台',
    price: 999, originalPrice: 1499,
    tags: ['入门首选', 'AM5平台', 'PCIe5.0'], rating: 4.7, sales: 15000,
    image: '',
    specs: { '架构': 'Zen 4', '核心': '6核12线程', '睿频': '最高5.3GHz', '缓存': '32MB L3', '功耗': 'TDP 105W', '接口': 'AM5' },
    description: '锐龙5 7600X，AM5平台入门首选，5.3GHz高频，游戏表现出色，升级空间大。',
    taobaoKeyword: 'AMD 锐龙5 7600X 处理器', jdKeyword: '锐龙5 7600X',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== DIY配件：主板 ==========
  {
    id: 'diymb001', category: 'motherboard', brand: '华硕',
    name: '华硕 ROG MAXIMUS Z790 HERO',
    subtitle: 'Z790 / LGA1700 / DDR5 / PCIe5.0旗舰',
    price: 3999, originalPrice: 5499,
    tags: ['ROG旗舰', 'Z790', '超频利器'], rating: 4.9, sales: 1200,
    image: '',
    specs: { '芯片组': 'Intel Z790', '接口': 'LGA1700', '内存': 'DDR5 双通道 最高128GB', '扩展': 'PCIe 5.0 x16', '存储': 'M.2 x5（含PCIe5.0）', '网络': '10G LAN + WiFi 6E' },
    description: '华硕ROG MAXIMUS Z790 HERO，Z790旗舰主板，超频能力顶级，搭配i9/i7绝配。',
    taobaoKeyword: '华硕ROG MAXIMUS Z790 HERO', jdKeyword: '华硕ROG Z790 HERO',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'diymb002', category: 'motherboard', brand: '微星',
    name: '微星 MPG Z790 CARBON WiFi',
    subtitle: 'Z790 / LGA1700 / DDR5 / 碳纤维设计',
    price: 2199, originalPrice: 2999,
    tags: ['Z790中坚', 'DDR5', 'WiFi6E'], rating: 4.8, sales: 3400,
    image: '',
    specs: { '芯片组': 'Intel Z790', '接口': 'LGA1700', '内存': 'DDR5 x4 最高128GB', '扩展': 'PCIe 5.0 x16', '存储': 'M.2 x5', '网络': '2.5G LAN + WiFi 6E' },
    description: '微星MPG Z790 CARBON，碳纤维设计风格，Z790性价比旗舰，搭配i5/i7/i9均表现优秀。',
    taobaoKeyword: '微星MPG Z790 CARBON WiFi', jdKeyword: '微星Z790 CARBON',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'diymb003', category: 'motherboard', brand: '技嘉',
    name: '技嘉 X670E AORUS MASTER',
    subtitle: 'X670E / AM5 / DDR5 / PCIe5.0双插槽',
    price: 2799, originalPrice: 3699,
    tags: ['AM5旗舰', 'X670E', 'DDR5'], rating: 4.9, sales: 2100,
    image: '',
    specs: { '芯片组': 'AMD X670E', '接口': 'AM5', '内存': 'DDR5 x4 最高128GB', '扩展': '双PCIe 5.0 x16', '存储': 'M.2 x4（PCIe5.0 x2）', '网络': '10G + 2.5G 双网卡' },
    description: '技嘉X670E AORUS MASTER，AM5平台旗舰，双PCIe5.0插槽，搭配锐龙7000系顶级体验。',
    taobaoKeyword: '技嘉X670E AORUS MASTER AM5', jdKeyword: '技嘉X670E AORUS MASTER',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'mb004', category: 'motherboard', brand: '华硕',
    name: '华硕 TUF GAMING B760M-PLUS WiFi',
    subtitle: 'B760M / LGA1700 / DDR5 / 主流性价比',
    price: 899, originalPrice: 1199,
    tags: ['B760性价比', 'mATX', 'DDR5'], rating: 4.7, sales: 18000,
    image: '',
    specs: { '芯片组': 'Intel B760', '接口': 'LGA1700', '内存': 'DDR5 x4 最高128GB', '扩展': 'PCIe 4.0 x16', '存储': 'M.2 x3', '网络': '2.5G LAN + WiFi 6' },
    description: '华硕TUF B760M，主流性价比首选，支持DDR5，搭配i5-14600K绝佳组合，装机量最大。',
    taobaoKeyword: '华硕TUF B760M DDR5 WiFi', jdKeyword: '华硕B760M TUF GAMING',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== 主板扩充（mb005~mb020）==========
  {
    id: 'mb005', category: 'motherboard', brand: '华硕',
    name: '华硕 ProArt Z790-CREATOR WiFi',
    subtitle: 'Z790 / LGA1700 / DDR5 / 创作者旗舰板',
    price: 3299, originalPrice: 4299,
    tags: ['Z790旗舰', '创作者', 'Thunderbolt4', '4个M.2'], rating: 4.9, sales: 2100,
    image: '',
    specs: { '芯片组': 'Intel Z790', '接口': 'LGA1700', '内存': 'DDR5 x4 最高192GB', '扩展': 'PCIe 5.0 x16', '存储': 'M.2 x4', '网络': '10G LAN + WiFi 6E', '特色': 'Thunderbolt4 x2' },
    description: '华硕ProArt Z790创作者主板，4个M.2接口，Thunderbolt4高速传输，10G网络，视频剪辑/3D渲染专业旗舰。',
    taobaoKeyword: '华硕ProArt Z790 CREATOR WiFi', jdKeyword: '华硕Z790 ProArt',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'mb006', category: 'motherboard', brand: '微星',
    name: '微星 MEG Z790 GODLIKE',
    subtitle: 'Z790 / LGA1700 / DDR5 / 顶级超频旗舰',
    price: 5999, originalPrice: 7999,
    tags: ['Z790顶级', '超频神板', '旗舰'], rating: 4.9, sales: 680,
    image: '',
    specs: { '芯片组': 'Intel Z790', '接口': 'LGA1700', '内存': 'DDR5 x4 最高192GB', '扩展': 'PCIe 5.0 x16', '存储': 'M.2 x5', '网络': '10G + 2.5G 双网口 + WiFi 6E', '特色': '内置液晶显示屏' },
    description: '微星MEG Z790 GODLIKE，顶级超频旗舰，内置液晶屏实时显示系统信息，5个M.2，双网口，极致性能。',
    taobaoKeyword: '微星MEG Z790 GODLIKE', jdKeyword: '微星Z790 GODLIKE',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'mb007', category: 'motherboard', brand: '技嘉',
    name: '技嘉 Z790 AORUS MASTER',
    subtitle: 'Z790 / LGA1700 / DDR5 / 发烧超频主板',
    price: 2999, originalPrice: 3999,
    tags: ['Z790发烧', '超频主板', '五根M.2'], rating: 4.8, sales: 1450,
    image: '',
    specs: { '芯片组': 'Intel Z790', '接口': 'LGA1700', '内存': 'DDR5 x4 最高192GB', '扩展': 'PCIe 5.0 x16', '存储': 'M.2 x5', '网络': '10G LAN + WiFi 6E', 'VRM': '20+1+2相供电' },
    description: '技嘉Z790 AORUS MASTER，20+1+2相顶级供电，5个M.2接口，10G网络，超频i9-14900K的不二之选。',
    taobaoKeyword: '技嘉Z790 AORUS MASTER', jdKeyword: '技嘉Z790 MASTER',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'mb008', category: 'motherboard', brand: '华硕',
    name: '华硕 PRIME Z790-P WiFi',
    subtitle: 'Z790 / LGA1700 / DDR5 / 主流超频板',
    price: 1699, originalPrice: 2199,
    tags: ['Z790主流', '超频支持', 'WiFi6E'], rating: 4.7, sales: 3800,
    image: '',
    specs: { '芯片组': 'Intel Z790', '接口': 'LGA1700', '内存': 'DDR5 x4 最高128GB', '扩展': 'PCIe 5.0 x16', '存储': 'M.2 x4', '网络': '2.5G LAN + WiFi 6E' },
    description: '华硕PRIME Z790-P，Z790主流超频板，支持i7/i9超频，4个M.2，性价比出色的Z790选择。',
    taobaoKeyword: '华硕PRIME Z790-P WiFi DDR5', jdKeyword: '华硕Z790-P PRIME',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'mb009', category: 'motherboard', brand: '微星',
    name: '微星 MAG B760 MORTAR WiFi DDR5',
    subtitle: 'B760 / LGA1700 / DDR5 / 主流装机神板',
    price: 1099, originalPrice: 1399,
    tags: ['B760主流', '装机神板', '高性价比'], rating: 4.8, sales: 28000,
    image: '',
    specs: { '芯片组': 'Intel B760', '接口': 'LGA1700', '内存': 'DDR5 x4 最高128GB', '扩展': 'PCIe 4.0 x16', '存储': 'M.2 x3', '网络': '2.5G LAN + WiFi 6E' },
    description: '微星MAG B760 MORTAR WiFi，B760装机销量冠军，搭配i5-14600K/i7-14700K的完美组合，性价比极致。',
    taobaoKeyword: '微星B760 MORTAR WiFi DDR5', jdKeyword: '微星B760 MORTAR',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'mb010', category: 'motherboard', brand: '技嘉',
    name: '技嘉 B760M DS3H AX DDR5',
    subtitle: 'B760M / LGA1700 / DDR5 / mATX超值板',
    price: 699, originalPrice: 899,
    tags: ['B760M入门', '超值', 'mATX', 'WiFi'], rating: 4.6, sales: 35000,
    image: '',
    specs: { '芯片组': 'Intel B760', '接口': 'LGA1700', '内存': 'DDR5 x2 最高64GB', '扩展': 'PCIe 4.0 x16', '存储': 'M.2 x2', '网络': '2.5G LAN + WiFi 6' },
    description: '技嘉B760M DS3H AX，入门级DDR5主板超值之选，搭配i5-12400F/13400F装机极具性价比。',
    taobaoKeyword: '技嘉B760M DS3H AX DDR5', jdKeyword: '技嘉B760M DS3H',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'mb011', category: 'motherboard', brand: '华硕',
    name: '华硕 ROG CROSSHAIR X670E HERO',
    subtitle: 'X670E / AM5 / DDR5 / AMD旗舰超频板',
    price: 3499, originalPrice: 4799,
    tags: ['X670E旗舰', 'AMD超频', 'AM5', 'DDR5'], rating: 4.9, sales: 1200,
    image: '',
    specs: { '芯片组': 'AMD X670E', '接口': 'AM5', '内存': 'DDR5 x4 最高192GB', '扩展': 'PCIe 5.0 x16', '存储': 'M.2 x5', '网络': '10G + 2.5G 双网口 + WiFi 6E', 'VRM': '18+2相供电' },
    description: '华硕ROG CROSSHAIR X670E HERO，AMD旗舰超频主板，18+2相顶级供电，5个M.2，搭配R9-7950X/7900X超频旗舰。',
    taobaoKeyword: '华硕ROG CROSSHAIR X670E HERO', jdKeyword: 'ROG X670E HERO',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'mb012', category: 'motherboard', brand: '微星',
    name: '微星 MEG X670E ACE',
    subtitle: 'X670E / AM5 / DDR5 / AMD高端旗舰',
    price: 2999, originalPrice: 3999,
    tags: ['X670E高端', 'AMD', 'PCIe5.0', 'WiFi7'], rating: 4.8, sales: 890,
    image: '',
    specs: { '芯片组': 'AMD X670E', '接口': 'AM5', '内存': 'DDR5 x4 最高192GB', '扩展': 'PCIe 5.0 x16', '存储': 'M.2 x5', '网络': '10G LAN + WiFi 7', 'VRM': '20+2+1相供电' },
    description: '微星MEG X670E ACE，AMD顶级主板，PCIe 5.0双通道，WiFi 7，搭配R9-7950X无瓶颈发挥极致性能。',
    taobaoKeyword: '微星MEG X670E ACE', jdKeyword: '微星X670E ACE',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'mb013', category: 'motherboard', brand: '技嘉',
    name: '技嘉 X670 AORUS ELITE AX',
    subtitle: 'X670 / AM5 / DDR5 / AMD主流超频板',
    price: 1899, originalPrice: 2499,
    tags: ['X670主流', 'AMD超频', '高性价比'], rating: 4.8, sales: 2800,
    image: '',
    specs: { '芯片组': 'AMD X670', '接口': 'AM5', '内存': 'DDR5 x4 最高128GB', '扩展': 'PCIe 5.0 x16', '存储': 'M.2 x4', '网络': '2.5G LAN + WiFi 6E' },
    description: '技嘉X670 AORUS ELITE AX，AMD主流超频板，4个M.2，支持DDR5-6000+超频，搭配R7-7700X/R9-7900X性价比极佳。',
    taobaoKeyword: '技嘉X670 AORUS ELITE AX', jdKeyword: '技嘉X670 ELITE',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'mb014', category: 'motherboard', brand: '华硕',
    name: '华硕 TUF GAMING B650-PLUS WiFi',
    subtitle: 'B650 / AM5 / DDR5 / AMD主流性价比',
    price: 1199, originalPrice: 1599,
    tags: ['B650主流', 'AMD性价比', 'AM5', 'WiFi6'], rating: 4.7, sales: 15000,
    image: '',
    specs: { '芯片组': 'AMD B650', '接口': 'AM5', '内存': 'DDR5 x4 最高128GB', '扩展': 'PCIe 4.0 x16', '存储': 'M.2 x3', '网络': '2.5G LAN + WiFi 6' },
    description: '华硕TUF B650 AMD主流性价比板，搭配R5-7600X/R7-7700X装机首选，军规用料稳定可靠。',
    taobaoKeyword: '华硕TUF B650-PLUS WiFi AM5', jdKeyword: '华硕B650 TUF GAMING',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'mb015', category: 'motherboard', brand: '微星',
    name: '微星 PRO B650M-A WiFi',
    subtitle: 'B650M / AM5 / DDR5 / AMD入门mATX板',
    price: 799, originalPrice: 1099,
    tags: ['B650M入门', 'AMD装机', 'mATX', '高性价比'], rating: 4.6, sales: 12000,
    image: '',
    specs: { '芯片组': 'AMD B650', '接口': 'AM5', '内存': 'DDR5 x4 最高128GB', '扩展': 'PCIe 4.0 x16', '存储': 'M.2 x2', '网络': '2.5G LAN + WiFi 6' },
    description: '微星PRO B650M-A WiFi，AMD入门级mATX主板，小巧不失性能，搭配R5-7600装机的极佳性价比方案。',
    taobaoKeyword: '微星PRO B650M-A WiFi DDR5', jdKeyword: '微星B650M PRO-A',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'mb016', category: 'motherboard', brand: '华硕',
    name: '华硕 ROG STRIX B560-F GAMING WiFi',
    subtitle: 'B560 / LGA1200 / DDR4 / 上代高性价比',
    price: 599, originalPrice: 1399,
    tags: ['B560捡漏', 'LGA1200', 'DDR4', '超值'], rating: 4.5, sales: 6800,
    image: '',
    specs: { '芯片组': 'Intel B560', '接口': 'LGA1200', '内存': 'DDR4 x4 最高128GB', '扩展': 'PCIe 4.0 x16', '存储': 'M.2 x3', '网络': '2.5G LAN + WiFi 6' },
    description: '华硕ROG STRIX B560-F，搭配i5-11400F/10400F的经典捡漏组合，ROG豪华用料大幅降价，性价比极高。',
    taobaoKeyword: '华硕ROG STRIX B560-F GAMING WiFi', jdKeyword: 'ROG B560 STRIX',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== DIY配件：内存 RAM ==========
  {
    id: 'diyram001', category: 'memory', brand: '芝奇',
    name: '芝奇 幻锋戟 RGB DDR5-6000 32GB',
    subtitle: 'DDR5 6000MHz / 32GB(16Gx2) / RGB灯效',
    price: 699, originalPrice: 999,
    tags: ['DDR5', '6000MHz', 'RGB发光'], rating: 4.9, sales: 8900,
    image: '',
    specs: { '规格': 'DDR5-6000 CL30', '容量': '32GB (16GBx2)', 'XMP': 'Intel XMP 3.0 / AMD EXPO', '电压': '1.35V', '灯效': 'RGB幻彩', '散热': '铝制散热马甲' },
    description: '芝奇幻锋戟DDR5-6000，超频内存发烧首选，XMP/EXPO一键超频，游戏性能提升明显。',
    taobaoKeyword: '芝奇幻锋戟 DDR5 6000 32G', jdKeyword: '芝奇幻锋戟DDR5 6000',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'diyram002', category: 'memory', brand: '海盗船',
    name: '海盗船 复仇者 DDR5-5600 64GB',
    subtitle: 'DDR5 5600MHz / 64GB(32Gx2) / 创作大容量',
    price: 1299, originalPrice: 1799,
    tags: ['大容量64G', 'DDR5', '创作利器'], rating: 4.8, sales: 3200,
    image: '',
    specs: { '规格': 'DDR5-5600 CL36', '容量': '64GB (32GBx2)', 'XMP': 'Intel XMP 3.0', '电压': '1.25V', '散热': '铝合金低矮马甲', '兼容': '支持大部分AIO水冷' },
    description: '海盗船复仇者DDR5 64GB，大容量内存，视频剪辑/渲染/虚拟机多开，运行流畅无压力。',
    taobaoKeyword: '海盗船复仇者 DDR5 5600 64G', jdKeyword: '海盗船DDR5 5600 64GB',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'diyram003', category: 'memory', brand: '金士顿',
    name: '金士顿 FURY Beast DDR5-5200 32GB',
    subtitle: 'DDR5 5200MHz / 32GB(16Gx2) / 入门首选',
    price: 449, originalPrice: 599,
    tags: ['入门DDR5', '性价比', '低延迟'], rating: 4.7, sales: 22000,
    image: '',
    specs: { '规格': 'DDR5-5200 CL40', '容量': '32GB (16GBx2)', 'XMP': 'Intel XMP 3.0 / AMD EXPO', '电压': '1.25V', '散热': '铝制散热马甲' },
    description: '金士顿FURY Beast DDR5，入门级DDR5首选，性价比出色，全系兼容Intel/AMD双平台。',
    taobaoKeyword: '金士顿FURY Beast DDR5 5200 32G', jdKeyword: '金士顿DDR5 5200 32GB',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'diyram004', category: 'memory', brand: '三星',
    name: '三星 原厂颗粒 DDR4-3200 16GB',
    subtitle: 'DDR4 3200MHz / 16GB / 稳定之选',
    price: 199, originalPrice: 299,
    tags: ['DDR4', '原厂颗粒', '超稳定'], rating: 4.8, sales: 45000,
    image: '',
    specs: { '规格': 'DDR4-3200 CL22', '容量': '16GB 单条', '颗粒': '三星原厂B-die', '电压': '1.35V', '兼容': 'Intel/AMD全平台' },
    description: '三星DDR4原厂内存，颗粒体质极佳，稳定性业界顶级，适合不想折腾超频的用户。',
    taobaoKeyword: '三星DDR4 3200 16G 内存', jdKeyword: '三星DDR4 3200 16GB',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== 内存扩充（memory005~memory015）==========
  {
    id: 'memory005', category: 'memory', brand: '金百达',
    name: '金百达 银爵 DDR5-6400 32GB',
    subtitle: 'DDR5 6400MHz / 32GB / 高频低时序',
    price: 599, originalPrice: 799,
    tags: ['DDR5高频', '6400MHz', '低时序', '超频'], rating: 4.8, sales: 9800,
    image: '',
    specs: { '规格': 'DDR5-6400 CL32', '容量': '32GB (16GBx2)', 'XMP': 'Intel XMP 3.0 / AMD EXPO', '电压': '1.35V', '散热': '高导铝马甲' },
    description: '金百达银爵DDR5-6400，高频低时序，游戏性能拔尖，性价比碾压同级竞品，超频发烧必选。',
    taobaoKeyword: '金百达银爵 DDR5 6400 32G', jdKeyword: '金百达DDR5 6400',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'memory006', category: 'memory', brand: '光威',
    name: '光威 龙武 DDR5-6000 32GB RGB',
    subtitle: 'DDR5 6000MHz / 32GB / 幻彩RGB灯效',
    price: 649, originalPrice: 849,
    tags: ['DDR5', 'RGB', '6000MHz', '光威'], rating: 4.7, sales: 7200,
    image: '',
    specs: { '规格': 'DDR5-6000 CL30', '容量': '32GB (16GBx2)', 'XMP': 'Intel XMP 3.0 / AMD EXPO', '电压': '1.35V', '灯效': '幻彩RGB', '高度': '42mm（兼容大型塔式散热器）' },
    description: '光威龙武DDR5-6000 RGB，幻彩灯效绚丽，6000频率游戏性能强，42mm低矮设计与大型散热器完美兼容。',
    taobaoKeyword: '光威龙武 DDR5 6000 32G RGB', jdKeyword: '光威DDR5 6000 RGB',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'memory007', category: 'memory', brand: '威刚',
    name: '威刚 XPG LANCER DDR5-6000 64GB',
    subtitle: 'DDR5 6000MHz / 64GB / 工作站大容量',
    price: 1299, originalPrice: 1799,
    tags: ['DDR5大容量', '64GB', '工作站', '发烧'], rating: 4.8, sales: 2800,
    image: '',
    specs: { '规格': 'DDR5-6000 CL30', '容量': '64GB (32GBx2)', 'XMP': 'Intel XMP 3.0', '电压': '1.35V', '散热': 'RGB散热马甲', '兼容': 'LGA1700/AM5' },
    description: '威刚XPG LANCER DDR5 64GB，工作站/创作者专属大容量内存，虚拟机多开/4K渲染畅通无阻。',
    taobaoKeyword: '威刚XPG LANCER DDR5 6000 64G', jdKeyword: '威刚XPG DDR5 6000 64GB',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'memory008', category: 'memory', brand: '海力士',
    name: '海力士 A-Die DDR5-4800 32GB',
    subtitle: 'DDR5 4800MHz / 32GB / 原厂颗粒稳定',
    price: 399, originalPrice: 549,
    tags: ['DDR5入门', '原厂颗粒', '稳定首选'], rating: 4.7, sales: 18000,
    image: '',
    specs: { '规格': 'DDR5-4800 CL40', '容量': '32GB (16GBx2)', '颗粒': 'SK海力士 A-Die', '电压': '1.1V', '散热': '铝散热马甲' },
    description: '海力士A-Die原厂颗粒，DDR5基础频率稳定运行，体质优秀，日常使用与轻超频的首选入门DDR5。',
    taobaoKeyword: '海力士 A-Die DDR5 4800 32G', jdKeyword: '海力士DDR5 4800 32GB',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'memory009', category: 'memory', brand: '芝奇',
    name: '芝奇 幻锋戟 DDR4-3600 32GB RGB',
    subtitle: 'DDR4 3600MHz / 32GB / 老平台超频经典',
    price: 359, originalPrice: 499,
    tags: ['DDR4超频', '3600MHz', 'RGB', '经典款'], rating: 4.9, sales: 32000,
    image: '',
    specs: { '规格': 'DDR4-3600 CL18', '容量': '32GB (16GBx2)', 'XMP': 'Intel XMP 2.0', '电压': '1.35V', '灯效': 'RGB幻彩', '兼容': 'Z490/B550/X570等' },
    description: '芝奇幻锋戟DDR4-3600，DDR4超频神条，CL18低时序，搭配Intel LGA1200/Z490/Z590或AMD B550/X570平台。',
    taobaoKeyword: '芝奇幻锋戟 DDR4 3600 32G RGB', jdKeyword: '芝奇DDR4 3600 32GB',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'memory010', category: 'memory', brand: '海盗船',
    name: '海盗船 复仇者 DDR4-3200 16GB',
    subtitle: 'DDR4 3200MHz / 16GB / 经典内存条',
    price: 179, originalPrice: 299,
    tags: ['DDR4经典', '16GB', '超值捡漏'], rating: 4.7, sales: 55000,
    image: '',
    specs: { '规格': 'DDR4-3200 CL16', '容量': '16GB 单条', 'XMP': 'Intel XMP 2.0', '电压': '1.35V', '散热': '薄铝散热马甲', '高度': '31.25mm低矮型' },
    description: '海盗船复仇者DDR4-3200，多年销量冠军，31mm超低矮设计兼容所有散热器，装机神条。',
    taobaoKeyword: '海盗船复仇者 DDR4 3200 16G', jdKeyword: '海盗船DDR4 3200 16GB',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'memory011', category: 'memory', brand: '金士顿',
    name: '金士顿 FURY Beast DDR4-3600 32GB RGB',
    subtitle: 'DDR4 3600MHz / 32GB / 超频RGB灯条',
    price: 319, originalPrice: 449,
    tags: ['DDR4超频', 'RGB', '32GB', '发光'], rating: 4.7, sales: 21000,
    image: '',
    specs: { '规格': 'DDR4-3600 CL17', '容量': '32GB (16GBx2)', 'XMP': 'Intel XMP 2.0', '电压': '1.35V', '灯效': 'RGB幻彩同步' },
    description: '金士顿FURY Beast DDR4-3600 RGB，超频性能优秀，RGB灯效炫酷，Intel/AMD双平台通用，超值之选。',
    taobaoKeyword: '金士顿FURY Beast DDR4 3600 32G RGB', jdKeyword: '金士顿DDR4 3600 32GB RGB',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'memory012', category: 'memory', brand: '威刚',
    name: '威刚 XPG DDR4-3200 8GB',
    subtitle: 'DDR4 3200MHz / 8GB / 入门装机',
    price: 99, originalPrice: 149,
    tags: ['DDR4入门', '8GB', '超值'], rating: 4.6, sales: 68000,
    image: '',
    specs: { '规格': 'DDR4-3200 CL22', '容量': '8GB 单条', 'XMP': 'Intel XMP 2.0', '电压': '1.35V' },
    description: '威刚XPG DDR4-3200，8GB单条超值入门，老平台升级/入门装机首选，质量稳定性价比极高。',
    taobaoKeyword: '威刚XPG DDR4 3200 8G', jdKeyword: '威刚DDR4 3200 8GB',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== DIY配件：机箱 ==========
  {
    id: 'diycase001', category: 'case', brand: '联力',
    name: '联力 O11 Dynamic EVO ATX 全塔机箱',
    subtitle: '钢化玻璃 / 三面展示 / 水冷最强',
    price: 999, originalPrice: 1299,
    tags: ['水冷必备', '展示机箱', '三面玻璃'], rating: 4.9, sales: 12000,
    image: '',
    specs: { '规格': 'ATX/EATX全塔', '材质': '铝合金+钢化玻璃', '散热位': '顶/侧/底三面可装水冷', '360水冷': '可安装3个360', '显卡长度': '最长420mm', '重量': '9.8kg' },
    description: '联力O11 Dynamic EVO，展示机箱届神机，三面玻璃360°展示，支持多组360水冷，装机必备。',
    taobaoKeyword: '联力O11 Dynamic EVO 机箱', jdKeyword: '联力O11 Dynamic EVO',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'diycase002', category: 'case', brand: '海盗船',
    name: '海盗船 5000D AIRFLOW ATX中塔',
    subtitle: '高通风设计 / 双钢化玻璃 / 白色/黑色',
    price: 799, originalPrice: 999,
    tags: ['高通风', '中塔', '双色可选'], rating: 4.8, sales: 8500,
    image: '',
    specs: { '规格': 'ATX中塔', '前面板': '全通风网孔设计', '玻璃': '左侧钢化玻璃', '散热位': '前3+顶3+后1共7x120', '显卡长度': '最长420mm', '颜色': '黑色/白色' },
    description: '海盗船5000D AIRFLOW，全通风前面板，机箱内温度最低之一，静音棉与通风版可选，颜值颇高。',
    taobaoKeyword: '海盗船5000D AIRFLOW ATX机箱', jdKeyword: '海盗船5000D AIRFLOW',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'case003', category: 'case', brand: '乔思伯',
    name: '乔思伯 D31 MESH ATX机箱',
    subtitle: '全网孔 / 白色 / 性价比首选',
    price: 299, originalPrice: 399,
    tags: ['全网孔', '性价比', '白色方盒'], rating: 4.7, sales: 35000,
    image: '',
    specs: { '规格': 'ATX中塔', '前面板': '全钢网孔', '玻璃': '左侧钢化玻璃', '散热位': '前3+顶2+后1', '显卡长度': '最长360mm' },
    description: '乔思伯D31 MESH，全网孔通风机箱，白色颜值高，性价比极佳，装机界入门最推荐机箱。',
    taobaoKeyword: '乔思伯D31 MESH 白色机箱', jdKeyword: '乔思伯D31 MESH',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== DIY配件：电源 PSU ==========
  {
    id: 'diypsu001', category: 'psu', brand: '海韵',
    name: '海韵 PRIME TX-1000 全模组电源',
    subtitle: '1000W / 80PLUS钛金 / 全模组 / 10年质保',
    price: 1599, originalPrice: 2099,
    tags: ['钛金认证', '1000W', '10年质保'], rating: 5.0, sales: 3400,
    image: '',
    specs: { '功率': '1000W', '认证': '80PLUS Titanium', '模组': '全模组', '风扇': '135mm流体轴承', '质保': '10年', '主动PFC': 'Yes' },
    description: '海韵PRIME TX-1000，钛金认证，10年质保，顶级供电品质，搭配RTX4090/i9超频平台必备。',
    taobaoKeyword: '海韵PRIME TX-1000W 钛金全模组', jdKeyword: '海韵TX-1000',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'diypsu002', category: 'psu', brand: '海盗船',
    name: '海盗船 RM850x 全模组金牌电源',
    subtitle: '850W / 80PLUS金牌 / 全模组 / 10年质保',
    price: 799, originalPrice: 1099,
    tags: ['金牌全模组', '850W', '静音'], rating: 4.9, sales: 12000,
    image: '',
    specs: { '功率': '850W', '认证': '80PLUS Gold', '模组': '全模组', '风扇': '135mm半被动散热', '质保': '10年', '输出': '单路12V 70.8A' },
    description: '海盗船RM850x，850W金牌全模组，负载低于40%时风扇停转，极致静音，高品质供电保障。',
    taobaoKeyword: '海盗船RM850x 金牌全模组电源', jdKeyword: '海盗船RM850x',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'diypsu003', category: 'psu', brand: '安钛克',
    name: '安钛克 HCG850 全模组金牌电源',
    subtitle: '850W / 金牌 / 全模组 / 性价比之选',
    price: 499, originalPrice: 699,
    tags: ['金牌', '性价比', '全模组'], rating: 4.7, sales: 28000,
    image: '',
    specs: { '功率': '850W', '认证': '80PLUS Gold', '模组': '全模组', '风扇': '120mm', '质保': '7年' },
    description: '安钛克HCG850，主流装机性价比电源首选，金牌效率，全模组设计，走线整洁，稳定性好。',
    taobaoKeyword: '安钛克HCG850 全模组金牌电源', jdKeyword: '安钛克HCG850',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== DIY配件：散热器 ==========
  {
    id: 'cooler001', category: 'cooler', brand: '猫头鹰',
    name: '猫头鹰 NH-D15 双塔风冷散热器',
    subtitle: '双140mm风扇 / 250W TDP / 风冷之王',
    price: 699, originalPrice: 899,
    tags: ['风冷之王', '极静音', '250W TDP'], rating: 5.0, sales: 4500,
    image: '',
    specs: { '类型': '双塔风冷', '风扇': '双140mm NF-A15', '转速': '300~1500RPM', '噪音': '24.6 dBA', 'TDP': '250W以上', '高度': '165mm', '兼容': 'LGA1700/AM5全平台' },
    description: '猫头鹰NH-D15，风冷散热器天花板，静音极致，冷却能力可对标240水冷，装机信仰之选。',
    taobaoKeyword: '猫头鹰NH-D15 双塔风冷散热器', jdKeyword: '猫头鹰NH-D15',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'cooler002', category: 'cooler', brand: '海盗船',
    name: '海盗船 iCUE H150i ELITE CAPELLIX 360水冷',
    subtitle: '360mm / 三120mm风扇 / RGB水冷',
    price: 1199, originalPrice: 1599,
    tags: ['360水冷', 'RGB灯效', '高性能'], rating: 4.8, sales: 7800,
    image: '',
    specs: { '类型': '一体式水冷AIO', '冷排': '360mm (3x120mm)', '风扇': '三120mm LL120 RGB', '水泵': '磁悬浮泵', '噪音': '最低16 dBA', '兼容': 'LGA1700/AM5全平台' },
    description: '海盗船H150i ELITE，360mm一体式水冷，三个RGB风扇灯效壮观，散热能力压制旗舰处理器。',
    taobaoKeyword: '海盗船H150i ELITE CAPELLIX 360水冷', jdKeyword: '海盗船H150i Elite',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'cooler003', category: 'cooler', brand: '利民',
    name: '利民 Frozen Prism 240 ARGB 一体水冷',
    subtitle: '240mm / ARGB / 高性价比水冷',
    price: 399, originalPrice: 599,
    tags: ['240水冷', 'ARGB', '性价比'], rating: 4.7, sales: 22000,
    image: '',
    specs: { '类型': '一体式水冷AIO', '冷排': '240mm (2x120mm)', '风扇': '双120mm ARGB', '兼容': 'LGA1700/AM5/AM4全平台', '质保': '3年' },
    description: '利民Frozen Prism 240，国产水冷性价比顶流，ARGB灯效绚丽，240水冷压i5/R5绰绰有余。',
    taobaoKeyword: '利民Frozen Prism 240 ARGB水冷', jdKeyword: '利民240水冷 ARGB',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },

  // ========== 散热器扩充（cooler004~cooler011）==========
  {
    id: 'cooler004', category: 'cooler', brand: '利民',
    name: '利民 PA120 SE ARGB 双塔散热器',
    subtitle: '双塔六热管 / 120mm双风扇 / 万能接口',
    price: 199, originalPrice: 279,
    tags: ['双塔风冷', '高性价比', 'ARGB', '压i9'], rating: 4.9, sales: 28000,
    image: '',
    specs: { '类型': '双塔风冷', '热管': '6根6mm铜热管', '风扇': '2x120mm ARGB风扇', '噪音': '≤30dB', '接口': 'LGA1700/1200/115X/AM5/AM4', '高度': '157mm' },
    description: '利民PA120 SE，国产风冷性价比神器，双塔6热管压制i9/R9毫无压力，ARGB灯效绚丽，装机必选。',
    taobaoKeyword: '利民PA120 SE ARGB 双塔散热器', jdKeyword: '利民PA120SE ARGB',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'cooler005', category: 'cooler', brand: '猫头鹰',
    name: '猫头鹰 NOCTUA NH-D15 旗舰双塔风冷',
    subtitle: '双140mm风扇 / 超静音旗舰 / 风冷天花板',
    price: 699, originalPrice: 899,
    tags: ['风冷天花板', '超静音', '双140风扇', '猫头鹰'], rating: 5.0, sales: 4500,
    image: '',
    specs: { '类型': '双塔风冷', '热管': '6根6mm铜热管', '风扇': '2x140mm NF-A15 PWM', '噪音': '≤24.6dB(A)', '接口': 'LGA1700/1200/115X/AM5/AM4', '高度': '165mm' },
    description: '猫头鹰NH-D15，风冷散热器旗舰，超静音媲美水冷性能，全平台支持，终身质保，发烧友必备。',
    taobaoKeyword: '猫头鹰 NOCTUA NH-D15 散热器', jdKeyword: '猫头鹰NH-D15',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'cooler006', category: 'cooler', brand: '酷冷至尊',
    name: '酷冷至尊 大霜塔 V8 GTS ARGB',
    subtitle: '单塔8热管 / 140mm风扇 / 顶级单塔',
    price: 399, originalPrice: 549,
    tags: ['单塔旗舰', '8热管', 'ARGB', '大霜塔'], rating: 4.9, sales: 8900,
    image: '',
    specs: { '类型': '单塔风冷', '热管': '8根6mm铜热管', '风扇': '1x140mm ARGB风扇', '噪音': '≤29dB', '接口': 'LGA1700/1200/115X/AM5/AM4', '高度': '166mm' },
    description: '酷冷至尊大霜塔V8 GTS，单塔8热管旗舰，媲美双塔散热效果，ARGB灯效，适合ITX/紧凑机箱装机。',
    taobaoKeyword: '酷冷至尊大霜塔V8 GTS ARGB散热器', jdKeyword: '大霜塔V8 GTS ARGB',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'cooler007', category: 'cooler', brand: '利民',
    name: '利民 AIO 360 ULTRA ARGB 一体水冷',
    subtitle: '360mm冷排 / 三120mm风扇 / 旗舰水冷',
    price: 699, originalPrice: 999,
    tags: ['360水冷旗舰', '三风扇', 'ARGB', '压满功耗'], rating: 4.9, sales: 6800,
    image: '',
    specs: { '类型': '360mm AIO一体式水冷', '冷排': '360mm (3x120mm)', '风扇': '3x120mm ARGB PWM', '噪音': '≤32dB', '接口': 'LGA1700/1200/115X/AM5/AM4', '质保': '3年' },
    description: '利民AIO 360 ULTRA，360水冷旗舰，三风扇极致散热，压制i9/R9旗舰处理器满血运行，ARGB灯效绚丽。',
    taobaoKeyword: '利民AIO 360 ULTRA ARGB 水冷', jdKeyword: '利民360水冷 ULTRA',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'cooler008', category: 'cooler', brand: '海盗船',
    name: '海盗船 iCUE H150i ELITE LCD 360 水冷',
    subtitle: '360mm冷排 / LCD水冷头显示屏 / 展示旗舰',
    price: 1099, originalPrice: 1499,
    tags: ['360水冷旗舰', 'LCD显示屏', '海盗船', '展示必备'], rating: 4.8, sales: 2100,
    image: '',
    specs: { '类型': '360mm AIO一体式水冷', '冷排': '360mm厚排', '风扇': '3x120mm QL RGB', '水冷头': '2.1英寸IPS LCD彩色显示屏', '接口': 'LGA1700/1200/115X/AM5/AM4', '质保': '5年' },
    description: '海盗船H150i ELITE LCD，水冷头内置2.1英寸IPS彩屏，可显示温度/时钟/GIF动图，展示机箱旗舰之选。',
    taobaoKeyword: '海盗船H150i ELITE LCD 360水冷', jdKeyword: '海盗船H150i LCD',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'cooler009', category: 'cooler', brand: '乔思伯',
    name: '乔思伯 DR-X3 360 ARGB 一体水冷',
    subtitle: '360mm冷排 / 国产性价比 / 三120风扇',
    price: 299, originalPrice: 499,
    tags: ['360水冷', '国产性价比', 'ARGB'], rating: 4.7, sales: 18000,
    image: '',
    specs: { '类型': '360mm AIO一体式水冷', '冷排': '360mm (3x120mm)', '风扇': '3x120mm ARGB PWM', '噪音': '≤30dB', '接口': 'LGA1700/1200/115X/AM5/AM4', '质保': '3年' },
    description: '乔思伯DR-X3 360，国产360水冷性价比标杆，ARGB灯效绚丽，散热效果远超同价位风冷。',
    taobaoKeyword: '乔思伯DR-X3 360 ARGB水冷', jdKeyword: '乔思伯360水冷 ARGB',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'cooler010', category: 'cooler', brand: '利民',
    name: '利民 Frozen Prism 360 ARGB 一体水冷',
    subtitle: '360mm冷排 / 38mm厚排 / 超值旗舰',
    price: 399, originalPrice: 599,
    tags: ['360水冷', '利民', '38mm厚排', 'ARGB'], rating: 4.8, sales: 12000,
    image: '',
    specs: { '类型': '360mm AIO一体式水冷', '冷排': '360mm厚排(38mm厚)', '风扇': '3x120mm Frozen ARGB', '噪音': '≤28dB', '接口': 'LGA1700/AM5/AM4', '质保': '3年' },
    description: '利民Frozen Prism 360，38mm厚冷排散热面积极大，超静音，ARGB三风扇灯效绚烂，性价比极高。',
    taobaoKeyword: '利民Frozen Prism 360 ARGB水冷', jdKeyword: '利民360水冷 Frozen',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  },
  {
    id: 'cooler011', category: 'cooler', brand: '利民',
    name: '利民 AXP90-X47 下压式散热器',
    subtitle: '下压式 / 47mm超低矮 / ITX机箱必备',
    price: 129, originalPrice: 199,
    tags: ['下压式散热', 'ITX专属', '超低矮', '利民'], rating: 4.8, sales: 14000,
    image: '',
    specs: { '类型': '下压式风冷', '热管': '4根6mm铜热管', '风扇': '1x92mm PWM', '高度': '47mm超低矮', '接口': 'LGA1700/1200/115X/AM5/AM4', '噪音': '≤26dB' },
    description: '利民AXP90-X47，下压式散热器小体积标杆，47mm超矮，ITX/MATX小机箱装机必备，4热管散热表现优异。',
    taobaoKeyword: '利民AXP90-X47 下压式散热器', jdKeyword: '利民AXP90 ITX散热',
    taobaoLink: 'https://uland.taobao.com/coupon/edetail?e=xxxx', jdLink: 'https://u.jd.com/xxxx'
  }
]


// ========== 商品分类 ==========
const categories = [
  { id: 'pc',          name: '整机/笔记本', icon: '💻', color: '#4361ee' },
  { id: 'cpu',         name: 'CPU处理器',   icon: '⚙️', color: '#f72585' },
  { id: 'gpu',         name: '显卡',        icon: '🎮', color: '#7209b7' },
  { id: 'motherboard', name: '主板',        icon: '🔧', color: '#2b9348' },
  { id: 'memory',      name: '内存条',      icon: '💾', color: '#3a86ff' },
  { id: 'storage',     name: '固态硬盘',    icon: '💿', color: '#fb8500' },
  { id: 'psu',         name: '电源',        icon: '⚡', color: '#e63946' },
  { id: 'cooler',      name: '散热器',      icon: '❄️', color: '#48cae4' },
  { id: 'case',        name: '机箱',        icon: '🗄️', color: '#6d6875' },
  { id: 'monitor',     name: '显示器',      icon: '🖥', color: '#06d6a0' },
  { id: 'keyboard',    name: '键盘',        icon: '⌨️', color: '#118ab2' },
  { id: 'mouse',       name: '鼠标',        icon: '🖱️', color: '#ef476f' },
  { id: 'headset',     name: '耳机',        icon: '🎧', color: '#ffd166' },
  { id: 'network',     name: '网络设备',    icon: '📡', color: '#06aed5' },
  { id: 'mousepad',    name: '鼠标垫',      icon: '🎯', color: '#9b5de5' },
  { id: 'other',       name: '其他配件',    icon: '🔩', color: '#adb5bd' }
]

// ========== 品牌数据 ==========
const brands = [
  { id: 'intel',      name: 'Intel',   logo: '', desc: '全球最大CPU厂商，酷睿系列处理器',     color: '#0068b5', categories: ['cpu', 'motherboard'] },
  { id: 'amd',        name: 'AMD',     logo: '', desc: '锐龙处理器 + RX显卡，性能价比王',     color: '#ed1c24', categories: ['cpu', 'gpu'] },
  { id: 'nvidia',     name: 'NVIDIA',  logo: '', desc: 'GeForce RTX系列显卡领导者',           color: '#76b900', categories: ['gpu'] },
  { id: 'asus',       name: '华硕',    logo: '', desc: 'ROG/TUF游戏设备全线覆盖',             color: '#e30613', categories: ['gpu', 'motherboard', 'monitor', 'network', 'pc'] },
  { id: 'msi',        name: '微星',    logo: '', desc: 'MSI游戏本/主板/显卡专业制造商',       color: '#e10016', categories: ['gpu', 'motherboard', 'pc'] },
  { id: 'lenovo',     name: '联想',    logo: '', desc: '拯救者/Legion游戏本全球销量冠军',     color: '#e2231a', categories: ['pc'] },
  { id: 'samsung',    name: '三星',    logo: '', desc: 'SSD/内存/显示器三大件顶级品质',       color: '#1428a0', categories: ['storage', 'monitor'] },
  { id: 'kingston',   name: '金士顿',  logo: '', desc: '内存条全球销量第一老牌品牌',           color: '#cc0000', categories: ['ram', 'storage'] },
  { id: 'gskill',     name: '芝奇',    logo: '', desc: '超频内存发烧首选，幻锋戟系列',         color: '#ff0000', categories: ['ram'] },
  { id: 'corsair',    name: '海盗船',  logo: '', desc: '内存/电源/散热/外设全线旗舰品牌',     color: '#f7ec13', categories: ['ram', 'psu', 'cooling', 'keyboard', 'mouse'] },
  { id: 'seasonic',   name: '海韵',    logo: '', desc: '电源行业标杆，10年质保超稳定',         color: '#ff9900', categories: ['psu'] },
  { id: 'noctua',     name: '猫头鹰',  logo: '', desc: '散热器旗舰，奥地利工程精品',           color: '#8b6914', categories: ['cooling'] },
  { id: 'lianli',     name: '联力',    logo: '', desc: '铝制机箱标杆，O11系列经典',            color: '#c0c0c0', categories: ['case'] },
  { id: 'razer',      name: '雷蛇',    logo: '', desc: '电竞外设旗舰，三头蛇全系覆盖',         color: '#00ff00', categories: ['keyboard', 'mouse', 'headset', 'mousepad'] },
  { id: 'logitech',   name: '罗技',    logo: '', desc: 'G系列电竞外设，Pro职业系列',            color: '#00b2ff', categories: ['keyboard', 'mouse', 'headset'] },
  { id: 'steelseries', name: '赛睿',   logo: '', desc: '专业电竞外设，职业选手御用品牌',       color: '#f47920', categories: ['keyboard', 'mouse', 'headset', 'mousepad'] },
  { id: 'sony',       name: '索尼',    logo: '', desc: 'INZONE游戏外设 + PlayStation专用',     color: '#003087', categories: ['headset', 'monitor'] },
  { id: 'lg',         name: 'LG',      logo: '', desc: 'NanoIPS/OLED专业游戏显示器',           color: '#a50034', categories: ['monitor'] },
  { id: 'xiaomi',     name: '小米',    logo: '', desc: 'WiFi路由/显示器，极致性价比',           color: '#ff6900', categories: ['network', 'monitor'] },
  { id: 'tplink',     name: 'TP-Link', logo: '', desc: '路由器/交换机/Mesh组网市场领导者',     color: '#00a650', categories: ['network'] }
]

// ========== 首页轮播图 ==========
const banners = [
  { id: 1, title: '🖥️ 配机向导上线', subtitle: '告诉我预算，一键生成专属配置单', color: '#1a1a2e', link: '/pages/build/build' },
  { id: 2, title: '2024最强游戏本推荐', subtitle: 'RTX 4070/4090 游戏本全系推荐', color: '#0d3b66', link: '/pages/category/category?id=pc' },
  { id: 3, title: '电竞外设品牌馆', subtitle: '雷蛇 罗技 赛睿 海盗船全线齐聚', color: '#2d0050', link: '/pages/brand/brand' },
  { id: 4, title: 'DIY装机配件专区', subtitle: 'CPU主板内存显卡一站式选购', color: '#003333', link: '/pages/build/build' }
]


module.exports = { products, categories, brands, banners }
