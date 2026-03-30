"""检查products.js中的emoji及可能有问题的字符"""
import re

with open('data/products.js', 'r', encoding='utf-8') as f:
    lines = f.readlines()

total = len(lines)
print('总行数:', total)

# 找最后30行（只看ascii安全版本）
print('\n--- 最后20行（结构检查）---')
for i, line in enumerate(lines[-20:]):
    safe = line.encode('ascii', errors='replace').decode('ascii').rstrip()
    print(str(total - 20 + i + 1) + ': ' + safe)

# 找所有含emoji的行（非ASCII字符）
print('\n--- 含emoji/非ASCII字符的字段行（前20条）---')
problem_lines = []
for i, line in enumerate(lines):
    # 找非ASCII
    has_non_ascii = any(ord(c) > 127 for c in line)
    if has_non_ascii:
        # 检查是否在 data 里（description/specs 等内容字段正常有中文）
        # 重点检查 tags/diyPartIcons 等数组里的emoji
        if 'icon' in line.lower() or 'tags' in line.lower() or 'badge' in line.lower():
            problem_lines.append((i+1, line.rstrip()))

for ln, content in problem_lines[:20]:
    safe = content.encode('ascii', errors='replace').decode('ascii')
    print('  行' + str(ln) + ': ' + safe[:100])

# 检查module.exports
print('\n--- module.exports检查 ---')
export_lines = [(i+1, l.rstrip()) for i, l in enumerate(lines) if 'module.exports' in l]
for ln, content in export_lines:
    print('  行' + str(ln) + ': ' + content[:80])
