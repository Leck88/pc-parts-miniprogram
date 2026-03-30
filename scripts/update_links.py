# -*- coding: utf-8 -*-
"""
淘宝联盟/京东联盟推广链接批量替换工具
========================================
使用方法：
1. 把你的真实推广链接填到下方 TAOBAO_LINKS / JD_LINKS 字典里
   key = 商品ID（如 'pc001'）
   value = 推广链接
2. 运行：python scripts/update_links.py
3. 脚本会自动更新 data/products.js
"""

import re, os, sys, shutil
from datetime import datetime

# ============================================================
# ★ 在这里填你的淘宝联盟推广链接（key=商品ID，value=推广链接）
# ============================================================
TAOBAO_LINKS = {
    # 示例（把 xxxx 改成你真实的链接）：
    # 'pc001': 'https://uland.taobao.com/coupon/edetail?e=真实参数',
    # 'pc002': 'https://uland.taobao.com/coupon/edetail?e=真实参数',

    # ---------- 整机/笔记本 ----------
    'pc001': '',   # 联想拯救者 R9000P 2024
    'pc002': '',   # 华硕天选5 Pro
    'pc003': '',   # 苹果MacBook Air M3
    'pc004': '',   # 联想小新Pro16

    # ---------- 显卡 ----------
    'gpu001': '',  # 华硕 RTX 4090
    'gpu002': '',  # 技嘉 RTX 4080 Super
    'gpu003': '',  # 微星 RTX 4070 Ti Super
    'gpu004': '',  # 华硕 RTX 4060
    'gpu005': '',  # 蓝宝石 RX 7900 XTX

    # ---------- CPU ----------
    'cpu001': '',  # Intel i9-14900K
    'cpu002': '',  # Intel i7-14700K
    'cpu003': '',  # Intel i5-14600K
    'cpu004': '',  # AMD R9 7950X
    'cpu005': '',  # AMD R7 7700X
    'cpu006': '',  # AMD R5 7600X

    # ---------- 内存 ----------
    'mem001': '',  # 金士顿 Fury Beast DDR5 32G
    'mem002': '',  # 海盗船 Vengeance DDR5 64G
    'mem003': '',  # 芝奇 Trident Z5 RGB 32G
    'mem004': '',  # 三星 DDR5 16G

    # ---------- 硬盘 ----------
    'ssd001': '',  # 三星 980 Pro 2TB
    'ssd002': '',  # WD Black SN850X 1TB
    'ssd003': '',  # 致态 TiPlus7100 2TB
    'ssd004': '',  # 希捷 酷鱼 4TB 机械

    # ---------- 主板 ----------
    'mb001': '',   # 华硕 ROG STRIX Z790-E
    'mb002': '',   # 微星 MAG Z790 TOMAHAWK
    'mb003': '',   # 华硕 PRIME X670E
    'mb004': '',   # 技嘉 B760M AORUS ELITE

    # ---------- 显示器 ----------
    'mon001': '',  # 三星 Odyssey G7 32寸
    'mon002': '',  # LG 27GP850B
    'mon003': '',  # 戴尔 U2723D
    'mon004': '',  # 小米 G27i

    # ---------- 键盘 ----------
    'kb001': '',   # 雷蛇 黑寡妇蜘蛛V4
    'kb002': '',   # 罗技 G915
    'kb003': '',   # 达尔优 EK87

    # ---------- 鼠标 ----------
    'ms001': '',   # 罗技 G Pro X Superlight 2
    'ms002': '',   # 雷蛇 Viper V3 Pro
    'ms003': '',   # 微软 Pro IntelliMouse

    # ---------- 耳机 ----------
    'hp001': '',   # 索尼 WH-1000XM5
    'hp002': '',   # 赛睿 Arctis Nova Pro
    'hp003': '',   # 罗技 G735

    # ---------- 机箱 ----------
    'case001': '', # 海盗船 4000D Airflow
    'case002': '', # NZXT H510
    'case003': '', # 乔思伯 D31

    # ---------- 电源 ----------
    'psu001': '',  # 海韵 FOCUS GX-850
    'psu002': '',  # 酷冷至尊 V850 Gold
    'psu003': '',  # 先马 铂金850

    # ---------- 散热器 ----------
    'cool001': '', # 猫头鹰 NH-D15
    'cool002': '', # 海盗船 H150i Elite
    'cool003': '', # 九州风神 240 ARGB

    # ---------- 网络 ----------
    'net001': '',  # TP-Link AX5400
    'net002': '',  # 华为 AX3 Pro

    # ---------- 鼠标垫 ----------
    'pad001': '',  # 雷蛇 重装甲虫V2
    'pad002': '',  # 罗技 G840
}

# ============================================================
# ★ 京东联盟推广链接（可选，没有就留空）
# ============================================================
JD_LINKS = {
    # 'pc001': 'https://u.jd.com/真实参数',
}

# ============================================================
# 以下代码不需要修改
# ============================================================

def main():
    script_dir = os.path.dirname(os.path.abspath(__file__))
    products_path = os.path.join(script_dir, '..', 'data', 'products.js')
    products_path = os.path.normpath(products_path)

    if not os.path.exists(products_path):
        print('❌ 找不到 data/products.js，请确认路径正确')
        sys.exit(1)

    # 备份原文件
    backup_path = products_path + '.bak.' + datetime.now().strftime('%Y%m%d_%H%M%S')
    shutil.copy2(products_path, backup_path)
    print('✅ 已备份原文件到：' + backup_path)

    with open(products_path, 'r', encoding='utf-8') as f:
        content = f.read()

    taobao_updated = 0
    jd_updated = 0

    # 替换淘宝联盟链接
    for product_id, link in TAOBAO_LINKS.items():
        if not link:
            continue  # 跳过空链接
        # 匹配该商品ID的 taobaoLink 字段
        # 格式：id: 'pc001', ... taobaoLink: 'https://...'
        pattern = r"(id:\s*'" + re.escape(product_id) + r"'[^}]*?taobaoLink:\s*')[^']*(')"
        new_content = re.sub(pattern, r'\g<1>' + link + r'\g<2>', content, flags=re.DOTALL)
        if new_content != content:
            content = new_content
            taobao_updated += 1
            print('  淘宝 ✓ ' + product_id)
        else:
            print('  淘宝 ⚠ 未找到 ' + product_id + '，请检查商品ID是否正确')

    # 替换京东联盟链接
    for product_id, link in JD_LINKS.items():
        if not link:
            continue
        pattern = r"(id:\s*'" + re.escape(product_id) + r"'[^}]*?jdLink:\s*')[^']*(')"
        new_content = re.sub(pattern, r'\g<1>' + link + r'\g<2>', content, flags=re.DOTALL)
        if new_content != content:
            content = new_content
            jd_updated += 1
            print('  京东 ✓ ' + product_id)

    with open(products_path, 'w', encoding='utf-8') as f:
        f.write(content)

    print('\n========================================')
    print('✅ 替换完成！')
    print('  淘宝联盟链接更新：' + str(taobao_updated) + ' 条')
    print('  京东联盟链接更新：' + str(jd_updated) + ' 条')
    print('  原文件备份：' + backup_path)
    print('  如有问题可用备份恢复。')
    print('========================================')

if __name__ == '__main__':
    main()
