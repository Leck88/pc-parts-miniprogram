// 云函数入口文件
const cloud = require('wx-server-sdk')
const https = require('https')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

// 云函数配置
const CONFIG = {
  appkey: '35281857',
  appsecret: 'b14b924519205fc59ab41ea793a359ff',
  adzone_id: 116253100397,
  pid: 'mm_131702177_44382516_116253100397'
}

const API_URL = 'https://eco.taobao.com/router/rest'

// 生成签名
function makeSign(params, appSecret) {
  const sortedKeys = Object.keys(params).sort()
  let signStr = ''
  for (const key of sortedKeys) {
    signStr += key + params[key]
  }
  signStr = appSecret + signStr + appSecret
  return md5(signStr).toUpperCase()
}

// MD5实现
function md5(string) {
  function md5cycle(x, k) {
    let a = x[0], b = x[1], c = x[2], d = x[3]
    a = ff(a, b, c, d, k[0], 7, -680876936)
    d = ff(d, a, b, c, k[1], 12, -389564586)
    c = ff(c, d, a, b, k[2], 17, 606105819)
    b = ff(b, c, d, a, k[3], 22, -1044525330)
    a = ff(a, b, c, d, k[4], 7, -176418897)
    d = ff(d, a, b, c, k[5], 12, 1200080426)
    c = ff(c, d, a, b, k[6], 17, -1473231341)
    b = ff(b, c, d, a, k[7], 22, -45705983)
    a = ff(a, b, c, d, k[8], 7, 1770035416)
    d = ff(d, a, b, c, k[9], 12, -1958414417)
    c = ff(c, d, a, b, k[10], 17, -42063)
    b = ff(b, c, d, a, k[11], 22, -1990404162)
    a = ff(a, b, c, d, k[12], 7, 1804603682)
    d = ff(d, a, b, c, k[13], 12, -40341101)
    c = ff(c, d, a, b, k[14], 17, -1502002290)
    b = ff(b, c, d, a, k[15], 22, 1236535329)
    a = gg(a, b, c, d, k[1], 5, -165796510)
    d = gg(d, a, b, c, k[6], 9, -1069501632)
    c = gg(c, d, a, b, k[11], 14, 643717713)
    b = gg(b, c, d, a, k[0], 20, -373897302)
    a = gg(a, b, c, d, k[5], 5, -701558691)
    d = gg(d, a, b, c, k[10], 9, 38016083)
    c = gg(c, d, a, b, k[15], 14, -660478335)
    b = gg(b, c, d, a, k[4], 20, -405537848)
    a = gg(a, b, c, d, k[9], 5, 568446438)
    d = gg(d, a, b, c, k[14], 9, -1019803690)
    c = gg(c, d, a, b, k[3], 14, -187363961)
    b = gg(b, c, d, a, k[8], 20, 1163531501)
    a = gg(a, b, c, d, k[13], 5, -1444681467)
    d = gg(d, a, b, c, k[2], 9, -51403784)
    c = gg(c, d, a, b, k[7], 14, 1735328473)
    b = gg(b, c, d, a, k[12], 20, -1926607734)
    a = hh(a, b, c, d, k[5], 4, -378558)
    d = hh(d, a, b, c, k[8], 11, -2022574463)
    c = hh(c, d, a, b, k[11], 16, 1839030562)
    b = hh(b, c, d, a, k[14], 23, -35309556)
    a = hh(a, b, c, d, k[1], 4, -1530992060)
    d = hh(d, a, b, c, k[4], 11, 1272893353)
    c = hh(c, d, a, b, k[7], 16, -155497632)
    b = hh(b, c, d, a, k[10], 23, -1094730640)
    a = hh(a, b, c, d, k[13], 4, 681279174)
    d = hh(d, a, b, c, k[0], 11, -358537222)
    c = hh(c, d, a, b, k[3], 16, -722521979)
    b = hh(b, c, d, a, k[6], 23, 76029189)
    a = hh(a, b, c, d, k[9], 4, -640364487)
    d = hh(d, a, b, c, k[12], 11, -421815835)
    c = hh(c, d, a, b, k[15], 16, 530742520)
    b = hh(b, c, d, a, k[2], 23, -995338651)
    a = ii(a, b, c, d, k[0], 6, -198630844)
    d = ii(d, a, b, c, k[7], 10, 1126891415)
    c = ii(c, d, a, b, k[14], 15, -1416354905)
    b = ii(b, c, d, a, k[5], 21, -57434055)
    a = ii(a, b, c, d, k[12], 6, 1700485571)
    d = ii(d, a, b, c, k[3], 10, -1894986606)
    c = ii(c, d, a, b, k[10], 15, -1051523)
    b = ii(b, c, d, a, k[1], 21, -2054922799)
    a = ii(a, b, c, d, k[8], 6, 1873313359)
    d = ii(d, a, b, c, k[15], 10, -30611744)
    c = ii(c, d, a, b, k[6], 15, -1560198380)
    b = ii(b, c, d, a, k[13], 21, 1309151649)
    a = ii(a, b, c, d, k[4], 6, -145523070)
    d = ii(d, a, b, c, k[11], 10, -1120210379)
    c = ii(c, d, a, b, k[2], 15, 718787259)
    b = ii(b, c, d, a, k[9], 21, -343485551)
    x[0] = add32(a, x[0])
    x[1] = add32(b, x[1])
    x[2] = add32(c, x[2])
    x[3] = add32(d, x[3])
  }

  function cmn(q, a, b, x, s, t) {
    a = add32(add32(a, q), add32(x, t))
    return add32((a << s) | (a >>> (32 - s)), b)
  }

  function ff(a, b, c, d, x, s, t) {
    return cmn((b & c) | ((~b) & d), a, b, x, s, t)
  }

  function gg(a, b, c, d, x, s, t) {
    return cmn((b & d) | (c & (~d)), a, b, x, s, t)
  }

  function hh(a, b, c, d, x, s, t) {
    return cmn(b ^ c ^ d, a, b, x, s, t)
  }

  function ii(a, b, c, d, x, s, t) {
    return cmn(c ^ (b | (~d)), a, b, x, s, t)
  }

  function md51(s) {
    let n = s.length
    let state = [1732584193, -271733879, -1732584194, 271733878]
    let i
    for (i = 64; i <= n; i += 64) {
      md5cycle(state, md5blk(s.substring(i - 64, i)))
    }
    s = s.substring(i - 64)
    let tail = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    for (i = 0; i < s.length; i++) {
      tail[i >> 2] |= s.charCodeAt(i) << ((i % 4) << 3)
    }
    tail[i >> 2] |= 0x80 << ((i % 4) << 3)
    if (i > 55) {
      md5cycle(state, tail)
      tail = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    }
    tail[14] = n * 8
    md5cycle(state, tail)
    return state
  }

  function md5blk(s) {
    let md5blks = []
    for (let i = 0; i < 64; i += 4) {
      md5blks[i >> 2] = s.charCodeAt(i) + (s.charCodeAt(i + 1) << 8) + (s.charCodeAt(i + 2) << 16) + (s.charCodeAt(i + 3) << 24)
    }
    return md5blks
  }

  let hex_chr = '0123456789abcdef'.split('')

  function rhex(n) {
    let s = ''
    for (let j = 0; j < 4; j++) {
      s += hex_chr[(n >> (j * 8 + 4)) & 0x0F] + hex_chr[(n >> (j * 8)) & 0x0F]
    }
    return s
  }

  function hex(x) {
    for (let i = 0; i < x.length; i++) {
      x[i] = rhex(x[i])
    }
    return x.join('')
  }

  function add32(a, b) {
    return (a + b) & 0xFFFFFFFF
  }

  return hex(md51(string))
}

