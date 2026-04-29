// 极客配机 - 精简发布版本
// 只保留核心商品，确保小程序能正常加载

// ========== 商品数据 ==========
const products = [
  // 笔记本专区 - 2026款新品（与 categories 中 id=laptop 对齐）
  { id: 'pc001', category: 'laptop', brand: '联想', name: '联想拯救者 Y7000P 2026款', price: 7999, originalPrice: 8999, sales: 6000, rating: 4.9, specs: 'i7-14700HX / RTX5070 / 16GB / 1TB / 16英寸 240Hz', taobaoKeyword: '联想拯救者Y7000P 2026', jdKeyword: '联想拯救者Y7000P', featured: true, updatedAt: '2026-04-04' },
  { id: 'pc002', category: 'laptop', brand: '华硕', name: '华硕天选6 Pro', price: 8499, originalPrice: 9499, sales: 5500, rating: 4.8, specs: 'AMD R9-9955HX / RTX5070Ti / 32GB / 1TB / 16英寸 240Hz', taobaoKeyword: '华硕天选6 Pro', jdKeyword: '华硕天选6Pro', featured: true, updatedAt: '2026-04-04' },
  { id: 'pc003', category: 'laptop', brand: 'ROG', name: 'ROG枪神9 Plus', price: 15999, originalPrice: 17999, sales: 1500, rating: 4.9, specs: 'Intel i9-25900HX / RTX5090 / 64GB / 2TB / 18英寸 240Hz', taobaoKeyword: 'ROG枪神9 Plus', jdKeyword: 'ROG枪神9Plus', featured: true, updatedAt: '2026-04-04' },
  { id: 'pc004', category: 'laptop', brand: '惠普', name: '惠普暗影精灵11', price: 8999, originalPrice: 9999, sales: 3500, rating: 4.7, specs: 'Intel i7-14700HX / RTX5070Ti / 32GB / 1TB / 16英寸 165Hz', taobaoKeyword: '惠普暗影精灵11', jdKeyword: '惠普暗影精灵11', featured: true, updatedAt: '2026-04-04' },
  
  // CPU处理器 - 2026年最新代
  { id: 'cpu001', category: 'cpu', brand: 'Intel', name: 'Intel 酷睿 Ultra 9 285K', price: 3999, originalPrice: 4499, sales: 2500, rating: 4.9, specs: '24核24线程 / 6.0GHz / 40MB L3 / LGA1851', taobaoKeyword: 'Intel Ultra 9 285K', jdKeyword: 'i9-285K', featured: true, updatedAt: '2026-04-04' },
  { id: 'cpu002', category: 'cpu', brand: 'Intel', name: 'Intel 酷睿 Ultra 7 265K', price: 2799, originalPrice: 3199, sales: 4000, rating: 4.8, specs: '20核20线程 / 5.7GHz / 36MB L3 / LGA1851', taobaoKeyword: 'Intel Ultra 7 265K', jdKeyword: 'i7-265K', featured: true, updatedAt: '2026-04-04' },
  { id: 'cpu003', category: 'cpu', brand: 'Intel', name: 'Intel 酷睿 Ultra 5 245K', price: 1999, originalPrice: 2299, sales: 5500, rating: 4.8, specs: '14核14线程 / 5.4GHz / 24MB L3 / LGA1851', taobaoKeyword: 'Intel Ultra 5 245K', jdKeyword: 'i5-245K', featured: true, updatedAt: '2026-04-04' },
  { id: 'cpu004', category: 'cpu', brand: 'AMD', name: 'AMD 锐龙 9 9950X3D', price: 3599, originalPrice: 3999, sales: 2000, rating: 4.9, specs: '16核32线程 / 5.7GHz / 128MB 3D缓存 / AM5', taobaoKeyword: 'R9-9950X3D', jdKeyword: 'R9-9950X3D', featured: true, updatedAt: '2026-04-04' },
  { id: 'cpu005', category: 'cpu', brand: 'AMD', name: 'AMD 锐龙 7 9800X3D', price: 2799, originalPrice: 3099, sales: 5000, rating: 4.9, specs: '8核16线程 / 5.2GHz / 96MB 3D缓存 / AM5', taobaoKeyword: 'R7-9800X3D', jdKeyword: 'R7-9800X3D', featured: true, updatedAt: '2026-04-04' },
  { id: 'cpu006', category: 'cpu', brand: 'AMD', name: 'AMD 锐龙 5 9600X', price: 1499, originalPrice: 1799, sales: 6000, rating: 4.7, specs: '6核12线程 / 5.4GHz / 32MB L3 / AM5', taobaoKeyword: 'R5-9600X', jdKeyword: 'R5-9600X', featured: true, updatedAt: '2026-04-04' },
  
  // 显卡 - RTX 50系列 Blackwell架构
  { id: 'gpu001', category: 'gpu', brand: 'NVIDIA', name: 'NVIDIA RTX 5090', price: 19999, originalPrice: 22999, sales: 500, rating: 5.0, specs: '32GB GDDR7 / 2.4GHz / 21760 CUDA / 575W / DLSS 4', taobaoKeyword: 'RTX5090显卡', jdKeyword: 'RTX5090', featured: true, updatedAt: '2026-04-04' },
  { id: 'gpu002', category: 'gpu', brand: 'NVIDIA', name: 'NVIDIA RTX 5080', price: 9999, originalPrice: 11999, sales: 1500, rating: 4.9, specs: '16GB GDDR7 / 2.62GHz / 10752 CUDA / 360W / DLSS 4', taobaoKeyword: 'RTX5080显卡', jdKeyword: 'RTX5080', featured: true, updatedAt: '2026-04-04' },
  { id: 'gpu003', category: 'gpu', brand: 'NVIDIA', name: 'NVIDIA RTX 5070 Ti', price: 7499, originalPrice: 8499, sales: 3000, rating: 4.8, specs: '16GB GDDR7 / 2.45GHz / 8960 CUDA / 300W / DLSS 4', taobaoKeyword: 'RTX5070Ti显卡', jdKeyword: 'RTX5070Ti', featured: true, updatedAt: '2026-04-04' },
  { id: 'gpu004', category: 'gpu', brand: 'NVIDIA', name: 'NVIDIA RTX 5070', price: 5499, originalPrice: 6499, sales: 4500, rating: 4.8, specs: '12GB GDDR7 / 2.51GHz / 6144 CUDA / 250W / DLSS 4', taobaoKeyword: 'RTX5070显卡', jdKeyword: 'RTX5070', featured: true, updatedAt: '2026-04-04' },
  { id: 'gpu005', category: 'gpu', brand: 'NVIDIA', name: 'NVIDIA RTX 5060 Ti', price: 3599, originalPrice: 3999, sales: 6000, rating: 4.7, specs: '16GB GDDR7 / 2.47GHz / 4608 CUDA / 180W / DLSS 4', taobaoKeyword: 'RTX5060Ti显卡', jdKeyword: 'RTX5060Ti', featured: true, updatedAt: '2026-04-04' },
  { id: 'gpu006', category: 'gpu', brand: 'NVIDIA', name: 'NVIDIA RTX 5060', price: 2499, originalPrice: 2999, sales: 8000, rating: 4.6, specs: '8GB GDDR7 / 2.47GHz / 3840 CUDA / 150W / DLSS 4', taobaoKeyword: 'RTX5060显卡', jdKeyword: 'RTX5060', featured: true, updatedAt: '2026-04-04' },
  { id: 'gpu007', category: 'gpu', brand: 'AMD', name: 'AMD RX 9070 XT', price: 5999, originalPrice: 6999, sales: 2500, rating: 4.8, specs: '16GB GDDR6 / 3.0GHz / 4096 RDNA4 / 304W / FSR 4', taobaoKeyword: 'RX9070XT显卡', jdKeyword: 'RX9070XT', featured: true, updatedAt: '2026-04-04' },
  { id: 'gpu008', category: 'gpu', brand: 'AMD', name: 'AMD RX 9070', price: 4499, originalPrice: 4999, sales: 3500, rating: 4.7, specs: '16GB GDDR6 / 2.8GHz / 3584 RDNA4 / 220W / FSR 4', taobaoKeyword: 'RX9070显卡', jdKeyword: 'RX9070', featured: true, updatedAt: '2026-04-04' },
  
  // 主板 - Z890 / X870E (2026年最新)
  { id: 'mb001', category: 'motherboard', brand: '华硕', name: '华硕 ROG MAXIMUS Z890 HERO', price: 4999, originalPrice: 5699, sales: 600, rating: 5.0, specs: 'LGA1851 / Z890 / DDR5 / Wi-Fi 7 / 24+1+2相供电', taobaoKeyword: '华硕Z890 HERO', jdKeyword: '华硕Z890HERO', featured: true, updatedAt: '2026-04-04' },
  { id: 'mb002', category: 'motherboard', brand: '微星', name: '微星 MEG Z890 GODLIKE', price: 5999, originalPrice: 6999, sales: 250, rating: 4.9, specs: 'LGA1851 / Z890 / DDR5 / Wi-Fi 7 / 26+2相供电', taobaoKeyword: '微星Z890 GODLIKE', jdKeyword: '微星Z890GODLIKE', featured: false, updatedAt: '2026-04-04' },
  { id: 'mb003', category: 'motherboard', brand: '华硕', name: '华硕 TUF GAMING B860M-PLUS WIFI', price: 1299, originalPrice: 1499, sales: 4000, rating: 4.8, specs: 'LGA1851 / B860 / DDR5 / Wi-Fi 6E / mATX', taobaoKeyword: '华硕B860M', jdKeyword: '华硕B860M', featured: true, updatedAt: '2026-04-04' },
  { id: 'mb004', category: 'motherboard', brand: '华硕', name: '华硕 ROG CROSSHAIR X870E HERO', price: 4499, originalPrice: 5299, sales: 500, rating: 4.9, specs: 'AM5 / X870E / DDR5 / Wi-Fi 7 / 22+2相供电', taobaoKeyword: '华硕X870E HERO', jdKeyword: '华硕X870E', featured: true, updatedAt: '2026-04-04' },
  
  // 内存 - DDR5 8000+ (2026年高频)
  { id: 'mem001', category: 'memory', brand: '海盗船', name: '海盗船 DDR5 8000MHz 32GB(16G×2)', price: 1199, originalPrice: 1399, sales: 2000, rating: 4.9, specs: 'DDR5-8000 / CL38 / 1.5V / RGB / Intel XMP 3.0', taobaoKeyword: '海盗船DDR5 8000', jdKeyword: '海盗船DDR58000', featured: true, updatedAt: '2026-04-04' },
  { id: 'mem002', category: 'memory', brand: '芝奇', name: '芝奇 Trident Z5 RGB DDR5 7200MHz 32GB', price: 999, originalPrice: 1199, sales: 3000, rating: 4.9, specs: 'DDR5-7200 / CL34 / 1.45V / RGB灯条 / 旗舰超频', taobaoKeyword: '芝奇DDR5 7200', jdKeyword: '芝奇DDR57200', featured: true, updatedAt: '2026-04-04' },
  { id: 'mem003', category: 'memory', brand: '金士顿', name: '金士顿 FURY Renegade DDR5 6400MHz 32GB', price: 799, originalPrice: 999, sales: 4500, rating: 4.8, specs: 'DDR5-6400 / CL32 / 1.4V / RGB / 性能之选', taobaoKeyword: '金士顿DDR5 6400', jdKeyword: '金士顿DDR56400', featured: true, updatedAt: '2026-04-04' },
  { id: 'mem004', category: 'memory', brand: '威刚', name: '威刚 XPG LANCER RGB DDR5 6000MHz 32GB', price: 699, originalPrice: 899, sales: 3500, rating: 4.7, specs: 'DDR5-6000 / CL30 / 1.35V / 黑/白双色 / 高性价比', taobaoKeyword: '威刚XPG DDR5 6000', jdKeyword: '威刚XPGLANCER', featured: true, updatedAt: '2026-04-04' },
  
  // 固态硬盘 - PCIe 5.0新时代
  { id: 'ssd001', category: 'storage', brand: '三星', name: '三星 990 PRO 2TB NVMe SSD', price: 1299, originalPrice: 1499, sales: 6000, rating: 5.0, specs: 'PCIe 5.0 / 14500MB/s / 2TB / M.2 / 独立缓存', taobaoKeyword: '三星990 PRO', jdKeyword: '三星990PRO', featured: true, updatedAt: '2026-04-04' },
  { id: 'ssd002', category: 'storage', brand: '西部数据', name: '西部数据 SN900X 2TB', price: 1099, originalPrice: 1299, sales: 5500, rating: 4.9, specs: 'PCIe 5.0 / 13800MB/s / 2TB / M.2 / 散热片', taobaoKeyword: '西数SN900X', jdKeyword: '西数SN900X', featured: true, updatedAt: '2026-04-04' },
  { id: 'ssd003', category: 'storage', brand: '海力士', name: '海力士 P51 2TB NVMe SSD', price: 999, originalPrice: 1199, sales: 4000, rating: 4.8, specs: 'PCIe 5.0 / 13200MB/s / 2TB / M.2 / 原厂颗粒', taobaoKeyword: '海力士P51', jdKeyword: '海力士P51', featured: true, updatedAt: '2026-04-04' },
  
  // 电源
  { id: 'psu001', category: 'psu', brand: '海韵', name: '海韵 FOCUS GX-1000W 金牌全模组', price: 999, originalPrice: 1199, sales: 1500, rating: 4.8, specs: '1000W / 80+金牌 / 全模组 / ATX3.0', taobaoKeyword: '海韵GX1000', jdKeyword: '海韵GX1000', featured: true, updatedAt: '2026-03-30' },
  { id: 'psu002', category: 'psu', brand: '振华', name: '振华 LEADEX G 750W 金牌全模组', price: 699, originalPrice: 799, sales: 2500, rating: 4.7, specs: '750W / 80+金牌 / 全模组 / 10年质保', taobaoKeyword: '振华LEADEX G750', jdKeyword: '振华LEADEXG750', featured: false, updatedAt: '2026-03-30' },
  
  // 显示器 - 2026年高刷新品
  { id: 'mon001', category: 'monitor', brand: 'LG', name: 'LG UltraGear 27GR93U 27英寸 144Hz', price: 2499, originalPrice: 2899, sales: 3500, rating: 4.9, specs: '27英寸 / 4K / 144Hz / 1ms / IPS / HDR400 / G-Sync', taobaoKeyword: 'LG 27GR93U', jdKeyword: 'LG27GR93U', featured: true, updatedAt: '2026-04-04' },
  { id: 'mon002', category: 'monitor', brand: '戴尔', name: '戴尔 U3223QE 32英寸 4K 60Hz', price: 3999, originalPrice: 4499, sales: 2000, rating: 4.9, specs: '32英寸 / 4K / 60Hz / IPS Black / HDR400 / Type-C 90W', taobaoKeyword: '戴尔U3223QE', jdKeyword: '戴尔U3223QE', featured: true, updatedAt: '2026-04-04' },
  { id: 'mon003', category: 'monitor', brand: '华硕', name: '华硕 ROG Swift PG27UQR 27英寸 160Hz', price: 4499, originalPrice: 4999, sales: 1800, rating: 4.9, specs: '27英寸 / 4K / 160Hz / 1ms / Mini LED / HDR1000', taobaoKeyword: '华硕ROG PG27UQR', jdKeyword: '华硕PG27UQR', featured: true, updatedAt: '2026-04-04' },
  { id: 'mon004', category: 'monitor', brand: 'AOC', name: 'AOC AGON Pro AG276QSD 27英寸 260Hz', price: 2999, originalPrice: 3499, sales: 2500, rating: 4.8, specs: '27英寸 / 2K / 260Hz / 0.5ms / QD-OLED / HDR400', taobaoKeyword: 'AOC AGON Pro', jdKeyword: 'AOCAG276QSD', featured: true, updatedAt: '2026-04-04' },
  
  // 键盘
  { id: 'kb001', category: 'keyboard', brand: '雷蛇', name: '雷蛇 猎魂光蛛精英版', price: 1299, originalPrice: 1499, sales: 2000, rating: 4.7, specs: '机械轴 / RGB幻彩 / 磁吸腕托 / 铝合金上盖', taobaoKeyword: '雷蛇猎魂光蛛', jdKeyword: '雷蛇猎魂光蛛', featured: true, updatedAt: '2026-03-30' },
  { id: 'kb002', category: 'keyboard', brand: '罗技', name: '罗技 G Pro X 机械键盘', price: 999, originalPrice: 1199, sales: 3000, rating: 4.7, specs: '可热插拔轴 / RGB / 小尺寸 / 蓝牙/有线双模', taobaoKeyword: '罗技G Pro X', jdKeyword: '罗技GProX', featured: true, updatedAt: '2026-03-30' },
  
  // 鼠标
  { id: 'ms001', category: 'mouse', brand: '雷蛇', name: '雷蛇 毒蝰V3 专业版', price: 899, originalPrice: 999, sales: 2500, rating: 4.8, specs: '30000 DPI / 63g超轻 / 无线 / 30K传感器', taobaoKeyword: '雷蛇毒蝰V3', jdKeyword: '雷蛇毒蝰V3', featured: true, updatedAt: '2026-03-30' },
  { id: 'ms002', category: 'mouse', brand: '罗技', name: '罗技 G Pro X Superlight', price: 799, originalPrice: 899, sales: 4000, rating: 4.8, specs: '25600 DPI / 63g超轻 / 无线 / HERO传感器', taobaoKeyword: '罗技GPX', jdKeyword: '罗技GPX', featured: true, updatedAt: '2026-03-30' },
  
  // 耳机
  { id: 'hs001', category: 'headset', brand: '雷蛇', name: '雷蛇 梭鱼X 无线耳机', price: 699, originalPrice: 799, sales: 3000, rating: 4.6, specs: '7.1环绕 / 无线/有线双模 / 降噪 / RGB', taobaoKeyword: '雷蛇梭鱼X', jdKeyword: '雷蛇梭鱼X', featured: true, updatedAt: '2026-03-30' },
  { id: 'hs002', category: 'headset', brand: '赛睿', name: '赛睿 Arctis Nova Pro 无线', price: 1999, originalPrice: 2299, sales: 1500, rating: 4.8, specs: 'Hi-Fi级音质 / 双无线 / 双电池 / 主动降噪', taobaoKeyword: '赛睿Arctis Nova Pro', jdKeyword: '赛睿ArctisNovaPro', featured: false, updatedAt: '2026-03-30' },
  
  // 机箱
  { id: 'case001', category: 'case', brand: '联力', name: '联力 包豪斯 O11D EVO', price: 999, originalPrice: 1199, sales: 1500, rating: 4.7, specs: '中塔 / 钢化玻璃 / E-ATX支持 / 360水冷', taobaoKeyword: '联力O11D EVO', jdKeyword: '联力O11DEVO', featured: true, updatedAt: '2026-04-03' },
  { id: 'case002', category: 'case', brand: '乔思伯', name: '乔思伯 D31 MESH 黑色', price: 299, originalPrice: 399, sales: 3000, rating: 4.6, specs: 'ATX / MESH网孔 / 240水冷支持 / 背插主板兼容', taobaoKeyword: '乔思伯D31', jdKeyword: '乔思伯D31', featured: true, updatedAt: '2026-04-03' },
  { id: 'case003', category: 'case', brand: '华硕', name: '华硕 TUF Gaming GT301 火枪手', price: 499, originalPrice: 599, sales: 1800, rating: 4.7, specs: 'ATX / 钢化玻璃侧透 / 3个ARGB风扇 / 神光同步', taobaoKeyword: '华硕GT301', jdKeyword: '华硕GT301', featured: true, updatedAt: '2026-04-03' },

  // 散热器
  { id: 'cool001', category: 'cooler', brand: '猫头鹰', name: '猫头鹰 NH-D15 chromax.black', price: 699, originalPrice: 799, sales: 2000, rating: 4.9, specs: '双塔风冷 / 140mm双风扇 / 静音设计 / 黑色版', taobaoKeyword: '猫头鹰NH-D15', jdKeyword: '猫头鹰NH-D15', featured: true, updatedAt: '2026-04-03' },
  { id: 'cool002', category: 'cooler', brand: '海盗船', name: '海盗船 H150i ELITE LCD 360水冷', price: 1299, originalPrice: 1499, sales: 1000, rating: 4.7, specs: '360水冷 / LCD屏幕 / iCUE控制 / 高性能', taobaoKeyword: '海盗船H150i LCD', jdKeyword: '海盗船H150iLCD', featured: true, updatedAt: '2026-04-03' },
  { id: 'cool003', category: 'cooler', brand: '瓦尔基里', name: '瓦尔基里 GL360 ARGB 一体水冷', price: 399, originalPrice: 499, sales: 2500, rating: 4.6, specs: '360水冷 / ARGB光环 / 强效散热 / 性价比之选', taobaoKeyword: '瓦尔基里GL360', jdKeyword: '瓦尔基里GL360', featured: true, updatedAt: '2026-04-03' },

  // 显示器 - 新增更多精选
  { id: 'mon005', category: 'monitor', brand: '华硕', name: '华硕 VG27AQ 27英寸 165Hz', price: 1599, originalPrice: 1899, sales: 4000, rating: 4.7, specs: '27英寸 / 2K / 165Hz / 1ms / IPS / G-Sync', taobaoKeyword: '华硕VG27AQ', jdKeyword: '华硕VG27AQ', featured: true, updatedAt: '2026-04-03' },
  { id: 'mon006', category: 'monitor', brand: '小米', name: '小米 G27i 27英寸 180Hz', price: 699, originalPrice: 999, sales: 5500, rating: 4.5, specs: '27英寸 / 1080P / 180Hz / IPS / 窄边框', taobaoKeyword: '小米G27i', jdKeyword: '小米G27i', featured: true, updatedAt: '2026-04-03' },
  { id: 'mon005', category: 'monitor', brand: 'AOC', name: 'AOC Q27G2S 27英寸 155Hz', price: 1299, originalPrice: 1599, sales: 4500, rating: 4.6, specs: '27英寸 / 2K / 155Hz / 1ms / IPS / HDR400', taobaoKeyword: 'AOC Q27G2S', jdKeyword: 'AOCQ27G2S', featured: true, updatedAt: '2026-04-03' },

  // 内存 - 新增更多频率和容量
  { id: 'mem005', category: 'memory', brand: '芝奇', name: '芝奇 Trident Z5 RGB DDR5 6400MHz 32GB', price: 999, originalPrice: 1199, sales: 1500, rating: 4.9, specs: 'DDR5-6400 / CL32 / 1.4V / RGB灯条', taobaoKeyword: '芝奇DDR5 6400', jdKeyword: '芝奇DDR56400', featured: true, updatedAt: '2026-04-03' },
  { id: 'mem006', category: 'memory', brand: '威刚', name: '威刚 XPG LANCER RGB DDR5 6000MHz 32GB', price: 699, originalPrice: 899, sales: 2800, rating: 4.7, specs: 'DDR5-6000 / CL30 / 黑/白双色可选 / RGB', taobaoKeyword: '威刚XPG LANCER', jdKeyword: '威刚XPGLANCER', featured: true, updatedAt: '2026-04-03' },

  // 网络设备
  { id: 'net001', category: 'network', brand: 'TP-Link', name: 'TP-Link XDR6088 易展Turbo版', price: 699, originalPrice: 799, sales: 1200, rating: 4.6, specs: 'WiFi6 / 6000Mbps / 双2.5G网口 / 游戏加速', taobaoKeyword: 'TP-Link XDR6088', jdKeyword: 'TPLinkXDR6088', featured: true, updatedAt: '2026-04-03' },
  { id: 'net002', category: 'network', brand: '小米', name: '小米 AX9000 三频WiFi6旗舰路由器', price: 999, originalPrice: 1199, sales: 2000, rating: 4.7, specs: 'WiFi6 / 9000Mbps / 三频 / 游戏专属频段 / 米家生态', taobaoKeyword: '小米AX9000', jdKeyword: '小米AX9000', featured: true, updatedAt: '2026-04-03' },

  // 鼠标垫
  { id: 'pad001', category: 'mousepad', brand: '雷蛇', name: '雷蛇 烈焰神虫专业版 XL', price: 249, originalPrice: 299, sales: 3000, rating: 4.7, specs: '900×400mm / 细面编织 / 防滑底面 / RGB环绕', taobaoKeyword: '雷蛇烈焰神虫', jdKeyword: '雷蛇烈焰神虫', featured: true, updatedAt: '2026-04-03' },
  { id: 'pad002', category: 'mousepad', brand: '罗技', name: '罗技 G640 大型鼠标垫', price: 149, originalPrice: 199, sales: 2500, rating: 4.5, specs: '400×460mm / 布面 / 低摩擦表面', taobaoKeyword: '罗技G640', jdKeyword: '罗技G640', featured: true, updatedAt: '2026-04-03' }
]

