"""严格验证products.js是否是合法JS文件（简单语义检查）"""

with open('data/products.js', 'r', encoding='utf-8') as f:
    content = f.read()

lines = content.split('\n')
print('总行数:', len(lines))
print('文件大小:', len(content.encode('utf-8')), 'bytes (', round(len(content.encode('utf-8'))/1024, 1), 'KB)')

# 1. 检查最后几行
print('\n--- 最后5行 ---')
for line in lines[-5:]:
    try:
        print('  ' + line.encode('ascii', errors='replace').decode('ascii'))
    except:
        print('  [无法显示]')

# 2. 检查括号平衡
brackets = {'(': 0, '[': 0, '{': 0}
for ch in content:
    if ch == '(': brackets['('] += 1
    elif ch == ')': brackets['('] -= 1
    elif ch == '[': brackets['['] += 1
    elif ch == ']': brackets['['] -= 1
    elif ch == '{': brackets['{'] += 1
    elif ch == '}': brackets['{'] -= 1
print('\n--- 括号平衡（应全为0）---')
for k, v in brackets.items():
    print('  ' + k + ': ' + str(v))

# 3. 检查单引号平衡（字符串未闭合）
# 简单统计奇偶
sq_count = content.count("'")
print('\n单引号总数（应为偶数）:', sq_count, '奇偶:', '偶数-OK' if sq_count % 2 == 0 else '奇数-WARNING!')

# 4. 检查是否有连续两个id相同（更精确）
import re
all_ids = re.findall(r"id:\s*'([^']+)'", content)
from collections import Counter
dup = {k:v for k,v in Counter(all_ids).items() if v > 1}
print('\n重复ID:', dup if dup else '无重复')
print('总ID数:', len(all_ids))

# 5. 检查每个商品是否有image字段
products_with_image = re.findall(r"image:\s*'([^']*)'", content)
empty = [u for u in products_with_image if not u]
print('\n有image字段数:', len(products_with_image))
print('空image数:', len(empty))
print('picsum URL数:', sum(1 for u in products_with_image if 'picsum' in u))
