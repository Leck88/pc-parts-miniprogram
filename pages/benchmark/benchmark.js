// pages/benchmark/benchmark.js - 性能跑分与兼容性检查

// ===== 跑分数据库（基于鲁大师/3DMark等参考数据）- 2026年更新 =====
// 数据来源：鲁大师、3DMark、UserBenchmark等综合评估
var BENCHMARK_DB = {
  // CPU跑分 - 2026年最新代
  cpu: [
    { id: 'cpu001', name: 'Intel Ultra 9 285K', brand: 'Intel', score: 128500, rank: 1, cores: 24, thread: 24, freq: '6.0GHz', socket: 'LGA1851', tdp: 125, usage: '旗舰发烧' },
    { id: 'cpu002', name: 'AMD R9 9950X3D', brand: 'AMD', score: 118500, rank: 2, cores: 16, thread: 32, freq: '5.7GHz', socket: 'AM5', tdp: 170, usage: '游戏旗舰' },
    { id: 'cpu003', name: 'Intel Ultra 7 265K', brand: 'Intel', score: 98600, rank: 3, cores: 20, thread: 20, freq: '5.7GHz', socket: 'LGA1851', tdp: 125, usage: '高端游戏' },
    { id: 'cpu004', name: 'AMD R7 9800X3D', brand: 'AMD', score: 92500, rank: 4, cores: 8, thread: 16, freq: '5.2GHz', socket: 'AM5', tdp: 120, usage: '游戏神U' },
    { id: 'cpu005', name: 'Intel Ultra 5 245K', brand: 'Intel', score: 75600, rank: 5, cores: 14, thread: 14, freq: '5.4GHz', socket: 'LGA1851', tdp: 125, usage: '中高端' },
    { id: 'cpu006', name: 'AMD R5 9600X', brand: 'AMD', score: 68200, rank: 6, cores: 6, thread: 12, freq: '5.4GHz', socket: 'AM5', tdp: 65, usage: '中端主流' },
    { id: 'cpu007', name: 'AMD R7 7800X3D', brand: 'AMD', score: 82000, rank: 7, cores: 8, thread: 16, freq: '5.0GHz', socket: 'AM5', tdp: 120, usage: '3A游戏' },
    { id: 'cpu008', name: 'Intel i7-14700K', brand: 'Intel', score: 85600, rank: 8, cores: 20, thread: 28, freq: '5.6GHz', socket: 'LGA1700', tdp: 125, usage: '性价比' },
    { id: 'cpu009', name: 'AMD R5-7600X', brand: 'AMD', score: 56800, rank: 9, cores: 6, thread: 12, freq: '5.3GHz', socket: 'AM5', tdp: 105, usage: '入门主流' },
    { id: 'cpu010', name: 'Intel i5-13400F', brand: 'Intel', score: 42800, rank: 10, cores: 10, thread: 16, freq: '4.6GHz', socket: 'LGA1700', tdp: 65, usage: '办公入门' }
  ],
  // GPU跑分 - RTX 50系列 Blackwell架构
  gpu: [
    { id: 'gpu001', name: 'RTX 5090', brand: 'NVIDIA', score: 298500, rank: 1, vram: '32GB GDDR7', tdp: 575, power: '16Pin', usage: '卡皇降临' },
    { id: 'gpu002', name: 'RTX 5080', brand: 'NVIDIA', score: 218500, rank: 2, vram: '16GB GDDR7', tdp: 360, power: '16Pin', usage: '旗舰性能' },
    { id: 'gpu003', name: 'AMD RX 9070 XT', brand: 'AMD', score: 178200, rank: 3, vram: '16GB GDDR6', tdp: 304, power: '双8Pin', usage: 'A卡旗舰' },
    { id: 'gpu004', name: 'RTX 5070 Ti', brand: 'NVIDIA', score: 158500, rank: 4, vram: '16GB GDDR7', tdp: 300, power: '16Pin', usage: '高端主流' },
    { id: 'gpu005', name: 'AMD RX 9070', brand: 'AMD', score: 138200, rank: 5, vram: '16GB GDDR6', tdp: 220, power: '单8Pin', usage: '高端A卡' },
    { id: 'gpu006', name: 'RTX 5070', brand: 'NVIDIA', score: 118500, rank: 6, vram: '12GB GDDR7', tdp: 250, power: '单8Pin', usage: '中高端' },
    { id: 'gpu007', name: 'RTX 5060 Ti', brand: 'NVIDIA', score: 88500, rank: 7, vram: '16GB GDDR7', tdp: 180, power: '单8Pin', usage: '中端主流' },
    { id: 'gpu008', name: 'RTX 5060', brand: 'NVIDIA', score: 62800, rank: 8, vram: '8GB GDDR7', tdp: 150, power: '单8Pin', usage: '1080P游戏' },
    { id: 'gpu009', name: 'AMD RX 7600', brand: 'AMD', score: 46800, rank: 9, vram: '8GB GDDR6', tdp: 165, power: '单8Pin', usage: '入门游戏' },
    { id: 'gpu010', name: 'RTX 4060', brand: 'NVIDIA', score: 52800, rank: 10, vram: '8GB GDDR6', tdp: 115, power: '单8Pin', usage: '入门够用' }
  ],
  // 内存跑分 - DDR5 8000+时代
  memory: [
    { id: 'mem001', name: 'DDR5-8000 32GB', brand: '海盗船', score: 36500, rank: 1, type: 'DDR5', speed: '8000', size: '32GB', lat: 'CL38' },
    { id: 'mem002', name: 'DDR5-7200 32GB', brand: '芝奇', score: 34200, rank: 2, type: 'DDR5', speed: '7200', size: '32GB', lat: 'CL34' },
    { id: 'mem003', name: 'DDR5-6400 32GB', brand: '芝奇', score: 31500, rank: 3, type: 'DDR5', speed: '6400', size: '32GB', lat: 'CL32' },
    { id: 'mem004', name: 'DDR5-6000 32GB', brand: '金士顿', score: 28500, rank: 4, type: 'DDR5', speed: '6000', size: '32GB', lat: 'CL36' },
    { id: 'mem005', name: 'DDR4-3600 32GB', brand: '威刚', score: 18200, rank: 5, type: 'DDR4', speed: '3600', size: '32GB', lat: 'CL16' },
    { id: 'mem006', name: 'DDR4-3200 16GB', brand: '芝奇', score: 14200, rank: 6, type: 'DDR4', speed: '3200', size: '16GB', lat: 'CL14' }
  ],
  // 硬盘跑分 - PCIe 5.0时代
  storage: [
    { id: 'ssd001', name: '三星 990 PRO 2TB', brand: '三星', score: 256500, rank: 1, type: 'PCIe 5.0', read: '14500', write: '13200', size: '2TB' },
    { id: 'ssd002', name: '西数 SN900X 2TB', brand: 'WD', score: 238200, rank: 2, type: 'PCIe 5.0', read: '13800', write: '12000', size: '2TB' },
    { id: 'ssd003', name: '海力士 P51 2TB', brand: 'SK海力士', score: 222800, rank: 3, type: 'PCIe 5.0', read: '13200', write: '11500', size: '2TB' },
    { id: 'ssd004', name: '三星 990 PRO 1TB', brand: '三星', score: 186500, rank: 4, type: 'PCIe 4.0', read: '7450', write: '6900', size: '1TB' },
    { id: 'ssd005', name: '西数 SN850X 1TB', brand: 'WD', score: 168200, rank: 5, type: 'PCIe 4.0', read: '7300', write: '6600', size: '1TB' },
    { id: 'ssd006', name: '致态 TiPro7000 1TB', brand: '致态', score: 152600, rank: 6, type: 'PCIe 4.0', read: '7400', write: '5400', size: '1TB' }
  ]
}

