/**
 * 全局常量配置
 * 统一管理应用中的常量、枚举和配置项
 */

// ========== 应用信息 ==========
const APP_INFO = {
  name: '装机小助手',
  version: '1.0.0',
  description: '电脑配件导购小程序'
}

// ========== 存储键名 ==========
const STORAGE_KEYS = {
  FAVORITES: 'user_favorites',
  HAS_LAUNCHED: 'has_launched',
  SEARCH_HISTORY: 'search_history',
  SELECTED_CATEGORY: 'selected_category',
  BUILD_CASE: 'selected_build_case'
}

// ========== 分类图标映射 ==========
const CATEGORY_ICONS = {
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

// ========== 颜色主题 ==========
const THEME = {
  primary: '#2563EB',
  primaryDark: '#1D4ED8',
  primaryLight: '#3B82F6',
  success: '#16A34A',
  warning: '#D97706',
  danger: '#EF4444',
  info: '#0891B2',
  purple: '#7C3AED',
  
  // 平台颜色
  taobao: '#FF6633',
  jd: '#CC0000',
  
  // 背景色
  bgPage: '#F5F7FA',
  bgCard: '#FFFFFF',
  bgHover: '#F3F4F6',
  
  // 文字色
  textPrimary: '#111827',
  textSecondary: '#6B7280',
  textMuted: '#9CA3AF',
  
  // 边框色
  border: '#E5E7EB'
}

// ========== 页面配置 ==========
const PAGE_CONFIG = {
  // 首页
  index: {
    hotProductsLimit: 6,
    newProductsLimit: 4,
    topBrandsLimit: 8,
    tbkProductsLimit: 6
  },
  
  // 购买弹窗
  buyModal: {
    countdownSeconds: 8
  },
  
  // 新用户引导
  onboarding: {
    totalSteps: 3,
    storageKey: STORAGE_KEYS.HAS_LAUNCHED
  }
}

// ========== 商品相关常量 ==========
const PRODUCT = {
  // 分类排序权重
  categoryOrder: [
    'laptop', 'pc', 'cpu', 'gpu', 'motherboard', 
    'memory', 'storage', 'psu', 'cooler', 'case', 
    'monitor', 'keyboard', 'mouse', 'headset', 
    'network', 'mousepad', 'other'
  ],
  
  // 排序方式
  sortBy: {
    SALES: 'sales',
    PRICE_ASC: 'price_asc',
    PRICE_DESC: 'price_desc',
    RATING: 'rating'
  }
}

// ========== 淘宝客相关 ==========
const TBK = {
  // 排除关键词
  excludeKeywords: ['二手', '拆机', '矿卡', '矿', '锻炼', '样品', '展示'],
  
  // 型号匹配正则
  modelPatterns: [
    /RTX\s*\d{4}[A-Z]*/i,
    /RX\s*\d{4}[A-Z]*/i,
    /R[579]-\d{4}[A-Z]*/i,
    /i[3579]-\d{4}[A-Z]*/i,
    /Ultra\s*\d+/i,
    /DDR[45]-\d{4}/i
  ],
  
  // 品牌匹配规则
  brandPatterns: {
    'ROG': ['枪神', '魔霸', '幻', '灵耀'],
    '拯救者': ['拯救者'],
    '暗影精灵': ['暗影精灵'],
    '天选': ['天选'],
    '游匣': ['游匣'],
    '惠普': ['暗影精灵', '光影精灵'],
    '戴尔': ['游匣', '灵越', ' XPS'],
    '宏碁': ['暗影骑士', '掠夺者']
  }
}

// ========== 配机向导配置 ==========
const BUILD = {
  // 预算档位
  budgets: [
    { value: 3000, label: '3000元', desc: '入门级' },
    { value: 5000, label: '5000元', desc: '主流级' },
    { value: 8000, label: '8000元', desc: '性能级' },
    { value: 12000, label: '12000元', desc: '高端级' },
    { value: 15000, label: '15000元+', desc: '旗舰级' }
  ],
  
  // 用途选项
  purposes: [
    { id: 'gaming', label: '游戏电竞', icon: '🎮', desc: '3A大作、电竞网游' },
    { id: 'office', label: '办公学习', icon: '💼', desc: '文档处理、网页浏览' },
    { id: 'design', label: '设计创作', icon: '🎨', desc: '视频剪辑、3D渲染' },
    { id: 'programming', label: '编程开发', icon: '💻', desc: '代码编写、虚拟机' },
    { id: 'streaming', label: '直播推流', icon: '📺', desc: '游戏直播、视频录制' }
  ],
  
  // 配件类别顺序
  componentOrder: ['cpu', 'gpu', 'motherboard', 'memory', 'storage', 'cooler', 'case', 'psu']
}

// ========== 性能跑分数据库 ==========
const BENCHMARK = {
  // CPU跑分（鲁大师参考）
  cpu: [
    { id: 'cpu001', name: 'Intel Ultra 9 285K', score: 128500, rank: 1, socket: 'LGA1851', tdp: 125 },
    { id: 'cpu002', name: 'AMD R9 9950X3D', score: 118500, rank: 2, socket: 'AM5', tdp: 170 },
    { id: 'cpu003', name: 'Intel Ultra 7 265K', score: 98600, rank: 3, socket: 'LGA1851', tdp: 125 },
    { id: 'cpu004', name: 'AMD R7 9800X3D', score: 92500, rank: 4, socket: 'AM5', tdp: 120 },
    { id: 'cpu005', name: 'Intel Ultra 5 245K', score: 75600, rank: 5, socket: 'LGA1851', tdp: 125 },
    { id: 'cpu006', name: 'AMD R5 9600X', score: 68200, rank: 6, socket: 'AM5', tdp: 65 },
    { id: 'cpu007', name: 'Intel i7-14700K', score: 85600, rank: 7, socket: 'LGA1700', tdp: 125 },
    { id: 'cpu008', name: 'AMD R7-7800X3D', score: 82000, rank: 8, socket: 'AM5', tdp: 120 },
    { id: 'cpu009', name: 'AMD R5-7600X', score: 56800, rank: 9, socket: 'AM5', tdp: 105 },
    { id: 'cpu010', name: 'Intel i5-13400F', score: 42800, rank: 10, socket: 'LGA1700', tdp: 65 }
  ],
  
  // GPU跑分
  gpu: [
    { id: 'gpu001', name: 'RTX 5090', score: 298500, rank: 1, tdp: 575 },
    { id: 'gpu002', name: 'RTX 5080', score: 218500, rank: 2, tdp: 360 },
    { id: 'gpu003', name: 'AMD RX 9070 XT', score: 178200, rank: 3, tdp: 304 },
    { id: 'gpu004', name: 'RTX 5070 Ti', score: 158500, rank: 4, tdp: 300 },
    { id: 'gpu005', name: 'AMD RX 9070', score: 138200, rank: 5, tdp: 220 },
    { id: 'gpu006', name: 'RTX 5070', score: 118500, rank: 6, tdp: 250 },
    { id: 'gpu007', name: 'RTX 5060 Ti', score: 88500, rank: 7, tdp: 180 },
    { id: 'gpu008', name: 'RTX 5060', score: 62800, rank: 8, tdp: 150 },
    { id: 'gpu009', name: 'AMD RX 7600', score: 46800, rank: 9, tdp: 165 },
    { id: 'gpu010', name: 'RTX 4060', score: 52800, rank: 10, tdp: 115 }
  ],
  
  // CPU名称映射
  cpuNameMap: {
    'Ultra 9 285K': { score: 128500, socket: 'LGA1851' },
    'Ultra 7 265K': { score: 98600, socket: 'LGA1851' },
    'Ultra 5 245K': { score: 75600, socket: 'LGA1851' },
    'R9 9950X3D': { score: 118500, socket: 'AM5' },
    'R7 9800X3D': { score: 92500, socket: 'AM5' },
    'R5 9600X': { score: 68200, socket: 'AM5' },
    'R7-7800X3D': { score: 82000, socket: 'AM5' },
    'R5-7600X': { score: 56800, socket: 'AM5' },
    'i7-14700K': { score: 85600, socket: 'LGA1700' },
    'i5-13400F': { score: 42800, socket: 'LGA1700' }
  },
  
  // GPU名称映射
  gpuNameMap: {
    'RTX 5090': { score: 298500, tdp: 575 },
    'RTX 5080': { score: 218500, tdp: 360 },
    'RX 9070 XT': { score: 178200, tdp: 304 },
    'RTX 5070 Ti': { score: 158500, tdp: 300 },
    'RX 9070': { score: 138200, tdp: 220 },
    'RTX 5070': { score: 118500, tdp: 250 },
    'RTX 5060 Ti': { score: 88500, tdp: 180 },
    'RTX 5060': { score: 62800, tdp: 150 },
    'RX 7600': { score: 46800, tdp: 165 },
    'RTX 4060': { score: 52800, tdp: 115 }
  }
}

// ========== 导出 ==========
module.exports = {
  APP_INFO,
  STORAGE_KEYS,
  CATEGORY_ICONS,
  THEME,
  PAGE_CONFIG,
  PRODUCT,
  TBK,
  BUILD,
  BENCHMARK
}
