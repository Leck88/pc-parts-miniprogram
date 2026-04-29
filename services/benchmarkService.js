/**
 * 性能评估服务
 * 处理CPU/GPU性能跑分查询、配置评估和建议生成
 */

const { BENCHMARK, BUILD } = require('../config/constants')

// ========== 性能数据库 ==========

const BENCHMARK_DB = {
  cpu: BENCHMARK.cpu,
  gpu: BENCHMARK.gpu,
  memory: [
    { id: 'mem001', name: 'DDR5-6400', score: 28500, rank: 1 },
    { id: 'mem002', name: 'DDR5-6000', score: 27200, rank: 2 },
    { id: 'mem003', name: 'DDR5-5600', score: 25800, rank: 3 },
    { id: 'mem004', name: 'DDR4-3600', score: 18200, rank: 4 },
    { id: 'mem005', name: 'DDR4-3200', score: 14200, rank: 5 }
  ],
  storage: [
    { id: 'ssd001', name: 'NVMe高速', score: 186500, rank: 1 },
    { id: 'ssd002', name: 'NVMe中端', score: 152600, rank: 2 },
    { id: 'ssd003', name: 'NVMe入门', score: 68500, rank: 3 },
    { id: 'ssd004', name: 'SATA SSD', score: 52800, rank: 4 }
  ]
}

// ========== 名称映射 ==========

const CPU_NAME_MAP = BENCHMARK.cpuNameMap
const GPU_NAME_MAP = BENCHMARK.gpuNameMap

// ========== 性能查询 ==========

/**
 * 从商品名称中提取CPU型号并查询跑分
 * @param {string} productName - 商品名称
 * @returns {Object|null}
 */
function getCpuBenchmark(productName) {
  if (!productName) return null
  
  const upperName = productName.toUpperCase()
  
  // 直接匹配
  for (const [key, data] of Object.entries(CPU_NAME_MAP)) {
    if (upperName.includes(key.toUpperCase())) {
      return data
    }
  }
  
  return null
}

/**
 * 从商品名称中提取GPU型号并查询跑分
 * @param {string} productName - 商品名称
 * @returns {Object|null}
 */
function getGpuBenchmark(productName) {
  if (!productName) return null
  
  const upperName = productName.toUpperCase()
  
  // 直接匹配
  for (const [key, data] of Object.entries(GPU_NAME_MAP)) {
    if (upperName.includes(key.toUpperCase())) {
      return data
    }
  }
  
  return null
}

/**
 * 获取内存跑分
 * @param {string} specs - 规格字符串
 * @returns {Object|null}
 */
function getMemoryBenchmark(specs) {
  if (!specs) return null
  
  const upperSpecs = specs.toUpperCase()
  
  if (upperSpecs.includes('DDR5-6400')) return BENCHMARK_DB.memory[0]
  if (upperSpecs.includes('DDR5-6000')) return BENCHMARK_DB.memory[1]
  if (upperSpecs.includes('DDR5-5600')) return BENCHMARK_DB.memory[2]
  if (upperSpecs.includes('DDR4-3600')) return BENCHMARK_DB.memory[3]
  if (upperSpecs.includes('DDR4-3200')) return BENCHMARK_DB.memory[4]
  
  return null
}

/**
 * 获取硬盘跑分
 * @param {string} specs - 规格字符串
 * @returns {Object|null}
 */
function getStorageBenchmark(specs) {
  if (!specs) return null
  
  const upperSpecs = specs.toUpperCase()
  
  if (upperSpecs.includes('14500') || upperSpecs.includes('13800')) {
    return BENCHMARK_DB.storage[0]
  }
  if (upperSpecs.includes('7000') || upperSpecs.includes('6500')) {
    return BENCHMARK_DB.storage[1]
  }
  if (upperSpecs.includes('3500') || upperSpecs.includes('3000')) {
    return BENCHMARK_DB.storage[2]
  }
  
  return BENCHMARK_DB.storage[3]
}

// ========== 配置评估 ==========

/**
 * 评估整机配置性能
 * @param {Object} build - 配置单
 * @returns {Object}
 */
function evaluateBuild(build) {
  const scores = {
    cpu: 0,
    gpu: 0,
    memory: 0,
    storage: 0,
    total: 0
  }
  
  // CPU评分
  if (build.cpu) {
    const cpuBench = getCpuBenchmark(build.cpu.name)
    if (cpuBench) {
      scores.cpu = cpuBench.score
    }
  }
  
  // GPU评分
  if (build.gpu) {
    const gpuBench = getGpuBenchmark(build.gpu.name)
    if (gpuBench) {
      scores.gpu = gpuBench.score
    }
  }
  
  // 内存评分
  if (build.memory) {
    const memBench = getMemoryBenchmark(build.memory.specs)
    if (memBench) {
      scores.memory = memBench.score
    }
  }
  
  // 硬盘评分
  if (build.storage) {
    const ssdBench = getStorageBenchmark(build.storage.specs)
    if (ssdBench) {
      scores.storage = ssdBench.score
    }
  }
  
  // 总分（加权）
  scores.total = Math.round(
    scores.cpu * 0.35 + 
    scores.gpu * 0.45 + 
    scores.memory * 0.1 + 
    scores.storage * 0.1
  )
  
  return scores
}

