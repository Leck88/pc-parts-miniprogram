// pages/build/build.js - 配机向导（修复版）

const { products } = require('../../data/products')

Page({
  data: {
    // 当前步骤: 0=开始 1=预算 2=用途 3=结果 4=DIY选配 5=DIY结果
    step: 0,

    // 预算档位
    budgets: [
      { id: 'b1', label: '3000以内', icon: '💼', desc: '轻办公 / 日常使用', min: 0, max: 3500 },
      { id: 'b2', label: '3000~5000', icon: '🎓', desc: '学生党 / 性价比首选', min: 3000, max: 6000 },
      { id: 'b3', label: '5000~8000', icon: '🎮', desc: '游戏娱乐 / 全能选手', min: 4500, max: 9000 },
      { id: 'b4', label: '8000~15000', icon: '🚀', desc: '高性能 / 专业创作', min: 7000, max: 16000 },
      { id: 'b5', label: '15000以上', icon: '👑', desc: '旗舰性能 / 不将就', min: 12000, max: 999999 }
    ],
    selectedBudget: -1,

    // 用途
    usages: [
      { id: 'office', label: '办公学习', icon: '💻', desc: '文档/表格/视频会议' },
      { id: 'game',   label: '游戏娱乐', icon: '🎮', desc: '吃鸡/LOL/3A大作' },
      { id: 'design', label: '设计绘图', icon: '🎨', desc: 'PS/AI/Illustrator' },
      { id: 'video',  label: '视频剪辑', icon: '🎬', desc: 'PR/AE/达芬奇' },
      { id: 'dev',    label: '编程开发', icon: '👨‍💻', desc: 'IDE/虚拟机/服务器' },
      { id: 'allinone', label: '综合全能', icon: '⚡', desc: '样样都要做' }
    ],
    selectedUsage: -1,

    // 结果方案
    schemes: [],
    activeScheme: 0,

    // DIY步骤
    diyStep: 0,
    diyParts:     ['cpu',  'motherboard', 'memory', 'gpu',  'storage', 'case', 'psu',   'cooler'],
    diyPartNames: ['处理器', '主板',        '内存',   '显卡', '硬盘',    '机箱', '电源',  '散热器'],
    diyPartIcons: ['⚙️',   '🔧',          '💾',    '🎮',   '💿',     '🗄️',  '⚡',    '❄️'],

    // DIY平台筛选（CPU和显卡有平台）
    cpuPlatform: 'all',   // all / intel / amd
    gpuPlatform: 'all',   // all / nvidia / amd

    // DIY已选
    diySelections: {},
    diyTotal: 0,
    diySelectedCount: 0,  // 已选配件数量

    // DIY当前展示列表（按平台筛选后）
    diyOptions: [],

    // DIY搜索关键词
    diySearch: '',

    // 弹窗
    showCopyModal: false,
    copyModalText: '',
    copyModalLink: ''
  },

  onLoad() {
    // 预加载DIY数据
    this._loadAllDiyData()
  },

  // 预加载所有品类数据
  _loadAllDiyData() {
    const parts = ['cpu', 'motherboard', 'memory', 'gpu', 'storage', 'case', 'psu', 'cooler']
    this._diyData = {}
    parts.forEach(part => {
      this._diyData[part] = products.filter(p => p.category === part)
    })
  },

  // ===================== 步骤导航 =====================
  goStart() {
    this.setData({ step: 0 })
  },

  goBudget() {
    this.setData({ step: 1 })
  },

  goDiy() {
    this.setData({
      step: 4,
      diyStep: 0,
      diySelections: {},
      diyTotal: 0,
      cpuPlatform: 'all',
      gpuPlatform: 'all',
      diySearch: ''
    })
    this._refreshDiyOptions(0)
  },

  goBack() {
    const s = this.data.step
    if (s === 1) this.setData({ step: 0 })
    else if (s === 2) this.setData({ step: 1 })
    else if (s === 3) this.setData({ step: 2 })
    else if (s === 4 || s === 5) this.setData({ step: 0 })
  },

  // ===================== 预算选择 =====================
  onBudgetSelect(e) {
    this.setData({ selectedBudget: Number(e.currentTarget.dataset.idx) })
  },

  onBudgetNext() {
    if (this.data.selectedBudget < 0) {
      wx.showToast({ title: '请选择预算范围', icon: 'none' })
      return
    }
    this.setData({ step: 2 })
  },

  // ===================== 用途选择 =====================
  onUsageSelect(e) {
    this.setData({ selectedUsage: Number(e.currentTarget.dataset.idx) })
  },

  onUsageNext() {
    if (this.data.selectedUsage < 0) {
      wx.showToast({ title: '请选择使用用途', icon: 'none' })
      return
    }
    this._generateSchemes()
    this.setData({ step: 3 })
  },

  // ===================== 生成方案 =====================
  _generateSchemes() {
    const { selectedBudget, selectedUsage, budgets, usages } = this.data
    const budget = budgets[selectedBudget]
    const usage  = usages[selectedUsage]

    // 搭配外设映射
    const extMap = {
      office:   ['monitor', 'keyboard', 'mouse'],
      game:     ['monitor', 'mouse', 'headset'],
      design:   ['monitor'],
      video:    ['monitor', 'storage'],
      dev:      ['storage'],
      allinone: ['monitor', 'keyboard', 'mouse']
    }
    const catNameMap = { monitor:'显示器', keyboard:'键盘', mouse:'鼠标', headset:'耳机', storage:'硬盘' }

    // 筛选主机
    const pcList = products.filter(p => p.category === 'pc')
    let mainList = pcList.filter(p => p.price >= budget.min && p.price <= budget.max)
      .sort((a, b) => b.rating - a.rating)

    // 不够3个就取距目标价最近的
    if (mainList.length < 3) {
      const mid = (budget.min + budget.max) / 2
      mainList = pcList.sort((a, b) =>
        Math.abs(a.price - mid) - Math.abs(b.price - mid)
      ).slice(0, 3)
    }
    mainList = mainList.slice(0, 3)

    // 搭配外设
    const extCats = extMap[usage.id] || []
    const peripherals = extCats.map(cat => {
      const item = products.filter(p => p.category === cat)
        .sort((a, b) => b.rating - a.rating)[0]
      return item ? { ...item, catLabel: catNameMap[cat] } : null
    }).filter(Boolean)

    const extTotal = peripherals.reduce((s, p) => s + p.price, 0)
    const labels   = ['均衡之选', '性能优先', '极致体验']
    const badges   = ['推荐', '热门', '']

    const schemes = mainList.map((main, i) => ({
      id: 'sc' + i,
      label: labels[i] || '方案' + (i + 1),
      badge: badges[i],
      main,
      peripherals,
      totalPrice: main.price + extTotal
    }))

    this.setData({ schemes, activeScheme: 0 })
  },

  onSchemeTab(e) {
    this.setData({ activeScheme: Number(e.currentTarget.dataset.idx) })
  },

  // ===================== DIY选配 =====================
  _refreshDiyOptions(stepIdx) {
    const part = this.data.diyParts[stepIdx]
    let list = (this._diyData && this._diyData[part]) || []

    // CPU 按平台筛选
    if (part === 'cpu') {
      const plat = this.data.cpuPlatform
      if (plat === 'intel') list = list.filter(p => p.brand === 'Intel')
      else if (plat === 'amd') list = list.filter(p => p.brand === 'AMD')
    }
    // 显卡按平台筛选
    if (part === 'gpu') {
      const plat = this.data.gpuPlatform
      if (plat === 'nvidia') list = list.filter(p => p.brand === '英伟达' || (p.name && p.name.includes('RTX')) || (p.name && p.name.includes('GTX')))
      else if (plat === 'amd') list = list.filter(p => p.brand === 'AMD' || (p.name && p.name.includes('RX ')))
    }

    // 搜索关键词过滤
    var kw = (this.data.diySearch || '').trim().toLowerCase()
    if (kw) {
      list = list.filter(function(p) {
        return (p.name && p.name.toLowerCase().indexOf(kw) >= 0) ||
               (p.subtitle && p.subtitle.toLowerCase().indexOf(kw) >= 0) ||
               (p.brand && p.brand.toLowerCase().indexOf(kw) >= 0) ||
               (p.tags && p.tags.join(' ').toLowerCase().indexOf(kw) >= 0)
      })
    }

    this.setData({ diyOptions: list })
  },

  // 搜索输入
  onDiySearch(e) {
    this.setData({ diySearch: e.detail.value }, () => {
      this._refreshDiyOptions(this.data.diyStep)
    })
  },

  // 清空搜索
  onDiySearchClear() {
    this.setData({ diySearch: '' }, () => {
      this._refreshDiyOptions(this.data.diyStep)
    })
  },

  // CPU平台切换
  onCpuPlatform(e) {
    this.setData({ cpuPlatform: e.currentTarget.dataset.plat, diySearch: '' }, () => {
      this._refreshDiyOptions(this.data.diyStep)
    })
  },

  // 显卡平台切换
  onGpuPlatform(e) {
    this.setData({ gpuPlatform: e.currentTarget.dataset.plat, diySearch: '' }, () => {
      this._refreshDiyOptions(this.data.diyStep)
    })
  },

  onDiySelect(e) {
    const { id } = e.currentTarget.dataset
    const { diyStep, diyParts, diySelections } = this.data
    const part = diyParts[diyStep]
    const item = (this._diyData[part] || []).find(p => p.id === id)
    if (!item) return
    const newSel = Object.assign({}, diySelections, { [part]: item })
    const total = Object.values(newSel).reduce((s, p) => s + (p.price || 0), 0)
    const count = Object.keys(newSel).length
    this.setData({ diySelections: newSel, diyTotal: total, diySelectedCount: count })
  },

  onDiyNext() {
    const { diyStep, diyParts } = this.data
    if (diyStep < diyParts.length - 1) {
      const next = diyStep + 1
      this.setData({ diyStep: next, diySearch: '' })
      this._refreshDiyOptions(next)
    } else {
      this.setData({ step: 5 })
    }
  },

  onDiyBack() {
    const { diyStep } = this.data
    if (diyStep > 0) {
      const prev = diyStep - 1
      this.setData({ diyStep: prev, diySearch: '' })
      this._refreshDiyOptions(prev)
    } else {
      this.setData({ step: 0 })
    }
  },

  onDiySkip() { this.onDiyNext() },

  // ===================== 购买 =====================
  onBuyItem(e) {
    const { id } = e.currentTarget.dataset
    const product = products.find(p => p.id === id)
    if (!product) return

    const hasRealLink = product.taobaoLink && !product.taobaoLink.includes('xxxx')
    const link = hasRealLink ? product.taobaoLink : (product.taobaoKeyword || product.name)

    wx.setClipboardData({
      data: link,
      success: () => {
        this.setData({
          showCopyModal: true,
          copyModalText: product.name,
          copyModalLink: link
        })
      }
    })
  },

  onBuyScheme() {
    const { schemes, activeScheme } = this.data
    const scheme = schemes[activeScheme]
    if (!scheme) return
    const main = scheme.main
    const hasRealLink = main.taobaoLink && !main.taobaoLink.includes('xxxx')
    const link = hasRealLink ? main.taobaoLink : (main.taobaoKeyword || main.name)
    wx.setClipboardData({
      data: link,
      success: () => {
        this.setData({
          showCopyModal: true,
          copyModalText: scheme.label + ' - ' + main.name,
          copyModalLink: link
        })
      }
    })
  },

  onCloseCopyModal() {
    this.setData({ showCopyModal: false })
  },

  // 复制全部DIY清单
  onCopyAllDiy() {
    const { diySelections, diyParts, diyPartNames, diyTotal } = this.data
    var lines = ['【我的DIY配置单】', '']
    diyParts.forEach(function(part, i) {
      var sel = diySelections[part]
      if (sel) {
        lines.push(diyPartNames[i] + '：' + sel.name + '  ¥' + sel.price)
      }
    })
    lines.push('')
    lines.push('配件总价（参考）：¥' + diyTotal)
    lines.push('来自「极客配件」小程序')
    var text = lines.join('\n')
    wx.setClipboardData({
      data: text,
      success: function() {
        wx.showToast({ title: '配置单已复制', icon: 'success', duration: 2000 })
      }
    })
  },

  // 跳转分类页
  onGoCategory(e) {
    wx.navigateTo({ url: '/pages/category/category?id=' + e.currentTarget.dataset.cat })
  },

  // 分享
  onShareAppMessage() {
    return { title: '帮你配一台电脑！点我试试', path: '/pages/build/build' }
  }
})
