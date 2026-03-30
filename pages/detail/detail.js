// pages/detail/detail.js
const { products } = require('../../data/products')

var CAT_ICON = {
  gpu: '🎮', cpu: '⚡', memory: '🧩', ram: '🧩',
  storage: '💾', pc: '💻', monitor: '🖥️', motherboard: '🔌',
  psu: '⚙️', cooling: '❄️', cooler: '❄️', case: '📦',
  keyboard: '⌨️', mouse: '🖱️', headset: '🎧', network: '🌐',
  mousepad: '🎯', peripheral: '🕹️'
}

Page({
  data: {
    product: null,
    specKeys: [],
    isFavorited: false,     // 是否已收藏
    showGuide: false,
    guideType: '',          // 'taobao' | 'jd'
    copiedKeyword: '',
    guideCountdown: 8,      // 倒计时秒数
    // 分享海报
    showPoster: false,
    posterImagePath: '',
    posterLoading: false
  },

  _countdownTimer: null,   // 倒计时定时器

  onLoad(options) {
    var id = options.id
    var product = null
    for (var i = 0; i < products.length; i++) {
      if (products[i].id === id) { product = products[i]; break }
    }
    if (product) {
      var specKeys = Object.keys(product.specs || {})
      var catIcon = CAT_ICON[product.category] || '🖥️'
      this.setData({ product: product, specKeys: specKeys, catIcon: catIcon })
      wx.setNavigationBarTitle({ title: product.name })
      this._checkFavorite(id)
    }
  },

  onShow() {
    if (this.data.product) {
      this._checkFavorite(this.data.product.id)
    }
  },

  onUnload() {
    this._clearCountdown()
  },

  // ========== 收藏功能 ==========
  _checkFavorite(id) {
    var favs = wx.getStorageSync('favorites') || []
    var found = false
    for (var i = 0; i < favs.length; i++) {
      if (favs[i].id === id) { found = true; break }
    }
    this.setData({ isFavorited: found })
  },

  onToggleFavorite() {
    var product = this.data.product
    if (!product) return
    var favs = wx.getStorageSync('favorites') || []
    var idx = -1
    for (var i = 0; i < favs.length; i++) {
      if (favs[i].id === product.id) { idx = i; break }
    }
    if (idx >= 0) {
      // 取消收藏
      favs.splice(idx, 1)
      wx.setStorageSync('favorites', favs)
      this.setData({ isFavorited: false })
      wx.showToast({ title: '已取消收藏', icon: 'none', duration: 1500 })
    } else {
      // 加入收藏
      favs.unshift({
        id: product.id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        originalPrice: product.originalPrice,
        category: product.category,
        rating: product.rating,
        sales: product.sales,
        tags: product.tags || [],
        subtitle: product.subtitle || '',
        addTime: Date.now()
      })
      wx.setStorageSync('favorites', favs)
      this.setData({ isFavorited: true })
      wx.showToast({ title: '已加入收藏 ❤️', icon: 'none', duration: 1500 })
    }
  },

  // ========== 加入对比 ==========
  onAddToCompare() {
    var product = this.data.product
    if (!product) return
    var list = wx.getStorageSync('compare_list') || []
    // 检查是否已在列表
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === product.id) {
        wx.showToast({ title: '已在对比列表中', icon: 'none', duration: 1500 })
        return
      }
    }
    if (list.length >= 3) {
      wx.showModal({
        title: '对比列表已满',
        content: '最多对比3款商品，是否前往对比页管理？',
        confirmText: '去管理',
        success: function(res) {
          if (res.confirm) {
            wx.navigateTo({ url: '/pages/compare/compare' })
          }
        }
      })
      return
    }
    list.push({
      id: product.id,
      name: product.name,
      brand: product.brand,
      price: product.price,
      originalPrice: product.originalPrice,
      category: product.category,
      rating: product.rating,
      sales: product.sales,
      specs: product.specs || {},
      taobaoKeyword: product.taobaoKeyword || product.name
    })
    wx.setStorageSync('compare_list', list)
    wx.showModal({
      title: '已加入对比 ⚖️',
      content: '当前对比列表：' + list.length + '/3 款，是否立即查看？',
      confirmText: '看对比',
      cancelText: '继续浏览',
      success: function(res) {
        if (res.confirm) {
          wx.navigateTo({ url: '/pages/compare/compare' })
        }
      }
    })
  },

  // ========== 分享海报 ==========
  onShowSharePoster() {
    this.setData({ showPoster: true, posterImagePath: '', posterLoading: true })
    // 延迟一帧确保 canvas 节点已渲染
    var self = this
    setTimeout(function() {
      self._drawPoster()
    }, 300)
  },

  onClosePoster() {
    this.setData({ showPoster: false, posterImagePath: '', posterLoading: false })
  },

  _drawPoster() {
    var self = this
    var product = this.data.product
    var query = wx.createSelectorQuery()
    query.select('#shareCanvas')
      .fields({ node: true, size: true })
      .exec(function(res) {
        if (!res || !res[0] || !res[0].node) {
          self.setData({ posterLoading: false })
          wx.showToast({ title: '海报生成失败', icon: 'none' })
          return
        }
        var canvas = res[0].node
        var ctx = canvas.getContext('2d')
        var dpr = wx.getSystemInfoSync().pixelRatio
        canvas.width = 375 * dpr
        canvas.height = 600 * dpr
        ctx.scale(dpr, dpr)

        var w = 375, h = 600

        // ---- 背景 ----
        var bgGrad = ctx.createLinearGradient(0, 0, 0, h)
        bgGrad.addColorStop(0, '#0d0d18')
        bgGrad.addColorStop(1, '#13132a')
        ctx.fillStyle = bgGrad
        ctx.fillRect(0, 0, w, h)

        // ---- 光晕装饰 ----
        var glow = ctx.createRadialGradient(w * 0.8, 0, 0, w * 0.8, 0, 300)
        glow.addColorStop(0, 'rgba(67,97,238,0.18)')
        glow.addColorStop(1, 'rgba(67,97,238,0)')
        ctx.fillStyle = glow
        ctx.fillRect(0, 0, w, h)

        // ---- 顶部彩条 ----
        var barGrad = ctx.createLinearGradient(0, 0, w, 0)
        barGrad.addColorStop(0, '#4361ee')
        barGrad.addColorStop(1, '#f72585')
        ctx.fillStyle = barGrad
        ctx.fillRect(0, 0, w, 5)

        // ---- 品牌 ----
        ctx.fillStyle = 'rgba(123,156,255,0.8)'
        ctx.font = '500 22px sans-serif'
        ctx.fillText(product.brand || '', 32, 52)

        // ---- 商品名 ----
        ctx.fillStyle = '#ffffff'
        ctx.font = '800 28px sans-serif'
        var name = product.name || ''
        // 自动换行（每行最多16字）
        var lineLen = 16, lines = []
        for (var i = 0; i < name.length; i += lineLen) {
          lines.push(name.slice(i, i + lineLen))
        }
        for (var j = 0; j < Math.min(lines.length, 3); j++) {
          ctx.fillText(lines[j], 32, 96 + j * 40)
        }

        // ---- 副标题 ----
        ctx.fillStyle = 'rgba(255,255,255,0.45)'
        ctx.font = '400 18px sans-serif'
        var sub = (product.subtitle || '').slice(0, 28)
        ctx.fillText(sub, 32, 100 + Math.min(lines.length, 3) * 40 + 12)

        // ---- 大图标（类目emoji）----
        var iconY = 200
        ctx.fillStyle = 'rgba(67,97,238,0.12)'
        ctx.beginPath()
        ctx.arc(w / 2, iconY + 60, 90, 0, Math.PI * 2)
        ctx.fill()
        ctx.font = '120px sans-serif'
        ctx.textAlign = 'center'
        var catIcon = '🖥️'
        var cat = product.category || ''
        if (cat === 'gpu') catIcon = '🎮'
        else if (cat === 'cpu') catIcon = '⚡'
        else if (cat === 'memory' || cat === 'ram') catIcon = '🧩'
        else if (cat === 'storage') catIcon = '💾'
        else if (cat === 'monitor') catIcon = '🖥️'
        else if (cat === 'motherboard') catIcon = '🔌'
        else if (cat === 'keyboard') catIcon = '⌨️'
        else if (cat === 'mouse') catIcon = '🖱️'
        ctx.fillText(catIcon, w / 2, iconY + 100)
        ctx.textAlign = 'left'

        // ---- 价格 ----
        ctx.fillStyle = '#f72585'
        ctx.font = '800 52px sans-serif'
        ctx.fillText('¥' + (product.price || ''), 32, 400)
        ctx.fillStyle = 'rgba(255,255,255,0.25)'
        ctx.font = '400 24px sans-serif'
        ctx.fillText('原价 ¥' + (product.originalPrice || ''), 32, 436)

        // ---- 标签 ----
        var tags = product.tags || []
        var tagX = 32
        for (var t = 0; t < Math.min(tags.length, 4); t++) {
          ctx.fillStyle = 'rgba(67,97,238,0.2)'
          var tw = ctx.measureText(tags[t]).width + 24
          self._roundRect(ctx, tagX, 460, tw, 36, 18)
          ctx.fillStyle = '#7b9cff'
          ctx.font = '500 20px sans-serif'
          ctx.fillText(tags[t], tagX + 12, 483)
          tagX += tw + 10
        }

        // ---- 底部品牌水印 ----
        ctx.fillStyle = 'rgba(255,255,255,0.12)'
        ctx.font = '500 20px sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText('极客配件 · PC配件导购', w / 2, h - 28)
        ctx.textAlign = 'left'

        // ---- 分隔线 ----
        ctx.strokeStyle = 'rgba(255,255,255,0.06)'
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(32, h - 52)
        ctx.lineTo(w - 32, h - 52)
        ctx.stroke()

        // ---- 导出图片 ----
        wx.canvasToTempFilePath({
          canvas: canvas,
          success: function(r) {
            self.setData({ posterImagePath: r.tempFilePath, posterLoading: false })
          },
          fail: function() {
            self.setData({ posterLoading: false })
            wx.showToast({ title: '生成失败，请重试', icon: 'none' })
          }
        })
      })
  },

  // 辅助：圆角矩形
  _roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath()
    ctx.moveTo(x + r, y)
    ctx.lineTo(x + w - r, y)
    ctx.arcTo(x + w, y, x + w, y + r, r)
    ctx.lineTo(x + w, y + h - r)
    ctx.arcTo(x + w, y + h, x + w - r, y + h, r)
    ctx.lineTo(x + r, y + h)
    ctx.arcTo(x, y + h, x, y + h - r, r)
    ctx.lineTo(x, y + r)
    ctx.arcTo(x, y, x + r, y, r)
    ctx.closePath()
    ctx.fill()
  },

  onSavePoster() {
    var path = this.data.posterImagePath
    if (!path) return
    wx.saveImageToPhotosAlbum({
      filePath: path,
      success: function() {
        wx.showToast({ title: '已保存到相册 ✅', icon: 'none', duration: 2000 })
      },
      fail: function(err) {
        if (err.errMsg && err.errMsg.indexOf('auth') !== -1) {
          wx.showModal({
            title: '需要相册权限',
            content: '请在设置中允许「极客配件」访问相册',
            confirmText: '去设置',
            success: function(res) {
              if (res.confirm) wx.openSetting()
            }
          })
        }
      }
    })
  },

  // ========== 购买入口 ==========
  onBuyTaobao() {
    var product = this.data.product
    this._copyAndGuide(product.taobaoKeyword || product.name, 'taobao')
  },

  onBuyJD() {
    var product = this.data.product
    this._copyAndGuide(product.jdKeyword || product.name, 'jd')
  },

  // 核心：复制关键词 + 弹出引导
  _copyAndGuide(keyword, type) {
    var self = this
    wx.setClipboardData({
      data: keyword,
      success: function() {
        self.setData({
          showGuide: true,
          guideType: type,
          copiedKeyword: keyword,
          guideCountdown: 8
        })
        self._startCountdown()
      }
    })
  },

  // 用户点"重新复制"
  onCopyAgain() {
    var keyword = this.data.copiedKeyword
    wx.setClipboardData({
      data: keyword,
      success: function() {
        wx.showToast({ title: '已重新复制', icon: 'success', duration: 1500 })
      }
    })
  },

  // 倒计时
  _startCountdown() {
    this._clearCountdown()
    var self = this
    self._countdownTimer = setInterval(function() {
      var n = self.data.guideCountdown - 1
      if (n <= 0) {
        self._clearCountdown()
        self.setData({ showGuide: false, guideCountdown: 8 })
      } else {
        self.setData({ guideCountdown: n })
      }
    }, 1000)
  },

  _clearCountdown() {
    if (this._countdownTimer) {
      clearInterval(this._countdownTimer)
      this._countdownTimer = null
    }
  },

  // 关闭弹窗
  onCloseGuide() {
    this._clearCountdown()
    this.setData({ showGuide: false, guideCountdown: 8 })
  },

  onMaskTap() {
    this.onCloseGuide()
  },

  noop() {},

  // 返回上一页
  onGoBack() {
    if (getCurrentPages().length > 1) {
      wx.navigateBack()
    } else {
      wx.switchTab({ url: '/pages/index/index' })
    }
  },

  // 分享给好友
  onShareAppMessage() {
    var product = this.data.product
    return {
      title: product.name + ' - 仅需¥' + product.price,
      path: '/pages/detail/detail?id=' + product.id
    }
  },

  onShareTimeline() {
    var product = this.data.product
    return {
      title: product.name + ' - 仅需¥' + product.price
    }
  }
})