// ========== 商品分类 ==========
const categories = [
  { id: 'laptop', name: '笔记本专区', icon: '🍎', color: '#be185d' },
  { id: 'pc', name: '预装整机', icon: '🖥️', color: '#4361ee' },
  { id: 'cpu', name: 'CPU处理器', icon: '⚙️', color: '#f72585' },
  { id: 'gpu', name: '显卡', icon: '🎮', color: '#7209b7' },
  { id: 'motherboard', name: '主板', icon: '🔧', color: '#2b9348' },
  { id: 'memory', name: '内存条', icon: '💾', color: '#3a86ff' },
  { id: 'storage', name: '固态硬盘', icon: '💿', color: '#fb8500' },
  { id: 'psu', name: '电源', icon: '⚡', color: '#e63946' },
  { id: 'cooler', name: '散热器', icon: '❄️', color: '#48cae4' },
  { id: 'case', name: '机箱', icon: '🗄️', color: '#6d6875' },
  { id: 'monitor', name: '显示器', icon: '🖥️', color: '#06d6a0' },
  { id: 'keyboard', name: '键盘', icon: '⌨️', color: '#118ab2' },
  { id: 'mouse', name: '鼠标', icon: '🖱️', color: '#ef476f' },
  { id: 'headset', name: '耳机', icon: '🎧', color: '#ffd166' },
  { id: 'network', name: '网络设备', icon: '📡', color: '#06aed5' },
  { id: 'mousepad', name: '鼠标垫', icon: '🎯', color: '#9b5de5' },
  { id: 'other', name: '其他配件', icon: '🔩', color: '#adb5bd' }
]

