/**
 * 通用工具函数库
 * 封装小程序常用操作和通用逻辑
 */

// ========== 剪贴板操作 ==========

/**
 * 复制文本到剪贴板
 * @param {string} text - 要复制的文本
 * @param {string} successMsg - 成功提示消息
 * @returns {Promise<boolean>}
 */
function copyToClipboard(text, successMsg = '已复制') {
  return new Promise((resolve) => {
    wx.setClipboardData({
      data: text,
      success: () => {
        wx.showToast({ title: successMsg, icon: 'none' })
        resolve(true)
      },
      fail: () => {
        wx.showToast({ title: '复制失败', icon: 'none' })
        resolve(false)
      }
    })
  })
}

// ========== 导航跳转 ==========

/**
 * 跳转到商品详情页
 * @param {string} productId - 商品ID
 */
function navigateToProduct(productId) {
  wx.navigateTo({ url: `/pages/detail/detail?id=${productId}` })
}

/**
 * 跳转到分类页
 * @param {string} categoryId - 分类ID
 */
function navigateToCategory(categoryId) {
  getApp().globalData.selectedCategory = categoryId
  wx.navigateTo({ url: `/pages/category/category?id=${categoryId}` })
}

/**
 * 跳转到品牌页
 * @param {string} brandId - 品牌ID
 */
function navigateToBrand(brandId) {
  const url = brandId ? `/pages/brand/brand?id=${brandId}` : '/pages/brand/brand'
  wx.navigateTo({ url })
}

/**
 * 跳转到搜索页
 */
function navigateToSearch() {
  wx.navigateTo({ url: '/pages/search/search' })
}

/**
 * 跳转到收藏页
 */
function navigateToFavorite() {
  wx.navigateTo({ url: '/pages/favorite/favorite' })
}

/**
 * 切换到配机Tab
 */
function switchToBuild() {
  wx.switchTab({ url: '/pages/build/build' })
}

// ========== 存储操作 ==========

/**
 * 安全获取本地存储
 * @param {string} key - 存储键
 * @param {*} defaultValue - 默认值
 * @returns {*}
 */
function getStorage(key, defaultValue = null) {
  try {
    const value = wx.getStorageSync(key)
    return value !== '' ? value : defaultValue
  } catch (e) {
    return defaultValue
  }
}

/**
 * 安全设置本地存储
 * @param {string} key - 存储键
 * @param {*} value - 存储值
 */
function setStorage(key, value) {
  try {
    wx.setStorageSync(key, value)
  } catch (e) {
    console.error('Storage set error:', e)
  }
}

// ========== 收藏功能 ==========

const FAVORITE_KEY = 'user_favorites'

/**
 * 获取收藏列表
 * @returns {string[]}
 */
function getFavorites() {
  return getStorage(FAVORITE_KEY, [])
}

/**
 * 检查是否已收藏
 * @param {string} productId - 商品ID
 * @returns {boolean}
 */
function isFavorited(productId) {
  const favorites = getFavorites()
  return favorites.includes(productId)
}

/**
 * 切换收藏状态
 * @param {string} productId - 商品ID
 * @returns {boolean} - 切换后的状态
 */
function toggleFavorite(productId) {
  const favorites = getFavorites()
  const index = favorites.indexOf(productId)
  
  if (index > -1) {
    favorites.splice(index, 1)
    setStorage(FAVORITE_KEY, favorites)
    return false
  } else {
    favorites.push(productId)
    setStorage(FAVORITE_KEY, favorites)
    return true
  }
}

// ========== 倒计时工具 ==========

/**
 * 创建倒计时管理器
 * @param {Object} options - 配置选项
 * @param {number} options.seconds - 倒计时秒数
 * @param {Function} options.onTick - 每秒回调
 * @param {Function} options.onComplete - 完成回调
 * @returns {Object} - 控制器
 */
function createCountdown(options) {
  const { seconds, onTick, onComplete } = options
  let remaining = seconds
  let timer = null
  
  const start = () => {
    stop()
    timer = setInterval(() => {
      remaining--
      if (onTick) onTick(remaining)
      if (remaining <= 0) {
        stop()
        if (onComplete) onComplete()
      }
    }, 1000)
  }
  
  const stop = () => {
    if (timer) {
      clearInterval(timer)
      timer = null
    }
  }
  
  const reset = () => {
    stop()
    remaining = seconds
  }
  
  return { start, stop, reset }
}

// ========== 数据处理 ==========

/**
 * 格式化价格
 * @param {number} price - 价格
 * @returns {string}
 */
function formatPrice(price) {
  if (!price && price !== 0) return ''
  return Math.round(price).toString()
}

/**
 * 格式化销量
 * @param {number} sales - 销量
 * @returns {string}
 */
function formatSales(sales) {
  if (!sales) return '0'
  if (sales >= 10000) {
    return (sales / 10000).toFixed(1) + '万'
  }
  return sales.toString()
}

/**
 * 数组去重
 * @param {Array} arr - 数组
 * @param {string} key - 对象去重键
 * @returns {Array}
 */
function uniqueArray(arr, key) {
  if (!key) return [...new Set(arr)]
  const seen = new Set()
  return arr.filter(item => {
    const val = item[key]
    if (seen.has(val)) return false
    seen.add(val)
    return true
  })
}

/**
 * 防抖函数
 * @param {Function} fn - 原函数
 * @param {number} delay - 延迟毫秒
 * @returns {Function}
 */
function debounce(fn, delay = 300) {
  let timer = null
  return function(...args) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => fn.apply(this, args), delay)
  }
}

/**
 * 节流函数
 * @param {Function} fn - 原函数
 * @param {number} interval - 间隔毫秒
 * @returns {Function}
 */
function throttle(fn, interval = 300) {
  let lastTime = 0
  return function(...args) {
    const now = Date.now()
    if (now - lastTime >= interval) {
      lastTime = now
      fn.apply(this, args)
    }
  }
}

// ========== 导出 ==========

module.exports = {
  // 剪贴板
  copyToClipboard,
  
  // 导航
  navigateToProduct,
  navigateToCategory,
  navigateToBrand,
  navigateToSearch,
  navigateToFavorite,
  switchToBuild,
  
  // 存储
  getStorage,
  setStorage,
  
  // 收藏
  getFavorites,
  isFavorited,
  toggleFavorite,
  
  // 倒计时
  createCountdown,
  
  // 数据处理
  formatPrice,
  formatSales,
  uniqueArray,
  debounce,
  throttle
}
