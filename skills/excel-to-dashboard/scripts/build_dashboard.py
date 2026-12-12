# -*- coding: utf-8 -*-
"""按「图表计划」生成 datav 仪表板 JSON（导入格式）。

用法：
  python -I build_dashboard.py <charts_plan.json> <rows.json> -o <输出.json>

charts_plan.json（由模型规划后写入）：
{
  "title": "销售分析仪表板",
  "themeId": "white",                  // white | blue，省略则 white
  "sheets": [
    {
      "type": "bar",                   // 图表类型，见 references/charts.md
      "title": "各月销售额",            // 单元格标题
      "gridPos": { "x": 0, "y": 0, "w": 48, "h": 14 },
      "d": ["月份"],                    // 维度字段名（Excel 列名）
      "m": ["销售额"],                  // 度量字段名
      "c": [],                          // 颜色/系列/表格列字段名（可选）
      "polyModel": "总和",              // 聚合方式，省略则 总和
      "attrs": [{"key": "showLegend", "value": false}]   // 可选，覆盖图表配置
    }
  ]
}

rows.json：analyze_excel.py 产出的 <excel>.<表名>.rows.json。

输出：与前端「导出JSON」一致的导入格式：
{ title, themeId, jsfragment: "", waterconfig: "", sheets: [{gridPos, content}] }

字段槽位规则（已实测验证）：
- table 类型：分组列放 ds.c（放 ds.d 表格只有表头没有数据行）
- 其它图表：维度放 ds.d，度量放 ds.m，系列/颜色放 ds.c
"""
import argparse
import json
import sys

if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')
    sys.stderr.reconfigure(encoding='utf-8')

TITLE_NONE = 'titleBoxNone'
BORDER_NONE = 'borderBoxNone'

# 表格类：列字段进 ds.c，ds.d 只用于排序（实测放 d 渲染不出数据行）
TABLE_TYPES = {'table', 'lunbobiaoge', 'fenyelunbobiaoge', 'gaojingTable'}


def field_entry(name, ftype, poly=None):
    e = {'fieldName': name, 'type': ftype, 'sortTime': 0, 'sort': 0}
    if ftype == 'date':
        e['format'] = 'YMDHMS0'
    if poly:
        e['polyModel'] = poly
    return e


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('plan')
    ap.add_argument('rows')
    ap.add_argument('-o', '--out', required=True)
    args = ap.parse_args()

    with open(args.plan, encoding='utf-8') as f:
        plan = json.load(f)
    with open(args.rows, encoding='utf-8') as f:
        rows_obj = json.load(f)
    rows = rows_obj.get('rows') or []
    col_types = rows_obj.get('column_types') or {}

    if not rows:
        sys.stderr.write('rows.json 里没有数据行\n')
        sys.exit(2)

    # column_types 缺失时按值推断兜底
    if not col_types:
        for rec in rows:
            for k, v in rec.items():
                if k not in col_types:
                    if isinstance(v, bool):
                        col_types[k] = 'bool'
                    elif isinstance(v, (int, float)):
                        col_types[k] = 'number'
                    elif isinstance(v, str) and len(v) >= 8 and v[:4].isdigit() and v[4] == '-':
                        col_types[k] = 'date'
                    else:
                        col_types[k] = 'string'

    sheets = []
    for i, spec in enumerate(plan.get('sheets', [])):
        for group in ('d', 'm', 'c'):
            for name in spec.get(group, []):
                if name not in col_types:
                    sys.stderr.write(
                        '第 %d 个图表引用了不存在的字段「%s」（可用：%s）\n'
                        % (i + 1, name, '、'.join(col_types))
                    )
                    sys.exit(2)

        stype = spec['type']
        d_names = list(spec.get('d', []))
        c_names = list(spec.get('c', []))
        # 表格类的分组列走 c 槽位
        if stype in TABLE_TYPES:
            c_names = d_names + c_names
            d_names = []

        d_fields = [field_entry(n, col_types[n]) for n in d_names]
        m_fields = [
            field_entry(n, 'number', spec.get('polyModel', '总和'))
            for n in spec.get('m', [])
        ]
        c_fields = [field_entry(n, col_types[n]) for n in c_names]

        content = {
            'id': 'gen-%02d-%s' % (i + 1, stype),
            'type': stype,
            'themeId': plan.get('themeId', 'white'),
            'titleName': TITLE_NONE,
            'borderName': BORDER_NONE,
            'title': spec.get('title', ''),
            'ds': {
                'dataid': '',
                'srcdata': rows,
                'd': d_fields,
                'm': m_fields,
                'c': c_fields,
                'filters': [],
                'dd': [],
                'addFields': [],
            },
            'attrs': spec.get('attrs', []),
        }
        sheets.append({
            'gridPos': spec.get('gridPos', {'x': 0, 'y': 0, 'w': 48, 'h': 14}),
            'content': content,
        })

    out = {
        'title': plan.get('title', '自动生成仪表板'),
        'themeId': plan.get('themeId', 'white'),
        'jsfragment': '',
        'waterconfig': '',
        'sheets': sheets,
    }
    with open(args.out, 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, indent=2)
    sys.stderr.write('已生成 %s（%d 个图表）\n' % (args.out, len(sheets)))


if __name__ == '__main__':
    main()