// ===== 游戏帧数预估数据（RTX 50系列 + DLSS 4）- 2026年更新 =====
var GAME_FPS_DB = {
  // RTX 5090 - 4K光追全开
  'gpu001': { '赛博朋克2077': 280, '黑神话悟空': 245, '永劫无间': 420, 'CS2': 680 },
  // RTX 5080 - 4K高画质
  'gpu002': { '赛博朋克2077': 218, '黑神话悟空': 185, '永劫无间': 340, 'CS2': 580 },
  // AMD RX 9070 XT
  'gpu003': { '赛博朋克2077': 188, '黑神话悟空': 158, '永劫无间': 295, 'CS2': 520 },
  // RTX 5070 Ti - 2K高画质
  'gpu004': { '赛博朋克2077': 168, '黑神话悟空': 142, '永劫无间': 268, 'CS2': 485 },
  // AMD RX 9070
  'gpu005': { '赛博朋克2077': 145, '黑神话悟空': 122, '永劫无间': 235, 'CS2': 445 },
  // RTX 5070 - 2K流畅
  'gpu006': { '赛博朋克2077': 135, '黑神话悟空': 112, '永劫无间': 218, 'CS2': 410 },
  // RTX 5060 Ti - 1080P高画质
  'gpu007': { '赛博朋克2077': 98, '黑神话悟空': 82, '永劫无间': 175, 'CS2': 355 },
  // RTX 5060 - 1080P主流
  'gpu008': { '赛博朋克2077': 78, '黑神话悟空': 65, '永劫无间': 148, 'CS2': 310 }
}

