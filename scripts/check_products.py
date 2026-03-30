import re
from collections import Counter

with open('data/products.js', 'r', encoding='utf-8') as f:
    content = f.read()

# 检查反引号
backtick_lines = [(i+1, line) for i, line in enumerate(content.split('\n')) if '`' in line]
print('反引号行数:', len(backtick_lines))
for ln, line in backtick_lines[:5]:
    print('  行' + str(ln) + ': ' + line[:80])

# 检查 module.exports
if 'module.exports' in content:
    print('module.exports: OK')
else:
    print('module.exports: 缺失！')

# 检查重复ID
ids = re.findall(r"id: '([^']+)'", content)
dup = {k: v for k, v in Counter(ids).items() if v > 1}
print('重复ID:', dup if dup else '无')
print('商品总数:', len(ids))

# 检查空image字段
empty_imgs = content.count("image: ''")
print('空image字段数:', empty_imgs)

# 检查image填充数
filled_imgs = content.count('unsplash.com')
print('已填充Unsplash图片数:', filled_imgs)

# 检查JS语法错误（基础）
lines = content.split('\n')
brace_count = 0
for i, line in enumerate(lines):
    brace_count += line.count('{') - line.count('}')
print('大括号平衡(应为0):', brace_count)
