// pages/search/search.js
const { products, categories } = require('../../data/products')

// 品类图标映射
var CAT_ICON = {
  gpu: '🎮', cpu: '⚡', memory: '🧩', ram: '🧩',
  storage: '💾', pc: '💻', monitor: '🖥️', motherboard: '🔌',
  psu: '⚙️', cooling: '❄️', cooler: '❄️', case: '📦',
  keyboard: '⌨️', mouse: '🖱️', headset: '🎧', network: '🌐',
  mousepad: '🎯', peripheral: '🕹️'
}

Page({
  data: {
    searchValue: '',
    results: [],            // 全量匹配结果
    displayResults: [],     // 当前展示（按分类Tab过滤后）
    hotKeywords: ['RTX 4090', '显卡', 'i7-14700K', 'DDR5内存', '固态硬盘', '水冷散热', '机械键盘'],
    searchHistory: [],
    hasSearched: false,
    isSearching: false,
    // 分类Tab筛选
    resultTabs: [],        // [{id, name, count}]
    activeTab: 'all',
    // 购买弹窗
    showBuyModal: false,
    buyModalProduct: null,
    buyModalType: '',
    buyCountdown: 8
  },

  _debounceTimer: null,
  _buyTimer: null,

  onLoad() {
    var history = wx.getStorageSync('searchHistory') || []
    this.setData({ searchHistory: history })
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 2 })
    }
  },

  // 输入（防抖300ms实时搜索）
  onSearchInput(e) {
    var val = e.detail.value
    this.setData({ searchValue: val })
    if (!val) {
      this.setData({ results: [], displayResults: [], hasSearched: false, resultTabs: [], activeTab: 'all' })
      return
    }
    clearTimeout(this._debounceTimer)
    var self = this
    this._debounceTimer = setTimeout(function() {
      self.doSearch(val, false)  // false=不写历史
    }, 300)
  },

  // 回车确认（写历史）
  onSearchConfirm(e) {
    var keyword = e.detail.value.trim()
    if (!keyword) return
    clearTimeout(this._debounceTimer)
    this.doSearch(keyword, true)
  },

  // 点击热词 / 历史
  onKeywordTap(e) {
    var keyword = e.currentTarget.dataset.keyword
    this.setData({ searchValue: keyword })
    clearTimeout(this._debounceTimer)
    this.doSearch(keyword, true)
  },

  // 执行搜索
  doSearch(keyword, saveHistory) {
    if (!keyword) return
    this.setData({ isSearching: true })

    var kw = keyword.toLowerCase()
    var results = []
    for (var i = 0; i < products.length; i++) {
      var p = products[i]
      var matched =
        p.name.toLowerCase().indexOf(kw) !== -1 ||
        (p.subtitle && p.subtitle.toLowerCase().indexOf(kw) !== -1) ||
        (p.brand && p.brand.toLowerCase().indexOf(kw) !== -1) ||
        (p.category && p.category.toLowerCase().indexOf(kw) !== -1) ||
        (p.tags && p.tags.some(function(t) { return t.toLowerCase().indexOf(kw) !== -1 }))
      if (matched) {
        // 注入 icon 字段（WXML里 {{}} 不能调方法）
        var clone = {}
        for (var k in p) clone[k] = p[k]
        clone.catIcon = CAT_ICON[p.category] || '🖥️'
        results.push(clone)
      }
    }

    // 构建分类Tab
    var catCount = {}
    for (var j = 0; j < results.length; j++) {
      var cat = results[j].category
      catCount[cat] = (catCount[cat] || 0) + 1
    }
    var tabs = [{ id: 'all', name: '全部', count: results.length }]
    // 找分类显示名
    var catMap = {}
    for (var c = 0; c < categories.length; c++) {
      catMap[categories[c].id] = categories[c].name
    }
    var catKeys = Object.keys(catCount)
    catKeys.sort(function(a, b) { return catCount[b] - catCount[a] })
    for (var m = 0; m < catKeys.length; m++) {
      tabs.push({ id: catKeys[m], name: catMap[catKeys[m]] || catKeys[m], count: catCount[catKeys[m]] })
    }

    // 保存历史
    if (saveHistory) {
      var history = wx.getStorageSync('searchHistory') || []
      history = [keyword].concat(history.filter(function(h) { return h !== keyword })).slice(0, 10)
      wx.setStorageSync('searchHistory', history)
      this.setData({ searchHistory: history })
    }

    this.setData({
      results: results,
      displayResults: results,
      resultTabs: tabs,
      activeTab: 'all',
      hasSearched: true,
      isSearching: false
    })
  },

  // 切换结果分类Tab
  onResultTabTap(e) {
    var tabId = e.currentTarget.dataset.id
    var all = this.data.results
    var display = tabId === 'all' ? all : all.filter(function(p) { return p.category === tabId })
    this.setData({ activeTab: tabId, displayResults: display })
  },

  // 清除历史
  onClearHistory() {
    var self = this
    wx.showModal({
      title: '确认清除',
      content: '清除全部搜索历史？',
      success: function(res) {
        if (res.confirm) {
          wx.removeStorageSync('searchHistory')
          self.setData({ searchHistory: [] })
        }
      }
    })
  },

  // 点击商品
  onProductTap(e) {
    var id = e.currentTarget.dataset.id
    wx.navigateTo({ url: '/pages/detail/detail?id=' + id })
  },

  // 淘宝购买
  onBuyTaobao(e) {
    var id = e.currentTarget.dataset.id
    var product = products.find(function(p) { return p.id === id })
    if (!product) return
    this._doCopy(product, 'taobao')
  },

  // 京东购买
  onBuyJD(e) {
    var id = e.currentTarget.dataset.id
    var product = products.find(function(p) { return p.id === id })
    if (!product) return
    this._doCopy(product, 'jd')
  },

  _doCopy(product, type) {
    var keyword = type === 'taobao'
      ? (product.taobaoKeyword || product.name)
      : (product.jdKeyword || product.name)
    var self = this
    wx.setClipboardData({
      data: keyword,
      success: function() {
        self.setData({
          showBuyModal: true,
          buyModalProduct: product,
          buyModalType: type,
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

  noop() {},

  // 清除搜索
  onClearSearch() {
    clearTimeout(this._debounceTimer)
    this.setData({ searchValue: '', results: [], displayResults: [], hasSearched: false, resultTabs: [], activeTab: 'all' })
  },

  // 空状态跳转分类
  onGotoCategory() {
    wx.switchTab({ url: '/pages/category/category' })
  },

  onUnload() {
    clearTimeout(this._debounceTimer)
    this._clearBuyCountdown()
  }
})
