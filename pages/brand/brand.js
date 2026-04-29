// pages/brand/brand.js
const { brands, products, categories } = require('../../data/products')

// 品类分组定义（品牌馆专用，选主要品类）
const BRAND_TABS = [
  { id: 'all',        name: '全部',   icon: '🏆', color: '#7b9cff' },
  { id: 'cpu',        name: '处理器', icon: '⚙️', color: '#4361ee' },
  { id: 'gpu',        name: '显卡',   icon: '🎮', color: '#7209b7' },
  { id: 'motherboard',name: '主板',   icon: '🔧', color: '#2b9348' },
  { id: 'memory',     name: '内存',   icon: '💾', color: '#3a86ff' },
  { id: 'ram',        name: '内存',   icon: '💾', color: '#3a86ff' },  // 兼容旧数据
  { id: 'storage',    name: '硬盘',   icon: '💿', color: '#fb8500' },
  { id: 'psu',        name: '电源',   icon: '⚡', color: '#e63946' },
  { id: 'cooler',     name: '散热',   icon: '❄️', color: '#48cae4' },
  { id: 'cooling',    name: '散热',   icon: '❄️', color: '#48cae4' }, // 兼容旧数据
  { id: 'case',       name: '机箱',   icon: '🗄️', color: '#6d6875' },
  { id: 'monitor',    name: '显示器', icon: '🖥', color: '#06d6a0' },
  { id: 'keyboard',   name: '键盘',   icon: '⌨️', color: '#118ab2' },
  { id: 'mouse',      name: '鼠标',   icon: '🖱️', color: '#ef476f' },
  { id: 'headset',    name: '耳机',   icon: '🎧', color: '#ffd166' },
  { id: 'network',    name: '网络',   icon: '📡', color: '#06aed5' },
  { id: 'pc',         name: '整机',   icon: '💻', color: '#ff6b6b' },
]

// 品牌馆展示用的分组（去掉重复，只保留有品牌的）
const DISPLAY_TABS = [
  { id: 'all',        name: '全部',   icon: '🏆', color: '#7b9cff' },
  { id: 'cpu',        name: '处理器', icon: '⚙️', color: '#4361ee' },
  { id: 'gpu',        name: '显卡',   icon: '🎮', color: '#7209b7' },
  { id: 'motherboard',name: '主板',   icon: '🔧', color: '#2b9348' },
  { id: 'memory',     name: '内存',   icon: '💾', color: '#3a86ff' },
  { id: 'storage',    name: '硬盘',   icon: '💿', color: '#fb8500' },
  { id: 'psu',        name: '电源',   icon: '⚡', color: '#e63946' },
  { id: 'cooler',     name: '散热',   icon: '❄️', color: '#48cae4' },
  { id: 'case',       name: '机箱',   icon: '🗄️', color: '#6d6875' },
  { id: 'monitor',    name: '显示器', icon: '🖥', color: '#06d6a0' },
  { id: 'keyboard',   name: '键盘',   icon: '⌨️', color: '#118ab2' },
  { id: 'mouse',      name: '鼠标',   icon: '🖱️', color: '#ef476f' },
  { id: 'headset',    name: '耳机',   icon: '🎧', color: '#ffd166' },
  { id: 'network',    name: '网络',   icon: '📡', color: '#06aed5' },
  { id: 'pc',         name: '整机',   icon: '💻', color: '#ff6b6b' },
]

// 品牌的 categories 里包含这些 id 的都算同一组（内存/散热有新旧两种写法）
const CAT_ALIAS = { 'ram': 'memory', 'cooling': 'cooler' }

function normalizeCategories(cats) {
  if (!cats) return []
  return cats.map(function(c) { return CAT_ALIAS[c] || c })
}

function buildGroups(activeTab) {
  // 准备带 short/descShort 字段的品牌列表
  var brandsReady = brands.map(function(b) {
    var normCats = normalizeCategories(b.categories)
    return Object.assign({}, b, {
      short: b.name.length > 3 ? b.name.slice(0, 3) : b.name,
      descShort: b.desc.length > 10 ? b.desc.slice(0, 10) + '…' : b.desc,
      normCategories: normCats
    })
  })

  if (activeTab === 'all') {
    // 全部模式：按每个非all的tab分组，过滤掉没有品牌的分组
    var groups = []
    DISPLAY_TABS.forEach(function(tab) {
      if (tab.id === 'all') return
      var matched = brandsReady.filter(function(b) {
        return b.normCategories.indexOf(tab.id) !== -1
      })
      if (matched.length > 0) {
        groups.push({
          id: tab.id,
          name: tab.name,
          icon: tab.icon,
          color: tab.color,
          brands: matched
        })
      }
    })
    return groups
  } else {
    // 单分类模式：只显示该分类的品牌
    var matched = brandsReady.filter(function(b) {
      return b.normCategories.indexOf(activeTab) !== -1
    })
    var tabInfo = DISPLAY_TABS.filter(function(t) { return t.id === activeTab })[0] || { name: activeTab, icon: '🏷', color: '#7b9cff' }
    if (matched.length === 0) return []
    return [{
      id: activeTab,
      name: tabInfo.name,
      icon: tabInfo.icon,
      color: tabInfo.color,
      brands: matched
    }]
  }
}