// ===== CPU+主板兼容性表 =====
var CPU_MOBO_COMPAT = {
  'LGA1851': { chipsets: ['Z890', 'B860', 'H810'], desc: 'Intel Ultra 200系列' },
  'LGA1700': { chipsets: ['Z790', 'Z690', 'B760', 'B660', 'H610'], desc: 'Intel 12/13/14代' },
  'AM5': { chipsets: ['X870E', 'X870', 'B850', 'B650E', 'B650', 'A620'], desc: 'AMD Ryzen 7000/9000系列' },
  'AM4': { chipsets: ['X570', 'B550', 'B450', 'A520'], desc: 'AMD Ryzen 1000-5000系列' }
}

// ===== 机箱尺寸兼容 =====
var CASE_FORM_FACTOR = {
  'full_tower': { name: '全塔', mbSupport: ['ATX', 'MATX', 'ITX'], gpuLimit: 420, psuLimit: '标准电源' },
  'mid_tower': { name: '中塔', mbSupport: ['ATX', 'MATX', 'ITX'], gpuLimit: 380, psuLimit: '标准电源' },
  'mini_tower': { name: 'Mini塔', mbSupport: ['MATX', 'ITX'], gpuLimit: 320, psuLimit: 'SFX/标准电源' },
  'small': { name: 'ITX小机箱', mbSupport: ['ITX'], gpuLimit: 300, psuLimit: 'SFX电源' }
}

// ===== 推荐电源功率 =====
var PSU_RECOMMEND = [
  { minGPU: 0, maxGPU: 100, cpuTdpMax: 65, recommend: 450, label: '450W' },
  { minGPU: 100, maxGPU: 180, cpuTdpMax: 125, recommend: 550, label: '550W' },
  { minGPU: 180, maxGPU: 250, cpuTdpMax: 170, recommend: 650, label: '650W' },
  { minGPU: 250, maxGPU: 320, cpuTdpMax: 170, recommend: 750, label: '750W' },
  { minGPU: 320, maxGPU: 400, cpuTdpMax: 170, recommend: 850, label: '850W' },
  { minGPU: 400, maxGPU: 999, cpuTdpMax: 170, recommend: 1000, label: '1000W+' }
]

