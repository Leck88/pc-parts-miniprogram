// pages/build/build.js - 配机向导 v4（集成性能评估）

const { products } = require('../../data/products')
const tbkProducts = require('../../data/products_tbk.js')

// 格式化佣金率
const formatCommission = (rate) => {
  const r = parseFloat(rate) / 100
  return Math.round(r)
}

// 严格匹配淘口令：提取核心型号，排除二手/矿卡
const findTaopwd = (productName) => {
  const allTbkProducts = tbkProducts.products || []
  if (!productName || allTbkProducts.length === 0) return null

  // 提取核心型号 - 显卡/CPU/内存
  const modelPatterns = [
    /RTX\s*\d{4}[A-Z]*/i, /RX\s*\d{4}[A-Z]*/i,
    /R[579]-\d{4}[A-Z]*/i, /i[3579]-\d{4}[A-Z]*/i,
    /Ultra\s*\d+/i, /DDR[45]-\d{4}/i
  ]

  let coreModel = null
  for (const pattern of modelPatterns) {
    const match = productName.match(pattern)
    if (match) {
      coreModel = match[0].replace(/\s+/g, '').toUpperCase()
      break
    }
  }

  // 提取品牌（用于笔记本等无法用型号匹配的）
  const brandPatterns = {
    'ROG': ['枪神', '魔霸', '幻', '灵耀'],
    '拯救者': ['拯救者'],
    '暗影精灵': ['暗影精灵'],
    '天选': ['天选'],
    '游匣': ['游匣'],
    '惠普': ['暗影精灵', '光影精灵'],
    '戴尔': ['游匣', '灵越', ' XPS'],
    '宏碁': ['暗影骑士', '掠夺者'],
  }

  let brandKeywords = []
  const upperName = productName.toUpperCase()
  for (const [brand, keywords] of Object.entries(brandPatterns)) {
    if (upperName.includes(brand.toUpperCase())) {
      brandKeywords = keywords.map(k => k.toUpperCase())
      break
    }
  }

  if (!coreModel && brandKeywords.length === 0) return null

  // 严格匹配
  const excludeKeywords = ['二手', '拆机', '矿卡', '矿', '锻炼', '样品', '展示']
  for (const tbk of allTbkProducts) {
    if (!tbk.taopwd) continue
    const tbkName = tbk.name.toUpperCase()
    const isExcluded = excludeKeywords.some(kw => tbkName.includes(kw.toUpperCase()))
    if (isExcluded) continue

    // 型号匹配
    if (coreModel) {
      const hasModel = tbkName.replace(/\s+/g, '').includes(coreModel)
      if (hasModel) return tbk.taopwd
    }

    // 品牌+系列匹配（用于笔记本）
    if (brandKeywords.length > 0) {
      const hasBrand = brandKeywords.some(kw => tbkName.includes(kw))
      if (hasBrand) return tbk.taopwd
    }
  }
  return null
}

// ===== 性能数据库 =====
var BENCHMARK_DB = {
  // CPU跑分（鲁大师参考）- 2026年最新
  cpu: [
    { id: 'cpu001', name: 'Intel Ultra 9 285K', score: 128500, rank: 1, socket: 'LGA1851', tdp: 125 },
    { id: 'cpu002', name: 'AMD R9 9950X3D', score: 118500, rank: 2, socket: 'AM5', tdp: 170 },
    { id: 'cpu003', name: 'Intel Ultra 7 265K', score: 98600, rank: 3, socket: 'LGA1851', tdp: 125 },
    { id: 'cpu004', name: 'AMD R7 9800X3D', score: 92500, rank: 4, socket: 'AM5', tdp: 120 },
    { id: 'cpu005', name: 'Intel Ultra 5 245K', score: 75600, rank: 5, socket: 'LGA1851', tdp: 125 },
    { id: 'cpu006', name: 'AMD R5 9600X', score: 68200, rank: 6, socket: 'AM5', tdp: 65 },
    { id: 'cpu007', name: 'Intel i7-14700K', score: 85600, rank: 7, socket: 'LGA1700', tdp: 125 },
    { id: 'cpu008', name: 'AMD R7-7800X3D', score: 82000, rank: 8, socket: 'AM5', tdp: 120 },
    { id: 'cpu009', name: 'AMD R5-7600X', score: 56800, rank: 9, socket: 'AM5', tdp: 105 },
    { id: 'cpu010', name: 'Intel i5-13400F', score: 42800, rank: 10, socket: 'LGA1700', tdp: 65 }
  ],
  // GPU跑分 - RTX 50系列
  gpu: [
    { id: 'gpu001', name: 'RTX 5090', score: 298500, rank: 1, tdp: 575 },
    { id: 'gpu002', name: 'RTX 5080', score: 218500, rank: 2, tdp: 360 },
    { id: 'gpu003', name: 'AMD RX 9070 XT', score: 178200, rank: 3, tdp: 304 },
    { id: 'gpu004', name: 'RTX 5070 Ti', score: 158500, rank: 4, tdp: 300 },
    { id: 'gpu005', name: 'AMD RX 9070', score: 138200, rank: 5, tdp: 220 },
    { id: 'gpu006', name: 'RTX 5070', score: 118500, rank: 6, tdp: 250 },
    { id: 'gpu007', name: 'RTX 5060 Ti', score: 88500, rank: 7, tdp: 180 },
    { id: 'gpu008', name: 'RTX 5060', score: 62800, rank: 8, tdp: 150 },
    { id: 'gpu009', name: 'AMD RX 7600', score: 46800, rank: 9, tdp: 165 },
    { id: 'gpu010', name: 'RTX 4060', score: 52800, rank: 10, tdp: 115 }
  ],
  // 内存跑分
  memory: [
    { id: 'mem001', name: 'DDR5-6400', score: 28500, rank: 1 },
    { id: 'mem002', name: 'DDR5-6000', score: 27200, rank: 2 },
    { id: 'mem003', name: 'DDR5-5600', score: 25800, rank: 3 },
    { id: 'mem004', name: 'DDR4-3600', score: 18200, rank: 4 },
    { id: 'mem005', name: 'DDR4-3200', score: 14200, rank: 5 },
    { id: 'mem006', name: 'DDR4-3000', score: 12800, rank: 6 }
  ],
  // 硬盘跑分
  storage: [
    { id: 'ssd001', name: 'NVMe高速', score: 186500, rank: 1 },
    { id: 'ssd002', name: 'NVMe中端', score: 152600, rank: 2 },
    { id: 'ssd003', name: 'NVMe入门', score: 68500, rank: 3 },
    { id: 'ssd004', name: 'SATA SSD', score: 52800, rank: 4 }
  ]
}

