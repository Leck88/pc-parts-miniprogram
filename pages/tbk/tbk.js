// pages/tbk/tbk.js - 装机配件精选页
const tbkProducts = require('../../data/products_tbk.js')

const CATEGORIES = [
  { id: 'all', name: '全部', icon: '🏆' },
  { id: 'gpu', name: '显卡', icon: '🎮' },
  { id: 'cpu', name: '处理器', icon: '⚡' },
  { id: 'laptop', name: '游戏本', icon: '💻' },
  { id: 'memory', name: '内存', icon: '🧩' },
  { id: 'storage', name: '硬盘', icon: '💾' },
  { id: 'monitor', name: '显示器', icon: '🖥️' },
  { id: 'cooler', name: '散热器', icon: '❄️' },
]

Page({
  data: {
    categories: CATEGORIES,
    activeCat: 'all',
    products: [],
    showEmpty: false,
    hasMore: true,
    pageSize: 20,
    currentPage: 0,
    showCopyModal: false,
    copyText: ''
  },

  onLoad() {
    this.loadProducts()
  },

  // 切换分类
  onCatTap(e) {
    const id = e.currentTarget.dataset.id
    this.setData({
      activeCat: id,
      products: [],
      currentPage: 0,
      hasMore: true
    })
    this.loadProducts()
  },

  // 加载商品
  loadProducts() {
    const { activeCat, currentPage, pageSize } = this.data
    const allProducts = tbkProducts.products || []

    let filtered = activeCat === 'all'
      ? allProducts
      : allProducts.filter(p => p.category === activeCat)

    const start = currentPage * pageSize
    const end = start + pageSize
    const pageProducts = filtered.slice(start, end)

    if (pageProducts.length === 0 && currentPage === 0) {
      this.setData({ showEmpty: true, hasMore: false })
      return
    }

    this.setData({
      products: currentPage === 0 ? pageProducts : [...this.data.products, ...pageProducts],
      showEmpty: false,
      hasMore: end < filtered.length
    })
  },

  // 加载更多
  onLoadMore() {
    if (!this.data.hasMore) return
    this.setData({ currentPage: this.data.currentPage + 1 })
    this.loadProducts()
  },

  // 点击卡片 - 跳转详情
  onCardTap(e) {
    const index = e.currentTarget.dataset.index
    const product = this.data.products[index]
    if (!product) return

    wx.navigateTo({
      url: `/pages/tbk_detail/tbk_detail?id=${product.id}`
    })
  },

  // 复制购买链接
  onBuy(e) {
    const index = e.currentTarget.dataset.index
    const product = this.data.products[index]
    if (!product) return

    const copyText = product.taopwd || product.name

    wx.setClipboardData({
      data: copyText,
      success: () => {
        this.setData({
          showCopyModal: true,
          copyText: copyText
        })
      },
      fail: () => {
        wx.showToast({ title: '复制失败', icon: 'none' })
      }
    })
  },

  // 关闭弹窗
  onCloseModal() {
    this.setData({ showCopyModal: false })
  },

  // 阻止关闭
  preventClose() {}
})
