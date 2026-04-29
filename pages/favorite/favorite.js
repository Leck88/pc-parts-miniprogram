// pages/favorite/favorite.js

var CAT_ICON = {
  gpu: '🎮', cpu: '⚡', memory: '🧩', ram: '🧩',
  storage: '💾', pc: '💻', monitor: '🖥️', motherboard: '🔌',
  psu: '⚙️', cooling: '❄️', cooler: '❄️', case: '📦',
  keyboard: '⌨️', mouse: '🖱️', headset: '🎧', network: '🌐',
  mousepad: '🎯', peripheral: '🕹️'
}

Page({
  data: {
    favorites: [],
    isEmpty: false,
    // 购买弹窗
    showBuyModal: false,
    buyModalProduct: null,
    buyModalType: '',
    buyCountdown: 8
  },

  _buyTimer: null,

  onLoad() {
    this.loadFavorites()
  },

  onShow() {
    this.loadFavorites()
  },

  onUnload() {
    this._clearBuyTimer()
  },

  loadFavorites() {
    var favs = wx.getStorageSync('favorites') || []
    // 注入品类图标
    for (var i = 0; i < favs.length; i++) {
      favs[i].catIcon = CAT_ICON[favs[i].category] || '🖥️'
    }
    this.setData({ favorites: favs, isEmpty: favs.length === 0 })
  },

  onProductTap(e) {
    var id = e.currentTarget.dataset.id
    wx.navigateTo({ url: '/pages/detail/detail?id=' + id })
  },

  onRemoveFavorite(e) {
    var id = e.currentTarget.dataset.id
    var favs = wx.getStorageSync('favorites') || []
    var newFavs = []
    for (var i = 0; i < favs.length; i++) {
      if (favs[i].id !== id) newFavs.push(favs[i])
    }
    wx.setStorageSync('favorites', newFavs)
    this.setData({ favorites: newFavs, isEmpty: newFavs.length === 0 })
    wx.showToast({ title: '已移除', icon: 'none', duration: 1200 })
  },

  onClearAll() {
    var self = this
    wx.showModal({
      title: '清空收藏',
      content: '确定要清空全部收藏吗？',
      success: function(res) {
        if (res.confirm) {
          wx.setStorageSync('favorites', [])
          self.setData({ favorites: [], isEmpty: true })
          wx.showToast({ title: '已清空', icon: 'none', duration: 1200 })
        }
      }
    })
  },

  // ===== 购买入口 =====
  onBuyTaobao(e) {
    var id = e.currentTarget.dataset.id
    var favs = this.data.favorites
    var product = null
    for (var i = 0; i < favs.length; i++) {
      if (favs[i].id === id) { product = favs[i]; break }
    }
    if (!product) return
    this._doCopy(product, 'taobao')
  },

  onBuyJD(e) {
    var id = e.currentTarget.dataset.id
    var favs = this.data.favorites
    var product = null
    for (var i = 0; i < favs.length; i++) {
      if (favs[i].id === id) { product = favs[i]; break }
    }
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
        self._startBuyTimer()
      }
    })
  },

  _startBuyTimer() {
    this._clearBuyTimer()
    var self = this
    self._buyTimer = setInterval(function() {
      var n = self.data.buyCountdown - 1
      if (n <= 0) {
        self._clearBuyTimer()
        self.setData({ showBuyModal: false, buyCountdown: 8 })
      } else {
        self.setData({ buyCountdown: n })
      }
    }, 1000)
  },

  _clearBuyTimer() {
    if (this._buyTimer) {
      clearInterval(this._buyTimer)
      this._buyTimer = null
    }
  },

  onCloseBuyModal() {
    this._clearBuyTimer()
    this.setData({ showBuyModal: false, buyCountdown: 8 })
  },

  onGoExplore() {
    wx.navigateTo({ url: '/pages/category/category' })
  },

  noop() {}
})