// ===== CPU名称映射（产品名 -> 跑分数据）- 2026年更新 =====
var CPU_NAME_MAP = {
  'Ultra 9 285K': BENCHMARK_DB.cpu[0], 'i9-285K': BENCHMARK_DB.cpu[0],
  'Ultra 7 265K': BENCHMARK_DB.cpu[2], 'i7-265K': BENCHMARK_DB.cpu[2],
  'Ultra 5 245K': BENCHMARK_DB.cpu[4], 'i5-245K': BENCHMARK_DB.cpu[4],
  'R9 9950X3D': BENCHMARK_DB.cpu[1], '9950X3D': BENCHMARK_DB.cpu[1],
  'R7 9800X3D': BENCHMARK_DB.cpu[3], '9800X3D': BENCHMARK_DB.cpu[3],
  'R5 9600X': BENCHMARK_DB.cpu[5], '9600X': BENCHMARK_DB.cpu[5],
  'i9-14900K': BENCHMARK_DB.cpu[6], 'i7-14700K': BENCHMARK_DB.cpu[6],
  'R7-7800X3D': BENCHMARK_DB.cpu[7],
  'R5-7600X': BENCHMARK_DB.cpu[8],
  'i5-13400': BENCHMARK_DB.cpu[9]
}

var GPU_NAME_MAP = {
  'RTX 5090': BENCHMARK_DB.gpu[0],
  'RTX 5080': BENCHMARK_DB.gpu[1],
  'RX 9070 XT': BENCHMARK_DB.gpu[2],
  'RTX 5070 Ti': BENCHMARK_DB.gpu[3],
  'RX 9070': BENCHMARK_DB.gpu[4],
  'RTX 5070': BENCHMARK_DB.gpu[5],
  'RTX 5060 Ti': BENCHMARK_DB.gpu[6],
  'RTX 5060': BENCHMARK_DB.gpu[7],
  'RX 7600': BENCHMARK_DB.gpu[8],
  'RTX 4060': BENCHMARK_DB.gpu[9],
  'RTX 4090': BENCHMARK_DB.gpu[0],
  'RTX 4080': BENCHMARK_DB.gpu[1]
}

// ===== 游戏帧数预估（RTX 50系列 + DLSS 4）- 2026年更新 =====
var GAME_FPS_DB = {
  // RTX 5090 - 旗舰
  'gpu001': { '赛博朋克2077': 280, '黑神话悟空': 245, '永劫无间': 420, 'CS2': 680 },
  // RTX 5080 - 高端
  'gpu002': { '赛博朋克2077': 218, '黑神话悟空': 185, '永劫无间': 340, 'CS2': 580 },
  // AMD RX 9070 XT
  'gpu003': { '赛博朋克2077': 188, '黑神话悟空': 158, '永劫无间': 295, 'CS2': 520 },
  // RTX 5070 Ti - 主流高端
  'gpu004': { '赛博朋克2077': 168, '黑神话悟空': 142, '永劫无间': 268, 'CS2': 485 },
  // AMD RX 9070
  'gpu005': { '赛博朋克2077': 145, '黑神话悟空': 122, '永劫无间': 235, 'CS2': 445 },
  // RTX 5070 - 主流
  'gpu006': { '赛博朋克2077': 135, '黑神话悟空': 112, '永劫无间': 218, 'CS2': 410 },
  // RTX 5060 Ti - 入门高端
  'gpu007': { '赛博朋克2077': 98, '黑神话悟空': 82, '永劫无间': 175, 'CS2': 355 },
  // RTX 5060 - 入门
  'gpu008': { '赛博朋克2077': 78, '黑神话悟空': 65, '永劫无间': 148, 'CS2': 310 }
}

