// pages/category/category.js
const { products, categories } = require('../../data/products')

const PAGE_SIZE = 20   // 每页显示20条，避免一次setData过多

Page({
  data: {
    categories: [],
    products: [],
    selectedCategory: 'all',
    sortBy: 'sales',       // sales / price_asc / price_desc / rating
    keyword: '',
    hasMore: false,        // 是否还有更多
    loadingMore: false,
    showBackTop: false,    // 回到顶部按钮

    // 价格区间筛选
    priceRange: 0,         // 0=全部 1=0-500 2=500-2000 3=2000-5000 4=5000+
    priceRangeLabels: ['全价', '0-500', '500-2K', '2K-5K', '5K+'],

    // 标签筛选
    tagFilter: '',         // 空=不过滤

    // 购买弹窗
    showBuyModal: false,
    buyModalProduct: null,
    buyModalType: '',       // 'taobao' | 'jd'
    buyCountdown: 8
  },

  _allFiltered: [],        // 过滤后的完整列表（不放进data，只在内存中）
  _buyTimer: null,
  _searchDebounce: null,   // 搜索防抖计时器

  onLoad(options) {
    this.setData({ categories })
    const initCat = options.id || getApp().globalData.selectedCategory || 'all'
    this.selectCategory(initCat)
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 1 })
    }
    // 处理从首页切换分类传来的值
    const cat = getApp().globalData.selectedCategory
    if (cat && cat !== this.data.selectedCategory) {
      this.selectCategory(cat)
      getApp().globalData.selectedCategory = null
    }
  },

  onUnload() {
    this._clearBuyCountdown()
    clearTimeout(this._searchDebounce)
  },

  selectCategory(id) {
    this.setData({ selectedCategory: id, tagFilter: '' }, () => {
      this.filterProducts()
    })
  },

  filterProducts() {
    const { selectedCategory, sortBy, keyword, priceRange, tagFilter } = this.data
    let list = [...products]

    // 分类过滤
    if (selectedCategory !== 'all') {
      list = list.filter(p => p.category === selectedCategory)
    }

    // 关键词过滤
    if (keyword) {
      const kw = keyword.toLowerCase()
      list = list.filter(p =>
        (p.name && p.name.toLowerCase().includes(kw)) ||
        (p.brand && p.brand.toLowerCase().includes(kw)) ||
        (p.subtitle && p.subtitle.toLowerCase().includes(kw)) ||
        (p.specs && String(p.specs).toLowerCase().includes(kw)) ||
        (p.tags && p.tags.some(t => t && t.toLowerCase().includes(kw)))
      )
    }

    // 价格区间
    if (priceRange === 1) list = list.filter(p => p.price < 500)
    else if (priceRange === 2) list = list.filter(p => p.price >= 500 && p.price < 2000)
    else if (priceRange === 3) list = list.filter(p => p.price >= 2000 && p.price < 5000)
    else if (priceRange === 4) list = list.filter(p => p.price >= 5000)

    // 标签筛选
    if (tagFilter) {
      list = list.filter(p => p.tags && p.tags.includes(tagFilter))
    }

    // 排序
    switch (sortBy) {
      case 'price_asc':  list.sort((a, b) => a.price - b.price); break
      case 'price_desc': list.sort((a, b) => b.price - a.price); break
      case 'rating':     list.sort((a, b) => b.rating - a.rating); break
      default:           list.sort((a, b) => b.sales - a.sales)
    }

    // 缓存完整列表，只setData第一页
    this._allFiltered = list
    const first = list.slice(0, PAGE_SIZE)
    this.setData({
      products: first,
      hasMore: list.length > PAGE_SIZE,
      totalCount: list.length
    })
  },

  // 下拉刷新
  onPullDownRefresh() {
    this.filterProducts()
    wx.stopPullDownRefresh()
    wx.showToast({ title: '已刷新', icon: 'success', duration: 800 })
  },

  // 页面滚动监听（超过500rpx显示回顶按钮）
  onPageScroll(e) {
    var show = e.scrollTop > 300
    if (show !== this.data.showBackTop) {
      this.setData({ showBackTop: show })
    }
  },

  // 回到顶部
  onBackTop() {
    wx.pageScrollTo({ scrollTop: 0, duration: 300 })
  },

  // 上拉加载更多
  onReachBottom() {
    if (!this.data.hasMore || this.data.loadingMore) return
    this.setData({ loadingMore: true })
    const cur = this.data.products.length
    const more = this._allFiltered.slice(cur, cur + PAGE_SIZE)
    this.setData({
      products: this.data.products.concat(more),
      hasMore: cur + more.length < this._allFiltered.length,
      loadingMore: false
    })
  },


  onCategoryTap(e) {
    const { id } = e.currentTarget.dataset
    // 笔记本专区跳转到专门页面
    if (id === 'laptop') {
      wx.navigateTo({ url: '/pages/laptop/laptop' })
      return
    }
    this.selectCategory(id)
    wx.pageScrollTo({ scrollTop: 0, duration: 200 })
  },

  onSortChange(e) {
    const sorts = ['sales', 'price_asc', 'price_desc', 'rating']
    this.setData({ sortBy: sorts[e.detail.value] }, () => this.filterProducts())
  },

  // 价格区间切换
  onPriceRangeTap(e) {
    const idx = e.currentTarget.dataset.idx
    const pr = this.data.priceRange === idx ? 0 : idx
    this.setData({ priceRange: pr }, () => this.filterProducts())
  },

  onProductTap(e) {
    const { id } = e.currentTarget.dataset
    wx.navigateTo({ url: '/pages/detail/detail?id=' + id })
  },

  onSearchInput(e) {
    const val = e.detail.value
    this.setData({ keyword: val })
    clearTimeout(this._searchDebounce)
    var self = this
    this._searchDebounce = setTimeout(function() {
      self.filterProducts()
    }, 300)
  },

  onSearchClear() {
    this.setData({ keyword: '' }, () => this.filterProducts())
  },

  // ===== 购买按钮（核心盈利入口）=====
  onBuyTaobao(e) {
    const { id } = e.currentTarget.dataset
    const product = products.find(p => p.id === id)
    if (!product) return
    this._doCopy(product, 'taobao')
  },

  onBuyJD(e) {
    const { id } = e.currentTarget.dataset
    const product = products.find(p => p.id === id)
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

  noop() {}
})