// 发送API请求
function sendRequest(method, params) {
  return new Promise((resolve, reject) => {
    const timestamp = new Date().toISOString().replace(/T/, ' ').substring(0, 19)
    
    const allParams = {
      app_key: CONFIG.appkey,
      method: method,
      timestamp: timestamp,
      v: '2.0',
      format: 'json',
      sign_method: 'md5',
      ...params
    }
    
    allParams.sign = makeSign(allParams, CONFIG.appsecret)
    
    const postData = Object.keys(allParams)
      .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(allParams[key])}`)
      .join('&')

    const req = https.request(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(postData)
      }
    }, res => {
      let body = ''
      res.on('data', chunk => {
        body += chunk
      })
      res.on('end', () => {
        try {
          resolve(JSON.parse(body))
        } catch (e) {
          reject(new Error('淘宝接口返回非JSON数据'))
        }
      })
    })

    req.on('error', err => reject(err))
    req.write(postData)
    req.end()
  })
}

// 解析升级版商品数据
function parseUpgradeItem(item) {
  const basicInfo = item.item_basic_info || {}
  const priceInfo = item.price_promotion_info || {}
  const publishInfo = item.publish_info || {}
  const incomeInfo = publishInfo.income_info || {}
  
  let clickUrl = publishInfo.click_url || ''
  if (clickUrl && !clickUrl.startsWith('http')) {
    clickUrl = 'https:' + clickUrl
  }
  
  const reservePrice = priceInfo.reserve_price || ''
  const zkFinalPrice = priceInfo.zk_final_price || ''
  let couponAmount = 0
  if (reservePrice && zkFinalPrice) {
    couponAmount = parseFloat(reservePrice) - parseFloat(zkFinalPrice)
  }
  
  return {
    item_id: item.item_id || '',
    num_iid: basicInfo.num_iid || item.num_iid || '',
    title: basicInfo.title || '',
    short_title: basicInfo.short_title || '',
    sub_title: basicInfo.sub_title || '',
    pict_url: basicInfo.pict_url || '',
    white_image: basicInfo.white_image || '',
    small_images: basicInfo.small_images ? basicInfo.small_images.string || [] : [],
    reserve_price: String(reservePrice),
    zk_final_price: String(zkFinalPrice),
    final_promotion_price: String(priceInfo.final_promotion_price || zkFinalPrice),
    final_price: String(zkFinalPrice),
    coupon_amount: String(couponAmount > 0 ? couponAmount.toFixed(0) : '0'),
    commission_rate: String(incomeInfo.commission_rate || '0'),
    commission_amount: String(incomeInfo.commission_amount || '0'),
    commission_type: publishInfo.commission_type || '',
    coupon_share_url: clickUrl,
    coupon_click_url: clickUrl,
    url: clickUrl,
    click_url: clickUrl,
    shop_title: basicInfo.shop_title || '',
    user_type: basicInfo.user_type || 0,
    category_name: basicInfo.category_name || '',
    provcity: basicInfo.provcity || '',
    brand_name: basicInfo.brand_name || '',
    level_one_category_name: basicInfo.level_one_category_name || '',
    volume: basicInfo.volume || 0,
    tk_total_sales: basicInfo.tk_total_sales || '',
  }
}

// 云函数入口
exports.main = async (event, context) => {
  const { action, keyword, page = 1, pageSize = 10, url } = event
  
  try {
    // 搜索商品
    if (action === 'search') {
      const params = {
        q: keyword,
        adzone_id: CONFIG.adzone_id,
        page_size: pageSize,
        page_number: page,
      }
      
      const result = await sendRequest('taobao.tbk.dg.material.optional.upgrade', params)
      
      if (result.error_response) {
        return {
          success: false,
          error: result.error_response.sub_msg || '搜索失败',
          items: []
        }
      }
      
      const data = result.tbk_dg_material_optional_upgrade_response
      const itemsRaw = data.result_list.map_data || []
      const items = itemsRaw.map(parseUpgradeItem)
      
      return {
        success: true,
        total_results: data.total_results || items.length,
        items: items,
        page: page,
        page_size: pageSize
      }
    }
    
    // 转链
    if (action === 'convert') {
      const params = {
        requests: JSON.stringify([{ url: url }])
      }
      
      const result = await sendRequest('taobao.tbk.spread.get', params)
      
      if (result.error_response) {
        return {
          success: false,
          error: result.error_response.sub_msg || '转链失败',
          url: ''
        }
      }
      
      const spreads = result.tbk_spread_get_response?.results?.tbk_spread || []
      if (spreads.length > 0) {
        return {
          success: true,
          url: spreads[0].content || '',
          err_msg: spreads[0].err_msg || 'OK'
        }
      }
      
      return {
        success: false,
        error: '无结果',
        url: ''
      }
    }
    
    return {
      success: false,
      error: '未知操作'
    }
    
  } catch (err) {
    return {
      success: false,
      error: err.message || '请求失败',
      items: []
    }
  }
}