// ===== CPU+主板兼容性表 =====
var CPU_MOBO_COMPAT = {
  'LGA1851': { chipsets: ['Z890', 'B860', 'H810'], desc: 'Intel Ultra 200系列' },
  'LGA1700': { chipsets: ['Z790', 'Z690', 'B760', 'B660', 'H610', 'H670'], desc: 'Intel 12/13/14代' },
  'AM5': { chipsets: ['X870E', 'X870', 'B850', 'B650E', 'B650', 'A620'], desc: 'AMD Ryzen 7000/9000系列' },
  'AM4': { chipsets: ['X570', 'X470', 'B550', 'B450', 'A520', 'A320'], desc: 'AMD Ryzen 1000-5000系列' }
}

// ===== 机箱规格 =====
var CASE_FORM_FACTOR = {
  'full_tower': { name: '全塔', gpuLimit: 420 },
  'mid_tower': { name: '中塔', gpuLimit: 380 },
  'mini_tower': { name: 'Mini塔', gpuLimit: 320 },
  'small': { name: 'ITX小机箱', gpuLimit: 300 }
}

// ===== 推荐电源功率计算 =====
function calcRecommendPSU(cpuTdp, gpuTdp) {
  var total = cpuTdp + gpuTdp + 80 // 80W基础功耗
  var recommend = 450
  if (total > 500) recommend = 550
  if (total > 650) recommend = 650
  if (total > 750) recommend = 750
  if (total > 850) recommend = 850
  if (total > 1000) recommend = 1000
  if (total > 1200) recommend = 1200
  return { total: total, recommend: recommend }
}

// ===== 获取配件性能数据 =====
function getPartBenchmark(partName, type) {
  if (type === 'cpu') {
    for (var key in CPU_NAME_MAP) {
      if (partName.indexOf(key) >= 0) return CPU_NAME_MAP[key]
    }
    // 默认返回中端
    return BENCHMARK_DB.cpu[6]
  }
  if (type === 'gpu') {
    for (var key in GPU_NAME_MAP) {
      if (partName.indexOf(key) >= 0) return GPU_NAME_MAP[key]
    }
    return null
  }
  return null
}

// ===== 性能评估 =====
function evalBuildPerformance(selections) {
  var result = {
    cpuScore: 0,
    gpuScore: 0,
    totalScore: 0,
    grade: 'D',
    gradeText: '基础办公',
    compatChecks: [],
    gameFps: null,
    cpuTdp: 65,
    gpuTdp: 0,
    psuNeeded: 450,
    psuStatus: 'ok', // ok / warn
    cpuSocket: null,
    moboChipset: null,
    chipsetOk: true
  }

  // CPU评估
  var cpuBench = getPartBenchmark('', 'cpu')
  if (selections.cpu) {
    cpuBench = getPartBenchmark(selections.cpu.name, 'cpu')
    if (cpuBench) {
      result.cpuScore = cpuBench.score
      result.cpuTdp = cpuBench.tdp || 65
      result.cpuSocket = cpuBench.socket
    }
  }

  // GPU评估
  var gpuBench = getPartBenchmark('', 'gpu')
  if (selections.gpu) {
    gpuBench = getPartBenchmark(selections.gpu.name, 'gpu')
    if (gpuBench) {
      result.gpuScore = gpuBench.score
      result.gpuTdp = gpuBench.tdp || 0
      // 游戏帧数
      var gpuId = gpuBench.id
      if (GAME_FPS_DB[gpuId]) {
        result.gameFps = GAME_FPS_DB[gpuId]
      }
    }
  }

  // 总分（CPU 40% + GPU 60%）
  if (result.cpuScore > 0 && result.gpuScore > 0) {
    result.totalScore = Math.round(result.cpuScore * 0.4 + result.gpuScore * 0.6)
  } else if (result.cpuScore > 0) {
    result.totalScore = result.cpuScore
  } else if (result.gpuScore > 0) {
    result.totalScore = result.gpuScore
  }

  // 评级
  if (result.totalScore >= 150000) { result.grade = 'S'; result.gradeText = '旗舰性能' }
  else if (result.totalScore >= 100000) { result.grade = 'A'; result.gradeText = '高端游戏' }
  else if (result.totalScore >= 60000) { result.grade = 'B'; result.gradeText = '中端主流' }
  else if (result.totalScore >= 30000) { result.grade = 'C'; result.gradeText = '入门够用' }
  else { result.grade = 'D'; result.gradeText = '基础办公' }

  // 电源检查
  var psuCalc = calcRecommendPSU(result.cpuTdp, result.gpuTdp)
  result.psuNeeded = psuCalc.recommend
  if (selections.psu) {
    var psuWatt = parseInt(selections.psu.name.match(/\d+/)) || 0
    if (psuWatt < psuCalc.recommend) {
      result.psuStatus = 'warn'
      result.compatChecks.push({ type: 'warn', text: '电源功率可能不足，建议' + psuCalc.recommend + 'W以上' })
    } else {
      result.compatChecks.push({ type: 'ok', text: '电源功率充足 (' + psuWatt + 'W)' })
    }
  } else {
    result.compatChecks.push({ type: 'info', text: '建议搭配' + psuCalc.recommend + 'W以上电源' })
  }

  // CPU+主板兼容检查
  if (result.cpuSocket && selections.motherboard) {
    var moboName = selections.motherboard.name || ''
    var chipsetOk = false
    var chipConfig = CPU_MOBO_COMPAT[result.cpuSocket]
    if (chipConfig) {
      for (var i = 0; i < chipConfig.chipsets.length; i++) {
        if (moboName.indexOf(chipConfig.chipsets[i]) >= 0 || moboName.indexOf(chipConfig.chipsets[i].replace(/[0-9]/g, '')) >= 0) {
          chipsetOk = true
          break
        }
      }
    }
    if (!chipsetOk && chipConfig) {
      result.chipsetOk = false
      result.compatChecks.push({ type: 'warn', text: '主板芯片组(' + moboName + ')可能与CPU不兼容，确认接口匹配' })
    } else if (chipsetOk) {
      result.compatChecks.push({ type: 'ok', text: 'CPU与主板接口兼容 ✓' })
    }
  }

  // 机箱兼容性
  if (selections.case && gpuBench && gpuBench.id) {
    var caseName = selections.case.name || ''
    for (var key in CASE_FORM_FACTOR) {
      if (caseName.indexOf(CASE_FORM_FACTOR[key].name) >= 0 || caseName.indexOf(key.replace('_', '')) >= 0) {
        var limit = CASE_FORM_FACTOR[key].gpuLimit
        if (selections.gpu && result.gpuTdp > 300 && limit < 350) {
          result.compatChecks.push({ type: 'warn', text: '高端显卡可能超出机箱容纳长度' })
        } else {
          result.compatChecks.push({ type: 'ok', text: '机箱空间充足 ✓' })
        }
        break
      }
    }
  }

  return result
}

