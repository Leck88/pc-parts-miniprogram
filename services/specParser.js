/**
 * 规格解析服务
 * 处理商品规格的解析、格式化和兼容性提示生成
 */

const { CATEGORY_ICONS } = require('../config/constants')

// 分类图标映射
const CAT_ICON_MAP = {
  gpu: '🎮', cpu: '⚡', memory: '🧩', ram: '🧩',
  storage: '💾', pc: '💻', monitor: '🖥️', motherboard: '🔌',
  psu: '⚙️', cooling: '❄️', cooler: '❄️', case: '📦',
  keyboard: '⌨️', mouse: '🖱️', headset: '🎧', network: '🌐', 
  laptop: '💻', mousepad: '🎯', peripheral: '🕹️'
}

// 规格键名推断规则
const SPEC_RULES = [
  { pattern: /^CL\d+$/i, key: '内存时序' },
  { pattern: /^\d+(\.\d+)?V$/i, key: '工作电压' },
  { pattern: /RGB|ARGB/i, key: '灯效' },
  { pattern: /XMP|EXPO/i, key: '超频特性' },
  { pattern: /^(Z|B|H|X)\d{3,4}[A-Z-]*$/i, key: '芯片组' },
  { pattern: /WIFI|WI-FI|WI FI/i, key: '无线网络' },
  { pattern: /相供电|\d+\+\d+(\+\d+)?/, key: '供电相数' },
  { pattern: /^DDR[45]$/i, key: '内存代际' },
  { pattern: /CUDA/i, key: 'CUDA核心数' },
  { pattern: /RDNA|CU/i, key: '架构单元' },
  { pattern: /DLSS|FSR|XESS/i, key: '图形技术' },
  { pattern: /GDDR/i, key: '显存规格' },
  { pattern: /^DDR[45]-?\d+/i, key: '内存规格' },
  { pattern: /MB\/S|GB\/S/i, key: '传输速度' },
  { pattern: /GHZ/i, key: '核心频率' },
  { pattern: /^\d+\s*W$/i, key: '功耗' },
  { pattern: /核.*线程/i, key: '核心/线程' },
  { pattern: /MB|CACHE|缓存/i, key: '缓存' },
  { pattern: /PCIE|NVME|M\.2/i, key: '接口标准' },
  { pattern: /TB|SSD/i, key: '存储规格' },
  { pattern: /LGA|AM4|AM5/i, key: '平台/插槽' },
  { pattern: /寸/, key: '尺寸' },
  { pattern: /HZ/i, key: '刷新率' }
]

// 分类规格排序权重
const CATEGORY_SPEC_ORDER = {
  gpu: ['显存规格', '核心频率', 'CUDA核心数', '架构单元', '功耗', '图形技术'],
  cpu: ['核心/线程', '核心频率', '缓存', '平台/插槽', '功耗'],
  memory: ['内存规格', '内存时序', '工作电压', '灯效', '超频特性'],
  storage: ['存储规格', '接口标准', '传输速度', '功耗'],
  monitor: ['尺寸', '屏幕参数', '刷新率']
}

/**
 * 推断规格键名
 * @param {string} text - 规格文本
 * @param {number} index - 索引
 * @returns {string}
 */
function inferSpecKey(text, index) {
  const upperText = String(text || '').trim().toUpperCase()
  
  for (const rule of SPEC_RULES) {
    if (rule.pattern.test(upperText)) {
      return rule.key
    }
  }
  
  return `参数${index + 1}`
}

/**
 * 解析规格字符串为键值对数组
 * @param {string|Object} specs - 规格数据
 * @param {string} category - 分类
 * @returns {Array<{key: string, val: string}>}
 */
function parseSpecs(specs, category) {
  const rows = []
  
  if (!specs) return rows
  
  // 字符串格式: "8GB / 2.4GHz / ..."
  if (typeof specs === 'string') {
    const parts = specs
      .split(/\/|｜|\|/g)
      .map(s => String(s).trim())
      .filter(s => !!s)
    
    parts.forEach((part, index) => {
      rows.push({ key: inferSpecKey(part, index), val: part })
    })
    
    return sortSpecRows(rows, category)
  }
  
  // 对象格式: { 核心频率: '...', 显存: '...' }
  if (typeof specs === 'object') {
    Object.keys(specs).forEach(key => {
      rows.push({ key, val: specs[key] })
    })
  }
  
  return sortSpecRows(rows, category)
}

/**
 * 按分类权重排序规格行
 * @param {Array} rows - 规格行数组
 * @param {string} category - 分类
 * @returns {Array}
 */
