# 极客配件 · 微信小程序规格文档（SPEC）

**版本：** v1.0  
**最后更新：** 2026-04-29  
**参考文档：** `docs/PRD-极客配件-v1.0.md`

---

## 1. 项目概述

| 项目 | 内容 |
|------|------|
| 项目名称 | 极客配件（曾用名：电脑配件大全 / 装机助手） |
| 类型 | 微信小程序 · PC配件智能导购 |
| 核心功能 | 商品浏览 + AI配机向导 + 淘宝联盟佣金追踪 |
| 目标用户 | 极客/数码爱好者、电竞玩家、装机小白 |
| 技术栈 | 微信小程序原生（WXML + WXSS + JS） |
| 数据来源 | 本地静态数据（data/products.js） + 淘宝联盟API（cloudfunctions/tbkSearch） |
| 盈利模式 | 淘宝/京东联盟佣金 + 微信流量主广告 |

---

## 2. 页面结构（14个页面）

### 2.1 TabBar 页面（首页导航）

| 页面 | 路径 | 说明 |
|------|------|------|
| 首页 | pages/index/index | 轮播 + 分类入口 + 热门推荐 |
| 配机 | pages/build/build | AI配机向导 + DIY自选 |
| 性能 | pages/benchmark/benchmark | 性能测试参考数据 |

### 2.2 功能页面

| 页面 | 路径 | 功能 |
|------|------|------|
| 分类 | pages/category/category | 左侧分类 + 右侧商品列表 + 多维排序 |
| 搜索 | pages/search/search | 关键词搜索 + 热词 + 历史 |
| 详情 | pages/detail/detail | 商品图 + 规格 + 淘宝/京东购买 |
| 品牌馆 | pages/brand/brand | 品牌筛选 + 品牌商品列表 |
| 对比 | pages/compare/compare | 最多3款横向规格对比 |
| 收藏 | pages/favorite/favorite | 本地收藏管理 |
| 笔记本 | pages/laptop/laptop | 笔记本电脑选购 |
| 淘宝联盟 | pages/tbk/tbk | 联盟商品搜索 + 佣金展示 |
| 联盟详情 | pages/tbk_detail/tbk_detail | 单品联盟链接 + 佣金计算 |
| 隐私政策 | pages/privacy/privacy | 隐私合规页面 |

---

## 3. 商品数据模型

### 3.1 本地商品（products.js）

```typescript
interface Product {
  id: string           // 唯一标识，如 'cpu001'
  category: Category   // 分类
  name: string         // 商品名称
  subtitle?: string    // 副标题/描述
  price: number        // 促销价（元）
  originalPrice: number // 原价（元）
  tags: string[]       // 标签数组
  rating: number       // 评分（0-5）
  sales: number        // 销量
  brand: string        // 品牌
  specs: Record<string, string>  // 规格参数 key-value
  description?: string // 详情描述
  taobaoKeyword: string // 淘宝搜索关键词（或联盟口令）
  jdKeyword: string    // 京东搜索关键词
}
```

### 3.2 联盟商品（products_tbk.js）

```typescript
interface TBKProduct {
  id: string           // 如 'tbk-81216428'
  category: Category   // 分类
  name: string         // 商品名称
  brand: string        // 品牌
  price: string        // 价格
  originalPrice: string // 原价
  rating: number       // 评分
  sales: string        // 销量
  tags: string[]       // 标签
  tbkItemId: string    // 淘宝商品ID
  tbkUrl: string       // 联盟推广链接
  commissionRate: string // 佣金比例（%）
  pictUrl: string      // 商品图片URL
  taopwd: string       // 淘口令
}
```

### 3.3 分类枚举

```
cpu          CPU处理器
gpu          显卡
ram          内存
storage      存储（SSD/HDD）
motherboard  主板
psu          电源
cooling      散热器
case         机箱
monitor      显示器
peripheral   外设（键鼠/耳机/音箱）
laptop       笔记本电脑
```

---

## 4. 核心功能规格

### 4.1 首页（index）

- 轮播图：展示活动/促销商品（数据来自 products.js）
- 分类入口：8大品类图标网格，点击跳转 category 页面
- 热门推荐：横向滚动卡片，展示评分最高的5-10件商品
- 新品宫格：最新添加商品的2列网格展示

### 4.2 分类页（category）

