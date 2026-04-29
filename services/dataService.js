/**
 * 数据服务层
 * 统一封装数据获取、处理和缓存逻辑
 */

const { products, categories, brands, banners } = require('../data/products')
const tbkData = require('../data/products_tbk.js')

// ========== 商品相关 ==========

/**
 * 获取所有商品
 * @returns {Array}
 */
function getAllProducts() {
  return products || []
}

/**
 * 根据ID获取商品
 * @param {string} id - 商品ID
 * @returns {Object|null}
 */
function getProductById(id) {
  if (!id) return null
  return products.find(p => p.id === id) || null
}

/**
 * 根据分类获取商品
 * @param {string} categoryId - 分类ID
 * @returns {Array}
 */
function getProductsByCategory(categoryId) {
  if (!categoryId || categoryId === 'all') {
    return products
  }
  return products.filter(p => p.category === categoryId)
}

/**
 * 搜索商品
 * @param {string} keyword - 搜索关键词
 * @returns {Array}
 */
function searchProducts(keyword) {
  if (!keyword) return []
  const lowerKeyword = keyword.toLowerCase()
  return products.filter(p => {
    const name = (p.name || '').toLowerCase()
    const brand = (p.brand || '').toLowerCase()
    const specs = (p.specs || '').toLowerString()
    return name.includes(lowerKeyword) || 
           brand.includes(lowerKeyword) ||
           specs.includes(lowerKeyword)
  })
}

/**
 * 获取热门商品（按销量排序）
 * @param {number} limit - 数量限制
 * @returns {Array}
 */
function getHotProducts(limit = 6) {
  return products
    .slice()
    .sort((a, b) => (b.sales || 0) - (a.sales || 0))
    .slice(0, limit)
    .map((p, index) => ({ ...p, rank: index + 1 }))
}

/**
 * 获取新品（按更新时间倒序）
 * @param {number} limit - 数量限制
 * @returns {Array}
 */
function getNewProducts(limit = 4) {
  return products.slice(-limit).reverse()
}

/**
 * 获取推荐商品
 * @param {number} limit - 数量限制
 * @returns {Array}
 */
function getFeaturedProducts(limit = 8) {
  return products.filter(p => p.featured).slice(0, limit)
}

// ========== 分类相关 ==========

/**
 * 获取所有分类
 * @returns {Array}
 */
function getAllCategories() {
  return categories || []
}

/**
 * 根据ID获取分类
 * @param {string} id - 分类ID
 * @returns {Object|null}
 */
function getCategoryById(id) {
  if (!id) return null
  return categories.find(c => c.id === id) || null
}

/**
 * 获取分类图标
 * @param {string} categoryId - 分类ID
 * @returns {string}
 */
function getCategoryIcon(categoryId) {
  const iconMap = {
    laptop: '💻',
    pc: '🖥️',
    cpu: '⚙️',
    gpu: '🎮',
    motherboard: '🔧',
    memory: '💾',
    storage: '💿',
    psu: '⚡',
    cooler: '❄️',
    case: '🗄️',
    monitor: '🖥️',
    keyboard: '⌨️',
    mouse: '🖱️',
    headset: '🎧',
    network: '📡',
    mousepad: '🎯',
    other: '🔩'
  }
  return iconMap[categoryId] || '📦'
}

// ========== 品牌相关 ==========

/**
 * 获取所有品牌
 * @returns {Array}
 */
function getAllBrands() {
  return brands || []
}

/**
 * 根据ID获取品牌
 * @param {string} id - 品牌ID
 * @returns {Object|null}
 */
function getBrandById(id) {
  if (!id) return null
  return brands.find(b => b.id === id) || null
}

/**
 * 获取热门品牌
 * @param {number} limit - 数量限制
 * @returns {Array}
 */
function getTopBrands(limit = 8) {
  return brands.slice(0, limit).map(b => ({
    ...b,
    short: b.name.length > 3 ? b.name.slice(0, 3) : b.name
  }))
}

// ========== 轮播图相关 ==========

/**
 * 获取所有轮播图
 * @returns {Array}
 */
function getAllBanners() {
  return banners || []
}

// ========== 淘宝客相关 ==========

/**
 * 获取所有淘宝客商品
 * @returns {Array}
 */
function getAllTbkProducts() {
  return tbkData.products || []
}

/**
 * 根据ID获取淘宝客商品
 * @param {string} id - 商品ID
 * @returns {Object|null}
 */
function getTbkProductById(id) {
  if (!id) return null
  const products = tbkData.products || []
  return products.find(p => p.id === id) || null
}

/**
 * 获取首页展示的淘宝客商品
 * @param {number} limit - 数量限制
 * @returns {Array}
 */
