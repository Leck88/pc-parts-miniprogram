"""把所有商品的image字段清空"""
import re

with open('data/products.js', 'r', encoding='utf-8') as f:
    content = f.read()

# 把所有 image: 'xxx' 替换为 image: ''
new_content = re.sub(r"image:\s*'[^']*'", "image: ''", content)

count = new_content.count("image: ''")
print('已清空image字段数:', count)

with open('data/products.js', 'w', encoding='utf-8') as f:
    f.write(new_content)
print('完成')