function sortSpecRows(rows, category) {
  const order = CATEGORY_SPEC_ORDER[category] || []
  if (order.length === 0) return rows
  
  return rows.sort((a, b) => {
    const ia = order.indexOf(a.key)
    const ib = order.indexOf(b.key)
    return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib)
  })
}

/**
 * 获取分类图标
 * @param {string} category - 分类ID
 * @returns {string}
 */
function getCategoryIcon(category) {
  return CAT_ICON_MAP[category] || '🖥️'
}

/**
 * 生成兼容性提示
 * @param {Object} product - 商品数据
 * @param {Array} specRows - 规格行数组
 * @returns {Array<{level: string, text: string}>}
 */
function generateCompatibilityTips(product, specRows) {
  const tips = []
  const category = product.category || ''
  const specText = String(product.specs || '').toUpperCase()
  
  // 主板兼容性提示
  if (category === 'motherboard') {
    const socketMatch = specText.match(/LGA\d{4}|AM4|AM5/)
    const hasDDR5 = specText.includes('DDR5')
    const hasDDR4 = specText.includes('DDR4')
    
    if (socketMatch) {
      tips.push({ 
        level: 'info', 
        text: `CPU插槽：${socketMatch[0]}，选CPU时必须同插槽。` 
      })
    }
    
    if (hasDDR5 && !hasDDR4) {
      tips.push({ 
        level: 'warning', 
        text: '仅支持DDR5内存，无法兼容DDR4。' 
      })
    } else if (hasDDR4 && !hasDDR5) {
      tips.push({ 
        level: 'warning', 
        text: '仅支持DDR4内存，无法兼容DDR5。' 
      })
    }
  }
  
  // CPU兼容性提示
  if (category === 'cpu') {
    const socketMatch = specText.match(/LGA\d{4}|AM4|AM5/)
    const tdpMatch = specText.match(/(\d+)W/)
    
    if (socketMatch) {
      tips.push({ 
        level: 'info', 
        text: `需要搭配 ${socketMatch[0]} 插槽的主板。` 
      })
    }
    
    if (tdpMatch) {
      const tdp = parseInt(tdpMatch[1])
      if (tdp > 125) {
        tips.push({ 
          level: 'warning', 
          text: `TDP ${tdp}W 较高，建议搭配360mm水冷。` 
        })
      } else if (tdp <= 65) {
        tips.push({ 
          level: 'success', 
          text: `TDP ${tdp}W 功耗友好，风冷即可压制。` 
        })
      }
    }
  }
  
  // 显卡兼容性提示
  if (category === 'gpu') {
    const powerMatch = specText.match(/(\d+)W/)
    const lengthMatch = specText.match(/(\d+)MM/)
    
    if (powerMatch) {
      const power = parseInt(powerMatch[1])
      if (power > 300) {
        tips.push({ 
          level: 'warning', 
          text: `功耗 ${power}W，建议电源850W以上。` 
        })
      } else if (power > 200) {
        tips.push({ 
          level: 'info', 
          text: `功耗 ${power}W，建议电源650W以上。` 
        })
      }
    }
    
    if (lengthMatch) {
      const length = parseInt(lengthMatch[1])
      if (length > 300) {
        tips.push({ 
          level: 'warning', 
          text: `长度 ${length}mm，请确认机箱兼容性。` 
        })
      }
    }
  }
  
  // 内存兼容性提示
  if (category === 'memory') {
    if (specText.includes('DDR5')) {
      tips.push({ 
        level: 'info', 
        text: 'DDR5内存需要搭配支持DDR5的主板。' 
      })
    } else if (specText.includes('DDR4')) {
      tips.push({ 
        level: 'info', 
        text: 'DDR4内存需要搭配支持DDR4的主板。' 
      })
    }
  }
  
  // 散热器兼容性提示
  if (category === 'cooler') {
    if (specText.includes('360')) {
      tips.push({ 
        level: 'info', 
        text: '360mm水冷需要机箱支持360冷排位。' 
      })
    } else if (specText.includes('240')) {
      tips.push({ 
        level: 'info', 
        text: '240mm水冷兼容性较好，大部分机箱支持。' 
      })
    }
  }
  
  return tips
}

/**
 * 格式化规格显示
 * @param {Object} product - 商品数据
 * @returns {string}
 */
function formatSpecs(product) {
  if (!product.specs) return '暂无规格信息'
  
  if (typeof product.specs === 'string') {
    return product.specs
  }
  
  if (typeof product.specs === 'object') {
    return Object.entries(product.specs)
      .map(([k, v]) => `${k}: ${v}`)
      .join(' / ')
  }
  
  return String(product.specs)
}

// ========== 导出 ==========

module.exports = {
  parseSpecs,
  getCategoryIcon,
  generateCompatibilityTips,
  formatSpecs,
  inferSpecKey
}