function getTbkHomeProducts(limit = 6) {
  const tbkProducts = tbkData.products || []
  return tbkProducts.slice(0, limit).map(p => ({
    id: p.id,
    name: p.name || '',
    subtitle: p.subtitle || p.brand || '',
    price: p.price || '0',
    originalPrice: p.originalPrice || '',
    pictUrl: p.pictUrl || '',
    category: p.category || 'other',
    taopwd: p.taopwd || '',
    tbkUrl: p.tbkUrl || ''
  }))
}

/**
 * 根据产品名称查找淘口令
 * @param {string} productName - 产品名称
 * @returns {string|null}
 */
function findTaopwdByName(productName) {
  const allTbkProducts = tbkData.products || []
  if (!productName || allTbkProducts.length === 0) return null

  // 提取核心型号
  const modelPatterns = [
    /RTX\s*\d{4}[A-Z]*/i, /RX\s*\d{4}[A-Z]*/i,
    /R[579]-\d{4}[A-Z]*/i, /i[3579]-\d{4}[A-Z]*/i,
    /Ultra\s*\d+/i, /DDR[45]-\d{4}/i
  ]

  let coreModel = null
  for (const pattern of modelPatterns) {
    const match = productName.match(pattern)
    if (match) {
      coreModel = match[0].replace(/\s+/g, '').toUpperCase()
      break
    }
  }

  // 品牌关键词匹配
  const brandPatterns = {
    'ROG': ['枪神', '魔霸', '幻', '灵耀'],
    '拯救者': ['拯救者'],
    '暗影精灵': ['暗影精灵'],
    '天选': ['天选'],
    '游匣': ['游匣'],
    '惠普': ['暗影精灵', '光影精灵'],
    '戴尔': ['游匣', '灵越', ' XPS'],
    '宏碁': ['暗影骑士', '掠夺者']
  }

  let brandKeywords = []
  const upperName = productName.toUpperCase()
  for (const [brand, keywords] of Object.entries(brandPatterns)) {
    if (upperName.includes(brand.toUpperCase())) {
      brandKeywords = keywords.map(k => k.toUpperCase())
      break
    }
  }

  if (!coreModel && brandKeywords.length === 0) return null

  // 排除关键词
  const excludeKeywords = ['二手', '拆机', '矿卡', '矿', '锻炼', '样品', '展示']
  
  for (const tbk of allTbkProducts) {
    if (!tbk.taopwd) continue
    const tbkName = tbk.name.toUpperCase()
    const isExcluded = excludeKeywords.some(kw => tbkName.includes(kw.toUpperCase()))
    if (isExcluded) continue

    // 型号匹配
    if (coreModel) {
      const hasModel = tbkName.replace(/\s+/g, '').includes(coreModel)
      if (hasModel) return tbk.taopwd
    }

    // 品牌+系列匹配
    if (brandKeywords.length > 0) {
      const hasBrand = brandKeywords.some(kw => tbkName.includes(kw))
      if (hasBrand) return tbk.taopwd
    }
  }
  return null
}

// ========== 静态推荐数据 ==========

// 甜品卡数据：颜值/体验导向
const DESSERT_ITEMS = [
  {
    id: 'ms001', brand: '乔思伯', name: '乔思伯 TG360 ARGB 一体水冷',
    subtitle: '360mm水冷 / ARGB冷头 / 高颜值', price: 399, originalPrice: 599, category: '散热器',
    catIcon: '❄️',
    reasons: ['ARGB灯效绚丽，机箱里最靓的仔', '360mm冷排，压住R7/i7绰绰有余', '国产性价比标杆，比同级进口便宜一半']
  },
  {
    id: 'ms002', brand: '乔思伯', name: '乔思伯 D31 MESH ARGB 机箱',
    subtitle: '双面网孔 / 4个ARGB风扇预装', price: 299, originalPrice: 399, category: '机箱',
    catIcon: '📦',
    reasons: ['双面网孔全透，机箱里的风景全看见', '4颗ARGB风扇开箱即亮，省去单独买灯', '不到300元，RGB装机颜值拉满']
  },
  {
    id: 'ms003', brand: '小米', name: '小米 G27i 27英寸 180Hz IPS',
    subtitle: '1080P / 180Hz高刷 / IPS广视角', price: 699, originalPrice: 999, category: '显示器',
    catIcon: '🖥️',
    reasons: ['180Hz高刷丝滑，打游戏反应快半秒', 'IPS广视角，色彩比同价VA显示器好看', '入门电竞显示器最优解，买不亏']
  },
  {
    id: 'ms004', brand: '威刚', name: '威刚 XPG LANCER RGB DDR5内存',
    subtitle: 'DDR5-6000 32GB / 白黑双色可选', price: 699, originalPrice: 899, category: '内存',
    catIcon: '📦',
    reasons: ['黑/白两色可选，搭白色主机颜值爆表', 'RGB灯条效果出众，开机亮起来特好看', 'DDR5高频性价比优选，比同价芝奇更实惠']
  }
]

