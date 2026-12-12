# -*- coding: utf-8 -*-
"""交付前核实：在远程 datav 应用上走一遍真实「导入JSON」按钮链路并截图。

用法（加 -I 防止同目录伪造模块干扰）：
  python -I verify_dashboard.py <dashboard.json> [截图.png]

需要 playwright（pip install playwright && playwright install chromium）和联网。

流程：打开远程编辑器 → 用「导入JSON」的隐藏 file input 选入生成的 JSON
→ 跳展示页 /dbpage?d=<ID> 截图 → 报告导入错误消息、渲染计数、标题是否都显示。
导入错误或有标题没渲染出来时退出码 1。
"""
import json
import os
import sys

if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')
    sys.stderr.reconfigure(encoding='utf-8')

try:
    from playwright.sync_api import sync_playwright
except ImportError:
    sys.stderr.write('缺少 playwright，请先安装：pip install playwright && playwright install chromium\n')
    sys.exit(2)

if len(sys.argv) < 2:
    sys.stderr.write('用法：python -I verify_dashboard.py <dashboard.json> [截图.png]\n')
    sys.exit(2)

path = sys.argv[1]
if not os.path.isfile(path):
    sys.stderr.write('文件不存在：%s\n' % path)
    sys.exit(2)
shot = sys.argv[2] if len(sys.argv) > 2 else os.path.splitext(path)[0] + '.verify.png'
with open(path, encoding='utf-8') as f:
    dash = json.load(f)
titles = [s.get('content', {}).get('title', '') for s in dash.get('sheets', []) if s.get('content', {}).get('title')]

BASE = 'https://www.eoeshop.com/datav/index.html'
DASH_ID = 'skill-verify'

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={'width': 1600, 'height': 900})
    page.goto(BASE + '#/?dashboardId=%s&dashboardName=技能核验' % DASH_ID,
              wait_until='networkidle', timeout=90000)
    page.wait_for_timeout(4000)
    # 真实「导入JSON」按钮背后的隐藏 file input，直接把文件塞进去
    page.set_input_files('input[type="file"]', os.path.abspath(path))
    page.wait_for_timeout(5000)
    msgs = page.evaluate('''() => {
      const els = document.querySelectorAll('.el-message')
      return Array.from(els).map(e => e.innerText.trim())
    }''')
    page.goto(BASE + '#/dbpage?d=' + DASH_ID, wait_until='networkidle', timeout=90000)
    page.wait_for_timeout(7000)
    page.screenshot(path=shot, full_page=True)
    info = page.evaluate('''() => ({
      canvasCount: document.querySelectorAll('canvas').length,
      trCount: document.querySelectorAll('tr').length,
      text: document.body.innerText,
    })''')
    browser.close()

missing = [t for t in titles if t not in info['text']]
result = {
    'import_messages': msgs,
    'canvasCount': info['canvasCount'],
    'trCount': info['trCount'],
    'missing_titles': missing,
    'screenshot': shot,
}
print(json.dumps(result, ensure_ascii=False))
if msgs or missing:
    sys.stderr.write('核实未通过：%s\n' % ('导入报错 ' + '；'.join(msgs) if msgs else '标题没渲染出来 ' + '、'.join(missing)))
    sys.exit(1)
sys.stderr.write('核实通过（%d 个图表）\n' % len(titles))
