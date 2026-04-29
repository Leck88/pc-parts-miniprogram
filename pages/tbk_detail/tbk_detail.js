// pages/tbk_detail/tbk_detail.js - 配件详情页
const tbkProducts = require('../../data/products_tbk.js')

Page({
  data: {
    product: {},
    showCopyModal: false
  },

  onLoad(options) {
    const { id } = options
    if (!id) {
      wx.showToast({ title: '商品不存在', icon: 'none' })
      setTimeout(() => wx.navigateBack(), 1500)
      return
    }

    const product = tbkProducts.products.find(p => p.id === id)
    if (!product) {
      wx.showToast({ title: '商品不存在', icon: 'none' })
      setTimeout(() => wx.navigateBack(), 1500)
      return
    }

    this.setData({ product })
  },

  // 复制淘口令
  onCopyTaopwd() {
    const { taopwd } = this.data.product
    if (!taopwd) {
      wx.showToast({ title: '暂无购买口令', icon: 'none' })
      return
    }

    wx.setClipboardData({
      data: taopwd,
      success: () => {
        this.setData({ showCopyModal: true })
      }
    })
  },

  // 购买按钮
  onBuy() {
    const { taopwd, name } = this.data.product
    const copyText = taopwd || name

    wx.setClipboardData({
      data: copyText,
      success: () => {
        this.setData({ showCopyModal: true })
      }
    })
  },

  // 关闭弹窗
  onCloseModal() {
    this.setData({ showCopyModal: false })
  },

  // 阻止关闭
  preventClose() {},

  // 返回
  onBack() {
    wx.navigateBack()
  }
})
