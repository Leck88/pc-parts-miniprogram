// data/tbk_taxonomy.js
// 小程序运行时使用（避免直接 require .json 在某些构建环境报错）
// 脚本侧仍以 data/tbk_taxonomy.json 为准

module.exports = {
  version: 1,
  note: '小程序「精选」Tab：一级=品类，二级=收录线路(lane)。ingest.tasks 供本地脚本按关键词拉联盟物料并写入 data/products_tbk.js（带 laneId、ingestKeyword、taopwd）。',
  categories: [
    {
      id: 'gpu',
      name: '显卡',
      icon: '🎮',
      lanes: [
        { id: 'all', label: '全部', matchInclude: [], matchExclude: [] },
        { id: 'rtx3060', label: 'RTX 3060', matchInclude: ['3060'], matchExclude: ['3060 ti', '3060ti', '3070', '4060', '5060', '6060'] },
        { id: 'rtx3060ti', label: 'RTX 3060 Ti', matchInclude: ['3060 ti', '3060ti'], matchExclude: [] },
        { id: 'rtx4060', label: 'RTX 4060', matchInclude: ['4060'], matchExclude: ['4060 ti', '4060ti', '4070', '3060'] },
        { id: 'rtx4070', label: 'RTX 4070', matchInclude: ['4070'], matchExclude: ['4070 ti', '4070tis', '3060'] },
        { id: 'rx7600', label: 'RX 7600', matchInclude: ['7600'], matchExclude: ['7600 xt', '7600xt', '8600'] }
      ],
      ingest: {
        tasks: [
          { laneId: 'rtx3060', keyword: 'RTX 3060 12G 显卡 台式机 独立', pageSize: 20 },
          { laneId: 'rtx3060ti', keyword: 'RTX 3060 Ti 显卡 台式机', pageSize: 15 },
          { laneId: 'rtx4060', keyword: 'RTX 4060 显卡 台式机', pageSize: 15 },
          { laneId: 'rtx4070', keyword: 'RTX 4070 显卡 台式机', pageSize: 15 },
          { laneId: 'rx7600', keyword: 'AMD RX 7600 显卡 台式机', pageSize: 15 }
        ]
      }
    },
    { id: 'cpu', name: '处理器', icon: '⚡', lanes: [{ id: 'all', label: '全部', matchInclude: [], matchExclude: [] }], ingest: { tasks: [{ laneId: 'all', keyword: 'Intel 酷睿 台式机 CPU 盒装', pageSize: 15 }, { laneId: 'all', keyword: 'AMD 锐龙 台式机 CPU 盒装', pageSize: 15 }] } },
    { id: 'memory', name: '内存', icon: '🧩', lanes: [{ id: 'all', label: '全部', matchInclude: [], matchExclude: [] }], ingest: { tasks: [{ laneId: 'all', keyword: 'DDR5 台式机 内存条 32G', pageSize: 15 }] } },
    { id: 'storage', name: '硬盘', icon: '💾', lanes: [{ id: 'all', label: '全部', matchInclude: [], matchExclude: [] }], ingest: { tasks: [{ laneId: 'all', keyword: 'NVMe M.2 固态硬盘 1TB 台式机', pageSize: 15 }] } },
    { id: 'monitor', name: '显示器', icon: '🖥️', lanes: [{ id: 'all', label: '全部', matchInclude: [], matchExclude: [] }], ingest: { tasks: [{ laneId: 'all', keyword: '27寸 2K 高刷 电竞显示器', pageSize: 15 }] } },
    { id: 'cooler', name: '散热器', icon: '❄️', lanes: [{ id: 'all', label: '全部', matchInclude: [], matchExclude: [] }], ingest: { tasks: [{ laneId: 'all', keyword: 'CPU 散热器 台式机 风冷 双塔', pageSize: 12 }, { laneId: 'all', keyword: 'CPU 水冷 360 一体式', pageSize: 12 }] } },
    { id: 'keyboard', name: '键盘', icon: '⌨️', lanes: [{ id: 'all', label: '全部', matchInclude: [], matchExclude: [] }], ingest: { tasks: [{ laneId: 'all', keyword: '机械键盘 电竞 有线', pageSize: 12 }] } },
    { id: 'mouse', name: '鼠标', icon: '🖱️', lanes: [{ id: 'all', label: '全部', matchInclude: [], matchExclude: [] }], ingest: { tasks: [{ laneId: 'all', keyword: '游戏鼠标 无线 电竞', pageSize: 12 }] } },
    { id: 'headset', name: '耳机', icon: '🎧', lanes: [{ id: 'all', label: '全部', matchInclude: [], matchExclude: [] }], ingest: { tasks: [{ laneId: 'all', keyword: '电竞耳机 头戴式 游戏', pageSize: 12 }] } },
    { id: 'laptop', name: '游戏本', icon: '💻', lanes: [{ id: 'all', label: '全部', matchInclude: [], matchExclude: [] }], ingest: { tasks: [{ laneId: 'all', keyword: '游戏本 RTX 独显 笔记本电脑', pageSize: 15 }] } }
  ]
}

