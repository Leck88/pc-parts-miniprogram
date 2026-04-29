// pages/index/index.js - 重构版
// 使用数据服务层和工具函数库

const dataService = require('../../services/dataService')
const helpers = require('../../utils/helpers')
const { PAGE_CONFIG, STORAGE_KEYS } = require('../../config/constants')

Page({
  data: {
    // 数据列表
    banners: [],
    categories: [],
    hotProducts: [],
    newProducts: [],
    topBrands: [],
    dessertProducts: [],
    valueProducts: [],
    tbkHomeProducts: [],
    buildCases: [],
    
    // 新用户引导
    showOnboarding: false,
    onboardingStep: 0,
    
    // 购买弹窗
    showBuyModal: false,
    buyModalProduct: {},
    buyModalType: '',
    buyCountdown: PAGE_CONFIG.buyModal.countdownSeconds
  },

  // 倒计时控制器
  _buyCountdownController: null,

  onLoad() {
    this._loadData()
    this._checkOnboarding()
  },

  onShow() {
    // 设置TabBar选中状态
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 0 })
    }
  },

  onUnload() {
    this._clearBuyCountdown()
  },

  // ========== 数据加载 ==========
  
  _loadData() {
    const config = PAGE_CONFIG.index
    
    this.setData({
      banners: dataService.getAllBanners(),
      categories: dataService.getAllCategories().slice(0, 10),
      hotProducts: dataService.getHotProducts(config.hotProductsLimit),
      newProducts: dataService.getNewProducts(config.newProductsLimit),
      topBrands: dataService.getTopBrands(config.topBrandsLimit),
      dessertProducts: dataService.getDessertItems(),
      valueProducts: dataService.getValueItems(),
      buildCases: dataService.getBuildCases(),
      tbkHomeProducts: dataService.getTbkHomeProducts(config.tbkProductsLimit)
    })
  },

  // ========== 事件处理 ==========

  onBannerChange(e) {
    this.setData({ bannerCurrent: e.detail.current })
  },

  onBannerTap(e) {
    const link = e.currentTarget.dataset.link
    if (!link) return
    
    if (link.includes('/pages/build')) {
      helpers.switchToBuild()
    } else if (link.includes('/pages/brand')) {
      helpers.navigateToBrand()
    } else if (link.includes('/pages/category')) {
      const id = link.split('id=')[1] || 'all'
      helpers.navigateToCategory(id)
    } else {
      wx.navigateTo({ url: link })
    }
  },

  onCategoryTap(e) {
    const id = e.currentTarget.dataset.id
    helpers.navigateToCategory(id)
  },

  onProductTap(e) {
    const id = e.currentTarget.dataset.id
    helpers.navigateToProduct(id)
  },

  onBrandTap(e) {
    const id = e.currentTarget.dataset.id
    helpers.navigateToBrand(id)
  },

  onBrandMoreTap() {
    helpers.navigateToBrand()
  },

  onBuildTap() {
    helpers.switchToBuild()
  },

  onLaptopTap() {
    wx.navigateTo({ url: '/pages/laptop/laptop' })
  },

  onSearchTap() {
    helpers.navigateToSearch()
  },

  onFavoriteTap() {
    helpers.navigateToFavorite()
  },

  onTbkMoreTap() {
    wx.switchTab({ url: '/pages/tbk/tbk' })
  },

  onTbkCardTap(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: `/pages/tbk_detail/tbk_detail?id=${id}` })
  },

  async onTbkBuy(e) {
    const id = e.currentTarget.dataset.id
    const product = dataService.getTbkProductById(id)
    if (!product) return
    
    await helpers.copyToClipboard(
      product.taopwd || product.name,
      '已复制淘口令'
    )
  },

  // ========== 快捷预算配机 ==========

  goQuickBudget(e) {
    const budget = e.currentTarget.dataset.budget
    const budgetMap = { '3000': 0, '5000': 1, '8000': 2, '15000': 3 }
    
    helpers.switchToBuild()
    
    // 延迟设置预算
    setTimeout(() => {
      const pages = getCurrentPages()
      const buildPage = pages[pages.length - 1]
      
      if (buildPage && buildPage.goBudget && budgetMap[budget] !== undefined) {
        buildPage.goBudget()
        setTimeout(() => {
          buildPage.onBudgetSelect({ 
            currentTarget: { dataset: { idx: budgetMap[budget] } } 
          })
          buildPage.onBudgetNext()
        }, 100)
      }
    }, 100)
  },

  onBuildCaseTap() {
    helpers.switchToBuild()
  },

  onGetCaseConfig(e) {
    const caseData = e.currentTarget.dataset.case
    getApp().globalData.selectedBuildCase = caseData
    helpers.switchToBuild()
  },

  // ========== 购买弹窗 ==========

  onIndexBuyTaobao(e) {
    this._handleBuy(e.currentTarget.dataset.id, 'taobao')
  },

  onIndexBuyJD(e) {
    this._handleBuy(e.currentTarget.dataset.id, 'jd')
  },

  async _handleBuy(productId, type) {
    // 查找商品
    let product = dataService.getProductById(productId)
    if (!product) {
      product = dataService.findStaticProductById(productId)
    }
    if (!product) return

    // 获取购买关键词
    const keyword = type === 'taobao' 
      ? (product.taobaoKeyword || product.name)
      : (product.jdKeyword || product.name)

    // 复制到剪贴板
    const copied = await helpers.copyToClipboard(keyword)
    if (!copied) return

    // 显示购买弹窗
    this.setData({
      showBuyModal: true,
      buyModalProduct: product,
      buyModalType: type,
      buyCountdown: PAGE_CONFIG.buyModal.countdownSeconds
    })

    // 启动倒计时
    this._startBuyCountdown()
  },

  _startBuyCountdown() {
    this._clearBuyCountdown()
    
    this._buyCountdownController = helpers.createCountdown({
      seconds: PAGE_CONFIG.buyModal.countdownSeconds,
      onTick: (remaining) => {
        this.setData({ buyCountdown: remaining })
      },
      onComplete: () => {
        this.setData({ 
          showBuyModal: false, 
          buyCountdown: PAGE_CONFIG.buyModal.countdownSeconds 
        })
      }
    })
    
    this._buyCountdownController.start()
  },

  _clearBuyCountdown() {
    if (this._buyCountdownController) {
      this._buyCountdownController.stop()
      this._buyCountdownController = null
    }
  },

  onCloseBuyModal() {
    this._clearBuyCountdown()
    this.setData({ 
      showBuyModal: false, 
      buyCountdown: PAGE_CONFIG.buyModal.countdownSeconds 
    })
  },

  async onCopyAgain() {
    const { buyModalProduct, buyModalType } = this.data
    if (!buyModalProduct) return
    
    const keyword = buyModalType === 'taobao' 
      ? (buyModalProduct.taobaoKeyword || buyModalProduct.name)
      : (buyModalProduct.jdKeyword || buyModalProduct.name)
    
    await helpers.copyToClipboard(keyword, '已重新复制')
  },

  noop() {},

  // ========== 新用户引导 ==========

  _checkOnboarding() {
    const hasLaunched = helpers.getStorage(STORAGE_KEYS.HAS_LAUNCHED)
    if (!hasLaunched) {
      this.setData({ showOnboarding: true, onboardingStep: 0 })
    }
  },

  onOnboardingNext() {
    const step = this.data.onboardingStep
    if (step < PAGE_CONFIG.onboarding.totalSteps - 1) {
      this.setData({ onboardingStep: step + 1 })
    } else {
      this._finishOnboarding()
    }
  },

  onOnboardingSkip() {
    this._finishOnboarding()
  },

  _finishOnboarding() {
    helpers.setStorage(STORAGE_KEYS.HAS_LAUNCHED, true)
    this.setData({ showOnboarding: false })
  },

  // ========== 下拉刷新 ==========

  onPullDownRefresh() {
    this._loadData()
    wx.stopPullDownRefresh()
  }
})
