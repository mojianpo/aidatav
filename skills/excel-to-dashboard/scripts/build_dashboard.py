# -*- coding: utf-8 -*-
"""按「图表计划」生成 datav 仪表板 JSON（导入格式）。

用法：
  python -I build_dashboard.py <charts_plan.json> <rows.json> ... [--preview] [-o dashboard.json]

charts_plan.json（由模型规划后写入）：
{
  "title": "销售分析仪表板",
  "themeId": "white",                  // white | blue，省略则 white
  "sheets": [
    {
      "query": "SELECT [月份], SUM([销售额]) AS [销售额] FROM [订单] GROUP BY [月份] ORDER BY [月份]",
      "type": "bar",                   // 图表类型，见 references/charts.md
      "title": "各月销售额",            // 单元格标题
      "gridPos": { "x": 0, "y": 0, "w": 48, "h": 14 },
      "d": ["月份"],                    // 查询结果列名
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
import sqlite3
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


def quote(name):
    return '"' + name.replace('"', '""') + '"'


def load_tables(paths):
    db = sqlite3.connect(':memory:')
    if hasattr(sqlite3, 'SQLITE_DBCONFIG_DQS_DML'):
        db.setconfig(sqlite3.SQLITE_DBCONFIG_DQS_DML, False)
    for path in paths:
        with open(path, encoding='utf-8-sig') as f:
            obj = json.load(f)
        rows = obj['rows']
        if not rows:
            raise ValueError('%s 没有数据行，请排除空表' % path)
        columns = obj.get('column_types') or rows[0]
        table = quote(obj.get('sheet', 'data'))
        db.execute('CREATE TABLE %s (%s)' % (table, ','.join(map(quote, columns))))
        db.executemany('INSERT INTO %s VALUES (%s)' % (table, ','.join('?' for _ in columns)),
                       (tuple(row[c] for c in columns) for row in rows))
    db.execute('PRAGMA query_only = ON')
    return db, obj


def summarize(db, query):
    if not query.split() or query.split()[0].upper() not in ('SELECT', 'WITH'):
        raise ValueError('请使用 SELECT 或 WITH 查询')
    cursor = db.execute(query)
    names = [col[0] for col in cursor.description]
    if len(set(names)) != len(names):
        raise ValueError('统计列重名，请用 AS 区分')
    rows = [dict(zip(names, row)) for row in cursor]
    if not rows:
        raise ValueError('统计结果为空，请检查筛选条件')
    types = {}
    for name in names:
        values = [row[name] for row in rows if row[name] is not None]
        if not values:
            raise ValueError('「%s」全部为空，请检查数据或分母' % name)
        types[name] = 'number' if all(isinstance(v, (int, float)) for v in values) else 'string'
    return rows, types


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('plan')
    ap.add_argument('rows', nargs='+')
    ap.add_argument('--preview', action='store_true', help='仅预览各项统计结果')
    ap.add_argument('-o', '--out', default='dashboard.json')
    args = ap.parse_args()

    with open(args.plan, encoding='utf-8-sig') as f:
        plan = json.load(f)
    if not plan.get('sheets'):
        ap.error('请先在 sheets 中定义统计项')
    try:
        db, source = load_tables(args.rows)
    except (ValueError, sqlite3.Error) as e:
        ap.error(str(e))

    sheets = []
    for i, spec in enumerate(plan['sheets']):
        if 'query' in spec:
            try:
                rows, col_types = summarize(db, spec['query'])
            except (ValueError, sqlite3.Error) as e:
                ap.error('第 %d 项统计失败：%s' % (i + 1, e))
        elif len(args.rows) == 1 and not args.preview:
            rows = source['rows']
            col_types = source.get('column_types') or {}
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
        else:
            ap.error('第 %d 项缺少 query' % (i + 1))
        if args.preview:
            print(json.dumps({'title': spec.get('title'), 'count': len(rows),
                              'columns': col_types, 'sample': rows[:10]}, ensure_ascii=False, allow_nan=False))
            continue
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
        measures = spec.get('m', [])
        if 'query' in spec:
            groups = d_names + c_names
            if set(groups + measures) != set(col_types):
                ap.error('第 %d 项请只查询图表使用的列' % (i + 1))
            if not measures or any(col_types[n] != 'number' for n in measures):
                ap.error('第 %d 项需要数值度量，请检查 m 和源数据' % (i + 1))
            if len({tuple(r[n] for n in groups) for r in rows}) != len(rows):
                ap.error('第 %d 项分组重复，请按展示维度汇总，避免二次统计' % (i + 1))
            if spec.get('polyModel', '总和') != '总和':
                ap.error('第 %d 项请在 query 中完成计算，省略 polyModel' % (i + 1))
        # 表格类的分组列走 c 槽位
        if stype in TABLE_TYPES:
            c_names = d_names + c_names
            d_names = []

        d_fields = [field_entry(n, col_types[n]) for n in d_names]
        m_fields = [
            field_entry(n, 'number', spec.get('polyModel', '总和'))
            for n in measures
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
            'gridPos': spec.get('gridPos', {'x': i % 2 * 48, 'y': i // 2 * 14, 'w': 48, 'h': 14}),
            'content': content,
        })

    if args.preview:
        return
    out = {
        'title': plan.get('title', '自动生成仪表板'),
        'themeId': plan.get('themeId', 'white'),
        'jsfragment': '',
        'waterconfig': '',
        'sheets': sheets,
    }
    with open(args.out, 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, indent=2, allow_nan=False)
    sys.stderr.write('已生成 %s（%d 个图表）\n' % (args.out, len(sheets)))


if __name__ == '__main__':
    main()
