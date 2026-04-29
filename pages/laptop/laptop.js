// pages/laptop/laptop.js - 笔记本专区
const app = getApp()

Page({
  data: {
    // 分类Tab
    catTabs: [
      { id: 'all', name: '全部', icon: '💻', count: 105 },
      { id: 'mac', name: 'Mac', icon: '🍎', count: 10 },
      { id: 'game', name: '游戏本', icon: '🎮', count: 20 },
      { id: 'thin', name: '轻薄本', icon: '📚', count: 35 },
      { id: 'thinGame', name: '轻薄游戏本', icon: '🚀', count: 20 },
      { id: 'creator', name: '创作本', icon: '🎨', count: 5 },
      { id: 'biz', name: '商务本', icon: '💼', count: 5 },
      { id: 'stu', name: '学生本', icon: '📖', count: 5 }
    ],
    activeTab: 0,
    
    // 筛选
    sortBy: 'default',
    priceSort: '',
    showPriceRange: false,
    priceRangeIdx: -1,
    priceRangeLabels: ['不限', '5000以下', '5000-8000', '8000-12000', '12000-20000', '20000以上'],
    
    // 购买弹窗
    showBuyModal: false,
    buyModalType: 'taobao',
    buyModalProduct: {},
    buyCountdown: 5,
    buyTimer: null,
    
    // 详情弹窗
    showDetailModal: false,
    selectedLaptop: {},

    // 笔记本数据 - 2026年最新
    laptops: [
      // ============ Mac系列 ============
      {
        id: 'mac001',
        category: 'mac',
        catLabel: 'MacBook Pro',
        catColor: '#1D1D1F',
        brand: 'Apple',
        model: 'MacBook Pro',
        name: 'MacBook Pro 16英寸 M4 Pro',
        subtitle: '专业创作者首选，续航怪兽',
        price: 19999,
        originalPrice: 22999,
        discount: '87',
        rating: 4.9,
        reviewCount: 2860,
        isHot: true,
        isNew: true,
        cpu: 'Apple M4 Pro (14核CPU)',
        gpu: 'M4 Pro 20核GPU',
        memory: '24GB统一内存',
        storage: '512GB SSD',
        screen: '16.2英寸 Liquid Retina XDR',
        refreshRate: '120Hz ProMotion',
        colorGamut: 'P3广色域',
        weight: '2.14kg',
        thickness: '16.8mm',
        battery: '100Wh / 最长24小时',
        color: '深空黑/银色',
        os: 'macOS Sequoia',
        ports: '3x雷雳5/HDMI/SD卡槽',
        topPros: ['续航强劲', '屏幕出色', '性能炸裂'],
        pros: ['Apple M4 Pro芯片，性能相比M3提升约40%', ' Liquid Retina XDR屏幕，1600nit峰值亮度', '最长24小时电池续航，行业最强', '雷雳5接口，数据传输速率高达120Gb/s', '空间音频，六扬声器系统'],
        cons: ['价格较高', '接口数量有限', '不支持Windows原生安装'],
        recommendReason: 'M4 Pro芯片轻松应对8K视频剪辑、3D渲染等专业工作，续航时间更是行业标杆',
        // 新增详细参数
        cpuCores: '14核（12性能核+2能效核）',
        gpuCores: '20核GPU + 16核神经网络引擎',
        memoryType: '统一内存架构，LP DDR5X',
        memoryMax: '最大支持128GB（需定制）',
        storageType: 'PCIe 4.0 NVMe SSD',
        storageSpeed: '读最高7.4GB/s',
        screenResolution: '3456x2234 (254ppi)',
        screenBrightness: 'SDR 1000nit / HDR 1600nit',
        screenContrast: '1000000:1',
        hdrSupport: 'Dolby Vision / HDR10 / HLG',
        refreshRateDetail: '24Hz-120Hz自适应',
        colorDepth: '10亿色',
        cooling: '无风扇被动散热（Apple设计）',
        tdp: 'M4 Pro Max ~67W',
        wifi: 'WiFi 6E (802.11ax) + 蓝牙5.3',
        ethernet: '需使用扩展坞',
        webcam: '1080p FaceTime HD',
        fingerprint: 'Touch ID',
        keyboard: '妙控键盘（背光+触控板）',
        audio: '六扬声器系统+空间音频',
        mic: '录音棚级三麦克风阵列',
        certification: 'EPEAT Gold / Energy Star',
        material: '100%再生铝金属',
        security: 'Apple T2安全芯片 / 安全隔区',
        maxMemorySupport: '128GB',
        maxStorageSupport: '8TB',
        expansionSlots: '无（雷雳5扩展）',
        displayOut: '雷雳5 x3 + HDMI 2.1',
        usbTypeC: '3x雷雳5 (40Gbps)',
        usbA: '无',
        hdmi: '1x HDMI 2.1',
        sdCard: 'SDXC卡槽',
        audioJack: '3.5mm耳机孔',
        powerDelivery: '96W USB-C PD',
        fastCharge: '30分钟充50%',
        batteryCapacity: '100Wh',
        batteryLife: '视频播放最长24小时',
        chargerWatt: '96W USB-C',
        chargerType: 'MagSafe 3磁吸',
        weightDist: '1.62kg（适配器0.28kg）',
        dimensions: '355.7 x 248.1 x 16.8mm',
        military: 'MIL-STD-810H',
        unlock: 'Touch ID指纹解锁',
        aslSupport: '支持Apple Intelligence'
      },
    {
      id: 'mac002',
      category: 'mac',
      catLabel: 'MacBook Pro',
      catColor: '#1D1D1F',
      brand: 'Apple',
      model: 'MacBook Pro',
      name: 'MacBook Pro 14英寸 M4',
      subtitle: '性价比专业本，创意工作利器',
      price: 12999,
      originalPrice: 14999,
      discount: '87',
      rating: 4.8,
      reviewCount: 1980,
      isHot: true,
      isNew: false,
      cpu: 'Apple M4 (10核CPU)',
      gpu: 'M4 10核GPU',
      memory: '16GB统一内存',
      storage: '512GB SSD',
      screen: '14.2英寸 Liquid Retina XDR',
      refreshRate: '120Hz ProMotion',
      colorGamut: 'P3广色域',
      weight: '1.61kg',
      thickness: '15.5mm',
      battery: '72.4Wh / 最长20小时',
      color: '银色/深空黑',
      os: 'macOS Sequoia',
      ports: '3x雷雳4/HDMI/SD卡槽',
      topPros: ['专业性能', '便携性强', '屏幕顶级'],
      pros: ['M4芯片，CPU单核性能业界最强', 'Liquid Retina XDR，1000nit持续亮度', '重量仅1.61kg，便于携带', '支持外接2台6K显示器'],
      cons: ['内存统一架构，扩展性受限', '刘海屏设计', '售价相对较高'],
      recommendReason: '14英寸黄金尺寸，M4芯片性能足以应对日常和专业创作，性价比最高的MacBook Pro'
    },
    {
      id: 'mac003',
      category: 'mac',
      catLabel: 'MacBook Air',
      catColor: '#5856D6',
      brand: 'Apple',
      model: 'MacBook Air',
      name: 'MacBook Air 15英寸 M4',
      subtitle: '大屏轻薄，续航持久',
      price: 10499,
      originalPrice: 11999,
      discount: '88',
      rating: 4.8,
      reviewCount: 1650,
      isHot: false,
      isNew: true,
      cpu: 'Apple M4 (8核CPU)',
      gpu: 'M4 8核GPU',
      memory: '16GB统一内存',
      storage: '256GB SSD',
      screen: '15.3英寸 Liquid Retina',
      refreshRate: '60Hz',
      colorGamut: 'P3广色域',
      weight: '1.51kg',
      thickness: '11.5mm',
      battery: '66.5Wh / 最长18小时',
      color: '午夜色/星光色/银色/深空灰',
      os: 'macOS Sequoia',
      ports: '2x雷雳4',
      topPros: ['超薄设计', '大屏体验', '长续航'],
      pros: ['仅11.5mm厚度，最薄MacBook', '15.3英寸大屏，视野更开阔', 'M4芯片能效比优秀', '无风扇设计，0噪音'],
      cons: ['256GB存储偏小', '仅2个雷雳接口', '无高刷'],
      recommendReason: '追求轻薄与大屏的完美平衡，M4芯片日常办公、追剧、简单剪辑毫无压力'
    },
    {
      id: 'mac004',
      category: 'mac',
      catLabel: 'MacBook Air',
      catColor: '#5856D6',
      brand: 'Apple',
      model: 'MacBook Air',
      name: 'MacBook Air 13英寸 M4',
      subtitle: '极致轻薄，移动办公首选',
      price: 7999,
      originalPrice: 9499,
      discount: '84',
      rating: 4.9,
      reviewCount: 3200,
      isHot: true,
      isNew: false,
      cpu: 'Apple M4 (8核CPU)',
      gpu: 'M4 8核GPU',
      memory: '16GB统一内存',
      storage: '256GB SSD',
      screen: '13.6英寸 Liquid Retina',
      refreshRate: '60Hz',
      colorGamut: 'P3广色域',
      weight: '1.24kg',
      thickness: '11.3mm',
      battery: '53.8Wh / 最长18小时',
      color: '午夜色/星光色/银色/深空灰',
      os: 'macOS Sequoia',
      ports: '2x雷雳4',
      topPros: ['极致轻薄', '续航超强', '静音设计'],
      pros: ['仅1.24kg，全球最轻薄的13寸笔记本之一', 'M4芯片能效比惊人', '无风扇无噪音', 'macOS系统流畅稳定'],
      cons: ['存储256GB偏小', '仅2个接口', '不支持高刷'],
      recommendReason: '移动办公神器，1.24kg超轻机身配合18小时续航，出差旅行毫无负担'
    },
    {
      id: 'mac005',
      category: 'mac',
      catLabel: 'Mac Studio',
      catColor: '#1D1D1F',
      brand: 'Apple',
      model: 'Mac Studio',
      name: 'Mac Studio M4 Max',
      subtitle: '桌面工作站，性能怪兽',
      price: 32999,
      originalPrice: 36999,
      discount: '89',
      rating: 5.0,
      reviewCount: 520,
      isHot: false,
      isNew: true,
      cpu: 'Apple M4 Max (16核CPU)',
      gpu: 'M4 Max 40核GPU',
      memory: '64GB统一内存',
      storage: '1TB SSD',
      screen: '外接显示器（不含）',
      refreshRate: '需外接显示器',
      colorGamut: '-',
      weight: '2.1kg（主机）',
      thickness: '9.5cm（主机）',
      battery: '台式机（需接电）',
      color: '银色',
      os: 'macOS Sequoia',
      ports: '4x雷雳5/2xUSB-C/10Gb以太网',
      topPros: ['性能巅峰', '专业扩展', '静音运行'],
      pros: ['M4 Max芯片，专业级性能', '最高128GB统一内存配置', '6个雷雳5接口，扩展性极强', '静音设计，噪音<10dB'],
      cons: ['非便携设备', '需额外购买显示器', '价格昂贵'],
      recommendReason: '面向专业视频剪辑师、3D艺术家、机器学习工程师的性能工作站'
    },

    // ============ 游戏本系列 ============
    {
      id: 'game001',
      category: 'game',
      catLabel: '发烧旗舰',
      catColor: '#DC2626',
      brand: 'ROG',
      model: '枪神9 Plus超竞版',
      name: 'ROG 枪神9 Plus 超竞版',
      subtitle: 'RTX 5090加持，旗舰游戏本',
      price: 29999,
      originalPrice: 34999,
      discount: '86',
      rating: 4.9,
      reviewCount: 890,
      isHot: true,
      isNew: true,
      cpu: 'Intel i9-25900HX',
      gpu: 'RTX 5090 32GB GDDR7',
      memory: '64GB DDR5 5600',
      storage: '2TB PCIe 5.0 SSD',
      screen: '18英寸 2.5K 240Hz Mini LED',
      refreshRate: '240Hz / 0.3ms',
      colorGamut: '100% DCI-P3',
      weight: '3.4kg',
      thickness: '30.8mm',
      battery: '90Wh',
      color: '冰刃灰/日蚀灰',
      os: 'Windows 11',
      ports: '2x雷雳5/HDMI 2.1/2.5G网口',
      topPros: ['RTX 5090', '240Hz高刷', 'Mini LED'],
      pros: ['RTX 5090旗舰显卡，4K光追无压力', '240Hz Mini LED屏幕，HDR1000', '冰川散热架构3.0，三风扇设计', '单键RGB键盘，手感出色'],
      cons: ['重量达3.4kg', '续航一般', '价格高昂'],
      recommendReason: '2026年旗舰游戏本标杆，RTX 5090配合DLSS 4，任何3A大作都能高画质流畅运行'
    },
    {
      id: 'game002',
      category: 'game',
      catLabel: '高端游戏',
      catColor: '#DC2626',
      brand: '联想',
      model: '拯救者Y9000P',
      name: '联想拯救者 Y9000P 2026',
      subtitle: '性能与散热的完美平衡',
      price: 12999,
      originalPrice: 14999,
      discount: '87',
      rating: 4.8,
      reviewCount: 2560,
      isHot: true,
      isNew: true,
      cpu: 'Intel i9-25800HX',
      gpu: 'RTX 5070 Ti 16GB GDDR7',
      memory: '32GB DDR5 5600',
      storage: '1TB PCIe 5.0 SSD',
      screen: '16英寸 2.5K 240Hz',
      refreshRate: '240Hz / 3ms',
      colorGamut: '100% sRGB',
      weight: '2.7kg',
      thickness: '26.5mm',
      battery: '80Wh',
      color: '碳晶灰/冰魄白',
      os: 'Windows 11',
      ports: 'USB-C/HDMI 2.1/千兆网口',
      topPros: ['性能释放', '散热优秀', '性价比高'],
      pros: ['霜刃Pro散热系统5.0，RTX 5070 Ti满血释放', '240Hz高刷屏，游戏体验出色', 'DDG 2.5智能三模显示', '140W USB-C快充'],
      cons: ['重量较大', '方向键半高', '高负载噪音明显'],
      recommendReason: '追求高性价比的高端游戏本，RTX 5070 Ti畅玩2K分辨率下所有3A大作'
    },
    {
      id: 'game003',
      category: 'game',
      catLabel: '主流游戏',
      catColor: '#DC2626',
      brand: '华硕',
      model: '天选6 Pro',
      name: '华硕天选6 Pro 锐龙版',
      subtitle: 'AMD YES！性价比游戏本',
      price: 8999,
      originalPrice: 9999,
      discount: '90',
      rating: 4.7,
      reviewCount: 3420,
      isHot: true,
      isNew: false,
      cpu: 'AMD R9-9955HX',
      gpu: 'RTX 5070 12GB GDDR7',
      memory: '16GB DDR5 5600',
      storage: '512GB PCIe 5.0 SSD',
      screen: '16英寸 2.5K 165Hz',
      refreshRate: '165Hz / 3ms',
      colorGamut: '100% sRGB',
      weight: '2.3kg',
      thickness: '22.5mm',
      battery: '90Wh',
      color: '日蚀灰/魔幻青',
      os: 'Windows 11',
      ports: 'USB4/HDMI 2.1/microSD',
      topPros: ['AMD旗舰U', '轻薄游戏', '长续航'],
      pros: ['AMD R9-9955HX，16核32线程', '冰川散热，双风扇五热管', '90Wh大电池，支持PD充电', '二次元风格，重量仅2.3kg'],
      cons: ['RTX 5070显存12GB偏小', '165Hz刷新率略低', '高负载温度较高'],
      recommendReason: 'AMD处理器性价比之选，16核处理器配合RTX 5070，游戏和生产力两不误'
    },
    {
      id: 'game004',
      category: 'game',
      catLabel: '甜品级',
      catColor: '#F97316',
      brand: '惠普',
      model: '暗影精灵11',
      name: '惠普暗影精灵11 Plus',
      subtitle: '甜品级游戏本，性价比首选',
      price: 7999,
      originalPrice: 8999,
      discount: '89',
      rating: 4.6,
      reviewCount: 1890,
      isHot: true,
      isNew: false,
      cpu: 'Intel i7-14700HX',
      gpu: 'RTX 5060 Ti 8GB GDDR7',
      memory: '16GB DDR5 5200',
      storage: '512GB PCIe 4.0 SSD',
      screen: '16.1英寸 2K 165Hz',
      refreshRate: '165Hz',
      colorGamut: '100% sRGB',
      weight: '2.4kg',
      thickness: '24.5mm',
      battery: '83Wh',
      color: '黑色',
      os: 'Windows 11',
      ports: 'USB-C/HDMI/miniDP',
      topPros: ['性价比', '配置均衡', '散热不错'],
      pros: ['RTX 5060 Ti甜品级显卡', '酷凉风暴散热技术', '性价比极高', '支持显卡直连'],
      cons: ['屏幕下巴较大', '机身塑料感', '方向键半高'],
      recommendReason: '预算有限的游戏玩家首选，RTX 5060 Ti足以应对1080P和2K分辨率的主流3A大作'
    },
    {
      id: 'game005',
      category: 'game',
      catLabel: '入门游戏',
      catColor: '#F97316',
      brand: '宏碁',
      model: '暗影骑士',
      name: '宏碁暗影骑士·龙 Pro',
      subtitle: '入门游戏本，学生党福音',
      price: 5999,
      originalPrice: 6999,
      discount: '86',
      rating: 4.5,
      reviewCount: 2180,
      isHot: false,
      isNew: false,
      cpu: 'AMD R7-8845H',
      gpu: 'RTX 5060 8GB GDDR7',
      memory: '16GB DDR5 5200',
      storage: '512GB PCIe 4.0 SSD',
      screen: '15.6英寸 144Hz',
      refreshRate: '144Hz',
      colorGamut: '72% NTSC',
      weight: '2.5kg',
      thickness: '26.5mm',
      battery: '57Wh',
      color: '黑色/红色',
      os: 'Windows 11',
      ports: 'USB-C/HDMI/RJ45',
      topPros: ['价格实惠', 'RTX 5060', '入门首选'],
      pros: ['RTX 5060入门级游戏显卡', '144Hz屏幕，流畅游戏', '价格亲民', '扩展性不错'],
      cons: ['屏幕色域一般', '续航较短', '重量较大'],
      recommendReason: '预算5000-6000的游戏玩家首选，RTX 5060配合144Hz屏幕，日常游戏无压力'
    },

    // ============ 轻薄本系列 ============
    {
      id: 'thin001',
      category: 'thin',
      catLabel: '高端商务',
      catColor: '#059669',
      brand: 'ThinkPad',
      model: 'X1 Carbon',
      name: 'ThinkPad X1 Carbon AI 2026',
      subtitle: '商务旗舰，极致轻薄',
      price: 12999,
      originalPrice: 15999,
      discount: '82',
      rating: 4.9,
      reviewCount: 1680,
      isHot: true,
      isNew: true,
      cpu: 'Intel Ultra 7 265H',
      gpu: 'Intel Arc显卡',
      memory: '32GB LPDDR5X',
      storage: '1TB PCIe 5.0 SSD',
      screen: '14英寸 2.8K OLED触控',
      refreshRate: '90Hz',
      colorGamut: '100% DCI-P3',
      weight: '1.12kg',
      thickness: '14.96mm',
      battery: '57Wh / 最长18小时',
      color: '黑色/银色',
      os: 'Windows 11',
      ports: '2x雷雳4/HDMI 2.1/USB-A',
      topPros: ['1.12kg超轻', '2.8K OLED', '小红点'],
      pros: ['碳纤维机身，仅1.12kg', '2.8K OLED触控屏，HDR500', 'ThinkPad经典键盘，手感极佳', 'ThinkShield安全功能'],
      cons: ['散热一般', '接口数量有限', '价格较高'],
      recommendReason: '高端商务人士首选，1.12kg超轻机身配合小红点，适合长时间移动办公'
    },
    {
      id: 'thin002',
      category: 'thin',
      catLabel: '品质办公',
      catColor: '#059669',
      brand: '华为',
      model: 'MateBook X Pro',
      name: '华为MateBook X Pro 2026',
      subtitle: '鸿蒙生态，智慧办公',
      price: 9999,
      originalPrice: 11999,
      discount: '84',
      rating: 4.8,
      reviewCount: 2150,
      isHot: true,
      isNew: true,
      cpu: 'Intel Ultra 9 285H',
      gpu: 'Intel Arc显卡',
      memory: '32GB LPDDR5',
      storage: '1TB PCIe 5.0 SSD',
      screen: '14.2英寸 3.1K OLED柔性屏',
      refreshRate: '120Hz',
      colorGamut: '100% P3',
      weight: '980g',
      thickness: '13.5mm',
      battery: '70Wh / 最长15小时',
      color: '砚黑/宣白/晴蓝',
      os: 'Windows 11',
      ports: '3x雷雳4',
      topPros: ['980g超轻', '3.1K OLED', '华为生态'],
      pros: ['仅980g，业界最轻的14寸笔记本', '3.1K OLED柔性屏，显示效果惊艳', '华为超级终端，多设备协同', '六扬声器，空间音频'],
      cons: ['仅3个雷雳接口', '散热能力有限', '高性能场景受限'],
      recommendReason: '华为生态用户的最佳选择，980g超轻机身配合3.1K OLED，出差办公体验极佳'
    },
    {
      id: 'thin003',
      category: 'thin',
      catLabel: '性价比轻薄',
      catColor: '#059669',
      brand: '小米',
      model: 'Book Pro',
      name: '小米Book Pro 14 2026',
      subtitle: '性价比之选，屏幕出色',
      price: 5499,
      originalPrice: 6499,
      discount: '85',
      rating: 4.7,
      reviewCount: 2890,
      isHot: true,
      isNew: false,
      cpu: 'Intel Ultra 5 125H',
      gpu: 'Intel Arc显卡',
      memory: '16GB LPDDR5',
      storage: '512GB PCIe 4.0 SSD',
      screen: '14英寸 2.8K 90Hz',
      refreshRate: '90Hz',
      colorGamut: '100% sRGB',
      weight: '1.5kg',
      thickness: '15.9mm',
      battery: '56Wh / 最长12小时',
      color: '银色/灰色',
      os: 'Windows 11',
      ports: '2xUSB-C/HDMI/USB-A',
      topPros: ['2.8K屏幕', '性价比', '小米生态'],
      pros: ['2.8K 90Hz IPS屏幕，素质出色', 'Intel Ultra处理器，AI性能提升', '小米妙享，手机电脑协同', '价格亲民'],
      cons: ['续航一般', '重量偏重', '散热噪音明显'],
      recommendReason: '5000元档位屏幕最好的轻薄本，2.8K分辨率配合90Hz，办公娱乐两相宜'
    },
    {
      id: 'thin004',
      category: 'thin',
      catLabel: '大屏轻薄',
      catColor: '#059669',
      brand: '荣耀',
      model: 'MagicBook',
      name: '荣耀MagicBook Pro 16 2026',
      subtitle: '16英寸大屏，办公更爽',
      price: 6999,
      originalPrice: 7999,
      discount: '88',
      rating: 4.7,
      reviewCount: 1560,
      isHot: false,
      isNew: true,
      cpu: 'Intel Ultra 7 155H',
      gpu: 'Intel Arc显卡',
      memory: '24GB LPDDR5',
      storage: '1TB PCIe 4.0 SSD',
      screen: '16英寸 3K 165Hz',
      refreshRate: '165Hz',
      colorGamut: '100% DCI-P3',
      weight: '1.79kg',
      thickness: '17.9mm',
      battery: '75Wh / 最长13小时',
      color: '凝夜色/星光银',
      os: 'Windows 11',
      ports: '2xUSB-C/HDMI/USB-A',
      topPros: ['3K大屏', '165Hz高刷', '荣耀生态'],
      pros: ['16英寸3K分辨率，大屏更舒适', '165Hz高刷，浏览更流畅', '荣耀超级工作台，多设备协同', '75Wh大电池'],
      cons: ['重量1.79kg偏重', '高性能场景受限', '无数字小键盘'],
      recommendReason: '需要大屏办公的用户首选，3K分辨率配合165Hz，表格文档一目了然'
    },
    {
      id: 'thin005',
      category: 'thin',
      catLabel: '超长续航',
      catColor: '#059669',
      brand: 'LG',
      model: 'gram',
      name: 'LG gram 16 2026',
      subtitle: '16英寸大屏，1.2kg超轻',
      price: 8999,
      originalPrice: 9999,
      discount: '90',
      rating: 4.8,
      reviewCount: 980,
      isHot: false,
      isNew: false,
      cpu: 'Intel Ultra 5 125H',
      gpu: 'Intel Arc显卡',
      memory: '16GB LPDDR5',
      storage: '512GB PCIe 4.0 SSD',
      screen: '16英寸 2K IPS',
      refreshRate: '60Hz',
      colorGamut: '99% DCI-P3',
      weight: '1.2kg',
      thickness: '15.7mm',
      battery: '77Wh / 最长24小时',
      color: '白色/黑色',
      os: 'Windows 11',
      ports: '2x雷雳4/HDMI/USB-A',
      topPros: ['1.2kg大屏', '24小时续航', '99% P3'],
      pros: ['16寸仅1.2kg，LG独家轻量化技术', '77Wh电池，官方标称24小时续航', '99% DCI-P3色域，专业级色彩', '通过MIL-STD-810H军规认证'],
      cons: ['60Hz刷新率偏低', '白色机身易脏', '散热一般'],
      recommendReason: '追求大屏与便携的极致平衡，16寸仅1.2kg，配合24小时超长续航，出差神器'
    },

    // ============ 轻薄游戏本系列 ============
    {
      id: 'thinGame001',
      category: 'thinGame',
      catLabel: '轻薄旗舰',
      catColor: '#7C3AED',
      brand: 'ROG',
      model: '幻14 Air',
      name: 'ROG 幻14 Air 2026',
      subtitle: '轻薄与性能完美融合',
      price: 14999,
      originalPrice: 16999,
      discount: '89',
      rating: 4.9,
      reviewCount: 1280,
      isHot: true,
      isNew: true,
      cpu: 'AMD R9 9950HS',
      gpu: 'RTX 5070 Ti 8GB GDDR7',
      memory: '32GB LPDDR5X',
      storage: '1TB PCIe 5.0 SSD',
      screen: '14英寸 2.8K 120Hz OLED',
      refreshRate: '120Hz / 0.2ms',
      colorGamut: '100% DCI-P3',
      weight: '1.5kg',
      thickness: '15.9mm',
      battery: '73Wh',
      color: '铂月白/日蚀灰',
      os: 'Windows 11',
      ports: '2xUSB4/HDMI 2.1/SD卡槽',
      topPros: ['RTX 5070 Ti', '1.5kg轻薄', 'OLED屏幕'],
      pros: ['RTX 5070 Ti轻薄本最强显卡', '2.8K 120Hz OLED，HDR600', 'AMD R9 9950HS能效比优秀', '仅1.5kg，冰川散热3.0'],
      cons: ['价格较高', 'RTX 5070 Ti 8GB显存偏小', '高负载温度较高'],
      recommendReason: '设计师和游戏玩家兼顾的最佳选择，1.5kg便携机身配合RTX 5070 Ti，游戏创作两不误'
    },
    {
      id: 'thinGame002',
      category: 'thinGame',
      catLabel: '性能轻薄',
      catColor: '#7C3AED',
      brand: '联想',
      model: 'ThinkBook 16p',
      name: 'ThinkBook 16p AI 2026',
      subtitle: '创作本标杆，性能强劲',
      price: 9999,
      originalPrice: 11999,
      discount: '84',
      rating: 4.8,
      reviewCount: 1680,
      isHot: true,
      isNew: true,
      cpu: 'Intel i9-25800H',
      gpu: 'RTX 5070 8GB GDDR7',
      memory: '32GB DDR5',
      storage: '1TB PCIe 5.0 SSD',
      screen: '16英寸 3.2K 165Hz Mini LED',
      refreshRate: '165Hz',
      colorGamut: '100% sRGB/P3',
      weight: '2.2kg',
      thickness: '19.9mm',
      battery: '80Wh',
      color: '风暴灰',
      os: 'Windows 11',
      ports: '2x雷雳4/HDMI/SD卡槽',
      topPros: ['3.2K Mini LED', 'RTX 5070', '创作性能'],
      pros: ['3.2K Mini LED屏幕，创意工作利器', 'RTX 5070专业级图形性能', '支持独显直连/混合模式切换', '通过ISV专业认证'],
      cons: ['重量2.2kg偏重', '外观偏商务', '高负载噪音明显'],
      recommendReason: '设计师和内容创作者的首选，3.2K Mini LED屏幕配合RTX 5070，色彩精准性能强劲'
    },
    {
      id: 'thinGame003',
      category: 'thinGame',
      catLabel: 'AMD YES',
      catColor: '#7C3AED',
      brand: '华硕',
      model: '天选Air',
      name: '华硕天选Air 2026',
      subtitle: 'AMD处理器，轻薄游戏本',
      price: 8499,
      originalPrice: 9499,
      discount: '89',
      rating: 4.7,
      reviewCount: 2150,
      isHot: true,
      isNew: false,
      cpu: 'AMD R9 9845HX',
      gpu: 'RTX 5060 Ti 8GB GDDR7',
      memory: '16GB LPDDR5X',
      storage: '512GB PCIe 5.0 SSD',
      screen: '14英寸 2.5K 165Hz',
      refreshRate: '165Hz',
      colorGamut: '100% sRGB',
      weight: '1.46kg',
      thickness: '16.9mm',
      battery: '73Wh',
      color: '月光银/日蚀灰',
      os: 'Windows 11',
      ports: 'USB4/HDMI 2.1/USB-A',
      topPros: ['1.46kg轻薄', 'AMD旗舰U', '高性价比'],
      pros: ['AMD R9 9845HX，处理器性能强劲', '仅1.46kg，轻薄便携', '冰川散热，双风扇四出风口', '直角转型，商务游戏两用'],
      cons: ['RTX 5060 Ti显存8GB', '续航一般', '高负载温度较高'],
      recommendReason: 'AMD YES！R9处理器配合RTX 5060 Ti，1.46kg轻薄机身，性价比极高的全能本'
    },
    {
      id: 'thinGame004',
      category: 'thinGame',
      catLabel: '性价比全能',
      catColor: '#7C3AED',
      brand: '机械革命',
      model: '无界15 Pro',
      name: '机械革命无界15 Pro',
      subtitle: '性价比全能本，学生首选',
      price: 5999,
      originalPrice: 6999,
      discount: '86',
      rating: 4.6,
      reviewCount: 1890,
      isHot: true,
      isNew: false,
      cpu: 'AMD R7 8845HS',
      gpu: 'RTX 5060 8GB GDDR7',
      memory: '16GB DDR5',
      storage: '512GB PCIe 4.0 SSD',
      screen: '15.6英寸 2K 165Hz',
      refreshRate: '165Hz',
      colorGamut: '100% sRGB',
      weight: '1.9kg',
      thickness: '19.5mm',
      battery: '80Wh',
      color: '银色',
      os: 'Windows 11',
      ports: 'USB-C/HDMI/USB-A/RJ45',
      topPros: ['高性价比', '接口丰富', '80Wh大电池'],
      pros: ['RTX 5060甜品级显卡', '80Wh大电池，续航不错', '接口丰富，包括RJ45网口', '支持内存和硬盘扩展'],
      cons: ['重量1.9kg偏重', '品牌知名度较低', '散热一般'],
      recommendReason: '预算有限的全能本用户首选，RTX 5060配合80Wh电池，游戏办公两不误'
    },
    {
      id: 'thinGame005',
      category: 'thinGame',
      catLabel: '小屏旗舰',
      catColor: '#7C3AED',
      brand: '雷蛇',
      model: '灵刃14',
      name: '雷蛇灵刃14 2026',
      subtitle: '14英寸游戏本天花板',
      price: 18999,
      originalPrice: 21999,
      discount: '87',
      rating: 4.9,
      reviewCount: 720,
      isHot: true,
      isNew: true,
      cpu: 'AMD R9 9950HX',
      gpu: 'RTX 5070 Ti 8GB GDDR7',
      memory: '32GB DDR5',
      storage: '1TB PCIe 5.0 SSD',
      screen: '14英寸 2.5K 240Hz Mini LED',
      refreshRate: '240Hz',
      colorGamut: '100% DCI-P3',
      weight: '1.84kg',
      thickness: '17.99mm',
      battery: '80Wh',
      color: '黑色（RGB键盘）',
      os: 'Windows 11',
      ports: '2xUSB4/HDMI 2.1/USB-A',
      topPros: ['240Hz高刷', 'RGB信仰', '旗舰做工'],
      pros: ['240Hz Mini LED，游戏体验顶级', '雷蛇RGB Chroma幻彩键盘', '全铝CNC机身，做工精致', 'AMD R9旗舰处理器'],
      cons: ['价格昂贵', '重量1.84kg', '高负载温度较高'],
      recommendReason: '14英寸游戏本的终极形态，240Hz Mini LED配合雷蛇信仰加成，顶级游戏体验'
    },

    // ============ 更多Mac系列 ============
    {
      id: 'mac006', category: 'mac', catLabel: 'MacBook Air', catColor: '#5856D6',
      brand: 'Apple', model: 'MacBook Air', name: 'MacBook Air 13英寸 M3',
      subtitle: 'M3芯片加持，轻薄便携', price: 8999, originalPrice: 9999, discount: '90',
      rating: 4.8, reviewCount: 4200, isHot: true, isNew: false,
      cpu: 'Apple M3 (8核CPU)', gpu: 'M3 8核GPU', memory: '8GB统一内存', storage: '256GB SSD',
      screen: '13.6英寸 Liquid Retina', refreshRate: '60Hz', colorGamut: 'P3广色域',
      weight: '1.24kg', thickness: '11.3mm', battery: '52.6Wh / 最长18小时',
      color: '午夜色/星光色/银色/深空灰', os: 'macOS Sonoma',
      ports: '2x雷雳4', topPros: ['M3芯片', '轻薄便携', '长续航'],
      pros: ['M3芯片，CPU/GPU性能提升', '支持硬件光追', '支持WiFi 6E'],
      cons: ['8GB内存偏小', '仅2个接口', '无高刷'],
      recommendReason: 'M3芯片加持，入门MacBook的最佳选择，轻薄便携'
    },
    {
      id: 'mac007', category: 'mac', catLabel: 'MacBook Pro', catColor: '#1D1D1F',
      brand: 'Apple', model: 'MacBook Pro', name: 'MacBook Pro 16英寸 M4 Max',
      subtitle: 'Max芯片，专业级性能', price: 27999, originalPrice: 31999, discount: '88',
      rating: 4.9, reviewCount: 680, isHot: false, isNew: true,
      cpu: 'Apple M4 Max (16核CPU)', gpu: 'M4 Max 40核GPU', memory: '36GB统一内存', storage: '1TB SSD',
      screen: '16.2英寸 Liquid Retina XDR', refreshRate: '120Hz ProMotion', colorGamut: 'P3广色域',
      weight: '2.14kg', thickness: '16.8mm', battery: '100Wh / 最长24小时',
      color: '深空黑/银色', os: 'macOS Sequoia',
      ports: '3x雷雳5/HDMI/SD卡槽', topPros: ['M4 Max', '顶级性能', '24小时续航'],
      pros: ['M4 Max芯片，专业级性能', '支持128GB统一内存', '雷雳5接口'],
      cons: ['价格昂贵', '重量较大'],
      recommendReason: '专业视频剪辑、3D渲染首选，M4 Max芯片性能怪兽'
    },
    {
      id: 'mac008', category: 'mac', catLabel: 'MacBook Air', catColor: '#5856D6',
      brand: 'Apple', model: 'MacBook Air', name: 'MacBook Air 15英寸 M3',
      subtitle: '大屏轻薄本，M3芯片', price: 10499, originalPrice: 11999, discount: '88',
      rating: 4.8, reviewCount: 2100, isHot: true, isNew: false,
      cpu: 'Apple M3 (8核CPU)', gpu: 'M3 10核GPU', memory: '8GB统一内存', storage: '256GB SSD',
      screen: '15.3英寸 Liquid Retina', refreshRate: '60Hz', colorGamut: 'P3广色域',
      weight: '1.51kg', thickness: '11.5mm', battery: '66.5Wh / 最长18小时',
      color: '午夜色/星光色/银色/深空灰', os: 'macOS Sonoma',
      ports: '2x雷雳4', topPros: ['15英寸大屏', 'M3芯片', '轻薄'],
      pros: ['15英寸大屏，视野开阔', 'M3芯片性能提升', '重量仅1.51kg'],
      cons: ['无高刷', '8GB内存偏小'],
      recommendReason: '大屏与轻薄兼顾，M3芯片日常办公绰绰有余'
    },
    {
      id: 'mac009', category: 'mac', catLabel: 'MacBook Pro', catColor: '#1D1D1F',
      brand: 'Apple', model: 'MacBook Pro', name: 'MacBook Pro 14英寸 M4 Pro',
      subtitle: '专业创作，14英寸黄金尺寸', price: 16999, originalPrice: 18999, discount: '90',
      rating: 4.9, reviewCount: 1680, isHot: true, isNew: false,
      cpu: 'Apple M4 Pro (12核CPU)', gpu: 'M4 Pro 16核GPU', memory: '18GB统一内存', storage: '512GB SSD',
      screen: '14.2英寸 Liquid Retina XDR', refreshRate: '120Hz ProMotion', colorGamut: 'P3广色域',
      weight: '1.61kg', thickness: '15.5mm', battery: '72.4Wh / 最长20小时',
      color: '银色/深空黑', os: 'macOS Sequoia',
      ports: '3x雷雳4/HDMI/SD卡槽', topPros: ['M4 Pro', '专业性能', '便携'],
      pros: ['M4 Pro芯片，专业级性能', '14英寸黄金尺寸', '支持外接2台6K显示器'],
      cons: ['价格较高', '刘海屏'],
      recommendReason: '14英寸专业创作本，M4 Pro芯片满足大部分专业需求'
    },
    {
      id: 'mac010', category: 'mac', catLabel: 'MacBook Air', catColor: '#5856D6',
      brand: 'Apple', model: 'MacBook Air', name: 'MacBook Air 13英寸 M2',
      subtitle: 'M2芯片，性价比之选', price: 6999, originalPrice: 7999, discount: '87',
      rating: 4.7, reviewCount: 5600, isHot: false, isNew: false,
      cpu: 'Apple M2 (8核CPU)', gpu: 'M2 8核GPU', memory: '8GB统一内存', storage: '256GB SSD',
      screen: '13.6英寸 Liquid Retina', refreshRate: '60Hz', colorGamut: 'P3广色域',
      weight: '1.24kg', thickness: '11.3mm', battery: '52.6Wh / 最长18小时',
      color: '星光色/银色/深空灰/午夜', os: 'macOS Sonoma',
      ports: '2x雷雳4', topPros: ['M2芯片', '极致轻薄', '长续航'],
      pros: ['M2芯片，日常办公无压力', '无风扇设计，0噪音', '1.24kg超轻机身'],
      cons: ['性能不如M3', '8GB内存偏小'],
      recommendReason: '预算有限的Mac入门首选，M2芯片足以应对日常办公'
    },

    // ============ 更多游戏本 ============
    {
      id: 'game006', category: 'game', catLabel: '高端游戏', catColor: '#DC2626',
      brand: '外星人', model: 'm16', name: '外星人 m16 R2',
      subtitle: 'alienware信仰，游戏旗舰', price: 14999, originalPrice: 17999, discount: '84',
      rating: 4.7, reviewCount: 980, isHot: true, isNew: true,
      cpu: 'Intel i9-25800HX', gpu: 'RTX 5070 Ti 16GB GDDR7', memory: '32GB DDR5', storage: '1TB PCIe 5.0 SSD',
      screen: '16英寸 2.5K 240Hz', refreshRate: '240Hz / 3ms', colorGamut: '100% DCI-P3',
      weight: '3.0kg', thickness: '25.4mm', battery: '86Wh',
      color: '星辰白/暗月灰', os: 'Windows 11',
      ports: '2x雷雳4/HDMI 2.1/MiniDP', topPros: ['外星人信仰', '240Hz高刷', '散热强劲'],
      pros: ['外星人标志性设计语言', 'Cryo-Tech超级散热架构', 'Cherry MX机械键盘'],
      cons: ['重量达3kg', '价格昂贵'],
      recommendReason: '外星人信仰玩家的首选，旗舰级游戏体验'
    },
    {
      id: 'game007', category: 'game', catLabel: '性价比游戏', catColor: '#F97316',
      brand: '机械革命', model: '极光Pro', name: '机械革命极光Pro 2026',
      subtitle: 'RTX 5060 Ti，性价比之王', price: 6999, originalPrice: 7999, discount: '87',
      rating: 4.6, reviewCount: 2560, isHot: true, isNew: true,
      cpu: 'Intel i7-14650HX', gpu: 'RTX 5060 Ti 8GB GDDR7', memory: '16GB DDR5', storage: '512GB PCIe 4.0 SSD',
      screen: '16英寸 2K 165Hz', refreshRate: '165Hz', colorGamut: '100% sRGB',
      weight: '2.3kg', thickness: '23.5mm', battery: '63Wh',
      color: '灰色', os: 'Windows 11',
      ports: 'USB-C/HDMI/RJ45', topPros: ['性价比', 'RTX 5060 Ti', '高刷屏'],
      pros: ['RTX 5060 Ti甜品级显卡', '165Hz高色域屏幕', '价格亲民'],
      cons: ['续航一般', '机身塑料感'],
      recommendReason: '6000元档位性价比最高，RTX 5060 Ti畅玩主流3A'
    },
    {
      id: 'game008', category: 'game', catLabel: '旗舰游戏', catColor: '#DC2626',
      brand: 'ROG', model: '魔霸7 Plus', name: 'ROG 魔霸7 Plus 超能版',
      subtitle: 'AMD旗舰，游戏本天花板', price: 21999, originalPrice: 25999, discount: '85',
      rating: 4.9, reviewCount: 720, isHot: true, isNew: true,
      cpu: 'AMD R9 9955HX', gpu: 'RTX 5080 16GB GDDR7', memory: '64GB DDR5', storage: '2TB PCIe 5.0 SSD',
      screen: '17.3英寸 2.5K 240Hz Mini LED', refreshRate: '240Hz / 3ms', colorGamut: '100% DCI-P3',
      weight: '3.0kg', thickness: '28mm', battery: '90Wh',
      color: '灰色', os: 'Windows 11',
      ports: '2xUSB4/HDMI 2.1/RJ45', topPros: ['RTX 5080', 'AMD旗舰U', '240Hz Mini LED'],
      pros: ['RTX 5080旗舰显卡', 'AMD R9 9955HX 16核32线程', '冰川散热3.0'],
      cons: ['重量大', '价格昂贵'],
      recommendReason: 'AMD旗舰游戏本，RTX 5080配合R9处理器，4K光追无压力'
    },
    {
      id: 'game009', category: 'game', catLabel: '主流游戏', catColor: '#F97316',
      brand: '神舟', model: '战神T8', name: '神舟战神T8 2026',
      subtitle: '高性价比，游戏利器', price: 6499, originalPrice: 7499, discount: '87',
      rating: 4.5, reviewCount: 1890, isHot: false, isNew: true,
      cpu: 'Intel i7-14650HX', gpu: 'RTX 5060 8GB GDDR7', memory: '16GB DDR5', storage: '512GB PCIe 4.0 SSD',
      screen: '16英寸 144Hz', refreshRate: '144Hz', colorGamut: '72% NTSC',
      weight: '2.4kg', thickness: '25mm', battery: '54Wh',
      color: '黑色', os: 'Windows 11',
      ports: 'USB-C/HDMI/RJ45', topPros: ['高性价比', 'RTX 5060', '入门首选'],
      pros: ['RTX 5060入门级显卡', '价格实惠', '性能释放不错'],
      cons: ['屏幕色域一般', '续航较短'],
      recommendReason: '神舟性价比之作，5000元档游戏本首选'
    },
    {
      id: 'game010', category: 'game', catLabel: '高端游戏', catColor: '#DC2626',
      brand: '微星', model: '泰坦GE', name: '微星泰坦GE78 HX',
      subtitle: 'RTX 5080，微星旗舰', price: 24999, originalPrice: 28999, discount: '86',
      rating: 4.8, reviewCount: 560, isHot: true, isNew: true,
      cpu: 'Intel i9-25980HX', gpu: 'RTX 5080 16GB GDDR7', memory: '64GB DDR5', storage: '2TB PCIe 5.0 SSD',
      screen: '17英寸 4K 144Hz Mini LED', refreshRate: '144Hz', colorGamut: '100% DCI-P3',
      weight: '3.1kg', thickness: '27mm', battery: '99.9Wh',
      color: '黑色/钛金灰', os: 'Windows 11',
      ports: '2x雷雳4/HDMI 2.1/SD卡槽', topPros: ['RTX 5080', '4K屏幕', '99.9Wh大电池'],
      pros: ['RTX 5080旗舰显卡', '4K 144Hz Mini LED屏幕', '赛睿单键RGB键盘'],
      cons: ['价格极高', '重量达3.1kg'],
      recommendReason: '微星旗舰游戏本，4K分辨率下的极致游戏体验'
    },
    {
      id: 'game011', category: 'game', catLabel: '性价比游戏', catColor: '#F97316',
      brand: '七彩虹', model: '将星X15', name: '七彩虹将星X15 AT 2026',
      subtitle: '国潮设计，性价比之选', price: 5999, originalPrice: 6999, discount: '86',
      rating: 4.5, reviewCount: 1680, isHot: false, isNew: false,
      cpu: 'Intel i7-14650HX', gpu: 'RTX 5060 8GB GDDR7', memory: '16GB DDR5', storage: '512GB PCIe 4.0 SSD',
      screen: '15.6英寸 144Hz', refreshRate: '144Hz', colorGamut: '72% NTSC',
      weight: '2.5kg', thickness: '26.5mm', battery: '54Wh',
      color: '星耀蓝/苍珀蓝/霄汉银', os: 'Windows 11',
      ports: 'USB-C/HDMI/RJ45', topPros: ['国潮设计', 'RTX 5060', '高性价比'],
      pros: ['国潮元素设计语言', 'RTX 5060显卡', '价格实惠'],
      cons: ['屏幕色域一般', '散热一般'],
      recommendReason: '国潮游戏本品牌，5000元档位的性价比选择'
    },
    {
      id: 'game012', category: 'game', catLabel: '主流游戏', catColor: '#F97316',
      brand: '雷神', model: '猎刃15', name: '雷神猎刃15 2026',
      subtitle: '轻薄游戏，高性价比', price: 6499, originalPrice: 7499, discount: '87',
      rating: 4.6, reviewCount: 1280, isHot: true, isNew: true,
      cpu: 'Intel i7-14650HX', gpu: 'RTX 5060 Ti 8GB GDDR7', memory: '16GB DDR5', storage: '512GB PCIe 4.0 SSD',
      screen: '15.6英寸 2K 165Hz', refreshRate: '165Hz', colorGamut: '100% sRGB',
      weight: '2.2kg', thickness: '22mm', battery: '63Wh',
      color: '灰色', os: ' Windows 11',
      ports: 'USB-C/HDMI/RJ45', topPros: ['轻薄', 'RTX 5060 Ti', '高刷新'],
      pros: ['22mm轻薄设计', 'RTX 5060 Ti显卡', '165Hz高刷屏'],
      cons: ['续航一般', '高负载噪音明显'],
      recommendReason: '雷神轻薄游戏本，2.2kg便携机身配合RTX 5060 Ti'
    },
    {
      id: 'game013', category: 'game', catLabel: '旗舰游戏', catColor: '#DC2626',
      brand: '宏碁', model: '掠夺者战斧', name: '宏碁掠夺者战斧18',
      subtitle: 'RTX 5090，旗舰性能', price: 32999, originalPrice: 37999, discount: '87',
      rating: 4.9, reviewCount: 420, isHot: true, isNew: true,
      cpu: 'Intel i9-25900HX', gpu: 'RTX 5090 32GB GDDR7', memory: '64GB DDR5', storage: '2TB PCIe 5.0 SSD',
      screen: '18英寸 4K 120Hz Mini LED', refreshRate: '120Hz', colorGamut: '100% DCI-P3',
      weight: '3.5kg', thickness: '31mm', battery: '90Wh',
      color: '黑色/红色', os: 'Windows 11',
      ports: '2x雷雳5/HDMI 2.1', topPros: ['RTX 5090', '18英寸大屏', '旗舰性能'],
      pros: ['RTX 5090卡皇', '18英寸4K Mini LED', '掠夺者散热系统'],
      cons: ['价格极高', '重量3.5kg'],
      recommendReason: '2026年旗舰游戏本，RTX 5090 32GB显存，4K光追全开'
    },
    {
      id: 'game014', category: 'game', catLabel: '甜品级', catColor: '#F97316',
      brand: '火影', model: 'T6G', name: '火影T6G 2026',
      subtitle: 'RTX 5060 Ti，学生首选', price: 6499, originalPrice: 7499, discount: '87',
      rating: 4.5, reviewCount: 980, isHot: false, isNew: false,
      cpu: 'AMD R7-7745HX', gpu: 'RTX 5060 Ti 8GB GDDR7', memory: '16GB DDR5', storage: '512GB PCIe 4.0 SSD',
      screen: '16英寸 165Hz', refreshRate: '165Hz', colorGamut: '100% sRGB',
      weight: '2.3kg', thickness: '24mm', battery: '63Wh',
      color: '黑色', os: 'Windows 11',
      ports: 'USB-C/HDMI/RJ45', topPros: ['AMD YES', 'RTX 5060 Ti', '高性价比'],
      pros: ['AMD R7处理器', 'RTX 5060 Ti显卡', '性价比高'],
      cons: ['品牌知名度较低', '散热一般'],
      recommendReason: 'AMD处理器搭配RTX 5060 Ti，性价比出色的游戏本'
    },
    {
      id: 'game015', category: 'game', catLabel: '高端游戏', catColor: '#DC2626',
      brand: '技嘉', model: 'AORUS 17', name: '技嘉AORUS 17X',
      subtitle: 'RTX 5080，旗舰电竞', price: 23999, originalPrice: 27999, discount: '86',
      rating: 4.8, reviewCount: 680, isHot: true, isNew: true,
      cpu: 'Intel i9-25800HX', gpu: 'RTX 5080 16GB GDDR7', memory: '32GB DDR5', storage: '1TB PCIe 5.0 SSD',
      screen: '17.3英寸 4K 144Hz', refreshRate: '144Hz', colorGamut: '100% DCI-P3',
      weight: '3.2kg', thickness: '28mm', battery: '99Wh',
      color: '黑色', os: 'Windows 11',
      ports: '2x雷雳4/HDMI 2.1', topPros: ['RTX 5080', '4K屏幕', '99Wh大电池'],
      pros: ['RTX 5080旗舰显卡', '4K 144Hz屏幕', 'WINDFORCE散热'],
      cons: ['重量大', '价格昂贵'],
      recommendReason: '技嘉旗舰游戏本，RTX 5080配合4K屏幕，极致游戏体验'
    },
    {
      id: 'game016', category: 'game', catLabel: '主流游戏', catColor: '#F97316',
      brand: '机械师', model: '曙光16', name: '机械师曙光16 Pro',
      subtitle: 'RTX 5060 Ti，性价比之选', price: 6799, originalPrice: 7999, discount: '85',
      rating: 4.5, reviewCount: 1120, isHot: false, isNew: true,
      cpu: 'Intel i7-14650HX', gpu: 'RTX 5060 Ti 8GB GDDR7', memory: '16GB DDR5', storage: '512GB PCIe 4.0 SSD',
      screen: '16英寸 2K 165Hz', refreshRate: '165Hz', colorGamut: '100% sRGB',
      weight: '2.4kg', thickness: '24mm', battery: '63Wh',
      color: '黑色', os: 'Windows 11',
      ports: 'USB-C/HDMI/RJ45', topPros: ['RTX 5060 Ti', '高刷新', '性价比'],
      pros: ['RTX 5060 Ti甜品显卡', '165Hz高刷屏', '价格实惠'],
      cons: ['续航一般', '机身偏塑料'],
      recommendReason: '机械师性价比游戏本，RTX 5060 Ti满足主流游戏需求'
    },
    {
      id: 'game017', category: 'game', catLabel: '甜品级', catColor: '#F97316',
      brand: '清华同方', model: '极光X', name: '清华同方极光X',
      subtitle: '国产品牌，性价比首选', price: 5499, originalPrice: 6499, discount: '85',
      rating: 4.4, reviewCount: 860, isHot: false, isNew: false,
      cpu: 'AMD R7-7735H', gpu: 'RTX 5060 8GB GDDR7', memory: '16GB DDR5', storage: '512GB PCIe 4.0 SSD',
      screen: '15.6英寸 144Hz', refreshRate: '144Hz', colorGamut: '72% NTSC',
      weight: '2.3kg', thickness: '24mm', battery: '54Wh',
      color: '银色', os: 'Windows 11',
      ports: 'USB-C/HDMI/RJ45', topPros: ['国产', 'RTX 5060', '价格低'],
      pros: ['国产品牌', 'RTX 5060显卡', '5000元档位'],
      cons: ['屏幕色域一般', '品牌知名度低'],
      recommendReason: '5000元档位游戏本，RTX 5060满足入门3A需求'
    },
    {
      id: 'game018', category: 'game', catLabel: '高端游戏', catColor: '#DC2626',
      brand: '玩家国度', model: '幻16', name: 'ROG 幻16 2026',
      subtitle: 'RTX 5080，创作游戏两用', price: 18999, originalPrice: 21999, discount: '87',
      rating: 4.9, reviewCount: 1680, isHot: true, isNew: true,
      cpu: 'Intel i9-25800H', gpu: 'RTX 5080 8GB GDDR7', memory: '32GB DDR5', storage: '1TB PCIe 5.0 SSD',
      screen: '16英寸 2.5K 240Hz Mini LED', refreshRate: '240Hz', colorGamut: '100% DCI-P3',
      weight: '2.0kg', thickness: '19.9mm', battery: '90Wh',
      color: '铂月白/日蚀灰', os: 'Windows 11',
      ports: '2xUSB4/HDMI 2.1/SD卡槽', topPros: ['RTX 5080', '轻薄', 'Mini LED'],
      pros: ['ROG幻系列旗舰', 'RTX 5080仅2kg', '冰川散热3.0'],
      cons: ['RTX 5080显存8GB偏小', '价格较高'],
      recommendReason: 'ROG幻系列旗舰，RTX 5080轻薄设计，创作游戏两不误'
    },
    {
      id: 'game019', category: 'game', catLabel: '主流游戏', catColor: '#F97316',
      brand: '攀升', model: '闪电龙', name: '攀升闪电龙15 Pro',
      subtitle: '轻薄游戏本，高刷新', price: 5999, originalPrice: 6999, discount: '86',
      rating: 4.5, reviewCount: 720, isHot: false, isNew: false,
      cpu: 'Intel i7-14650HX', gpu: 'RTX 5060 8GB GDDR7', memory: '16GB DDR5', storage: '512GB PCIe 4.0 SSD',
      screen: '15.6英寸 2K 165Hz', refreshRate: '165Hz', colorGamut: '100% sRGB',
      weight: '2.0kg', thickness: '19.5mm', battery: '63Wh',
      color: '银色', os: 'Windows 11',
      ports: 'USB-C/HDMI/RJ45', topPros: ['轻薄', 'RTX 5060', '高刷新'],
      pros: ['2kg轻薄设计', 'RTX 5060显卡', '165Hz高刷屏'],
      cons: ['散热一般', '续航较短'],
      recommendReason: '攀升轻薄游戏本，2kg便携配合RTX 5060'
    },
    {
      id: 'game020', category: 'game', catLabel: '甜品级', catColor: '#F97316',
      brand: '小米', model: 'Redmi G Pro', name: '小米Redmi G Pro 2026',
      subtitle: 'RTX 5060 Ti，米系性价比', price: 7299, originalPrice: 8499, discount: '86',
      rating: 4.7, reviewCount: 1890, isHot: true, isNew: true,
      cpu: 'Intel i7-14650HX', gpu: 'RTX 5060 Ti 8GB GDDR7', memory: '16GB DDR5', storage: '512GB PCIe 4.0 SSD',
      screen: '16英寸 2K 240Hz', refreshRate: '240Hz', colorGamut: '100% sRGB',
      weight: '2.4kg', thickness: '25mm', battery: '80Wh',
      color: '灰色', os: 'Windows 11',
      ports: 'USB-C/HDMI/RJ45', topPros: ['米系', 'RTX 5060 Ti', '240Hz'],
      pros: ['小米生态', 'RTX 5060 Ti显卡', '240Hz高刷屏'],
      cons: ['重量偏重', '高负载温度较高'],
      recommendReason: '小米Redmi G Pro系列，RTX 5060 Ti配合240Hz高刷'
    },

    // ============ 更多轻薄本 ============
    {
      id: 'thin006', category: 'thin', catLabel: '性价比轻薄', catColor: '#059669',
      brand: 'ThinkBook', model: 'ThinkBook 14+', name: 'ThinkBook 14+ AI 2026',
      subtitle: '商务轻薄，全能战士', price: 5499, originalPrice: 6499, discount: '85',
      rating: 4.7, reviewCount: 2560, isHot: true, isNew: true,
      cpu: 'Intel Ultra 5 125H', gpu: 'Intel Arc显卡', memory: '16GB LPDDR5', storage: '512GB PCIe 4.0 SSD',
      screen: '14英寸 2.8K 90Hz', refreshRate: '90Hz', colorGamut: '100% sRGB',
      weight: '1.4kg', thickness: '15.9mm', battery: '62Wh / 最长10小时',
      color: '苍岩灰', os: 'Windows 11',
      ports: '2xUSB-C/HDMI/USB-A/RJ45', topPros: ['商务风', '接口丰富', '性价比'],
      pros: ['接口丰富，包括RJ45网口', '2.8K 90Hz屏幕', 'ThinkBook经典商务设计'],
      cons: ['续航一般', '重量偏重'],
      recommendReason: '商务轻薄本首选，接口丰富，ThinkBook口碑一直不错'
    },
    {
      id: 'thin007', category: 'thin', catLabel: '超长续航', catColor: '#059669',
      brand: '惠普', model: '战66', name: '惠普战66七代 2026',
      subtitle: '商务办公，超长续航', price: 4699, originalPrice: 5499, discount: '85',
      rating: 4.6, reviewCount: 3200, isHot: true, isNew: true,
      cpu: 'Intel Ultra 5 125H', gpu: 'Intel Arc显卡', memory: '16GB DDR5', storage: '512GB PCIe 4.0 SSD',
      screen: '14英寸 2.5K 60Hz', refreshRate: '60Hz', colorGamut: '100% sRGB',
      weight: '1.4kg', thickness: '17mm', battery: '56Wh / 最长14小时',
      color: '银色', os: 'Windows 11',
      ports: '2xUSB-C/HDMI/USB-A', topPros: ['续航强', '商务本', '低价'],
      pros: ['14小时超长续航', '19项军规认证', '价格实惠'],
      cons: ['性能释放保守', '无高刷'],
      recommendReason: '商务办公首选，14小时续航满足一天工作需求'
    },
    {
      id: 'thin008', category: 'thin', catLabel: '高端商务', catColor: '#059669',
      brand: 'ThinkPad', model: 'X1 Carbon', name: 'ThinkPad X1 Carbon AI 2026',
      subtitle: '1kg超轻，商务旗舰', price: 15999, originalPrice: 18999, discount: '85',
      rating: 4.9, reviewCount: 1280, isHot: true, isNew: true,
      cpu: 'Intel Ultra 7 265H', gpu: 'Intel Arc显卡', memory: '32GB LPDDR5X', storage: '1TB PCIe 5.0 SSD',
      screen: '14英寸 2.8K OLED触控', refreshRate: '120Hz', colorGamut: '100% DCI-P3',
      weight: '1.12kg', thickness: '14.96mm', battery: '57Wh / 最长15小时',
      color: '黑色/银色', os: 'Windows 11',
      ports: '2x雷雳4/HDMI 2.1/USB-A', topPros: ['1.12kg', 'OLED触控', '小红点'],
      pros: ['碳纤维机身，1.12kg极致轻薄', '2.8K OLED触控屏', 'ThinkPad经典键盘'],
      cons: ['价格较高', '散热一般'],
      recommendReason: '高端商务旗舰，1.12kg超轻机身，小红点情怀'
    },
    {
      id: 'thin009', category: 'thin', catLabel: '大屏轻薄', catColor: '#059669',
      brand: '华为', model: 'MateBook D', name: '华为MateBook D 16 2026',
      subtitle: '16英寸大屏办公本', price: 4999, originalPrice: 5999, discount: '83',
      rating: 4.6, reviewCount: 2890, isHot: true, isNew: true,
      cpu: 'Intel Ultra 5 125H', gpu: 'Intel Arc显卡', memory: '16GB LPDDR5', storage: '512GB PCIe 4.0 SSD',
      screen: '16英寸 1920x1200 60Hz', refreshRate: '60Hz', colorGamut: '100% sRGB',
      weight: '1.68kg', thickness: '17.2mm', battery: '56Wh / 最长10小时',
      color: '深空灰/皓月银', os: 'Windows 11',
      ports: '2xUSB-C/HDMI/USB-A', topPros: ['大屏', '华为生态', '价格实惠'],
      pros: ['16英寸大屏，视野开阔', '华为超级终端', '价格亲民'],
      cons: ['非高分辨率', '重量偏大'],
      recommendReason: '华为大屏办公本，华为生态用户的性价比选择'
    },
    {
      id: 'thin010', category: 'thin', catLabel: '品质办公', catColor: '#059669',
      brand: '华硕', model: '灵耀14', name: '华硕灵耀14 Air',
      subtitle: 'OLED屏幕，轻薄便携', price: 8499, originalPrice: 9999, discount: '85',
      rating: 4.8, reviewCount: 1680, isHot: true, isNew: true,
      cpu: 'Intel Ultra 7 155H', gpu: 'Intel Arc显卡', memory: '16GB LPDDR5', storage: '512GB PCIe 4.0 SSD',
      screen: '14英寸 2.8K 120Hz OLED', refreshRate: '120Hz', colorGamut: '100% DCI-P3',
      weight: '1.2kg', thickness: '13.9mm', battery: '72Wh / 最长14小时',
      color: '夜空蓝/冰川蓝', os: 'Windows 11',
      ports: '2x雷雳4/HDMI/USB-A', topPros: ['OLED', '1.2kg', '14小时续航'],
      pros: ['2.8K 120Hz OLED屏幕', '1.2kg超轻机身', '72Wh大电池'],
      cons: ['无RJ45网口', '性能释放保守'],
      recommendReason: '华硕灵耀系列旗舰，OLED屏幕配合超长续航'
    },
    {
      id: 'thin011', category: 'thin', catLabel: '性价比轻薄', catColor: '#059669',
      brand: '荣耀', model: 'MagicBook X', name: '荣耀MagicBook X 14 Pro',
      subtitle: 'AMD处理器，高性价比', price: 3999, originalPrice: 4499, discount: '89',
      rating: 4.5, reviewCount: 4200, isHot: true, isNew: false,
      cpu: 'AMD R5-7640HS', gpu: 'AMD Radeon 760M', memory: '16GB LPDDR5', storage: '512GB PCIe 4.0 SSD',
      screen: '14英寸 1920x1200 60Hz', refreshRate: '60Hz', colorGamut: '100% sRGB',
      weight: '1.4kg', thickness: '16.5mm', battery: '60Wh / 最长11小时',
      color: '冰河银', os: 'Windows 11',
      ports: '2xUSB-C/HDMI/USB-A', topPros: ['AMD YES', '4000元档', '荣耀生态'],
      pros: ['AMD R5处理器能效比优秀', '荣耀超级工作台', '价格实惠'],
      cons: ['非高分辨率', '性能有限'],
      recommendReason: '4000元档位轻薄本，荣耀生态加持，适合轻度办公'
    },
    {
      id: 'thin012', category: 'thin', catLabel: '超长续航', catColor: '#059669',
      brand: '苹果', model: 'iPad Pro', name: '苹果iPad Pro 13英寸 M4',
      subtitle: '平板生产力，平替笔记本', price: 11499, originalPrice: 13999, discount: '82',
      rating: 4.9, reviewCount: 5800, isHot: true, isNew: true,
      cpu: 'Apple M4 (9核CPU)', gpu: 'M4 10核GPU', memory: '16GB统一内存', storage: '256GB SSD',
      screen: '13英寸 Ultra Retina XDR OLED', refreshRate: '120Hz ProMotion', colorGamut: 'P3广色域',
      weight: '444g', thickness: '5.1mm', battery: '38.99Wh / 最长10小时',
      color: '深空黑/银色', os: 'iPadOS 18',
      ports: '1x雷雳3/USB4', topPros: ['OLED屏幕', 'M4芯片', '超薄设计'],
      pros: ['Ultra Retina XDR OLED屏幕', 'M4芯片性能强劲', '5.1mm超薄设计'],
      cons: ['需另购键盘配件', 'iPadOS系统限制'],
      recommendReason: '平板生产力的天花板，M4芯片配合OLED屏幕'
    },
    {
      id: 'thin013', category: 'thin', catLabel: '品质办公', catColor: '#059669',
      brand: '联想', model: '小新Pro', name: '联想小新Pro 14 AI 2026',
      subtitle: 'Ultra处理器，高性能轻薄', price: 5799, originalPrice: 6799, discount: '85',
      rating: 4.7, reviewCount: 3200, isHot: true, isNew: true,
      cpu: 'Intel Ultra 5 125H', gpu: 'Intel Arc显卡', memory: '16GB LPDDR5', storage: '1TB PCIe 4.0 SSD',
      screen: '14英寸 2.8K 120Hz OLED', refreshRate: '120Hz', colorGamut: '100% DCI-P3',
      weight: '1.4kg', thickness: '15.9mm', battery: '63Wh / 最长10小时',
      color: '鸽子灰/天青蓝', os: 'Windows 11',
      ports: '2x雷雳4/HDMI/USB-A', topPros: ['OLED', 'Ultra处理器', '高刷新'],
      pros: ['2.8K 120Hz OLED屏幕', 'Ultra 5处理器性能释放强', '1.4kg便携'],
      cons: ['续航一般', 'OLED可能有烧屏风险'],
      recommendReason: '小新Pro系列旗舰，OLED屏幕配合Ultra处理器'
    },
    {
      id: 'thin014', category: 'thin', catLabel: '大屏轻薄', catColor: '#059669',
      brand: '华硕', model: '无畏', name: '华硕无畏16 Pro',
      subtitle: '16英寸高性能创作本', price: 6499, originalPrice: 7499, discount: '87',
      rating: 4.7, reviewCount: 1890, isHot: true, isNew: true,
      cpu: 'Intel Ultra 9 185H', gpu: 'RTX 4060 8GB GDDR6', memory: '16GB DDR5', storage: '1TB PCIe 4.0 SSD',
      screen: '16英寸 3.2K 120Hz OLED', refreshRate: '120Hz', colorGamut: '100% DCI-P3',
      weight: '1.8kg', thickness: '17.9mm', battery: '75Wh / 最长10小时',
      color: '银色', os: 'Windows 11',
      ports: '2xUSB-C/HDMI/USB-A/SD卡槽', topPros: ['RTX 4060', 'OLED大屏', '创作本'],
      pros: ['RTX 4060独立显卡', '3.2K OLED屏幕', '支持独显直连'],
      cons: ['重量偏大', '续航一般'],
      recommendReason: '16英寸OLED创作本，RTX 4060满足轻度渲染需求'
    },
    {
      id: 'thin015', category: 'thin', catLabel: '性价比轻薄', catColor: '#059669',
      brand: '宏碁', model: '非凡Go', name: '宏碁非凡Go 14 AI',
      subtitle: 'AMD处理器，超值轻薄', price: 4499, originalPrice: 5299, discount: '85',
      rating: 4.6, reviewCount: 1680, isHot: false, isNew: true,
      cpu: 'AMD R5-8645HS', gpu: 'AMD Radeon 760M', memory: '16GB LPDDR5', storage: '512GB PCIe 4.0 SSD',
      screen: '14英寸 1920x1200 60Hz', refreshRate: '60Hz', colorGamut: '100% sRGB',
      weight: '1.4kg', thickness: '14.9mm', battery: '50Wh / 最长10小时',
      color: '银色', os: 'Windows 11',
      ports: '2xUSB-C/HDMI/USB-A', topPros: ['AMD', '轻薄', '价格低'],
      pros: ['AMD处理器能效比优秀', '1.4kg便携设计', '价格实惠'],
      cons: ['非高分辨率', '性能有限'],
      recommendReason: '4000元档AMD轻薄本，宏碁性价比之作'
    },
    {
      id: 'thin016', category: 'thin', catLabel: '超长续航', catColor: '#059669',
      brand: '微软', model: 'Surface Laptop', name: '微软Surface Laptop 7',
      subtitle: 'Surface AI，骁龙X Elite', price: 9988, originalPrice: 11988, discount: '83',
      rating: 4.7, reviewCount: 1280, isHot: true, isNew: true,
      cpu: '骁龙X Elite', gpu: '骁龙X Elite GPU', memory: '16GB LPDDR5X', storage: '512GB SSD',
      screen: '13.8英寸 PixelSense Flow 120Hz', refreshRate: '120Hz', colorGamut: '100% sRGB',
      weight: '1.34kg', thickness: '17.5mm', battery: '54Wh / 最长22小时',
      color: '亮铂金/典雅黑/沙岩金/蓝宝石', os: 'Windows 11',
      ports: '2xUSB4/USB-A/ Surface Connect', topPros: ['22小时续航', 'Surface设计', 'AI PC'],
      pros: ['骁龙X Elite芯片，22小时超长续航', 'Windows on ARM原生支持', 'Surface标志性设计'],
      cons: ['ARM架构软件兼容性', '价格较高'],
      recommendReason: '微软Surface旗舰，骁龙X Elite芯片实现22小时续航'
    },
    {
      id: 'thin017', category: 'thin', catLabel: '高端商务', catColor: '#059669',
      brand: '戴尔', model: 'XPS 13', name: '戴尔XPS 13 Plus 2026',
      subtitle: '极致轻薄，XPS旗舰', price: 12999, originalPrice: 14999, discount: '87',
      rating: 4.8, reviewCount: 980, isHot: true, isNew: true,
      cpu: 'Intel Ultra 7 258V', gpu: 'Intel Arc显卡', memory: '32GB LPDDR5X', storage: '1TB PCIe 4.0 SSD',
      screen: '13.4英寸 3K 60Hz OLED触控', refreshRate: '60Hz', colorGamut: '100% DCI-P3',
      weight: '1.17kg', thickness: '15mm', battery: '55Wh / 最长14小时',
      color: '铂金银/深黑色', os: 'Windows 11',
      ports: '2x雷雳4', topPros: ['XPS旗舰', 'OLED触控', '极致轻薄'],
      pros: ['XPS标志性超窄边框设计', '3K OLED触控屏', '1.17kg超轻'],
      cons: ['接口极少', '价格昂贵'],
      recommendReason: '戴尔XPS旗舰，极致轻薄设计，商务人士首选'
    },
    {
      id: 'thin018', category: 'thin', catLabel: '品质办公', catColor: '#059669',
      brand: '惠普', model: '星Book Pro', name: '惠普星Book Pro 14 AI',
      subtitle: '薯条LOGO，品质之选', price: 5499, originalPrice: 6499, discount: '85',
      rating: 4.7, reviewCount: 2150, isHot: true, isNew: true,
      cpu: 'Intel Ultra 5 125H', gpu: 'Intel Arc显卡', memory: '16GB LPDDR5', storage: '512GB PCIe 4.0 SSD',
      screen: '14英寸 2.8K 120Hz OLED', refreshRate: '120Hz', colorGamut: '100% DCI-P3',
      weight: '1.4kg', thickness: '17.5mm', battery: '68Wh / 最长12小时',
      color: '月光银/微醺粉/夜航蓝', os: 'Windows 11',
      ports: '2xUSB-C/HDMI/USB-A', topPros: ['薯条LOGO', 'OLED', '品质感'],
      pros: ['薯条LOGO信仰', '2.8K OLED屏幕', '68Wh大电池'],
      cons: ['性能释放保守', '重量偏大'],
      recommendReason: '惠普星系列旗舰，薯条LOGO加持，OLED屏幕'
    },
    {
      id: 'thin019', category: 'thin', catLabel: '性价比轻薄', catColor: '#059669',
      brand: '机械革命', model: '无界14', name: '机械革命无界14 Pro',
      subtitle: 'AMD处理器，高性价比轻薄', price: 3799, originalPrice: 4299, discount: '88',
      rating: 4.5, reviewCount: 2890, isHot: true, isNew: false,
      cpu: 'AMD R7-7735HS', gpu: 'AMD Radeon 680M', memory: '16GB DDR5', storage: '512GB PCIe 4.0 SSD',
      screen: '14英寸 2.8K 120Hz', refreshRate: '120Hz', colorGamut: '100% sRGB',
      weight: '1.47kg', thickness: '16.8mm', battery: '60Wh / 最长10小时',
      color: '银色', os: 'Windows 11',
      ports: '2xUSB-C/HDMI/USB-A', topPros: ['AMD', '高性价比', '高刷新'],
      pros: ['AMD R7处理器', '2.8K 120Hz屏幕', '价格实惠'],
      cons: ['品牌知名度低', '散热一般'],
      recommendReason: '机械革命性价比轻薄本，AMD处理器配合高刷屏'
    },
    {
      id: 'thin020', category: 'thin', catLabel: '大屏轻薄', catColor: '#059669',
      brand: '小米', model: 'Book Pro', name: '小米Book Pro 16 2026',
      subtitle: '16英寸OLED大师屏', price: 7999, originalPrice: 8999, discount: '89',
      rating: 4.8, reviewCount: 1560, isHot: true, isNew: true,
      cpu: 'Intel Ultra 7 155H', gpu: 'Intel Arc显卡', memory: '32GB LPDDR5', storage: '1TB PCIe 4.0 SSD',
      screen: '16英寸 3.2K 165Hz OLED触控', refreshRate: '165Hz', colorGamut: '100% DCI-P3',
      weight: '1.88kg', thickness: '14.9mm', battery: '99Wh / 最长12小时',
      color: '银色', os: 'Windows 11',
      ports: '2x雷雳4/HDMI/USB-A', topPros: ['OLED', '165Hz', '99Wh电池'],
      pros: ['3.2K 165Hz OLED触控屏', '99Wh超大电池', '小米生态'],
      cons: ['重量1.88kg', '价格较高'],
      recommendReason: '小米Book Pro旗舰，3.2K OLED配合165Hz高刷'
    },

    // ============ 更多轻薄游戏本 ============
    {
      id: 'thinGame006', category: 'thinGame', catLabel: '性能轻薄', catColor: '#7C3AED',
      brand: 'ROG', model: '幻16 Air', name: 'ROG 幻16 Air 2026',
      subtitle: 'RTX 5070 Ti，Air系列旗舰', price: 17999, originalPrice: 20999, discount: '86',
      rating: 4.9, reviewCount: 1680, isHot: true, isNew: true,
      cpu: 'AMD R9 9950HS', gpu: 'RTX 5070 Ti 8GB GDDR7', memory: '32GB LPDDR5X', storage: '1TB PCIe 5.0 SSD',
      screen: '16英寸 2.5K 240Hz OLED', refreshRate: '240Hz / 0.2ms', colorGamut: '100% DCI-P3',
      weight: '1.85kg', thickness: '14.9mm', battery: '90Wh',
      color: '铂月白/日蚀灰', os: 'Windows 11',
      ports: '2xUSB4/HDMI 2.1/SD卡槽', topPros: ['RTX 5070 Ti', 'OLED', '1.85kg'],
      pros: ['RTX 5070 Ti轻薄设计', 'OLED 240Hz屏幕', '冰川散热3.0'],
      cons: ['显存8GB偏小', '价格较高'],
      recommendReason: 'ROG幻Air系列旗舰，RTX 5070 Ti配合1.85kg超轻机身'
    },
    {
      id: 'thinGame007', category: 'thinGame', catLabel: 'AMD YES', catColor: '#7C3AED',
      brand: '华硕', model: '天选Air', name: '华硕天选Air 2026',
      subtitle: 'AMD处理器，轻薄全能', price: 7999, originalPrice: 8999, discount: '89',
      rating: 4.7, reviewCount: 2450, isHot: true, isNew: false,
      cpu: 'AMD R9 9845HX', gpu: 'RTX 5060 Ti 8GB GDDR7', memory: '16GB LPDDR5X', storage: '512GB PCIe 5.0 SSD',
      screen: '14英寸 2.5K 165Hz', refreshRate: '165Hz', colorGamut: '100% sRGB',
      weight: '1.46kg', thickness: '16.9mm', battery: '73Wh',
      color: '月光银/日蚀灰', os: 'Windows 11',
      ports: 'USB4/HDMI 2.1/USB-A', topPros: ['AMD旗舰U', '1.46kg', '高性价比'],
      pros: ['AMD R9 9845HX处理器', '冰川散热双风扇', '直角转型设计'],
      cons: ['显存8GB', '续航一般'],
      recommendReason: 'AMD YES！R9处理器配合RTX 5060 Ti，1.46kg极致便携'
    },
    {
      id: 'thinGame008', category: 'thinGame', catLabel: '轻薄旗舰', catColor: '#7C3AED',
      brand: 'ROG', model: '幻14', name: 'ROG 幻14 Air 2026',
      subtitle: 'RTX 5070，14英寸旗舰', price: 13999, originalPrice: 15999, discount: '88',
      rating: 4.8, reviewCount: 1280, isHot: true, isNew: true,
      cpu: 'AMD R9 9950HS', gpu: 'RTX 5070 8GB GDDR7', memory: '32GB LPDDR5X', storage: '1TB PCIe 5.0 SSD',
      screen: '14英寸 2.8K 120Hz OLED', refreshRate: '120Hz / 0.2ms', colorGamut: '100% DCI-P3',
      weight: '1.5kg', thickness: '15.9mm', battery: '73Wh',
      color: '铂月白/日蚀灰', os: 'Windows 11',
      ports: '2xUSB4/HDMI 2.1/SD卡槽', topPros: ['RTX 5070', 'OLED', '1.5kg'],
      pros: ['RTX 5070显卡', '2.8K OLED屏幕', 'AMD能效比优秀'],
      cons: ['14英寸略小', '价格较高'],
      recommendReason: 'ROG幻14 Air旗舰，14英寸便携配合RTX 5070'
    },
    {
      id: 'thinGame009', category: 'thinGame', catLabel: '性价比全能', catColor: '#7C3AED',
      brand: '机械革命', model: '无界15 Pro', name: '机械革命无界15X Pro',
      subtitle: 'AMD处理器，大屏轻薄游戏', price: 6499, originalPrice: 7499, discount: '87',
      rating: 4.6, reviewCount: 1890, isHot: true, isNew: true,
      cpu: 'AMD R7 8845HS', gpu: 'RTX 5060 Ti 8GB GDDR7', memory: '16GB DDR5', storage: '1TB PCIe 4.0 SSD',
      screen: '15.6英寸 2K 165Hz', refreshRate: '165Hz', colorGamut: '100% sRGB',
      weight: '1.9kg', thickness: '19.5mm', battery: '80Wh',
      color: '银色', os: 'Windows 11',
      ports: 'USB-C/HDMI/USB-A/RJ45', topPros: ['AMD', '80Wh电池', '接口丰富'],
      pros: ['AMD R7处理器', '80Wh大电池', '接口丰富包括RJ45'],
      cons: ['品牌知名度低', '重量偏大'],
      recommendReason: '机械革命轻薄游戏本，AMD处理器配合80Wh大电池'
    },
    {
      id: 'thinGame010', category: 'thinGame', catLabel: '小屏旗舰', catColor: '#7C3AED',
      brand: '雷蛇', model: '灵刃14', name: '雷蛇灵刃14 2026',
      subtitle: 'RTX 5070 Ti，14英寸旗舰', price: 16999, originalPrice: 19999, discount: '85',
      rating: 4.9, reviewCount: 680, isHot: true, isNew: true,
      cpu: 'AMD R9 9950HX', gpu: 'RTX 5070 Ti 8GB GDDR7', memory: '32GB DDR5', storage: '1TB PCIe 5.0 SSD',
      screen: '14英寸 2.5K 240Hz Mini LED', refreshRate: '240Hz', colorGamut: '100% DCI-P3',
      weight: '1.84kg', thickness: '17.99mm', battery: '80Wh',
      color: '黑色（RGB键盘）', os: 'Windows 11',
      ports: '2xUSB4/HDMI 2.1/USB-A', topPros: ['雷蛇信仰', '240Hz Mini LED', 'RGB'],
      pros: ['雷蛇RGB Chroma幻彩键盘', '240Hz Mini LED屏幕', 'AMD R9处理器'],
      cons: ['价格昂贵', '重量1.84kg'],
      recommendReason: '雷蛇灵刃14旗舰，240Hz Mini LED配合雷蛇信仰'
    },
    {
      id: 'thinGame011', category: 'thinGame', catLabel: '性能轻薄', catColor: '#7C3AED',
      brand: '联想', model: 'ThinkBook 16p', name: 'ThinkBook 16p AI 2026',
      subtitle: 'RTX 5080，创作本旗舰', price: 13999, originalPrice: 15999, discount: '87',
      rating: 4.8, reviewCount: 1680, isHot: true, isNew: true,
      cpu: 'Intel i9-25800H', gpu: 'RTX 5080 8GB GDDR7', memory: '32GB DDR5', storage: '1TB PCIe 5.0 SSD',
      screen: '16英寸 3.2K 165Hz Mini LED', refreshRate: '165Hz', colorGamut: '100% sRGB/P3',
      weight: '2.2kg', thickness: '19.9mm', battery: '80Wh',
      color: '风暴灰', os: 'Windows 11',
      ports: '2x雷雳4/HDMI/SD卡槽', topPros: ['RTX 5080', 'Mini LED', '创作性能'],
      pros: ['RTX 5080显卡', '3.2K Mini LED屏幕', 'ISV专业认证'],
      cons: ['重量2.2kg', '高负载噪音'],
      recommendReason: 'ThinkBook创作本旗舰，RTX 5080配合3.2K Mini LED'
    },
    {
      id: 'thinGame012', category: 'thinGame', catLabel: 'AMD YES', catColor: '#7C3AED',
      brand: '惠普', model: '暗影精灵SLIM', name: '惠普暗影精灵SLIM 16',
      subtitle: 'AMD处理器，轻薄游戏本', price: 8999, originalPrice: 9999, discount: '90',
      rating: 4.7, reviewCount: 1890, isHot: true, isNew: true,
      cpu: 'AMD R9 9845HX', gpu: 'RTX 5070 8GB GDDR7', memory: '16GB LPDDR5X', storage: '1TB PCIe 5.0 SSD',
      screen: '16英寸 2K 240Hz Mini LED', refreshRate: '240Hz', colorGamut: '100% sRGB',
      weight: '2.1kg', thickness: '19.9mm', battery: '83Wh',
      color: '白色', os: 'Windows 11',
      ports: 'USB4/HDMI 2.1/USB-A', topPros: ['AMD', '240Hz Mini LED', '白色机身'],
      pros: ['AMD R9处理器', '240Hz Mini LED屏幕', '白色高颜值'],
      cons: ['显存8GB', '重量偏大'],
      recommendReason: '惠普暗影精灵SLIM系列，AMD处理器配合240Hz Mini LED'
    },
    {
      id: 'thinGame013', category: 'thinGame', catLabel: '性价比全能', catColor: '#7C3AED',
      brand: '火影', model: 'T6E', name: '火影T6E 2026',
      subtitle: 'AMD处理器，高性价比轻薄', price: 5999, originalPrice: 6999, discount: '86',
      rating: 4.5, reviewCount: 1120, isHot: false, isNew: false,
      cpu: 'AMD R7-7745HX', gpu: 'RTX 5060 8GB GDDR7', memory: '16GB DDR5', storage: '512GB PCIe 4.0 SSD',
      screen: '15.6英寸 2K 165Hz', refreshRate: '165Hz', colorGamut: '100% sRGB',
      weight: '1.9kg', thickness: '20mm', battery: '63Wh',
      color: '灰色', os: 'Windows 11',
      ports: 'USB-C/HDMI/RJ45', topPros: ['AMD', 'RTX 5060', '轻薄'],
      pros: ['AMD R7处理器', 'RTX 5060显卡', '1.9kg便携'],
      cons: ['品牌知名度低', '续航一般'],
      recommendReason: '火影性价比轻薄游戏本，AMD处理器配合RTX 5060'
    },
    {
      id: 'thinGame014', category: 'thinGame', catLabel: '性能轻薄', catColor: '#7C3AED',
      brand: '微星', model: '绝影14', name: '微星绝影14 AI',
      subtitle: 'RTX 5070 Ti，轻薄设计', price: 12999, originalPrice: 14999, discount: '87',
      rating: 4.8, reviewCount: 860, isHot: true, isNew: true,
      cpu: 'Intel i7-14650H', gpu: 'RTX 5070 Ti 8GB GDDR7', memory: '32GB DDR5', storage: '1TB PCIe 4.0 SSD',
      screen: '14英寸 2.8K 120Hz Mini LED', refreshRate: '120Hz', colorGamut: '100% DCI-P3',
      weight: '1.7kg', thickness: '16.5mm', battery: '72Wh',
      color: '星辰蓝/暗宇灰', os: 'Windows 11',
      ports: '2x雷雳4/HDMI/USB-A', topPros: ['RTX 5070 Ti', 'Mini LED', '1.7kg'],
      pros: ['RTX 5070 Ti显卡', '14英寸便携设计', 'Mini LED屏幕'],
      cons: ['显存8GB', '价格较高'],
      recommendReason: '微星绝影系列，RTX 5070 Ti配合1.7kg超轻机身'
    },
    {
      id: 'thinGame015', category: 'thinGame', catLabel: 'AMD YES', catColor: '#7C3AED',
      brand: '机械革命', model: '翼龙15 Pro', name: '机械革命翼龙15 Pro',
      subtitle: 'AMD旗舰，轻薄游戏本', price: 7999, originalPrice: 8999, discount: '89',
      rating: 4.6, reviewCount: 1680, isHot: true, isNew: true,
      cpu: 'AMD R9 9845HX', gpu: 'RTX 5070 8GB GDDR7', memory: '16GB DDR5', storage: '512GB PCIe 4.0 SSD',
      screen: '15.6英寸 2K 240Hz', refreshRate: '240Hz', colorGamut: '100% sRGB',
      weight: '2.0kg', thickness: '19.9mm', battery: '80Wh',
      color: '白色/灰色', os: 'Windows 11',
      ports: 'USB4/HDMI/RJ45', topPros: ['AMD R9', '240Hz', '2.0kg'],
      pros: ['AMD R9 9845HX处理器', '240Hz高刷屏', '2.0kg便携'],
      cons: ['显存8GB', '品牌知名度低'],
      recommendReason: '机械革命翼龙Pro，AMD R9处理器配合240Hz高刷'
    },
    {
      id: 'thinGame016', category: 'thinGame', catLabel: '轻薄旗舰', catColor: '#7C3AED',
      brand: '外星人', model: 'x14', name: '外星人x14 R2',
      subtitle: '外星人最薄，信仰之作', price: 16999, originalPrice: 19999, discount: '85',
      rating: 4.8, reviewCount: 720, isHot: true, isNew: true,
      cpu: 'Intel i7-14650H', gpu: 'RTX 5070 Ti 8GB GDDR7', memory: '32GB LPDDR5', storage: '1TB PCIe 4.0 SSD',
      screen: '14英寸 2K 165Hz', refreshRate: '165Hz', colorGamut: '100% DCI-P3',
      weight: '1.78kg', thickness: '14.5mm', battery: '80Wh',
      color: '星辰白/暗月灰', os: 'Windows 11',
      ports: '2x雷雳4/HDMI/USB-A', topPros: ['外星人信仰', '最薄', 'RTX 5070 Ti'],
      pros: ['外星人x系列最薄设计', 'RTX 5070 Ti显卡', 'Cryo-Tech散热'],
      cons: ['价格昂贵', '显存8GB'],
      recommendReason: '外星人x14系列旗舰，14.5mm极致轻薄'
    },
    {
      id: 'thinGame017', category: 'thinGame', catLabel: '性价比全能', catColor: '#7C3AED',
      brand: '七彩虹', model: '隐星', name: '七彩虹隐星P16 Pro',
      subtitle: 'RTX 5060 Ti，国潮性价比', price: 6499, originalPrice: 7499, discount: '87',
      rating: 4.5, reviewCount: 1280, isHot: false, isNew: false,
      cpu: 'Intel i7-14650HX', gpu: 'RTX 5060 Ti 8GB GDDR7', memory: '16GB DDR5', storage: '512GB PCIe 4.0 SSD',
      screen: '16英寸 2K 165Hz', refreshRate: '165Hz', colorGamut: '100% sRGB',
      weight: '2.3kg', thickness: '25mm', battery: '63Wh',
      color: '星耀蓝', os: 'Windows 11',
      ports: 'USB-C/HDMI/RJ45', topPros: ['国潮设计', 'RTX 5060 Ti', '高性价比'],
      pros: ['国潮元素设计', 'RTX 5060 Ti显卡', '价格实惠'],
      cons: ['重量偏大', '续航一般'],
      recommendReason: '七彩虹隐星系列，国潮设计配合RTX 5060 Ti'
    },
    {
      id: 'thinGame018', category: 'thinGame', catLabel: '性能轻薄', catColor: '#7C3AED',
      brand: '宏碁', model: '掠夺者刀锋', name: '宏碁掠夺者刀锋14',
      subtitle: 'RTX 5070 Ti，轻薄旗舰', price: 11999, originalPrice: 13999, discount: '86',
      rating: 4.8, reviewCount: 980, isHot: true, isNew: true,
      cpu: 'Intel i7-14650H', gpu: 'RTX 5070 Ti 8GB GDDR7', memory: '32GB LPDDR5', storage: '1TB PCIe 5.0 SSD',
      screen: '14英寸 2.8K 120Hz OLED', refreshRate: '120Hz', colorGamut: '100% DCI-P3',
      weight: '1.7kg', thickness: '17.9mm', battery: '73Wh',
      color: '黑色', os: 'Windows 11',
      ports: '2xUSB4/HDMI/USB-A', topPros: ['RTX 5070 Ti', 'OLED', '1.7kg'],
      pros: ['RTX 5070 Ti显卡', '2.8K OLED屏幕', '掠夺者散热系统'],
      cons: ['显存8GB', '价格较高'],
      recommendReason: '宏碁掠夺者刀锋系列，RTX 5070 Ti配合OLED屏幕'
    },
    {
      id: 'thinGame019', category: 'thinGame', catLabel: 'AMD YES', catColor: '#7C3AED',
      brand: '联想', model: '拯救者R9000X', name: '联想拯救者R9000X 2026',
      subtitle: 'AMD处理器，轻薄游戏旗舰', price: 9999, originalPrice: 11999, discount: '83',
      rating: 4.8, reviewCount: 2150, isHot: true, isNew: true,
      cpu: 'AMD R9 9845HX', gpu: 'RTX 5070 Ti 8GB GDDR7', memory: '32GB LPDDR5X', storage: '1TB PCIe 5.0 SSD',
      screen: '16英寸 3.2K 165Hz Mini LED', refreshRate: '165Hz', colorGamut: '100% DCI-P3',
      weight: '2.1kg', thickness: '19.9mm', battery: '80Wh',
      color: '碳晶灰', os: 'Windows 11',
      ports: 'USB4/HDMI/SD卡槽', topPros: ['AMD R9', 'Mini LED', '拯救者信仰'],
      pros: ['AMD R9 9845HX处理器', '3.2K Mini LED屏幕', 'DDG 2.5三模显示'],
      cons: ['重量2.1kg', '高负载温度较高'],
      recommendReason: '联想拯救者R9000X旗舰，AMD处理器配合Mini LED屏幕'
    },
    {
      id: 'thinGame020', category: 'thinGame', catLabel: '性价比全能', catColor: '#7C3AED',
      brand: '神舟', model: '战神S8', name: '神舟战神S8D6',
      subtitle: 'RTX 5060 Ti，价格屠夫', price: 5999, originalPrice: 6999, discount: '86',
      rating: 4.5, reviewCount: 1890, isHot: true, isNew: false,
      cpu: 'Intel i7-14650HX', gpu: 'RTX 5060 Ti 8GB GDDR7', memory: '16GB DDR5', storage: '512GB PCIe 4.0 SSD',
      screen: '15.6英寸 2K 165Hz', refreshRate: '165Hz', colorGamut: '72% NTSC',
      weight: '2.3kg', thickness: '25mm', battery: '63Wh',
      color: '黑色', os: 'Windows 11',
      ports: 'USB-C/HDMI/RJ45', topPros: ['神舟', 'RTX 5060 Ti', '价格低'],
      pros: ['神舟价格屠夫', 'RTX 5060 Ti显卡', '6000元档位'],
      cons: ['屏幕色域一般', '散热一般'],
      recommendReason: '神舟战神S8系列，6000元RTX 5060 Ti游戏本'
    },

    // ============ 商务本系列 ============
    {
      id: 'biz001', category: 'thin', catLabel: '商务本', catColor: '#374151',
      brand: 'ThinkPad', model: 'T14p', name: 'ThinkPad T14p AI 2026',
      subtitle: '工程师系列，强劲性能', price: 8999, originalPrice: 10999, discount: '82',
      rating: 4.8, reviewCount: 1280, isHot: true, isNew: true,
      cpu: 'Intel Ultra 9 185H', gpu: 'Intel Arc显卡', memory: '32GB DDR5', storage: '1TB PCIe 4.0 SSD',
      screen: '14.5英寸 3K 120Hz', refreshRate: '120Hz', colorGamut: '100% sRGB',
      weight: '1.56kg', thickness: '17.7mm', battery: '75Wh / 最长12小时',
      color: '黑色', os: 'Windows 11',
      ports: '2x雷雳4/HDMI/USB-A/RJ45', topPros: ['工程师本', '性能强', '小红点'],
      pros: ['ThinkPad T系列专业血统', '高性能释放', '接口丰富包括RJ45'],
      cons: ['重量偏大', '外观偏商务'],
      recommendReason: 'ThinkPad工程师系列，T14p高性能商务本'
    },
    {
      id: 'biz002', category: 'thin', catLabel: '商务本', catColor: '#374151',
      brand: '惠普', model: '战X', name: '惠普战X Pro 2026',
      subtitle: '高端商务，极致安全', price: 7999, originalPrice: 9499, discount: '84',
      rating: 4.7, reviewCount: 980, isHot: true, isNew: true,
      cpu: 'Intel Ultra 7 155H', gpu: 'Intel Arc显卡', memory: '32GB LPDDR5X', storage: '1TB PCIe 4.0 SSD',
      screen: '14英寸 2.8K 120Hz OLED', refreshRate: '120Hz', colorGamut: '100% DCI-P3',
      weight: '1.38kg', thickness: '17.5mm', battery: '56Wh / 最长14小时',
      color: '银色', os: 'Windows 11',
      ports: '2x雷雳4/HDMI/USB-A', topPros: ['商务安全', 'OLED', 'HP Wolf Security'],
      pros: ['HP Wolf Security安全套件', '2.8K OLED屏幕', '19项军规认证'],
      cons: ['电池容量偏小', '价格较高'],
      recommendReason: '惠普高端商务本，HP Wolf Security安全加持'
    },
    {
      id: 'biz003', category: 'thin', catLabel: '商务本', catColor: '#374151',
      brand: '戴尔', model: 'Latitude', name: '戴尔Latitude 7455',
      subtitle: '商务旗舰，骁龙本', price: 8999, originalPrice: 10499, discount: '86',
      rating: 4.7, reviewCount: 720, isHot: true, isNew: true,
      cpu: '骁龙X Elite', gpu: '骁龙X Elite GPU', memory: '16GB LPDDR5X', storage: '512GB SSD',
      screen: '14英寸 2.2K 60Hz', refreshRate: '60Hz', colorGamut: '100% sRGB',
      weight: '1.4kg', thickness: '17mm', battery: '54Wh / 最长21小时',
      color: '银色', os: 'Windows 11',
      ports: '2xUSB4/USB-A', topPros: ['骁龙', '21小时续航', '轻薄'],
      pros: ['骁龙X Elite芯片', '21小时超长续航', '1.4kg便携'],
      cons: ['ARM架构兼容', '性能释放保守'],
      recommendReason: '戴尔Latitude商务本，骁龙芯片实现21小时续航'
    },
    {
      id: 'biz004', category: 'thin', catLabel: '商务本', catColor: '#374151',
      brand: 'ThinkPad', model: 'E14', name: 'ThinkPad E14 AI 2026',
      subtitle: '入门商务，ThinkPad品质', price: 4999, originalPrice: 5999, discount: '83',
      rating: 4.6, reviewCount: 2890, isHot: true, isNew: true,
      cpu: 'Intel Ultra 5 125H', gpu: 'Intel Arc显卡', memory: '16GB DDR5', storage: '512GB PCIe 4.0 SSD',
      screen: '14英寸 2.2K 60Hz', refreshRate: '60Hz', colorGamut: '100% sRGB',
      weight: '1.44kg', thickness: '17.9mm', battery: '57Wh / 最长10小时',
      color: '黑色', os: 'Windows 11',
      ports: '2xUSB-C/HDMI/USB-A/RJ45', topPros: ['ThinkPad', '小红点', '商务入门'],
      pros: ['ThinkPad经典设计', '小红点指点杆', '价格实惠'],
      cons: ['性能释放保守', '无高刷'],
      recommendReason: 'ThinkPad入门商务本，小红点情怀的性价比选择'
    },
    {
      id: 'biz005', category: 'thin', catLabel: '商务本', catColor: '#374151',
      brand: '华硕', model: '破晓', name: '华硕破晓Pro 14 2026',
      subtitle: '商务设计，实惠之选', price: 5499, originalPrice: 6499, discount: '85',
      rating: 4.6, reviewCount: 1560, isHot: true, isNew: true,
      cpu: 'Intel Ultra 5 125H', gpu: 'Intel Arc显卡', memory: '16GB DDR5', storage: '512GB PCIe 4.0 SSD',
      screen: '14英寸 2.5K 60Hz', refreshRate: '60Hz', colorGamut: '100% sRGB',
      weight: '1.38kg', thickness: '18mm', battery: '63Wh / 最长12小时',
      color: '黑色', os: 'Windows 11',
      ports: '2xUSB-C/HDMI/USB-A', topPros: ['商务本', '实惠', '12小时续航'],
      pros: ['商务设计风格', '63Wh大电池', '价格实惠'],
      cons: ['性能释放保守', '无高刷'],
      recommendReason: '华硕破晓系列商务本，性价比商务办公首选'
    },

    // ============ 学生本系列 ============
    {
      id: 'stu001', category: 'thin', catLabel: '学生本', catColor: '#0891B2',
      brand: '华为', model: 'MateBook D14', name: '华为MateBook D14 SE 2026',
      subtitle: '学生首选，华为生态', price: 3999, originalPrice: 4599, discount: '87',
      rating: 4.5, reviewCount: 4200, isHot: true, isNew: true,
      cpu: 'Intel i5-13420H', gpu: 'Intel UHD显卡', memory: '16GB DDR4', storage: '512GB SSD',
      screen: '14英寸 1920x1200 60Hz', refreshRate: '60Hz', colorGamut: '45% NTSC',
      weight: '1.39kg', thickness: '15.9mm', battery: '56Wh / 最长8小时',
      color: '深空灰/皓月银', os: 'Windows 11',
      ports: 'USB-C/HDMI/USB-A', topPros: ['华为生态', '学生价', '轻薄'],
      pros: ['华为超级终端', '价格实惠', '1.39kg便携'],
      cons: ['性能较弱', '屏幕色域一般'],
      recommendReason: '华为学生本首选，4000元档配合华为生态'
    },
    {
      id: 'stu002', category: 'thin', catLabel: '学生本', catColor: '#0891B2',
      brand: '小米', model: 'RedmiBook', name: '小米RedmiBook 14 2026',
      subtitle: '性价比学生本', price: 3499, originalPrice: 3999, discount: '87',
      rating: 4.5, reviewCount: 3200, isHot: true, isNew: false,
      cpu: 'Intel i5-12450H', gpu: 'Intel UHD显卡', memory: '16GB DDR4', storage: '512GB SSD',
      screen: '14英寸 2.5K 120Hz', refreshRate: '120Hz', colorGamut: '100% sRGB',
      weight: '1.37kg', thickness: '15.9mm', battery: '56Wh / 最长10小时',
      color: '银色/灰色', os: 'Windows 11',
      ports: 'USB-C/HDMI/USB-A', topPros: ['高刷屏', '性价比', '小米生态'],
      pros: ['2.5K 120Hz高刷屏', '价格实惠', '小米妙享'],
      cons: ['CPU性能较弱', '续航一般'],
      recommendReason: '3500元学生本，2.5K高刷屏配合小米生态'
    },
    {
      id: 'stu003', category: 'thin', catLabel: '学生本', catColor: '#0891B2',
      brand: '荣耀', model: 'MagicBook X14', name: '荣耀MagicBook X14 Pro',
      subtitle: 'AMD学生本，荣耀生态', price: 3799, originalPrice: 4299, discount: '88',
      rating: 4.6, reviewCount: 2800, isHot: true, isNew: false,
      cpu: 'AMD R5-7640HS', gpu: 'AMD Radeon 760M', memory: '16GB LPDDR5', storage: '512GB SSD',
      screen: '14英寸 1920x1200 60Hz', refreshRate: '60Hz', colorGamut: '100% sRGB',
      weight: '1.4kg', thickness: '16.5mm', battery: '60Wh / 最长11小时',
      color: '冰河银', os: 'Windows 11',
      ports: 'USB-C/HDMI/USB-A', topPros: ['AMD', '荣耀生态', '续航'],
      pros: ['AMD R5处理器能效比优秀', '荣耀超级工作台', '11小时续航'],
      cons: ['非高分辨率', '性能有限'],
      recommendReason: '荣耀学生本，AMD处理器配合超长续航'
    },
    {
      id: 'stu004', category: 'thin', catLabel: '学生本', catColor: '#0891B2',
      brand: '惠普', model: '星14', name: '惠普星14青春版',
      subtitle: '入门学生本，价格实惠', price: 3299, originalPrice: 3799, discount: '87',
      rating: 4.4, reviewCount: 3890, isHot: false, isNew: false,
      cpu: 'Intel i5-1235U', gpu: 'Intel Iris Xe', memory: '16GB DDR4', storage: '512GB SSD',
      screen: '14英寸 1920x1080 60Hz', refreshRate: '60Hz', colorGamut: '45% NTSC',
      weight: '1.4kg', thickness: '17.9mm', battery: '41Wh / 最长7小时',
      color: '银色/金色', os: 'Windows 11',
      ports: 'USB-C/HDMI/USB-A', topPros: ['价格低', '入门首选', '便携'],
      pros: ['3300元学生本', '1.4kg便携', '满足日常办公'],
      cons: ['性能较弱', '续航一般'],
      recommendReason: '入门学生本首选，3300元满足文档处理需求'
    },
    {
      id: 'stu005', category: 'thin', catLabel: '学生本', catColor: '#0891B2',
      brand: '联想', model: 'IdeaPad', name: '联想IdeaPad 5 2026',
      subtitle: '联想学生本，品质可靠', price: 4199, originalPrice: 4999, discount: '84',
      rating: 4.5, reviewCount: 2560, isHot: true, isNew: false,
      cpu: 'AMD R5-8645HS', gpu: 'AMD Radeon 760M', memory: '16GB LPDDR5', storage: '512GB SSD',
      screen: '14英寸 1920x1200 60Hz', refreshRate: '60Hz', colorGamut: '100% sRGB',
      weight: '1.5kg', thickness: '17mm', battery: '56.6Wh / 最长10小时',
      color: '鸽子灰/雾霾蓝', os: 'Windows 11',
      ports: 'USB-C/HDMI/USB-A', topPros: ['联想品质', 'AMD', '学生价'],
      pros: ['联想品质保证', 'AMD处理器', '价格实惠'],
      cons: ['性能一般', '无高刷'],
      recommendReason: '联想IdeaPad学生本，品质可靠的学生选择'
    },

    // ============ 创作本系列 ============
    {
      id: 'creator001', category: 'thinGame', catLabel: '创作本', catColor: '#EC4899',
      brand: '苹果', model: 'MacBook Pro', name: 'MacBook Pro 16英寸 M4 Max',
      subtitle: '专业创作，巅峰性能', price: 27999, originalPrice: 31999, discount: '88',
      rating: 4.9, reviewCount: 680, isHot: true, isNew: true,
      cpu: 'Apple M4 Max (16核CPU)', gpu: 'M4 Max 40核GPU', memory: '36GB统一内存', storage: '1TB SSD',
      screen: '16.2英寸 Liquid Retina XDR', refreshRate: '120Hz ProMotion', colorGamut: 'P3广色域',
      weight: '2.14kg', thickness: '16.8mm', battery: '100Wh / 最长24小时',
      color: '深空黑/银色', os: 'macOS Sequoia',
      ports: '3x雷雳5/HDMI/SD卡槽', topPros: ['M4 Max', '24小时续航', '专业创作'],
      pros: ['M4 Max芯片专业级性能', 'Liquid Retina XDR屏幕', '24小时续航'],
      cons: ['价格昂贵', 'Windows不原生支持'],
      recommendReason: '专业视频剪辑、3D渲染首选，MacBook Pro旗舰'
    },
    {
      id: 'creator002', category: 'thinGame', catLabel: '创作本', catColor: '#EC4899',
      brand: 'ROG', model: '幻Pro', name: 'ROG 幻16 Pro 2026',
      subtitle: 'RTX 5080，创作游戏两不误', price: 16999, originalPrice: 19999, discount: '85',
      rating: 4.9, reviewCount: 1480, isHot: true, isNew: true,
      cpu: 'Intel i9-25800H', gpu: 'RTX 5080 8GB GDDR7', memory: '32GB DDR5', storage: '1TB PCIe 5.0 SSD',
      screen: '16英寸 2.5K 240Hz Mini LED', refreshRate: '240Hz', colorGamut: '100% DCI-P3',
      weight: '2.0kg', thickness: '19.9mm', battery: '90Wh',
      color: '铂月白/日蚀灰', os: 'Windows 11',
      ports: '2xUSB4/HDMI 2.1/SD卡槽', topPros: ['RTX 5080', 'Mini LED', '创作旗舰'],
      pros: ['RTX 5080显卡', '240Hz Mini LED屏幕', 'ISV认证'],
      cons: ['显存8GB', '价格较高'],
      recommendReason: 'ROG幻Pro系列旗舰，RTX 5080配合Mini LED，创作游戏全能'
    },
    {
      id: 'creator003', category: 'thinGame', catLabel: '创作本', catColor: '#EC4899',
      brand: 'ThinkPad', model: 'P1', name: 'ThinkPad P1 AI 2026',
      subtitle: '移动工作站，专业显卡', price: 22999, originalPrice: 26999, discount: '85',
      rating: 4.8, reviewCount: 580, isHot: false, isNew: true,
      cpu: 'Intel i9-25800H', gpu: 'RTX 5000 Ada 16GB', memory: '32GB DDR5 ECC', storage: '1TB PCIe 4.0 SSD',
      screen: '16英寸 4K 60Hz IPS', refreshRate: '60Hz', colorGamut: '100% Adobe RGB',
      weight: '1.82kg', thickness: '17.7mm', battery: '90Wh',
      color: '黑色', os: 'Windows 11 Pro',
      ports: '2x雷雳4/HDMI/SD卡槽', topPros: ['RTX 5000 Ada', '专业显卡', '工作站'],
      pros: ['NVIDIA RTX 5000 Ada专业显卡', '100% Adobe RGB色域', 'ISV认证'],
      cons: ['价格极高', '无高刷'],
      recommendReason: 'ThinkPad移动工作站，RTX 5000 Ada专业显卡'
    },
    {
      id: 'creator004', category: 'thinGame', catLabel: '创作本', catColor: '#EC4899',
      brand: '微星', model: '创造者', name: '微星创造者17 AI',
      subtitle: 'Mini LED，色彩精准', price: 18999, originalPrice: 21999, discount: '86',
      rating: 4.8, reviewCount: 720, isHot: true, isNew: true,
      cpu: 'Intel i9-25800H', gpu: 'RTX 5070 Ti 8GB GDDR7', memory: '32GB DDR5', storage: '2TB PCIe 5.0 SSD',
      screen: '17英寸 4K 144Hz Mini LED', refreshRate: '144Hz', colorGamut: '100% DCI-P3',
      weight: '2.4kg', thickness: '20mm', battery: '99.9Wh',
      color: '黑色', os: 'Windows 11',
      ports: '2x雷雳4/HDMI/SD卡槽', topPros: ['Mini LED', '4K', '99.9Wh'],
      pros: ['17英寸4K Mini LED屏幕', '99.9Wh超大电池', '微星创作优化'],
      cons: ['重量较大', '价格昂贵'],
      recommendReason: '微星创作本旗舰，17英寸4K Mini LED色彩精准'
    },
    {
      id: 'creator005', category: 'thinGame', catLabel: '创作本', catColor: '#EC4899',
      brand: '华硕', model: 'ProArt', name: '华硕ProArt 创16 2026',
      subtitle: '专业创作，旋钮设计', price: 19999, originalPrice: 22999, discount: '87',
      rating: 4.9, reviewCount: 680, isHot: true, isNew: true,
      cpu: 'AMD R9 9950HX', gpu: 'RTX 5070 Ti 8GB GDDR7', memory: '64GB DDR5', storage: '2TB PCIe 5.0 SSD',
      screen: '16英寸 4K 60Hz OLED触控', refreshRate: '60Hz', colorGamut: '100% DCI-P3',
      weight: '2.4kg', thickness: '21mm', battery: '90Wh',
      color: '黑色', os: 'Windows 11 Pro',
      ports: '2xUSB4/HDMI/SD卡槽', topPros: ['OLED', '旋钮', 'ProArt'],
      pros: ['ASUS Dial物理旋钮', '4K OLED触控屏', 'ProArt专业创作优化'],
      cons: ['重量较大', '价格昂贵'],
      recommendReason: '华硕ProArt创16旗舰，ASUS Dial旋钮提升创作效率'
    }
  ]
  },

  onLoad(options) {
    // 如果从其他页面跳转过来，默认选中对应分类
    if (options.cat) {
      const catMap = { 'mac': 1, 'game': 2, 'thin': 3, 'thinGame': 4 }
      if (catMap[options.cat] !== undefined) {
        this.setData({ activeTab: catMap[options.cat] })
      }
    }
    this.filterLaptops()
  },

  // Tab切换
  onTabChange(e) {
    const idx = e.currentTarget.dataset.idx
    this.setData({ activeTab: idx })
    this.filterLaptops()
  },

  // 价格排序
  onPriceSort() {
    this.setData({ sortBy: 'price', priceSort: 'asc' })
    this.filterLaptops()
  },

  onPriceSortDesc() {
    this.setData({ sortBy: 'price', priceSort: 'desc' })
    this.filterLaptops()
  },

  // 其他排序
  onRatingSort() {
    this.setData({ sortBy: 'rating', priceSort: '' })
    this.filterLaptops()
  },

  onSalesSort() {
    this.setData({ sortBy: 'sales', priceSort: '' })
    this.filterLaptops()
  },

  // 价格区间筛选
  onShowPriceRange() {
    this.setData({ showPriceRange: !this.data.showPriceRange })
  },

  onPriceRangeSelect(e) {
    const idx = e.currentTarget.dataset.idx
    this.setData({ priceRangeIdx: idx, showPriceRange: false })
    this.filterLaptops()
  },

  // 重置筛选
  onResetFilter() {
    this.setData({
      activeTab: 0,
      sortBy: 'default',
      priceSort: '',
      priceRangeIdx: -1,
      showPriceRange: false
    })
    this.filterLaptops()
  },

  // 筛选笔记本
  filterLaptops() {
    let laptops = [...this.data.laptops]
    
    // 分类筛选
    const catTabs = this.data.catTabs
    const activeTab = this.data.activeTab
    if (activeTab > 0) {
      const catId = catTabs[activeTab].id
      laptops = laptops.filter(l => l.category === catId)
    }
    
    // 价格区间筛选
    const priceRangeIdx = this.data.priceRangeIdx
    if (priceRangeIdx > 0) {
      const ranges = [
        null,  // 不限
        [0, 5000],
        [5000, 8000],
        [8000, 12000],
        [12000, 20000],
        [20000, 999999]
      ]
      const range = ranges[priceRangeIdx]
      if (range) {
        laptops = laptops.filter(l => l.price >= range[0] && l.price < range[1])
      }
    }
    
    // 排序
    const sortBy = this.data.sortBy
    const priceSort = this.data.priceSort
    if (sortBy === 'price') {
      laptops.sort((a, b) => priceSort === 'asc' ? a.price - b.price : b.price - a.price)
    } else if (sortBy === 'rating') {
      laptops.sort((a, b) => b.rating - a.rating)
    } else if (sortBy === 'sales') {
      laptops.sort((a, b) => b.reviewCount - a.reviewCount)
    } else {
      // 默认：热门优先，然后新品
      laptops.sort((a, b) => {
        if (a.isHot && !b.isHot) return -1
        if (!a.isHot && b.isHot) return 1
        if (a.isNew && !b.isNew) return -1
        if (!a.isNew && b.isNew) return 1
        return b.rating - a.rating
      })
    }
    
    this.setData({ filteredLaptops: laptops })
  },

  // 点击笔记本卡片
  onLaptopTap(e) {
    const id = e.currentTarget.dataset.id
    const laptop = this.data.laptops.find(l => l.id === id)
    if (laptop) {
      this.setData({ 
        showDetailModal: true,
        selectedLaptop: laptop
      })
    }
  },

  // 关闭详情弹窗
  onCloseDetail() {
    this.setData({ showDetailModal: false })
  },

  // 淘宝购买
  onBuyTaobao(e) {
    const id = e.currentTarget.dataset.id
    const laptop = this.data.laptops.find(l => l.id === id)
    if (laptop) {
      this.copyToClipboard(laptop.taobaoKeyword || laptop.name)
      this.showBuyModal('taobao', laptop)
    }
  },

  // 京东购买
  onBuyJD(e) {
    const id = e.currentTarget.dataset.id
    const laptop = this.data.laptops.find(l => l.id === id)
    if (laptop) {
      this.copyToClipboard(laptop.jdKeyword || laptop.name)
      this.showBuyModal('jd', laptop)
    }
  },

  // 显示购买弹窗
  showBuyModal(type, product) {
    this.setData({
      showBuyModal: true,
      buyModalType: type,
      buyModalProduct: product,
      buyCountdown: 5
    })
    
    // 倒计时
    if (this.data.buyTimer) {
      clearInterval(this.data.buyTimer)
    }
    const timer = setInterval(() => {
      if (this.data.buyCountdown > 1) {
        this.setData({ buyCountdown: this.data.buyCountdown - 1 })
      } else {
        clearInterval(timer)
        this.setData({ showBuyModal: false })
      }
    }, 1000)
    this.setData({ buyTimer: timer })
  },

  // 复制到剪贴板
  copyToClipboard(text) {
    wx.setClipboardData({
      data: text,
      success: () => {
        wx.showToast({ title: '关键词已复制', icon: 'success' })
      }
    })
  },

  // 关闭购买弹窗
  onCloseBuyModal() {
    if (this.data.buyTimer) {
      clearInterval(this.data.buyTimer)
    }
    this.setData({ showBuyModal: false })
  },

  // 查看详情（从购买弹窗）
  onProductTap(e) {
    const id = e.currentTarget.dataset.id
    this.setData({ showBuyModal: false })
    this.onLaptopTap({ currentTarget: { dataset: { id } } })
  }
})
