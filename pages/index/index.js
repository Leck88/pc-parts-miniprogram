// pages/index/index.js
const { products, categories, brands, banners } = require('../../data/products')

Page({
  data: {
    banners: [],
    categories: [],
    hotProducts: [],
    newProducts: [],
    topBrands: [],
    todayPicks: [],
    bannerCurrent: 0,
    searchValue: '',
    // 新用户引导
    showOnboarding: false,
    onboardingStep: 0,    // 0/1/2 三步
    // 购买弹窗
    showBuyModal: false,
    buyModalProduct: null,
    buyModalType: '',
    buyCountdown: 8
  },

  _buyTimer: null,

  onLoad() {
    this.loadData()
    this._checkOnboarding()
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 0 })
    }
  },

  onUnload() {
    this._clearBuyCountdown()
  },

  loadData() {
    var hotProducts = products.slice().sort(function(a, b) { return b.sales - a.sales }).slice(0, 6)
    // 注入排名字段
    for (var r = 0; r < hotProducts.length; r++) {
      hotProducts[r] = Object.assign({}, hotProducts[r], { rank: r + 1 })
    }
    var newProducts = products.slice(-4).reverse()
    var sorted = products.slice().sort(function(a, b) { return b.rating - a.rating || b.sales - a.sales })
    var todayPicks = []
    for (var i = 0; i < sorted.length && todayPicks.length < 4; i++) {
      if (i % 2 === 1) todayPicks.push(sorted[i])
    }
    var topBrands = brands.slice(0, 8).map(function(b) {
      return Object.assign({}, b, { short: b.name.length > 3 ? b.name.slice(0, 3) : b.name })
    })
    this.setData({
      banners: banners,
      categories: categories.slice(0, 10),
      hotProducts: hotProducts,
      newProducts: newProducts,
      todayPicks: todayPicks,
      topBrands: topBrands
    })
  },

  onBannerChange(e) {
    this.setData({ bannerCurrent: e.detail.current })
  },

  onBannerTap(e) {
    var link = e.currentTarget.dataset.link
    if (!link) return
    if (link.indexOf('/pages/build') !== -1) {
      wx.switchTab({ url: '/pages/build/build' })
    } else if (link.indexOf('/pages/brand') !== -1) {
      wx.navigateTo({ url: '/pages/brand/brand' })
    } else if (link.indexOf('/pages/category') !== -1) {
      var id = link.split('id=')[1] || 'all'
      getApp().globalData.selectedCategory = id
      wx.switchTab({ url: '/pages/category/category' })
    } else {
      wx.navigateTo({ url: link })
    }
  },

  onCategoryTap(e) {
    var id = e.currentTarget.dataset.id
    getApp().globalData.selectedCategory = id
    wx.switchTab({ url: '/pages/category/category' })
  },

  onProductTap(e) {
    var id = e.currentTarget.dataset.id
    wx.navigateTo({ url: '/pages/detail/detail?id=' + id })
  },

  onBrandTap(e) {
    var id = e.currentTarget.dataset.id
    wx.navigateTo({ url: '/pages/brand/brand?id=' + id })
  },

  onBrandMoreTap() {
    wx.navigateTo({ url: '/pages/brand/brand' })
  },

  onBuildTap() {
    wx.switchTab({ url: '/pages/build/build' })
  },

  onSearchTap() {
    wx.switchTab({ url: '/pages/search/search' })
  },

  onFavoriteTap() {
    wx.navigateTo({ url: '/pages/favorite/favorite' })
  },

  // ===== 新用户引导 =====
  _checkOnboarding() {
    var launched = wx.getStorageSync('has_launched')
    if (!launched) {
      this.setData({ showOnboarding: true, onboardingStep: 0 })
    }
  },

  onOnboardingNext() {
    var step = this.data.onboardingStep
    if (step < 2) {
      this.setData({ onboardingStep: step + 1 })
    } else {
      this._finishOnboarding()
    }
  },

  onOnboardingSkip() {
    this._finishOnboarding()
  },

  _finishOnboarding() {
    wx.setStorageSync('has_launched', 1)
    this.setData({ showOnboarding: false })
  },

  // ===== 首页购买入口 =====
  onIndexBuyTaobao(e) {
    var id = e.currentTarget.dataset.id
    var product = products.find(function(p) { return p.id === id })
    if (!product) return
    this._doBuy(product, 'taobao')
  },

  onIndexBuyJD(e) {
    var id = e.currentTarget.dataset.id
    var product = products.find(function(p) { return p.id === id })
    if (!product) return
    this._doBuy(product, 'jd')
  },

  _doBuy(product, type) {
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

  onPullDownRefresh() {
    this.loadData()
    wx.stopPullDownRefresh()
  }
})