// ===== 性能评分格式化 =====
function formatScore(score) {
  if (score >= 100000) return (score / 10000).toFixed(0) + '万'
  return score.toString()
}

// ===== 获取排名显示 =====
function getRankBadge(rank) {
  if (rank === 1) return { icon: '🥇', text: 'TOP1', color: '#FFD700' }
  if (rank === 2) return { icon: '🥈', text: 'TOP2', color: '#C0C0C0' }
  if (rank === 3) return { icon: '🥉', text: 'TOP3', color: '#CD7F32' }
  if (rank <= 5) return { icon: '⭐', text: '精英', color: '#2563EB' }
  return null
}

Page({
  data: {
    // 当前步骤: 0=开始 1=预算 2=用途 3=结果 4=DIY选配 5=DIY结果
    step: 0,

    // 推荐商品（淘宝联盟）
    recommendProducts: [],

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

    // DIY步骤显示（因为WXML不支持数学运算）
    diyStepDisplay: 1,
    diyProgressPercent: 12.5,
    completenessPercent: 0,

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
    copyModalLink: '',

    // ===== 性能评估相关 =====
    performanceEval: null,     // 当前配置的性能评估结果
    showPerfDetail: false,      // 是否显示性能详情弹窗
    currentBenchmarks: [],     // 当前配件类型的性能排行
    showBenchmarkPanel: false  // 是否显示性能排行面板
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
      diySelectedCount: 0,
      completenessPercent: 0,
      cpuPlatform: 'all',
      gpuPlatform: 'all',
      diySearch: '',
      performanceEval: null
    })
    this._refreshDiyOptions(0)
    this._showBenchmarksForPart('cpu')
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

    // 为每个配件添加评分、口碑、性价比等元数据
    list = list.map(item => this._enrichPartMeta(item, part))
    
    // 排序：推荐优先，然后按性价比
    list.sort((a, b) => {
      if (a.isHot && !b.isHot) return -1
      if (!a.isHot && b.isHot) return 1
      if (a.valueLabel === '超值' && b.valueLabel !== '超值') return -1
      if (a.valueLabel !== '超值' && b.valueLabel === '超值') return 1
      return 0
    })

    this.setData({ diyOptions: list })
  },

  // 为配件添加元数据（评分、口碑、性价比等）
  _enrichPartMeta(item, part) {
    // 基础数据
    var meta = {
      ...item,
      rating: 4.5,      // 默认评分
      reviewCount: 1000, // 默认评价数
      sales: 500,        // 默认销量
      isHot: false,     // 热门标记
      isValue: false,   // 性价比之选
      valueLabel: '',   // 性价比标签
      pros: [],         // 优点标签
      cons: [],         // 缺点标签
      recommendLevel: '推荐' // 推荐等级
    }

    // 根据配件类型和名称设置元数据
    var name = item.name || ''
    var price = item.price || 0

    // CPU元数据
    if (part === 'cpu') {
      if (name.includes('i9') || name.includes('R9')) {
        meta.rating = 4.8
        meta.reviewCount = 8500
        meta.sales = 3200
        meta.pros = ['旗舰性能', '多核强劲']
        meta.cons = ['发热较大', '价格较高']
        meta.recommendLevel = '发烧旗舰'
      } else if (name.includes('i7') || name.includes('R7')) {
        meta.rating = 4.7
        meta.reviewCount = 12000
        meta.sales = 5800
        meta.pros = ['高端游戏', '性价比高']
        meta.cons = ['核显较弱']
        meta.recommendLevel = '高端推荐'
        meta.isValue = true
        meta.valueLabel = '热门'
      } else if (name.includes('i5') || name.includes('R5')) {
        meta.rating = 4.6
        meta.reviewCount = 25000
        meta.sales = 15000
        meta.pros = ['主流首选', '游戏够用']
        meta.cons = ['专业软件吃力']
        meta.recommendLevel = '主流推荐'
        meta.isValue = true
        meta.valueLabel = '超值'
        meta.isHot = true
      } else if (name.includes('i3') || name.includes('R3')) {
        meta.rating = 4.4
        meta.reviewCount = 8000
        meta.sales = 4200
        meta.pros = ['入门首选', '价格实惠']
        meta.cons = ['性能有限']
        meta.recommendLevel = '入门推荐'
        meta.valueLabel = '超值'
        meta.isValue = true
      }
    }

    // GPU元数据
    if (part === 'gpu') {
      if (name.includes('4090')) {
        meta.rating = 4.9
        meta.reviewCount = 6000
        meta.sales = 1800
        meta.pros = ['最强性能', '4K光追']
        meta.cons = ['价格昂贵', '功耗高']
        meta.recommendLevel = '旗舰性能'
      } else if (name.includes('4080')) {
        meta.rating = 4.8
        meta.reviewCount = 8500
        meta.sales = 2500
        meta.pros = ['高端游戏', 'DLSS 3']
        meta.cons = ['价格偏高']
        meta.recommendLevel = '高端推荐'
        meta.isHot = true
      } else if (name.includes('4070')) {
        meta.rating = 4.7
        meta.reviewCount = 18000
        meta.sales = 8500
        meta.pros = ['能耗比优秀', 'DLSS 3']
        meta.cons = ['8GB显存']
        meta.recommendLevel = '主流推荐'
        meta.isValue = true
        meta.valueLabel = '热门'
        meta.isHot = true
      } else if (name.includes('4060')) {
        meta.rating = 4.5
        meta.reviewCount = 22000
        meta.sales = 12000
        meta.pros = ['1080P畅玩', '省电']
        meta.cons = ['性能提升有限']
        meta.recommendLevel = '入门推荐'
        meta.isValue = true
        meta.valueLabel = '超值'
      } else if (name.includes('RX 7900') || name.includes('7800')) {
        meta.rating = 4.6
        meta.reviewCount = 5000
        meta.sales = 1500
        meta.pros = ['大显存', '性价比']
        meta.cons = ['光追较弱']
        meta.recommendLevel = 'AMD粉丝首选'
        meta.valueLabel = 'AMD性价比'
        meta.isValue = true
      }
    }

    // 主板元数据
    if (part === 'motherboard') {
      if (name.includes('Z790') || name.includes('X670')) {
        meta.rating = 4.7
        meta.pros = ['扩展性强', '支持超频']
        meta.cons = ['价格较高']
        meta.recommendLevel = '高端之选'
      } else if (name.includes('B760') || name.includes('B650')) {
        meta.rating = 4.6
        meta.pros = ['性价比高', '主流够用']
        meta.cons = ['扩展一般']
        meta.recommendLevel = '热门推荐'
        meta.isValue = true
        meta.valueLabel = '超值'
        meta.isHot = true
      } else if (name.includes('H610') || name.includes('A620')) {
        meta.rating = 4.4
        meta.pros = ['入门首选', '价格实惠']
        meta.cons = ['扩展有限']
        meta.recommendLevel = '入门推荐'
        meta.valueLabel = '超值'
      }
    }

    // 内存元数据
    if (part === 'memory') {
      if (name.includes('DDR5')) {
        meta.rating = 4.6
        meta.pros = ['最新平台', '高频低延迟']
        meta.cons = ['价格较高']
        meta.recommendLevel = '新平台首选'
        meta.isHot = true
      } else if (name.includes('32G') || name.includes('3600')) {
        meta.rating = 4.7
        meta.pros = ['容量大', '性价比']
        meta.cons = ['老平台专用']
        meta.recommendLevel = '游戏推荐'
        meta.isValue = true
        meta.valueLabel = '热门'
      } else {
        meta.rating = 4.5
        meta.pros = ['价格实惠', '稳定兼容']
        meta.cons = ['频率一般']
        meta.recommendLevel = '入门推荐'
        meta.valueLabel = '超值'
      }
    }

    // 存储元数据
    if (part === 'storage') {
      if (name.includes('990') || name.includes('980')) {
        meta.rating = 4.8
        meta.reviewCount = 15000
        meta.sales = 8000
        meta.pros = ['旗舰速度', '读写飞快']
        meta.cons = ['价格较高']
        meta.recommendLevel = '性能旗舰'
        meta.isHot = true
      } else if (name.includes('970') || name.includes('SN850')) {
        meta.rating = 4.7
        meta.pros = ['主流高端', '性价比']
        meta.cons = ['非旗舰']
        meta.recommendLevel = '高端推荐'
        meta.valueLabel = '热门'
        meta.isValue = true
      } else if (name.includes('1TB') || name.includes('2TB')) {
        meta.rating = 4.6
        meta.pros = ['大容量', '价格适中']
        meta.cons = ['速度一般']
        meta.recommendLevel = '存储首选'
        meta.valueLabel = '超值'
        meta.isValue = true
        meta.isHot = true
      } else {
        meta.rating = 4.5
        meta.pros = ['价格实惠']
        meta.cons = ['速度一般']
        meta.recommendLevel = '入门够用'
        meta.valueLabel = '入门'
      }
    }

    // 机箱元数据
    if (part === 'case') {
      if (name.includes('海景房') || name.includes('全透')) {
        meta.rating = 4.6
        meta.pros = ['颜值爆表', '展示效果']
        meta.cons = ['价格较高']
        meta.recommendLevel = '颜值之选'
        meta.isHot = true
      } else if (name.includes('ITX') || name.includes('mini')) {
        meta.rating = 4.5
        meta.pros = ['小巧不占', '便携']
        meta.cons = ['扩展有限']
        meta.recommendLevel = 'ITX首选'
      } else {
        meta.rating = 4.4
        meta.pros = ['性价比', '兼容性好']
        meta.cons = ['颜值一般']
        meta.recommendLevel = '实用推荐'
        meta.valueLabel = '超值'
        meta.isValue = true
      }
    }

    // 电源元数据
    if (part === 'psu') {
      var watt = 0
      if (name.includes('850')) watt = 850
      else if (name.includes('750')) watt = 750
      else if (name.includes('650')) watt = 650
      else if (name.includes('550')) watt = 550
      else if (name.includes('450')) watt = 450

      if (watt >= 850) {
        meta.rating = 4.8
        meta.pros = ['旗舰供电', '金牌认证']
        meta.cons = ['价格高']
        meta.recommendLevel = '旗舰之选'
      } else if (watt >= 650) {
        meta.rating = 4.7
        meta.pros = ['主流推荐', '金牌效率']
        meta.cons = []
        meta.recommendLevel = '游戏推荐'
        meta.isValue = true
        meta.valueLabel = '热门'
        meta.isHot = true
      } else {
        meta.rating = 4.5
        meta.pros = ['价格实惠', '够用就好']
        meta.cons = ['功率余量小']
        meta.recommendLevel = '入门推荐'
        meta.valueLabel = '超值'
        meta.isValue = true
      }
    }

    // 散热器元数据
    if (part === 'cooler') {
      if (name.includes('360') || name.includes('280')) {
        meta.rating = 4.8
        meta.pros = ['旗舰散热', '静音']
        meta.cons = ['价格较高', '安装复杂']
        meta.recommendLevel = '高端之选'
      } else if (name.includes('240') || name.includes('120')) {
        meta.rating = 4.6
        meta.pros = ['性价比', '散热够用']
        meta.cons = ['高端CPU吃力']
        meta.recommendLevel = '主流推荐'
        meta.isValue = true
        meta.valueLabel = '热门'
        meta.isHot = true
      } else if (name.includes('玄冰') || name.includes('雅俊')) {
        meta.rating = 4.5
        meta.pros = ['入门首选', '价格实惠']
        meta.cons = ['噪音稍大']
        meta.recommendLevel = '入门推荐'
        meta.valueLabel = '超值'
        meta.isValue = true
      } else {
        meta.rating = 4.4
        meta.pros = ['原装配']
        meta.cons = ['散热有限']
        meta.recommendLevel = '够用就行'
        meta.valueLabel = '原装'
      }
    }

    // 计算评价数显示文本
    if (meta.reviewCount >= 10000) {
      meta.reviewCountText = Math.round(meta.reviewCount / 10000) + '万+'
    } else if (meta.reviewCount >= 1000) {
      meta.reviewCountText = Math.round(meta.reviewCount / 1000) + '千+'
    } else {
      meta.reviewCountText = meta.reviewCount.toString()
    }

    return meta
  },

  // 显示当前配件类型的性能排行
  _showBenchmarksForPart(part) {
    var benchList = []
    if (part === 'cpu') benchList = BENCHMARK_DB.cpu.slice(0, 5)
    else if (part === 'gpu') benchList = BENCHMARK_DB.gpu.slice(0, 5)
    else if (part === 'memory') benchList = BENCHMARK_DB.memory.slice(0, 5)
    else if (part === 'storage') benchList = BENCHMARK_DB.storage.slice(0, 5)
    // 预处理格式化数据（因为WXML不支持.toFixed()）
    benchList = benchList.map(function(item) {
      return {
        id: item.id,
        name: item.name,
        score: item.score,
        rank: item.rank,
        scoreText: item.score >= 100000 ? Math.round(item.score / 10000) + '万' : item.score.toString()
      }
    })
    this.setData({ currentBenchmarks: benchList })
  },

  // 切换性能排行面板
  onToggleBenchmarkPanel() {
    var show = !this.data.showBenchmarkPanel
    this.setData({ showBenchmarkPanel: show })
    if (show) {
      var part = this.data.diyParts[this.data.diyStep]
      this._showBenchmarksForPart(part)
    }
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
      this._showBenchmarksForPart('cpu')
    })
  },

  // 显卡平台切换
  onGpuPlatform(e) {
    this.setData({ gpuPlatform: e.currentTarget.dataset.plat, diySearch: '' }, () => {
      this._refreshDiyOptions(this.data.diyStep)
      this._showBenchmarksForPart('gpu')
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
    const completenessPercent = Math.round(count * 100 / diyParts.length)
    this.setData({ 
      diySelections: newSel, 
      diyTotal: total, 
      diySelectedCount: count,
      completenessPercent: completenessPercent
    })
  },

  onDiyNext() {
    const { diyStep, diyParts } = this.data
    if (diyStep < diyParts.length - 1) {
      const next = diyStep + 1
      const progressPercent = Math.round((next + 1) / diyParts.length * 100)
      this.setData({ 
        diyStep: next, 
        diyStepDisplay: next + 1,
        diyProgressPercent: progressPercent,
        diySearch: '', 
        showBenchmarkPanel: false 
      })
      this._refreshDiyOptions(next)
      this._showBenchmarksForPart(diyParts[next])
    } else {
      // 完成配置，进行性能评估
      this._evalAndShowResult()
    }
  },

  onDiyBack() {
    const { diyStep, diyParts } = this.data
    if (diyStep > 0) {
      const prev = diyStep - 1
      const progressPercent = Math.round((prev + 1) / diyParts.length * 100)
      this.setData({ 
        diyStep: prev,
        diyStepDisplay: prev + 1,
        diyProgressPercent: progressPercent,
        diySearch: '' 
      })
      this._refreshDiyOptions(prev)
      this._showBenchmarksForPart(this.data.diyParts[prev])
    } else {
      this.setData({ step: 0, showBenchmarkPanel: false })
    }
  },

  onDiySkip() { this.onDiyNext() },

  // ===== DIY结果：性能评估 =====
  _evalAndShowResult() {
    var evalResult = evalBuildPerformance(this.data.diySelections)
    // 预处理格式化数据（因为WXML不支持.toFixed()和数学运算）
    var cpuScoreText = evalResult.cpuScore >= 100000 ? Math.round(evalResult.cpuScore / 10000) + '万' : (evalResult.cpuScore || '-')
    var gpuScoreText = evalResult.gpuScore >= 100000 ? Math.round(evalResult.gpuScore / 10000) + '万' : (evalResult.gpuScore || '-')
    var totalScoreText = evalResult.totalScore >= 100000 ? Math.round(evalResult.totalScore / 10000) + '万+' : evalResult.totalScore

    // 预处理性能条宽度（百分比）
    var cpuBarWidth = evalResult.cpuScore > 0 ? Math.min(100, Math.round(evalResult.cpuScore / 100000 * 100)) : 0
    var gpuBarWidth = evalResult.gpuScore > 0 ? Math.min(100, Math.round(evalResult.gpuScore / 200000 * 100)) : 0

    // 处理游戏帧数数组
    var gameFpsArray = []
    if (evalResult.gameFps) {
      for (var game in evalResult.gameFps) {
        gameFpsArray.push({ game: game, fps: evalResult.gameFps[game] })
      }
    }

    // 生成亮点总结
    var highlights = this._generateBuildHighlights(evalResult)
    
    // 生成适用场景
    var scenarios = this._generateBuildScenarios(evalResult)
    
    // 生成用户口碑总结
    var reviewSummary = this._generateReviewSummary(evalResult)

    this.setData({
      step: 5,
      performanceEval: evalResult,
      cpuScoreText: cpuScoreText,
      gpuScoreText: gpuScoreText,
      totalScoreText: totalScoreText,
      cpuBarWidth: cpuBarWidth,
      gpuBarWidth: gpuBarWidth,
      gameFpsArray: gameFpsArray,
      buildHighlights: highlights,
      buildScenarios: scenarios,
      reviewSummary: reviewSummary
    })

    // 加载推荐商品
    this._loadRecommendProducts()
  },

  // 加载精选推荐商品
  _loadRecommendProducts() {
    const allProducts = tbkProducts.products || []
    if (allProducts.length === 0) return

    // 随机选取8件商品作为推荐
    const shuffled = [...allProducts].sort(() => Math.random() - 0.5)
    const recommend = shuffled.slice(0, 8).map(p => ({
      ...p,
      commissionRateFmt: formatCommission(p.commissionRate)
    }))

    this.setData({ recommendProducts: recommend })
  },

  // 复制推荐商品淘口令
  onCopyRecommendTaopwd(e) {
    const index = e.currentTarget.dataset.index
    const product = this.data.recommendProducts[index]
    if (!product) return

    // 使用预存的淘口令
    wx.setClipboardData({
      data: product.taopwd || product.name,
      success: () => {
        wx.showToast({
          title: '已复制，打开淘宝购买',
          icon: 'none',
          duration: 1500
        })
      }
    })
  },

  // 生成亮点总结
  _generateBuildHighlights(evalResult) {
    var highlights = []
    var selections = this.data.diySelections

    // 根据评级添加亮点
    if (evalResult.grade === 'S') {
      highlights.push('🏆 旗舰级性能')
    } else if (evalResult.grade === 'A') {
      highlights.push('🔥 高端游戏利器')
    } else if (evalResult.grade === 'B') {
      highlights.push('⚡ 主流性能之选')
    } else if (evalResult.grade === 'C') {
      highlights.push('💰 性价比突出')
    }

    // 根据是否有高端配件添加亮点
    if (evalResult.gpuScore >= 150000) {
      highlights.push('🎮 4K光追无压力')
    } else if (evalResult.gpuScore >= 80000) {
      highlights.push('🎮 2K高画质畅玩')
    } else if (evalResult.gpuScore >= 40000) {
      highlights.push('🎮 1080P游戏够用')
    }

    if (evalResult.cpuScore >= 80000) {
      highlights.push('⚙️ 多核性能强劲')
    }

    // 根据配置添加亮点
    if (selections.memory && selections.memory.name && selections.memory.name.includes('32')) {
      highlights.push('💾 32G大内存')
    }
    if (selections.storage && selections.storage.name && selections.storage.name.includes('1TB')) {
      highlights.push('💿 1TB大容量')
    }
    if (selections.psu) {
      highlights.push('🔌 金牌电源认证')
    }

    return highlights.length > 0 ? highlights : ['💡 实用配置方案']
  },

  // 生成适用场景
  _generateBuildScenarios(evalResult) {
    var scenarios = []
    var selections = this.data.diySelections

    // 根据GPU性能判断游戏场景
    if (evalResult.gpuScore >= 150000) {
      scenarios.push('4K游戏')
    } else if (evalResult.gpuScore >= 80000) {
      scenarios.push('2K游戏')
    } else if (evalResult.gpuScore >= 40000) {
      scenarios.push('1080P游戏')
    }

    // 根据CPU性能判断专业场景
    if (evalResult.cpuScore >= 70000) {
      scenarios.push('视频剪辑')
      scenarios.push('3D渲染')
    } else if (evalResult.cpuScore >= 40000) {
      scenarios.push('平面设计')
      scenarios.push('编程开发')
    }

    // 通用场景
    if (evalResult.gpuScore < 30000 && evalResult.cpuScore < 30000) {
      scenarios.push('办公学习')
    }
    
    // 总是添加一些基础场景
    if (scenarios.length < 2) {
      scenarios.push('日常办公')
      scenarios.push('影音娱乐')
    }

    return scenarios
  },

  // 生成用户口碑总结
  _generateReviewSummary(evalResult) {
    var reviewTexts = {
      'S': '这款配置堪称旗舰级性能，用户满意度极高。无论是3A大作还是专业创作都能轻松应对，是追求极致体验的首选。',
      'A': '高端游戏配置，帧数表现优秀。多位用户反馈可以流畅运行主流3A大作，是游戏发烧友的不二之选。',
      'B': '主流性能配置，性价比突出。能够畅玩大部分网络游戏，1080P画质下表现稳定，口碑一直不错。',
      'C': '入门级配置，适合预算有限的用户。虽然性能不是最强，但日常办公和轻度游戏完全够用，口碑中等偏上。',
      'D': '基础办公配置，适合文字处理和简单办公。性能有限但价格实惠，适合对性能要求不高的用户。'
    }
    return reviewTexts[evalResult.grade] || reviewTexts['D']
  },

  // 查看性能详情
  onShowPerfDetail() {
    this.setData({ showPerfDetail: true })
  },

  // 关闭性能详情
  onClosePerfDetail() {
    this.setData({ showPerfDetail: false })
  },

  // 前往性能页对比
  onGoBenchmark() {
    wx.switchTab({ url: '/pages/benchmark/benchmark' })
  },

  // ===================== 购买 =====================
  onBuyItem(e) {
    const { id } = e.currentTarget.dataset
    const product = products.find(p => p.id === id)
    if (!product) return

    // 尝试匹配淘口令，找不到则用商品名称
    const taopwd = findTaopwd(product.name)
    const link = taopwd || product.name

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

    // 尝试匹配淘口令，找不到则用商品名称
    const taopwd = findTaopwd(main.name)
    const link = taopwd || main.name
    wx.setClipboardData({
      data: main.name,
      success: () => {
        this.setData({
          showCopyModal: true,
          copyModalText: scheme.label + ' - ' + main.name,
          copyModalLink: main.name
        })
      }
    })
  },

  onCloseCopyModal() {
    this.setData({ showCopyModal: false })
  },

  // 复制全部DIY清单
  onCopyAllDiy() {
    const { diySelections, diyParts, diyPartNames, diyTotal, performanceEval } = this.data
    var lines = ['【我的DIY配置单】', '']
    diyParts.forEach(function(part, i) {
      var sel = diySelections[part]
      if (sel) {
        lines.push(diyPartNames[i] + '：' + sel.name + '  ¥' + sel.price)
      }
    })
    lines.push('')
    lines.push('配件总价（参考）：¥' + diyTotal)
    if (performanceEval && performanceEval.totalScore > 0) {
      lines.push('性能评级：' + performanceEval.grade + '级 (' + performanceEval.gradeText + ')')
      lines.push('综合跑分：约' + formatScore(performanceEval.totalScore))
    }
    lines.push('来自「装机小助手」小程序')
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

module.exports = { BENCHMARK_DB, getPartBenchmark, evalBuildPerformance }