/**
 * 生成配置建议
 * @param {Object} build - 配置单
 * @param {number} budget - 预算
 * @returns {Array<string>}
 */
function generateBuildAdvice(build, budget) {
  const advice = []
  
  // 检查CPU和显卡平衡性
  if (build.cpu && build.gpu) {
    const cpuBench = getCpuBenchmark(build.cpu.name)
    const gpuBench = getGpuBenchmark(build.gpu.name)
    
    if (cpuBench && gpuBench) {
      const ratio = cpuBench.score / gpuBench.score
      
      if (ratio < 0.3) {
        advice.push('⚠️ CPU可能成为瓶颈，建议升级处理器')
      } else if (ratio > 0.8) {
        advice.push('✓ CPU和显卡搭配均衡')
      }
    }
  }
  
  // 检查电源功率
  if (build.psu && build.gpu) {
    const gpuBench = getGpuBenchmark(build.gpu.name)
    if (gpuBench && gpuBench.tdp > 300 && build.psu.price < 800) {
      advice.push('⚠️ 高端显卡建议搭配850W以上电源')
    }
  }
  
  // 检查散热
  if (build.cpu && build.cooler) {
    const cpuBench = getCpuBenchmark(build.cpu.name)
    if (cpuBench && cpuBench.tdp > 125) {
      const isWaterCooling = build.cooler.name.includes('水冷') || 
                             build.cooler.name.includes('360') ||
                             build.cooler.name.includes('240')
      if (!isWaterCooling) {
        advice.push('💡 高性能CPU建议搭配水冷散热器')
      }
    }
  }
  
  // 预算建议
  if (budget < 5000 && build.gpu && build.gpu.price > budget * 0.5) {
    advice.push('💰 显卡占比较高，其他配件可能需要妥协')
  }
  
  return advice.length > 0 ? advice : ['✓ 配置搭配合理，可以下单']
}

/**
 * 获取性能等级
 * @param {number} totalScore - 总跑分
 * @returns {string}
 */
function getPerformanceLevel(totalScore) {
  if (totalScore >= 200000) return '旗舰级'
  if (totalScore >= 150000) return '高端级'
  if (totalScore >= 100000) return '性能级'
  if (totalScore >= 60000) return '主流级'
  return '入门级'
}

/**
 * 估算游戏性能
 * @param {Object} build - 配置单
 * @returns {Object}
 */
function estimateGamingPerformance(build) {
  const performance = {
    '1080P': { level: '流畅', fps: '60+' },
    '2K': { level: '可玩', fps: '30-60' },
    '4K': { level: '卡顿', fps: '<30' }
  }
  
  if (!build.gpu) return performance
  
  const gpuBench = getGpuBenchmark(build.gpu.name)
  if (!gpuBench) return performance
  
  const score = gpuBench.score
  
  if (score >= 200000) {
    return {
      '1080P': { level: '极致', fps: '144+' },
      '2K': { level: '流畅', fps: '100+' },
      '4K': { level: '流畅', fps: '60+' }
    }
  } else if (score >= 150000) {
    return {
      '1080P': { level: '极致', fps: '144+' },
      '2K': { level: '流畅', fps: '60+' },
      '4K': { level: '可玩', fps: '30-60' }
    }
  } else if (score >= 100000) {
    return {
      '1080P': { level: '流畅', fps: '100+' },
      '2K': { level: '流畅', fps: '60+' },
      '4K': { level: '低画质', fps: '30-45' }
    }
  } else if (score >= 60000) {
    return {
      '1080P': { level: '流畅', fps: '60+' },
      '2K': { level: '可玩', fps: '45-60' },
      '4K': { level: '卡顿', fps: '<30' }
    }
  }
  
  return performance
}

// ========== 导出 ==========

module.exports = {
  // 性能查询
  getCpuBenchmark,
  getGpuBenchmark,
  getMemoryBenchmark,
  getStorageBenchmark,
  
  // 配置评估
  evaluateBuild,
  generateBuildAdvice,
  getPerformanceLevel,
  estimateGamingPerformance,
  
  // 原始数据
  BENCHMARK_DB,
  CPU_NAME_MAP,
  GPU_NAME_MAP
}