// 性价比卡数据
const VALUE_ITEMS = [
  {
    id: 'v001', brand: 'AMD', name: 'AMD 锐龙 R7-7800X3D',
    subtitle: '游戏最强CPU', price: 2099, originalPrice: 2699, category: '处理器',
    catIcon: '🔲', valueScore: 96,
    reasons: ['同价Intel i7差距高达30%游戏帧率', '3D V-Cache 96MB，天生为游戏生', '无需超频，开箱即旗舰']
  },
  {
    id: 'v002', brand: '英伟达', name: '技嘉 RTX 4070 Super Eagle OC',
    subtitle: '游戏显卡', price: 3799, originalPrice: 4299, category: '显卡',
    catIcon: '🎮', valueScore: 92,
    reasons: ['比上代4070强42%，仅贵500元', '2K分辨率全特效，120fps无压力', '12GB大显存，未来3-5年够用']
  },
  {
    id: 'v003', brand: 'WD', name: '西数 WD_Black SN850X 1TB',
    subtitle: 'PS5/PC双用 NVMe SSD', price: 699, originalPrice: 999, category: '硬盘',
    catIcon: '💾', valueScore: 90,
    reasons: ['7300MB/s读速，比上代快40%', 'PS5官方兼容认证，装机玩家首选', '每GB仅0.7元，高端SSD最低价']
  }
]

// 装机案例数据
const BUILD_CASES = [
  {
    id: 'case01',
    title: '万元级游戏神机',
    budget: '10000',
    tags: ['畅玩3A', '高性价比', '小白首选'],
    parts: [
      { cat: '处理器', name: 'AMD R7-7800X3D', price: 2499 },
      { cat: '显卡', name: 'RTX 4070 Super', price: 3799 },
      { cat: '主板', name: '华硕B650M', price: 999 },
      { cat: '内存', name: 'DDR5 32GB', price: 699 },
      { cat: '硬盘', name: 'SN850X 1TB', price: 699 }
    ],
    totalPrice: 8695,
    likes: 328,
    views: '2.1万'
  },
  {
    id: 'case02',
    title: '学生党入门主机',
    budget: '5000',
    tags: ['预算有限', '够用就好', '学习娱乐'],
    parts: [
      { cat: '处理器', name: 'Intel i5-13400F', price: 999 },
      { cat: '显卡', name: 'RTX 4060', price: 2199 },
      { cat: '主板', name: '华硕B760M', price: 899 },
      { cat: '内存', name: 'DDR4 16GB', price: 299 },
      { cat: '硬盘', name: '512GB NVMe', price: 299 }
    ],
    totalPrice: 4695,
    likes: 256,
    views: '1.8万'
  },
  {
    id: 'case03',
    title: '设计师创意工作站',
    budget: '15000',
    tags: ['专业创作', '色彩准确', '高效渲染'],
    parts: [
      { cat: '处理器', name: 'AMD R9-7950X', price: 2999 },
      { cat: '显卡', name: 'RTX 4070 Ti', price: 5499 },
      { cat: '主板', name: '华硕X670E', price: 1999 },
      { cat: '内存', name: 'DDR5 64GB', price: 1299 },
      { cat: '硬盘', name: '990PRO 2TB', price: 1299 }
    ],
    totalPrice: 13095,
    likes: 189,
    views: '9800'
  }
]

/**
 * 获取甜品级推荐
 * @returns {Array}
 */
function getDessertItems() {
  return DESSERT_ITEMS
}

/**
 * 获取性价比推荐
 * @returns {Array}
 */
function getValueItems() {
  return VALUE_ITEMS
}

/**
 * 获取装机案例
 * @returns {Array}
 */
function getBuildCases() {
  return BUILD_CASES
}

/**
 * 根据ID查找甜品/性价比商品
 * @param {string} id - 商品ID
 * @returns {Object|null}
 */
function findStaticProductById(id) {
  return DESSERT_ITEMS.find(p => p.id === id) || 
         VALUE_ITEMS.find(p => p.id === id) || 
         null
}

// ========== 导出 ==========

module.exports = {
  // 商品
  getAllProducts,
  getProductById,
  getProductsByCategory,
  searchProducts,
  getHotProducts,
  getNewProducts,
  getFeaturedProducts,
  
  // 分类
  getAllCategories,
  getCategoryById,
  getCategoryIcon,
  
  // 品牌
  getAllBrands,
  getBrandById,
  getTopBrands,
  
  // 轮播图
  getAllBanners,
  
  // 淘宝客
  getAllTbkProducts,
  getTbkProductById,
  getTbkHomeProducts,
  findTaopwdByName,
  
  // 静态推荐
  getDessertItems,
  getValueItems,
  getBuildCases,
  findStaticProductById
}