- 左侧：分类导航栏（垂直滚动）
- 右侧：商品卡片列表
- 支持排序：销量（降序）/ 价格（升序/降序）/ 评分（降序）
- 支持价格区间筛选
- 点击商品卡片 → 跳转详情页

### 4.3 商品详情页（detail）

- 商品轮播图（占位符，CSS渐变模拟）
- 价格区域：促销价突出 + 原价划线
- 规格参数表格
- 淘宝购买按钮（橙色）：复制关键词或淘口令
- 京东购买按钮（红色）：复制关键词
- 引导弹窗：点击后弹出，包含App图标和操作指引
- 收藏按钮（心形）
- 对比按钮：加入对比车

### 4.4 搜索页（search）

- 顶部搜索框（自动聚焦）
- 热门关键词气泡（可点击）
- 历史搜索记录（本地存储，点击清空）
- 搜索结果列表（实时全文匹配商品名称/品牌/分类）
- 无结果提示

### 4.5 AI配机向导（build）

**两种模式：**
- 智能推荐：选预算（5档）→ 选用途（6类）→ 生成推荐配置单
- DIY自选：依次选择 CPU → 主板 → 内存 → 显卡 → 硬盘 → 电源 → 机箱 → 散热

**输出：**
- 配置单汇总（商品卡片 + 总价）
- 可一键复制配置清单
- 点击商品卡片 → 跳转详情页

### 4.6 商品对比（compare）

- 最多同时对比3款商品
- 横向表格展示：名称 / 价格 / 品牌 / 评分 / 销量 + 各规格参数
- 差异化参数高亮（最低红色，最高绿色）
- 点击移除对比项
- 点击商品 → 跳转详情页

### 4.7 收藏（favorite）

- 本地存储（wx.setStorageSync）
- 支持删除单个收藏
- 支持清空全部
- 空状态提示

### 4.8 淘宝联盟（tbk）

- 云函数调用（cloudfunctions/tbkSearch）
- 搜索框 + 分类筛选
- 商品列表：佣金比例 + 价格 + 销量
- 点击 → 跳转 tbk_detail

### 4.9 联盟详情（tbk_detail）

- 商品信息展示
- 佣金计算器（输入购买数量 → 计算预估佣金）
- 复制淘口令按钮
- 一键打开淘宝App按钮（webview或scheme跳转）

---

## 5. 全局组件与样式

### 5.1 app.wxss 全局样式变量

| 变量 | 值 | 用途 |
|------|-----|------|
| --primary | #2563EB | 主色调（按钮/高亮） |
| --primary-dark | #1d4ed8 | 主色深色（按下状态） |
| --secondary | #fbbf24 | 次要色（价格/促销） |
| --bg-dark | #0d0d0d | 深色背景 |
| --bg-card | #1a1a1a | 卡片背景 |
| --text-primary | #f5f5f5 | 主要文字 |
| --text-secondary | #9ca3af | 次要文字 |

### 5.2 TabBar 配置

```json
{
  "color": "#6B7280",
  "selectedColor": "#2563EB",
  "backgroundColor": "#FFFFFF",
  "borderStyle": "white",
  "list": [
    { "pagePath": "pages/index/index", "text": "首页" },
    { "pagePath": "pages/build/build", "text": "配机" },
    { "pagePath": "pages/benchmark/benchmark", "text": "性能" }
  ]
}
```

---

## 6. 数据存储

| Key | 内容 | 持久化 |
|-----|------|--------|
| products | 完整商品列表 | 本地静态 |
| favorite | 收藏商品ID数组 | wx.setStorageSync |
| compare | 对比商品ID数组（最多3个） | wx.setStorageSync |
| search_history | 搜索历史（最多10条） | wx.setStorageSync |
| has_launched | 首次启动标记 | wx.setStorageSync |

---

## 7. 技术约束与注意事项

1. **微信平台限制**：不能直接跳转淘宝/京东App，只能复制淘口令/关键词
2. **联盟佣金**：需真实接入淘宝联盟API，当前数据为占位符+真实联盟商品混合
3. **图片资源**：部分页面使用CSS渐变占位，无外部图片依赖
4. **网络请求**：仅tbK搜索页需要网络（云函数），其余页面纯本地
5. **tabBar图标**：需在 assets/icons/ 目录放置对应PNG文件（81×81px）
