// pages/compare/compare.js

var CAT_ICON = {
  gpu: '🎮', cpu: '⚡', memory: '🧩', ram: '🧩',
  storage: '💾', pc: '💻', monitor: '🖥️', motherboard: '🔌',
  psu: '⚙️', cooling: '❄️', cooler: '❄️', case: '📦',
  keyboard: '⌨️', mouse: '🖱️', headset: '🎧', network: '🌐',
  mousepad: '🎯', peripheral: '🕹️'
}

Page({
  data: {
    items: [],          // 最多3条商品
    specUnion: [],      // 所有商品规格键的并集
    isEmpty: false
  },

  onLoad() {
    this.loadCompare()
  },

  onShow() {
    this.loadCompare()
  },

  loadCompare() {
    var items = wx.getStorageSync('compare_list') || []
    // 注入品类图标
    for (var i = 0; i < items.length; i++) {
      items[i].catIcon = CAT_ICON[items[i].category] || '🖥️'
    }
    // 合并所有规格键
    var keySet = {}
    for (var j = 0; j < items.length; j++) {
      var specs = items[j].specs || {}
      var keys = Object.keys(specs)
      for (var k = 0; k < keys.length; k++) {
        keySet[keys[k]] = true
      }
    }
    this.setData({
      items: items,
      specUnion: Object.keys(keySet),
      isEmpty: items.length === 0
    })
  },

  onRemoveItem(e) {
    var id = e.currentTarget.dataset.id
    var items = wx.getStorageSync('compare_list') || []
    var newItems = []
    for (var i = 0; i < items.length; i++) {
      if (items[i].id !== id) newItems.push(items[i])
    }
    wx.setStorageSync('compare_list', newItems)
    this.loadCompare()
    wx.showToast({ title: '已移除', icon: 'none', duration: 1200 })
  },

  onClearAll() {
    var self = this
    wx.showModal({
      title: '清空对比',
      content: '确定要清空全部对比商品？',
      success: function(res) {
        if (res.confirm) {
          wx.setStorageSync('compare_list', [])
          self.loadCompare()
        }
      }
    })
  },

  onGoDetail(e) {
    var id = e.currentTarget.dataset.id
    wx.navigateTo({ url: '/pages/detail/detail?id=' + id })
  },

  onBuyTaobao(e) {
    var id = e.currentTarget.dataset.id
    var items = this.data.items
    var product = null
    for (var i = 0; i < items.length; i++) {
      if (items[i].id === id) { product = items[i]; break }
    }
    if (!product) return
    var keyword = product.taobaoKeyword || product.name
    wx.setClipboardData({
      data: keyword,
      success: function() {
        wx.showToast({ title: '关键词已复制，去淘宝搜索', icon: 'none', duration: 2000 })
      }
    })
  },

  onGoExplore() {
    wx.navigateTo({ url: '/pages/category/category' })
  }
})