// ========== 品牌信息 ==========
const brands = [
  { id: 'intel', name: 'Intel', logo: '', desc: '全球最大CPU厂商，酷睿系列处理器', color: '#0068b5', categories: ['cpu', 'motherboard'] },
  { id: 'amd', name: 'AMD', logo: '', desc: 'Ryzen 系列处理器，性价比之选', color: '#ed1c24', categories: ['cpu', 'motherboard'] },
  { id: 'nvidia', name: 'NVIDIA', logo: '', desc: 'RTX 系列显卡，游戏性能霸主', color: '#76b900', categories: ['gpu'] },
  { id: 'asus', name: '华硕', logo: '', desc: '主板/显卡/显示器全系列', color: '#00539b', categories: ['gpu', 'motherboard', 'monitor'] },
  { id: 'msi', name: '微星', logo: '', desc: '游戏硬件专家', color: '#ff0000', categories: ['gpu', 'motherboard', 'laptop'] },
  { id: 'razer', name: '雷蛇', logo: '', desc: '外设三巨头之一，电竞外设首选', color: '#00ff00', categories: ['keyboard', 'mouse', 'headset'] },
  { id: 'logitech', name: '罗技', logo: '', desc: '外设行业领导者，G系列专业电竞', color: '#00b8fc', categories: ['keyboard', 'mouse', 'headset'] },
  { id: 'corsair', name: '海盗船', logo: '', desc: '高端外设/内存/电源', color: '#800000', categories: ['memory', 'psu', 'cooler', 'keyboard'] },
  { id: 'samsung', name: '三星', logo: '', desc: '固态硬盘王者', color: '#1428a0', categories: ['storage', 'monitor'] },
  { id: 'lg', name: 'LG', logo: '', desc: '显示器专业厂商', color: '#a50034', categories: ['monitor'] }
]

