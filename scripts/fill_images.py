#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
为 products.js 中的每个商品按品类+顺序分配免费图片URL
使用 Unsplash 高质量科技产品图片
"""
import re

# 按品类分配不同的图片URL（Unsplash免费商业图，高质量科技产品图）
CATEGORY_IMAGES = {
    'pc': [
        'https://images.unsplash.com/photo-1593640408182-31c228b556fb?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=300&fit=crop&auto=format',
    ],
    'cpu': [
        'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1555617980-218bde11ee4e?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1547082299-de196ea013d6?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1601520028181-8de5bde0f9a0?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=400&h=300&fit=crop&auto=format',
    ],
    'gpu': [
        'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1614294148960-9aa740632a87?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1588508065123-287b28e013da?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1555448248-2571daf6344b?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1611262588019-db6cc2032da3?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1562408590-e32931084e23?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=400&h=300&fit=crop&auto=format',
    ],
    'ram': [
        'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1589871973318-9ca1258faa5d?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1562408590-e32931084e23?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1601520028181-8de5bde0f9a0?w=400&h=300&fit=crop&auto=format',
    ],
    'memory': [
        'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1589871973318-9ca1258faa5d?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1562408590-e32931084e23?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1601520028181-8de5bde0f9a0?w=400&h=300&fit=crop&auto=format',
    ],
    'storage': [
        'https://images.unsplash.com/photo-1548688064-6b04c1f6bff6?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1597740985671-2a8a3b80502e?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1607792098395-b6b64ce4d37b?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1461360228754-6e81c478b882?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=300&fit=crop&auto=format',
    ],
    'motherboard': [
        'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1601520028181-8de5bde0f9a0?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1555617980-218bde11ee4e?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&h=300&fit=crop&auto=format',
    ],
    'psu': [
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1555448248-2571daf6344b?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=400&h=300&fit=crop&auto=format',
    ],
    'cooling': [
        'https://images.unsplash.com/photo-1587202372719-7a55e1c16718?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1560707303-4e980ce876ad?w=400&h=300&fit=crop&auto=format',
    ],
    'cooler': [
        'https://images.unsplash.com/photo-1587202372719-7a55e1c16718?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1560707303-4e980ce876ad?w=400&h=300&fit=crop&auto=format',
    ],
    'case': [
        'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1551808525-51a94da548ce?w=400&h=300&fit=crop&auto=format',
    ],
    'monitor': [
        'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1547082299-de196ea013d6?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1603481588273-2f908a9a7a1b?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1553484771-047a44eee27a?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1593640495253-23196b27a87f?w=400&h=300&fit=crop&auto=format',
    ],
    'keyboard': [
        'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1541140134513-85a161dc4a00?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1563298723-dcfebaa392e3?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1601445638532-1de01b4c7f42?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop&auto=format',
    ],
    'mouse': [
        'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1605773527852-c546a8584ea3?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1586349906328-b75d6c7cbcca?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1563297007-0686b7370b0e?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=400&h=300&fit=crop&auto=format',
    ],
    'headset': [
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1577174881658-0f30ed549adc?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&h=300&fit=crop&auto=format',
    ],
    'network': [
        'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1545987796-200677720458?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1516044734145-07ca8eef8731?w=400&h=300&fit=crop&auto=format',
    ],
    'mousepad': [
        'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1542393545-10f5cde2c810?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1547082299-de196ea013d6?w=400&h=300&fit=crop&auto=format',
    ],
}

DEFAULT_IMAGES = [
    'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=300&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1555617980-218bde11ee4e?w=400&h=300&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1601520028181-8de5bde0f9a0?w=400&h=300&fit=crop&auto=format',
]

def process_products(content):
    """逐个商品处理，为每个空image字段填充对应品类的图片"""
    category_counter = {}
    result = []
    i = 0
    lines = content.split('\n')
    current_category = None

    for j, line in enumerate(lines):
        # 检测品类
        cat_match = re.search(r"category:\s*'([^']+)'", line)
        if cat_match:
            current_category = cat_match.group(1)

        # 处理空image字段
        if re.match(r"\s*image:\s*'',\s*$", line) and current_category:
            cat = current_category
            imgs = CATEGORY_IMAGES.get(cat, DEFAULT_IMAGES)
            idx = category_counter.get(cat, 0)
            category_counter[cat] = idx + 1
            img_url = imgs[idx % len(imgs)]
            # 保持原有缩进
            indent = len(line) - len(line.lstrip())
            line = ' ' * indent + "image: '" + img_url + "',"

        result.append(line)

    return '\n'.join(result), category_counter

# 读取文件
with open('data/products.js', 'r', encoding='utf-8') as f:
    content = f.read()

empty_before = content.count("image: '',")
print(f'处理前空image字段数量: {empty_before}')

new_content, counters = process_products(content)

filled = new_content.count('images.unsplash.com')
still_empty = new_content.count("image: '',")
print(f'填充图片数量: {filled}')
print(f'仍然空的: {still_empty}')
print(f'各品类计数: {counters}')

# 写回
with open('data/products.js', 'w', encoding='utf-8') as f:
    f.write(new_content)

print('完成！')
