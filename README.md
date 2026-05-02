# 🖥️ 极客配件 - 微信小程序

> 电脑配件智能导购平台，聚合16大品类PC配件，支持AI配机向导、商品对比、淘宝联盟佣金追踪。

**项目曾用名：** 电脑配件大全 / PC装机助手

**GitHub:** github.com/Leck88/pc-parts-miniprogram

---

## 📋 功能一览（14个页面）

| 页面 | 路径 | 功能 |
|------|------|------|
| 🏠 首页 | pages/index/ | 轮播图 + 8大分类 + 热门推荐横滑 + 新品宫格 |
| 🔍 搜索 | pages/search/ | 热门关键词 + 历史记录 + 全文搜索 |
| 📂 分类 | pages/category/ | 左侧分类导航 + 排序（销量/价格/评分）+ 价格筛选 |
| 💻 详情 | pages/detail/ | 商品图 + 规格参数 + 淘宝/京东双购买按钮 |
| 🏗️ 配机 | pages/build/ | AI配机向导（智能推荐 + DIY自选两种模式） |
| 🏪 品牌馆 | pages/brand/ | 20大品牌展示与筛选 |
| 📊 对比 | pages/compare/ | 最多3款商品横向规格对比 |
| ⭐ 收藏 | pages/favorite/ | 本地收藏管理 |
| 💻 笔记本 | pages/laptop/ | 笔记本电脑分类选购 |
| 🧮 性能测试 | pages/benchmark/ | 性能跑分参考 |
| 🛒 淘宝联盟 | pages/tbk/ | 联盟商品搜索（占位数据，需替换真实链接） |
| 📦 联盟详情 | pages/tbk_detail/ | 单品联盟链接 + 佣金计算 |
| 🔒 隐私政策 | pages/privacy/ | 合规隐私政策页 |

---

## 📁 项目结构

```
微信小程序/
├── app.js                      # 小程序入口（globalData: selectedCategory）
├── app.json                    # 全局配置（14个页面 + 3 tabBar）
├── app.wxss                    # 全局样式（暗色科技风）
├── sitemap.json
├── README.md
├── SPEC.md                     # 规格文档 ← 查看详细功能定义
├── docs/
│   ├── PRD-极客配件-v1.0.md   # 产品需求文档
│   └── 联盟链接接入指引.md     # 淘宝/京东联盟接入指南
├── data/
│   ├── products.js             # 本地商品数据（~200条，含规格参数）
│   ├── products_tbk.js         # ⚠️ 淘宝联盟占位商品数据（165条），需替换真实推广链接
│   ├── tbk_taxonomy.js         # 联盟商品分类体系
│   └── tbk_taxonomy.json
├── services/
│   └── dataService.js          # 数据服务（搜索/排序/筛选/统计）
├── cloudfunctions/
│   └── tbkSearch/              # 云函数：淘宝联盟商品搜索
└── pages/                      # 14个页面（详见上方功能表）
```

---

## 🚀 快速上手

### 第一步：导入项目
1. 打开 [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
2. 点击「导入项目」→ 选择本目录
3. 填入 **AppID**（可使用测试号）
4. 点击导入即可预览

### 第二步：接入联盟链接（可选，未填写则用关键词复制方案）

**方案A - 淘宝联盟（推荐）：**
```bash
1. 注册 https://pub.alimama.com
2. 选择商品 → 生成推广链接或淘口令
3. 打开 data/products.js，替换对应商品的 taobaoLink / taobaoKeyword
4. 淘宝联盟商品已接入 data/products_tbk.js（占位数据，⚠️需替换真实推广链接）
```

**方案B - 关键词复制（当前默认）：**
> 微信平台限制不能直接跳转外部App。点击购买按钮 → 复制关键词 → 用户自行去淘宝/京东搜索。

---

## 💰 盈利模式

| 方式 | 说明 | 收益预估 |
|------|------|---------|
| 淘宝联盟佣金 | 用户通过联盟链接购买，佣金1%~50% | 客单价500~5000元，佣金5~500元/单 |
| 京东联盟佣金 | 同淘宝联盟，京东配件佣金可观 | 同上 |
| 微信流量主 | 月活≥1000后开通Banner/插屏广告 | 月500~2000元 |

> ⚠️ **微信小程序不能直接跳转淘宝/京东App**，合规方案：复制联盟淘口令/关键词到剪贴板，引导用户自行打开App搜索。

---

## 🔧 商品数据格式

```javascript
// 本地商品（data/products.js）
{
  id: 'cpu001',
  category: 'cpu',           // cpu/gpu/ram/storage/motherboard/psu/cooling/case/monitor/peripheral
  name: '商品名称',
  price: 1099,               // 促销价
  originalPrice: 1699,       // 原价
  tags: ['标签1'],
  rating: 4.8,              // 0-5分
  sales: 890,               // 销量
  brand: '品牌名',
  specs: { '核心参数': '参数值' },
  taobaoKeyword: '淘宝搜索关键词',  // 替换为联盟口令即可计佣
  jdKeyword: '京东搜索关键词'
}

// 联盟商品（data/products_tbk.js）
{
  id: 'tbk-81216428',
  category: 'gpu',
  tbkItemId: '...',         // 淘宝商品ID
  tbkUrl: 'https://...',    // 联盟推广链接
  commissionRate: '45',      // 佣金比例%
  taopwd: '07￥口令￥ https://...'  // 淘口令
}
```

---

## 📱 设计风格

- **主题色：** #2563EB（科技蓝） + #0d0d0d（深黑背景）
- **字体：** -apple-system / PingFang SC
- **图标：** TabBar图标 assets/icons/（需自行放置PNG）

---

Made with ❤️ for PC装机爱好者 · github.com/Leck88