// ========== 轮播图数据 ==========
const banners = [
  { id: 1, title: 'AI 智能配机向导', subtitle: '告诉我预算，秒出最优配置单', color: 'linear-gradient(135deg,#EFF6FF 0%,#DBEAFE 100%)', accentColor: '#2563EB', textColor: '#1E40AF', tagBg: '#BFDBFE', tagText: '#1D4ED8', icon: '⚙️', link: '/pages/build/build' },
  { id: 2, title: '🎉 RTX 5070 新品上市', subtitle: 'DLSS 4加持 2K光追无压力', color: 'linear-gradient(135deg,#F0FDF4 0%,#DCFCE7 100%)', accentColor: '#16A34A', textColor: '#15803D', tagBg: '#BBF7D0', tagText: '#166534', icon: '💻', link: '/pages/category/category?id=gpu' },
  { id: 3, title: '电竞外设品牌馆', subtitle: '雷蛇 罗技 赛睿 海盗船全线齐聚', color: 'linear-gradient(135deg,#FDF4FF 0%,#F3E8FF 100%)', accentColor: '#9333EA', textColor: '#7E22CE', tagBg: '#E9D5FF', tagText: '#6B21A8', icon: '🎮', link: '/pages/brand/brand' },
  { id: 4, title: 'DIY 装机配件专区', subtitle: 'Intel Ultra 200S + RTX 5070 新平台', color: 'linear-gradient(135deg,#FFF7ED 0%,#FFEDD5 100%)', accentColor: '#EA580C', textColor: '#C2410C', tagBg: '#FED7AA', tagText: '#9A3412', icon: '🔧', link: '/pages/build/build' }
]

// ========== 导出 ==========
module.exports = { products, categories, brands, banners }
