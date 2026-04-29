// pages/search/search.js
const { products, categories } = require('../../data/products')

// API服务器地址（本地服务器）
const API_BASE = 'http://127.0.0.1:5000'
const TBK_CLOUD_FUNCTION = 'tbkSearch'

// 品类图标映射
var CAT_ICON = {
  gpu: '🎮', cpu: '⚡', memory: '🧩', ram: '🧩',
  storage: '💾', pc: '💻', monitor: '🖥️', motherboard: '🔌',
  psu: '⚙️', cooling: '❄️', cooler: '❄️', case: '📦',
  keyboard: '⌨️', mouse: '🖱️', headset: '🎧', network: '🌐',
  mousepad: '🎯', peripheral: '🕹️'
}

// 品类名称映射
var CAT_NAME = {
  gpu: '显卡', cpu: '处理器', memory: '内存', ram: '内存',
  storage: '硬盘', pc: '整机', monitor: '显示器', motherboard: '主板',
  psu: '电源', cooling: '散热器', cooler: '散热器', case: '机箱',
  keyboard: '键盘', mouse: '鼠标', headset: '耳机', network: '网络设备',
  mousepad: '鼠标垫', peripheral: '外设'
}

// 热门搜索关键词（带品类）
var HOT_KEYWORDS_WITH_CAT = [
  { keyword: 'RTX 4090', icon: '🎮', category: '显卡' },
  { keyword: 'RTX 4070', icon: '🎮', category: '显卡' },
  { keyword: 'i7-14700K', icon: '⚡', category: '处理器' },
  { keyword: 'R7-7800X3D', icon: '⚡', category: '处理器' },
  { keyword: 'DDR5内存', icon: '🧩', category: '内存' },
  { keyword: '固态硬盘', icon: '💾', category: '硬盘' },
  { keyword: '水冷散热', icon: '❄️', category: '散热器' },
  { keyword: '机械键盘', icon: '⌨️', category: '键盘' },
  { keyword: '游戏鼠标', icon: '🖱️', category: '鼠标' },
  { keyword: '电竞耳机', icon: '🎧', category: '耳机' }
]

