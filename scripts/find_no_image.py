"""找出没有image字段的商品"""
import re

with open('data/products.js', 'r', encoding='utf-8') as f:
    content = f.read()

# 找所有商品块（从{id:开始到下一个{id:或]结束）
# 用更精确的方式：找每个商品的id和是否含有image字段
product_blocks = re.split(r'\n  \{', content)

no_image = []
for block in product_blocks:
    id_m = re.search(r"id:\s*'([^']+)'", block)
    if not id_m:
        continue
    pid = id_m.group(1)
    if 'image:' not in block:
        cat_m = re.search(r"category:\s*'([^']+)'", block)
        cat = cat_m.group(1) if cat_m else '?'
        no_image.append((pid, cat))

print('没有image字段的商品:', len(no_image))
for pid, cat in no_image:
    print('  ' + pid + ' [' + cat + ']')