Page({
  data: {
    tabs: DISPLAY_TABS,
    activeTab: 'all',
    brandGroups: [],

    selectedBrand: null,
    brandProducts: [],
    filterCategory: 'all',
    brandCategories: [],

    // 购买弹窗
    showBuyModal: false,
    buyModalProduct: {},
    buyModalType: '',
    buyCountdown: 8
  },

  _buyTimer: null,

  onLoad(options) {
    this.refreshGroups('all')
    if (options.id) {
      this.selectBrand(options.id)
    }
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: -1 })
    }
  },

  // 切换品类Tab
  onTabTap(e) {
    var id = e.currentTarget.dataset.id
    this.setData({ activeTab: id, selectedBrand: null, brandProducts: [] })
    this.refreshGroups(id)
  },

  // 刷新品牌分组数据
  refreshGroups(tab) {
    var groups = buildGroups(tab)
    this.setData({ brandGroups: groups })
  },

  // 点击品牌卡片
  onBrandTap(e) {
    var id = e.currentTarget.dataset.id
    this.selectBrand(id)
  },

  selectBrand(id) {
    var brand = brands.filter(function(b) { return b.id === id })[0]
    if (!brand) return
    var brandWithShort = Object.assign({}, brand, {
      short: brand.name.length > 3 ? brand.name.slice(0, 3) : brand.name
    })
    var normCats = normalizeCategories(brand.categories)

    // 该品牌有哪些品类的商品
    var brandProds = products.filter(function(p) {
      return p.brand === brand.name
    })

    // 构建品类过滤列表
    var catIds = []
    brandProds.forEach(function(p) {
      var c = CAT_ALIAS[p.category] || p.category
      if (catIds.indexOf(c) === -1) catIds.push(c)
    })
    var brandCategories = [{ id: 'all', name: '全部' }]
    catIds.forEach(function(cid) {
      var catInfo = categories.filter(function(c) { return c.id === cid || CAT_ALIAS[c.id] === cid })[0]
      if (catInfo) {
        brandCategories.push({ id: cid, name: catInfo.name })
      }
    })

    this.setData({
      selectedBrand: brandWithShort,
      filterCategory: 'all',
      brandCategories: brandCategories,
      brandProducts: brandProds
    })
  },

  // 分类过滤
  onFilterTap(e) {
    var catId = e.currentTarget.dataset.id
    var brand = this.data.selectedBrand
    if (!brand) return
    var allProds = products.filter(function(p) { return p.brand === brand.name })
    var filtered = catId === 'all' ? allProds : allProds.filter(function(p) {
      return (CAT_ALIAS[p.category] || p.category) === catId
    })
    this.setData({ filterCategory: catId, brandProducts: filtered })
  },

  // 关闭品牌详情
  onCloseDetail() {
    this.setData({ selectedBrand: null, brandProducts: [] })
  },

  // 跳转商品详情
  onProductTap(e) {
    var id = e.currentTarget.dataset.id
    wx.navigateTo({ url: '/pages/detail/detail?id=' + id })
  },

  // ===== 购买入口（核心盈利）=====
  onBuyTaobao(e) {
    var id = e.currentTarget.dataset.id
    var product = products.filter(function(p) { return p.id === id })[0]
    if (!product) return
    var keyword = product.taobaoKeyword || product.name
    var self = this
    wx.setClipboardData({
      data: keyword,
      success: function() {
        self.setData({
          showBuyModal: true,
          buyModalProduct: product,
          buyModalType: 'taobao',
          buyCountdown: 8
        })
        self._startBuyCountdown()
      }
    })
  },

  onBuyJD(e) {
    var id = e.currentTarget.dataset.id
    var product = products.filter(function(p) { return p.id === id })[0]
    if (!product) return
    var keyword = product.jdKeyword || product.name
    var self = this
    wx.setClipboardData({
      data: keyword,
      success: function() {
        self.setData({
          showBuyModal: true,
          buyModalProduct: product,
          buyModalType: 'jd',
          buyCountdown: 8
        })
        self._startBuyCountdown()
      }
    })
  },

  _startBuyCountdown() {
    this._clearBuyCountdown()
    var self = this
    self._buyTimer = setInterval(function() {
      var n = self.data.buyCountdown - 1
      if (n <= 0) {
        self._clearBuyCountdown()
        self.setData({ showBuyModal: false, buyCountdown: 8 })
      } else {
        self.setData({ buyCountdown: n })
      }
    }, 1000)
  },

  _clearBuyCountdown() {
    if (this._buyTimer) {
      clearInterval(this._buyTimer)
      this._buyTimer = null
    }
  },

  onCloseBuyModal() {
    this._clearBuyCountdown()
    this.setData({ showBuyModal: false, buyCountdown: 8 })
  },

  onSearchTap() {
    wx.navigateTo({ url: '/pages/search/search' })
  }
})
