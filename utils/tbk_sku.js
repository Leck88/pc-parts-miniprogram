// utils/tbk_sku.js — 联盟精选商品：显卡等 SKU 从标题解析（三风扇/双风扇/涡轮 + 型号/显存）

function parseGpuSku(name) {
  const raw = String(name || '')
  const text = raw.toUpperCase()
  const modelMatch = text.match(/(RTX\s?\d{4}\s?TI|RTX\s?\d{4}[DS]?|RX\s?\d{4}\s?XT|RX\s?\d{4})/)
  const vramMatch = text.match(/(\d{1,2})\s?G(B)?(显存)?/)
  const chipVendor = /RTX|NVIDIA|英伟达/.test(text) ? 'NVIDIA' : (/RX|AMD|RADEON/.test(text) ? 'AMD' : '')
  const coolerStyle = /涡轮|鼓风机/i.test(raw)
    ? '涡轮'
    : /三风扇|3风扇|三扇/i.test(raw)
      ? '三风扇'
      : /双风扇|2风扇|双扇/i.test(raw)
        ? '双风扇'
        : ''
  return {
    model: modelMatch ? modelMatch[1].replace(/\s+/g, ' ').trim() : '',
    vram: vramMatch ? `${vramMatch[1]}GB` : '',
    chipVendor,
    coolerStyle
  }
}

function normalizeTbkProduct(item) {
  const product = Object.assign({}, item)
  const rawTags = Array.isArray(product.tags) ? product.tags.filter(Boolean) : []

  if (product.category === 'gpu') {
    const sku = parseGpuSku(product.name)
    product.sku = sku
    const nextTags = []
    if (sku.model) nextTags.push(sku.model)
    if (sku.vram) nextTags.push(sku.vram)
    if (sku.coolerStyle) nextTags.push(sku.coolerStyle)
    if (sku.chipVendor) nextTags.push(sku.chipVendor)
    product.tags = nextTags.length > 0 ? nextTags : (rawTags.length > 0 ? rawTags : ['显卡'])
  } else {
    product.tags = rawTags.length > 0 ? rawTags : ['配件']
  }

  return product
}

module.exports = {
  parseGpuSku,
  normalizeTbkProduct
}
