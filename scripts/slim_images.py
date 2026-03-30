"""
把 Unsplash 长URL替换为 picsum.photos 短URL，按品类分配不同seed
picsum.photos/seed/{seed}/400/300 - 完全免费，URL只有~35字符
"""
import re

# 按品类分配不同的seed（picsum会根据seed固定返回同一张图）
category_seeds = {
    'pc':           ['tech10', 'tech11', 'tech12', 'tech13', 'tech14'],
    'cpu':          ['chip01', 'chip02', 'chip03', 'chip04', 'chip05', 'chip06'],
    'gpu':          ['gpu001', 'gpu002', 'gpu003', 'gpu004', 'gpu005', 'gpu006'],
    'memory':       ['ram001', 'ram002', 'ram003', 'ram004'],
    'ram':          ['ram001', 'ram002', 'ram003', 'ram004'],
    'storage':      ['ssd001', 'ssd002', 'ssd003', 'ssd004', 'ssd005'],
    'motherboard':  ['mb0001', 'mb0002', 'mb0003', 'mb0004'],
    'psu':          ['psu001', 'psu002', 'psu003'],
    'cooling':      ['fan001', 'fan002', 'fan003'],
    'cooler':       ['fan001', 'fan002', 'fan003'],
    'case':         ['case01', 'case02', 'case03'],
    'monitor':      ['mon001', 'mon002', 'mon003', 'mon004', 'mon005'],
    'keyboard':     ['kb0001', 'kb0002', 'kb0003', 'kb0004', 'kb0005'],
    'mouse':        ['ms0001', 'ms0002', 'ms0003', 'ms0004'],
    'headset':      ['hs0001', 'hs0002', 'hs0003', 'hs0004'],
    'network':      ['net001', 'net002', 'net003'],
    'mousepad':     ['mp0001', 'mp0002', 'mp0003'],
}

with open('data/products.js', 'r', encoding='utf-8') as f:
    content = f.read()

category_counter = {}

def make_url(seed):
    return 'https://picsum.photos/seed/' + seed + '/400/300'

def replace_image(match):
    before = match.group(1)
    cat_m = re.search(r"category: '([^']+)'", before)
    if not cat_m:
        return match.group(0)
    cat = cat_m.group(1)
    seeds = category_seeds.get(cat, category_seeds['cpu'])
    idx = category_counter.get(cat, 0)
    category_counter[cat] = idx + 1
    url = make_url(seeds[idx % len(seeds)])
    return before + "image: '" + url + "'"

# 匹配从商品开头到 image: '...' 的部分（贪婪匹配到image字段）
pattern = r"(  \{[\s\S]*?category: '[^']+',[\s\S]*?)image: '[^']*'"
new_content = re.sub(pattern, replace_image, content)

# 统计
old_size = len(content.encode('utf-8'))
new_size = len(new_content.encode('utf-8'))
filled = new_content.count('picsum.photos')
print('替换成picsum短URL数量: ' + str(filled))
print('文件大小: ' + str(old_size // 1024) + 'KB -> ' + str(new_size // 1024) + 'KB')

with open('data/products.js', 'w', encoding='utf-8') as f:
    f.write(new_content)
print('完成！')