Page({
  data: {
    searchValue: '',
    results: [],            // 全量匹配结果
    displayResults: [],     // 当前展示（按分类Tab过滤后）
    hotKeywords: ['RTX 4090', '显卡', 'i7-14700K', 'DDR5内存', '固态硬盘', '水冷散热', '机械键盘'],
    searchHistory: [],
    hasSearched: false,
    isSearching: false,
    // 搜索建议
    suggestions: [],
    // 分类Tab筛选
    resultTabs: [],        // [{id, name, count}]
    activeTab: 'all',
    // 购买弹窗
    showBuyModal: false,
    buyModalProduct: null,
    buyModalType: '',
    buyCountdown: 8,
    // 淘宝联盟搜索模式
    tbkMode: false,         // 是否使用淘宝联盟搜索
    tbkResults: [],         // 淘宝联盟搜索结果
    showTbkResults: false,  // 是否显示淘宝联盟结果
    isTbkSearching: false,  // 淘宝联盟搜索中
    tbkError: '',           // 淘宝联盟错误信息
    tbkSearchSource: ''      // 当前结果来源：云端 / 本机（仅联盟模式）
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
      this.setData({ 
        results: [], 
        displayResults: [], 
        hasSearched: false, 
        resultTabs: [], 
        activeTab: 'all', 
        suggestions: [],
        showTbkResults: false,
        tbkResults: [],
        tbkError: '',
        tbkSearchSource: ''
      })
      return
    }
    // 生成搜索建议
    this._updateSuggestions(val)
    clearTimeout(this._debounceTimer)
    var self = this
    this._debounceTimer = setTimeout(function() {
      if (self.data.tbkMode) {
        self.doTbkSearch(val)
      } else {
        self.doSearch(val, false)
      }
    }, 300)
  },

  // 生成搜索建议
  _updateSuggestions(keyword) {
    var kw = keyword.toLowerCase()
    var suggestions = []

    // 1. 从热门关键词匹配
    for (var i = 0; i < HOT_KEYWORDS_WITH_CAT.length; i++) {
      var item = HOT_KEYWORDS_WITH_CAT[i]
      if (item.keyword.toLowerCase().indexOf(kw) !== -1) {
        suggestions.push(item)
        if (suggestions.length >= 5) break
      }
    }

    // 2. 从商品名称匹配（取前几个）
    if (suggestions.length < 5) {
      var count = 0
      for (var j = 0; j < products.length && suggestions.length < 5; j++) {
        var p = products[j]
        if (p.name.toLowerCase().indexOf(kw) !== -1) {
          suggestions.push({
            keyword: p.name,
            icon: CAT_ICON[p.category] || '🖥️',
            category: CAT_NAME[p.category] || '商品'
          })
        }
      }
    }

    this.setData({ suggestions: suggestions })
  },

  // 回车确认（写历史）
  onSearchConfirm(e) {
    var keyword = e.detail.value.trim()
    if (!keyword) return
    clearTimeout(this._debounceTimer)
    if (this.data.tbkMode) {
      this.doTbkSearch(keyword, true)
    } else {
      this.doSearch(keyword, true)
    }
  },

  // 点击热词 / 历史
  onKeywordTap(e) {
    var keyword = e.currentTarget.dataset.keyword
    this.setData({ searchValue: keyword, suggestions: [] })
    clearTimeout(this._debounceTimer)
    if (this.data.tbkMode) {
      this.doTbkSearch(keyword, true)
    } else {
      this.doSearch(keyword, true)
    }
  },

  // 点击搜索建议
  onSuggestionTap(e) {
    var keyword = e.currentTarget.dataset.keyword
    this.setData({ searchValue: keyword, suggestions: [] })
    clearTimeout(this._debounceTimer)
    if (this.data.tbkMode) {
      this.doTbkSearch(keyword, true)
    } else {
      this.doSearch(keyword, true)
    }
  },

  // 切换搜索模式
  onToggleTbkMode() {
    var self = this
    wx.showModal({
      title: '切换搜索模式',
      content: this.data.tbkMode
        ? '切换到本地商品库搜索（离线、秒开）'
        : '切换到淘宝联盟搜索：优先走云端，失败或无结果时自动尝试本机服务（开发调试可选）',
      success: function(res) {
        if (res.confirm) {
          self.setData({ 
            tbkMode: !self.data.tbkMode,
            showTbkResults: false,
            tbkResults: [],
            tbkError: '',
            tbkSearchSource: '',
            hasSearched: false
          })
          wx.showToast({
            title: self.data.tbkMode ? '已切换到联盟搜索' : '已切换到本地搜索',
            icon: 'success'
          })
        }
      }
    })
  },

  // 淘宝联盟搜索
  doTbkSearch(keyword, saveHistory) {
    if (!keyword) return
    var self = this
    
    this.setData({ 
      isTbkSearching: true, 
      tbkError: '',
      tbkSearchSource: '',
      showTbkResults: true,
      hasSearched: true
    })

    // 保存历史
    if (saveHistory) {
      var history = wx.getStorageSync('searchHistory') || []
      history = [keyword].concat(history.filter(function(h) { return h !== keyword })).slice(0, 10)
      wx.setStorageSync('searchHistory', history)
      this.setData({ searchHistory: history })
    }

    function finishLocal(localData) {
      var items = localData.items || []
      var formatted = self._formatTbkItems(items)
      self.setData({
        tbkResults: formatted,
        tbkError: '',
        tbkSearchSource: formatted.length ? '本机' : '',
        isTbkSearching: false
      })
    }

    function finishFail(errMsg) {
      self.setData({
        tbkError: errMsg || '搜索失败',
        tbkResults: [],
        tbkSearchSource: '',
        isTbkSearching: false
      })
      wx.showModal({
        title: '搜索失败',
        content: (errMsg || '云端与本机均不可用') + '\n\n可检查：① 云开发里已部署并启用 tbkSearch\n② 本机调试可运行 python scripts/tbk_server.py',
        showCancel: false
      })
    }

    this._searchViaCloudFunction(keyword)
      .then(function(cloudData) {
        var items = cloudData.items || []
        if (items.length > 0) {
          self.setData({
            tbkResults: self._formatTbkItems(items),
            tbkError: '',
            tbkSearchSource: '云端',
            isTbkSearching: false
          })
          return
        }
        return self._searchViaLocalApi(keyword)
          .then(finishLocal)
          .catch(finishFail)
      })
      .catch(function() {
        self._searchViaLocalApi(keyword)
          .then(finishLocal)
          .catch(finishFail)
      })
  },

  _searchViaCloudFunction(keyword) {
    return new Promise(function(resolve, reject) {
      wx.cloud.callFunction({
        name: TBK_CLOUD_FUNCTION,
        data: {
          action: 'search',
          keyword: keyword,
          page: 1,
          pageSize: 20
        },
        success: function(res) {
          var data = (res && res.result) || {}
          if (data.success) {
            resolve(data)
          } else {
            reject(data.error || '云函数搜索失败')
          }
        },
        fail: function(err) {
          reject((err && err.errMsg) || '云函数调用失败')
        }
      })
    })
  },

  _searchViaLocalApi(keyword) {
    return new Promise(function(resolve, reject) {
      wx.request({
        url: API_BASE + '/search',
        method: 'GET',
        data: {
          keyword: keyword,
          page: 1,
          pageSize: 20
        },
        timeout: 10000,
        success: function(res) {
          if (res.data && res.data.success) {
            resolve(res.data)
          } else {
            reject((res.data && res.data.error) || '本地API搜索失败')
          }
        },
        fail: function() {
          reject('请确保云函数已部署，或先启动本地API服务')
        }
      })
    })
  },

  _formatTbkItems(items) {
    return items.map(function(item) {
      return {
        id: item.item_id || item.num_iid || '',
        name: item.short_title || item.title || '',
        subtitle: item.sub_title || item.shop_title || '',
        price: item.zk_final_price || item.final_price || '0',
        originalPrice: item.reserve_price || '',
        pictUrl: item.pict_url || '',
        commissionRate: item.commission_rate || '0',
        commissionAmount: item.commission_amount || '0',
        couponAmount: item.coupon_amount || '0',
        tbkUrl: item.url || item.click_url || '',
        shopTitle: item.shop_title || '',
        userType: item.user_type || 0,
        category: item.category_name || '电脑硬件'
      }
    })
  },

  // 点击淘宝联盟商品复制淘口令
  onTbkItemTap(e) {
    var index = e.currentTarget.dataset.index
    var item = this.data.tbkResults[index]
    if (!item || !item.tbkUrl) {
      wx.showToast({ title: '链接获取中...', icon: 'loading' })
      return
    }
    
    wx.showLoading({ title: '生成口令...' })
    
    var self = this
    // 调用API生成淘口令
    wx.request({
      url: API_BASE + '/taopwd?title=' + encodeURIComponent(item.name || item.shortTitle || '淘宝商品') + '&url=' + encodeURIComponent(item.tbkUrl),
      method: 'GET',
      success: function(res) {
        wx.hideLoading()
        if (res.data && res.data.success) {
          var taopwd = res.data.taopwd
          wx.setClipboardData({
            data: taopwd,
            success: function() {
              wx.showModal({
                title: '✅ 淘口令已复制',
                content: '淘口令：' + taopwd + '\n\n打开淘宝App粘贴即可购买，购物有返利！',
                showCancel: false,
                confirmText: '知道了'
              })
            }
          })
        } else {
          // 生成失败，复制链接
          wx.setClipboardData({
            data: item.tbkUrl,
            success: function() {
              wx.showToast({ title: '已复制链接', icon: 'success' })
            }
          })
        }
      },
      fail: function() {
        wx.hideLoading()
        wx.showToast({ title: '生成失败，复制链接', icon: 'none' })
        wx.setClipboardData({ data: item.tbkUrl })
      }
    })
  },

  // 执行本地搜索
  doSearch(keyword, saveHistory) {
    if (!keyword) return
    this.setData({ isSearching: true, showTbkResults: false })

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
    var catMap = {}
    for (var c = 0; c < categories.length; c++) {
      catMap[categories[c].id] = categories[c].name
    }
    var catKeys = Object.keys(catCount)
    catKeys.sort(function(a, b) { return catCount[b] - catCount[a] })
    for (var m = 0; m < catKeys.length; m++) {
      tabs.push({ id: catKeys[m], name: catMap[catKeys[m]] || catKeys[m], count: catCount[catKeys[m]] })
    }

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
    this.setData({ 
      searchValue: '', 
      results: [], 
      displayResults: [], 
      hasSearched: false, 
      resultTabs: [], 
      activeTab: 'all',
      showTbkResults: false,
      tbkResults: [],
      tbkError: '',
      tbkSearchSource: ''
    })
  },

  // 空状态跳转分类
  onGotoCategory() {
    wx.navigateTo({ url: '/pages/category/category' })
  },

  onUnload() {
    clearTimeout(this._debounceTimer)
    this._clearBuyCountdown()
  }
})
