// pages/detail/detail.js - 重构版
// 使用数据服务层、规格解析服务和工具函数库

const dataService = require('../../services/dataService')
const specParser = require('../../services/specParser')
const helpers = require('../../utils/helpers')
const { PAGE_CONFIG, STORAGE_KEYS } = require('../../config/constants')

Page({
  data: {
    product: null,
    specRows: [],
    compatibilityTips: [],
    catIcon: '',
    isFavorited: false,
    
    // 购买引导弹窗
    showGuide: false,
    guideType: '',
    copiedKeyword: '',
    guideCountdown: PAGE_CONFIG.buyModal.countdownSeconds,
    
    // 分享海报
    showPoster: false,
    posterImagePath: '',
    posterLoading: false
  },

  // 倒计时控制器
  _guideCountdownController: null,

  onLoad(options) {
    this._loadProduct(options.id)
  },

  onShow() {
    if (this.data.product) {
      this._checkFavorite(this.data.product.id)
    }
  },

  onUnload() {
    this._clearCountdown()
  },

  // ========== 数据加载 ==========

  _loadProduct(productId) {
    if (!productId) return
    
    const product = dataService.getProductById(productId)
    if (!product) return

    // 解析规格
    const specRows = specParser.parseSpecs(product.specs, product.category)
    
    // 生成兼容性提示
    const compatibilityTips = specParser.generateCompatibilityTips(product, specRows)
    
    // 获取分类图标
    const catIcon = specParser.getCategoryIcon(product.category)
    
    // 补充缺失字段
    const enrichedProduct = {
      ...product,
      subtitle: product.subtitle || (typeof product.specs === 'string' ? product.specs : ''),
      description: product.description || product.specs || '暂无详细介绍'
    }

    this.setData({
      product: enrichedProduct,
      specRows,
      compatibilityTips,
      catIcon
    })

    wx.setNavigationBarTitle({ title: product.name })
    this._checkFavorite(productId)
  },

  // ========== 收藏功能 ==========

  _checkFavorite(productId) {
    const isFav = helpers.isFavorited(productId)
    this.setData({ isFavorited: isFav })
  },

  onToggleFavorite() {
    const { product } = this.data
    if (!product) return

    const isFav = helpers.toggleFavorite(product.id)
    this.setData({ isFavorited: isFav })
    
    wx.showToast({
      title: isFav ? '已加入收藏 ❤️' : '已取消收藏',
      icon: 'none',
      duration: 1500
    })
  },

  // ========== 对比功能 ==========

  onAddToCompare() {
    const { product } = this.data
    if (!product) return

    const COMPARE_KEY = 'compare_list'
    const list = helpers.getStorage(COMPARE_KEY, [])

    // 检查是否已在列表
    if (list.some(item => item.id === product.id)) {
      wx.showToast({ title: '已在对比列表中', icon: 'none', duration: 1500 })
      return
    }

    // 检查是否已满
    if (list.length >= 3) {
      wx.showModal({
        title: '对比列表已满',
        content: '最多对比3款商品，是否前往对比页管理？',
        confirmText: '去管理',
        success: (res) => {
          if (res.confirm) {
            wx.navigateTo({ url: '/pages/compare/compare' })
          }
        }
      })
      return
    }

    // 添加到对比列表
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

    helpers.setStorage(COMPARE_KEY, list)
    
    wx.showModal({
      title: '已加入对比 ⚖️',
      content: `当前对比列表：${list.length}/3 款，是否立即查看？`,
      confirmText: '看对比',
      cancelText: '继续浏览',
      success: (res) => {
        if (res.confirm) {
          wx.navigateTo({ url: '/pages/compare/compare' })
        }
      }
    })
  },

  // ========== 分享海报 ==========

  onShowSharePoster() {
    this.setData({ 
      showPoster: true, 
      posterImagePath: '', 
      posterLoading: true 
    })
    
    setTimeout(() => this._drawPoster(), 300)
  },

  onClosePoster() {
    this.setData({ 
      showPoster: false, 
      posterImagePath: '', 
      posterLoading: false 
    })
  },

  _drawPoster() {
    const { product } = this.data
    const query = wx.createSelectorQuery()
    
    query.select('#shareCanvas')
      .fields({ node: true, size: true })
      .exec((res) => {
        if (!res?.[0]?.node) {
          this.setData({ posterLoading: false })
          wx.showToast({ title: '海报生成失败', icon: 'none' })
          return
        }

        const canvas = res[0].node
        const ctx = canvas.getContext('2d')
        const dpr = wx.getSystemInfoSync().pixelRatio
        
        canvas.width = 375 * dpr
        canvas.height = 600 * dpr
        ctx.scale(dpr, dpr)

        const w = 375, h = 600

        // 绘制背景
        this._drawPosterBackground(ctx, w, h)
        
        // 绘制内容
        this._drawPosterContent(ctx, product, w, h)

        // 导出图片
        wx.canvasToTempFilePath({
          canvas,
          success: (r) => {
            this.setData({ 
              posterImagePath: r.tempFilePath, 
              posterLoading: false 
            })
          },
          fail: () => {
            this.setData({ posterLoading: false })
            wx.showToast({ title: '生成失败，请重试', icon: 'none' })
          }
        })
      })
  },

  _drawPosterBackground(ctx, w, h) {
    // 渐变背景
    const bgGrad = ctx.createLinearGradient(0, 0, 0, h)
    bgGrad.addColorStop(0, '#0d0d18')
    bgGrad.addColorStop(1, '#13132a')
    ctx.fillStyle = bgGrad
    ctx.fillRect(0, 0, w, h)

    // 光晕装饰
    const glow = ctx.createRadialGradient(w * 0.8, 0, 0, w * 0.8, 0, 300)
    glow.addColorStop(0, 'rgba(67,97,238,0.18)')
    glow.addColorStop(1, 'rgba(67,97,238,0)')
    ctx.fillStyle = glow
    ctx.fillRect(0, 0, w, h)

    // 顶部彩条
    const barGrad = ctx.createLinearGradient(0, 0, w, 0)
    barGrad.addColorStop(0, '#4361ee')
    barGrad.addColorStop(1, '#f72585')
    ctx.fillStyle = barGrad
    ctx.fillRect(0, 0, w, 5)
  },

  _drawPosterContent(ctx, product, w, h) {
    // 品牌
    ctx.fillStyle = 'rgba(123,156,255,0.8)'
    ctx.font = '500 22px sans-serif'
    ctx.fillText(product.brand || '', 32, 52)

    // 商品名（自动换行）
    ctx.fillStyle = '#ffffff'
    ctx.font = '800 28px sans-serif'
    const name = product.name || ''
    const lines = this._wrapText(name, 16).slice(0, 3)
    lines.forEach((line, j) => {
      ctx.fillText(line, 32, 96 + j * 40)
    })

    // 副标题
    ctx.fillStyle = 'rgba(255,255,255,0.45)'
    ctx.font = '400 18px sans-serif'
    const sub = (product.subtitle || '').slice(0, 28)
    ctx.fillText(sub, 32, 100 + lines.length * 40 + 12)

    // 分类图标
    this._drawCategoryIcon(ctx, product.category, w)

    // 价格
    ctx.fillStyle = '#f72585'
    ctx.font = '800 52px sans-serif'
    ctx.fillText('¥' + (product.price || ''), 32, 400)
    ctx.fillStyle = 'rgba(255,255,255,0.25)'
    ctx.font = '400 24px sans-serif'
    ctx.fillText('原价 ¥' + (product.originalPrice || ''), 32, 436)

    // 标签
    this._drawTags(ctx, product.tags || [], 32, 460)

    // 底部水印
    ctx.fillStyle = 'rgba(255,255,255,0.12)'
    ctx.font = '500 20px sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('极客配件 · PC配件导购', w / 2, h - 28)
    ctx.textAlign = 'left'

    // 分隔线
    ctx.strokeStyle = 'rgba(255,255,255,0.06)'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(32, h - 52)
    ctx.lineTo(w - 32, h - 52)
    ctx.stroke()
  },

  _drawCategoryIcon(ctx, category, w) {
    const iconY = 200
    ctx.fillStyle = 'rgba(67,97,238,0.12)'
    ctx.beginPath()
    ctx.arc(w / 2, iconY + 60, 90, 0, Math.PI * 2)
    ctx.fill()
    
    ctx.font = '120px sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(specParser.getCategoryIcon(category), w / 2, iconY + 100)
    ctx.textAlign = 'left'
  },

  _drawTags(ctx, tags, startX, y) {
    let tagX = startX
    
    tags.slice(0, 4).forEach((tag) => {
      ctx.fillStyle = 'rgba(67,97,238,0.2)'
      const tw = ctx.measureText(tag).width + 24
      this._roundRect(ctx, tagX, y, tw, 36, 18)
      ctx.fillStyle = '#7b9cff'
      ctx.font = '500 20px sans-serif'
      ctx.fillText(tag, tagX + 12, y + 23)
      tagX += tw + 10
    })
  },

  _wrapText(text, maxLen) {
    const lines = []
    for (let i = 0; i < text.length; i += maxLen) {
      lines.push(text.slice(i, i + maxLen))
    }
    return lines
  },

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
    const path = this.data.posterImagePath
    if (!path) return

    wx.saveImageToPhotosAlbum({
      filePath: path,
      success: () => {
        wx.showToast({ title: '已保存到相册 ✅', icon: 'none', duration: 2000 })
      },
      fail: (err) => {
        if (err.errMsg?.includes('auth')) {
          wx.showModal({
            title: '需要相册权限',
            content: '请在设置中允许「极客配件」访问相册',
            confirmText: '去设置',
            success: (res) => {
              if (res.confirm) wx.openSetting()
            }
          })
        }
      }
    })
  },

  // ========== 购买入口 ==========

  async onBuyTaobao() {
    const { product } = this.data
    const taopwd = dataService.findTaopwdByName(product.name)

    if (taopwd) {
      await helpers.copyToClipboard(taopwd, '已复制，打开淘宝购买')
      this._copyAndGuide(taopwd, 'taobao', product)
    } else {
      this._copyAndGuide(product.name, 'taobao', product)
    }
  },

  onBuyJD() {
    const { product } = this.data
    this._copyAndGuide(product.jdKeyword || product.name, 'jd', product)
  },

  async _copyAndGuide(keyword, type, product) {
    const copied = await helpers.copyToClipboard(keyword)
    if (!copied) return

    this.setData({
      showGuide: true,
      guideType: type,
      copiedKeyword: keyword,
      guideProduct: product,
      guideCountdown: PAGE_CONFIG.buyModal.countdownSeconds
    })

    this._startCountdown()
  },

  async onCopyAgain() {
    const { copiedKeyword } = this.data
    await helpers.copyToClipboard(copiedKeyword, '已重新复制')
  },

  // ========== 倒计时 ==========

  _startCountdown() {
    this._clearCountdown()
    
    this._guideCountdownController = helpers.createCountdown({
      seconds: PAGE_CONFIG.buyModal.countdownSeconds,
      onTick: (remaining) => {
        this.setData({ guideCountdown: remaining })
      },
      onComplete: () => {
        this.setData({ 
          showGuide: false, 
          guideCountdown: PAGE_CONFIG.buyModal.countdownSeconds 
        })
      }
    })
    
    this._guideCountdownController.start()
  },

  _clearCountdown() {
    if (this._guideCountdownController) {
      this._guideCountdownController.stop()
      this._guideCountdownController = null
    }
  },

  onCloseGuide() {
    this._clearCountdown()
    this.setData({ 
      showGuide: false, 
      guideCountdown: PAGE_CONFIG.buyModal.countdownSeconds 
    })
  },

  onMaskTap() {
    this.onCloseGuide()
  },

  noop() {},

  // ========== 导航 ==========

  onGoBack() {
    if (getCurrentPages().length > 1) {
      wx.navigateBack()
    } else {
      wx.switchTab({ url: '/pages/index/index' })
    }
  },

  // ========== 分享 ==========

  onShareAppMessage() {
    const { product } = this.data
    return {
      title: `${product.name} - 仅需¥${product.price}`,
      path: `/pages/detail/detail?id=${product.id}`
    }
  },

  onShareTimeline() {
    const { product } = this.data
    return {
      title: `${product.name} - 仅需¥${product.price}`
    }
  }
})