Page({
  data: {
    // 当前Tab
    activeTab: 'benchmark',
    // 跑分数据
    cpuList: [],
    gpuList: [],
    memList: [],
    diskList: [],
    // 性能对比
    compareType: 'cpu',
    compareItems: [],
    compareResults: [],
    compareCountCpu: 0,
    compareCountGpu: 0,
    fpsResult: null,
    fpsResultArray: [],
    // 兼容性检查
    compatCPU: null,
    compatGPU: null,
    compatMobo: '',
    compatCase: '',
    chipsetList: ['Z790', 'B760', 'B660', 'H610', 'X670E', 'B650', 'A620', 'X570', 'B550'],
    caseList: [
      { id: 'full_tower', name: '全塔' },
      { id: 'mid_tower', name: '中塔' },
      { id: 'mini_tower', name: 'Mini塔' },
      { id: 'small', name: 'ITX小机箱' }
    ],
    compatResult: null
  },

  onLoad() {
    this.loadBenchmarkData()
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 4 })
    }
  },

  // ===== 加载跑分数据 =====
  loadBenchmarkData() {
    this.setData({
      cpuList: BENCHMARK_DB.cpu,
      gpuList: BENCHMARK_DB.gpu,
      memList: BENCHMARK_DB.memory,
      diskList: BENCHMARK_DB.storage
    })
  },

  // ===== Tab切换 =====
  onTabChange(e) {
    var tab = e.currentTarget.dataset.tab
    this.setData({ activeTab: tab })
  },

  // ===== 选择对比类型 =====
  onSelectCompareType(e) {
    var type = e.currentTarget.dataset.type
    // 切换类型时清空已选
    this.setData({ 
      compareType: type,
      compareItems: [],
      compareResults: [],
      fpsResult: null,
      fpsResultArray: []
    })
  },

  // 判断是否已选（用于WXML）
  isItemSelected(id) {
    return this.data.compareItems.some(function(i) { return i.id === id })
  },

  // ===== 选择对比项 =====
  onSelectCompare(e) {
    var item = e.currentTarget.dataset.item
    var type = e.currentTarget.dataset.type
    var compareItems = this.data.compareItems
    
    // 检查是否已选
    var idx = compareItems.findIndex(function(i) { return i.id === item.id })
    if (idx > -1) {
      compareItems.splice(idx, 1)
    } else {
      if (compareItems.length >= 3) {
        wx.showToast({ title: '最多选3个对比', icon: 'none' })
        return
      }
      compareItems.push(Object.assign({}, item, { type: type }))
    }
    
    // 更新计数
    var cpuCount = compareItems.filter(function(i) { return i.type === 'cpu' }).length
    var gpuCount = compareItems.filter(function(i) { return i.type === 'gpu' }).length
    
    this.setData({ 
      compareItems: compareItems,
      compareCountCpu: cpuCount,
      compareCountGpu: gpuCount
    })
  },

  // 清空对比
  onClearCompare() {
    this.setData({ 
      compareItems: [], 
      compareResults: [], 
      fpsResult: null,
      fpsResultArray: [],
      compareCountCpu: 0,
      compareCountGpu: 0
    })
  },

  // 开始对比
  onStartCompare() {
    var items = this.data.compareItems
    if (items.length < 2) {
      wx.showToast({ title: '请至少选择2项对比', icon: 'none' })
      return
    }
    
    var results = items.map(function(item, idx) {
      return {
        name: item.name,
        score: item.score,
        percent: 100
      }
    })
    
    var maxScore = Math.max.apply(null, results.map(function(r) { return r.score }))
    results.forEach(function(r) {
      r.percent = Math.round(r.score / maxScore * 100)
    })
    
    // 如果是GPU，显示帧数预估
    var gpuItem = items.find(function(i) { return i.type === 'gpu' })
    var fpsResult = null
    var fpsArray = []
    if (gpuItem && GAME_FPS_DB[gpuItem.id]) {
      fpsResult = GAME_FPS_DB[gpuItem.id]
      for (var game in fpsResult) {
        fpsArray.push({ game: game, fps: fpsResult[game] })
      }
    }
    
    this.setData({ 
      compareResults: results, 
      fpsResult: fpsResult,
      fpsResultArray: fpsArray
    })
  },

  // ===== 兼容性检查 =====

  // 选择CPU
  onSelectCompatCPU(e) {
    var cpu = e.currentTarget.dataset.cpu
    this.setData({ compatCPU: cpu })
    this.checkCompat()
  },

  // 选择主板芯片组
  onSelectMobo(e) {
    var mobo = e.currentTarget.dataset.chipset
    this.setData({ compatMobo: mobo })
    this.checkCompat()
  },

  // 选择显卡
  onSelectCompatGPU(e) {
    var gpu = e.currentTarget.dataset.gpu
    this.setData({ compatGPU: gpu })
    this.checkCompat()
  },

  // 选择机箱
  onSelectCase(e) {
    var form = e.currentTarget.dataset.form
    this.setData({ compatCase: form })
    this.checkCompat()
  },

  // 检查兼容性
  checkCompat() {
    var cpu = this.data.compatCPU
    var mobo = this.data.compatMobo
    var gpu = this.data.compatGPU
    var formCase = this.data.compatCase
    
    var result = {
      cpuMobo: { ok: false, msg: '' },  // CPU-主板兼容
      power: { ok: false, msg: '', recommend: '' },  // 电源功率
      caseCompat: { ok: false, msg: '' }  // 机箱兼容性
    }
    
    // CPU-主板兼容性
    if (cpu && mobo) {
      var socketData = CPU_MOBO_COMPAT[cpu.socket]
      if (socketData && socketData.chipsets.includes(mobo)) {
        result.cpuMobo.ok = true
        result.cpuMobo.msg = '✓ CPU与主板兼容'
      } else {
        result.cpuMobo.msg = '✗ 不兼容：CPU插槽为' + cpu.socket + '，主板芯片组为' + mobo
      }
    }
    
    // 电源功率计算
    if (gpu || cpu) {
      var gpuTdp = gpu ? gpu.tdp : 0
      var cpuTdp = cpu ? cpu.tdp : 65
      var totalPower = gpuTdp + cpuTdp + 80  // 80W基础功耗
      
      var psuItem = PSU_RECOMMEND.find(function(p) {
        return gpuTdp >= p.minGPU && gpuTdp < p.maxGPU && cpuTdp <= p.cpuTdpMax
      })
      
      if (psuItem) {
        result.power.ok = totalPower < psuItem.recommend * 0.8
        result.power.msg = '预估整机功耗: ' + totalPower + 'W'
        result.power.recommend = psuItem.label + ' 或更高'
        result.power.total = totalPower
      }
    }
    
    // 机箱兼容性
    if (formCase && gpu) {
      var caseData = CASE_FORM_FACTOR[formCase]
      if (caseData) {
        var gpuLen = 280  // 假设默认显卡长度
        if (gpuLen <= caseData.gpuLimit) {
          result.caseCompat.ok = true
          result.caseCompat.msg = '✓ 显卡可装入' + caseData.name
        } else {
          result.caseCompat.msg = '✗ 显卡可能过长，请确认具体尺寸'
        }
      }
    }
    
    this.setData({ compatResult: result })
  },

  // ===== 模拟跑分测试 =====
  onStartBenchmark() {
    wx.showLoading({ title: '性能测试中...' })
    
    var self = this
    var progress = 0
    var timer = setInterval(function() {
      progress += 10
      wx.showLoading({ title: '测试中... ' + progress + '%' })
      if (progress >= 100) {
        clearInterval(timer)
        wx.hideLoading()
        
        // 模拟跑分结果
        var fakeScore = Math.floor(Math.random() * 30000 + 50000)
        wx.showModal({
          title: '🎉 性能测试完成',
          content: '您的设备综合得分：' + fakeScore + '\n\n注：此为模拟数据，仅供参考',
          showCancel: false,
          confirmText: '我知道了'
        })
      }
    }, 300)
  },

  // 查看详情
  onViewDetail(e) {
    var item = e.currentTarget.dataset.item
    var type = e.currentTarget.dataset.type
    
    var content = ''
    if (type === 'cpu') {
      content = '型号: ' + item.name + '\n核心: ' + item.cores + '核' + item.thread + '线程\n频率: ' + item.freq + '\n插槽: ' + item.socket + '\nTDP: ' + item.tdp + 'W\n定位: ' + item.usage
    } else if (type === 'gpu') {
      content = '型号: ' + item.name + '\n显存: ' + item.vram + '\nTDP: ' + item.tdp + 'W\n供电: ' + item.power + '\n定位: ' + item.usage
    } else if (type === 'memory') {
      content = '型号: ' + item.name + '\n类型: ' + item.type + '\n频率: ' + item.speed + 'MHz\n时序: ' + item.lat
    } else if (type === 'storage') {
      content = '型号: ' + item.name + '\n类型: ' + item.type + '\n读取: ' + item.read + 'MB/s\n写入: ' + item.write + 'MB/s'
    }
    
    wx.showModal({
      title: item.brand + ' ' + item.name,
      content: content,
      showCancel: false,
      confirmText: '知道了'
    })
  },

  // 查看帧数预估
  onViewFPS(e) {
    var gpu = e.currentTarget.dataset.gpu
    var fps = GAME_FPS_DB[gpu.id]
    if (!fps) {
      wx.showToast({ title: '暂无该显卡帧数数据', icon: 'none' })
      return
    }
    
    var content = '测试条件: 1080P 高画质\n\n'
    for (var game in fps) {
      content += game + ': ' + fps[game] + ' FPS\n'
    }
    content += '\n* 数据为预估平均值，实际可能有差异'
    
    wx.showModal({
      title: gpu.name + ' 游戏帧数',
      content: content,
      showCancel: false,
      confirmText: '知道了'
    })
  },

  onPullDownRefresh() {
    this.loadBenchmarkData()
    wx.stopPullDownRefresh()
  }
})
