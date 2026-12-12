# -*- coding: utf-8 -*-
"""分析 Excel：列出每个 sheet 的列名、类型、样例与数值统计，输出 JSON 供模型做图表规划。

用法（加 -I 防止同目录伪造模块干扰）：
  python -I analyze_excel.py <excel文件> [--sheet 工作表名] [--rows 5]

输出（stdout）：
{
  "file": "xx.xlsx",
  "sheets": [
    {
      "name": "Sheet1",
      "row_count": 12,
      "columns": [
        {
          "name": "月份",
          "kind": "string",          # string | number | date | bool
          "null_count": 0,
          "distinct_count": 4,
          "samples": ["1月", "2月", "3月", "4月"],
          "stats": null               # 仅 number 列：min/max/sum/avg
        }
      ]
    }
  ]
}

同时把每个 sheet 的数据行写到 <excel>.<表名>.rows.json（[{列名: 值}, ...]），
供 build_dashboard.py 按工作表名做统计，避免二次解析。
"""
import argparse
import json
import os
import re
import sys
from datetime import date, datetime

# Windows 控制台默认 GBK，强制 UTF-8 输出，列名里的中文才不乱码
if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')
    sys.stderr.reconfigure(encoding='utf-8')

try:
    import pandas as pd
except ImportError:
    sys.stderr.write('缺少 pandas，请先安装：pip install pandas openpyxl xlrd\n')
    sys.exit(2)


def sniff_kind(series):
    """列类型：pandas dtype 归并到 4 类。"""
    dt = series.dtype
    if pd.api.types.is_bool_dtype(dt):
        return 'bool'
    if pd.api.types.is_numeric_dtype(dt):
        return 'number'
    if pd.api.types.is_datetime64_any_dtype(dt):
        return 'date'
    return 'string'


def json_val(v):
    """pandas 值转可 JSON 序列化的值。日期转 ISO 字符串、布尔转「是/否」——
    日期含 '-' 时前端 formatDate 原样显示；配套的 '_列名' 原值备份
    在 rows 落盘时补上（chartFacade 格式化前先读备份，否则字符串日期会被清空）。"""
    if pd.isna(v):
        return None
    if isinstance(v, bool):
        return '是' if v else '否'
    if isinstance(v, (pd.Timestamp, datetime)):
        if v.hour or v.minute or v.second:
            return v.strftime('%Y-%m-%d %H:%M:%S')
        return v.strftime('%Y-%m-%d')
    if isinstance(v, date):
        return v.strftime('%Y-%m-%d')
    if hasattr(v, 'item'):
        try:
            return v.item()
        except (ValueError, AttributeError):
            pass
    return v


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('excel')
    ap.add_argument('--sheet', default=None, help='只分析指定工作表')
    ap.add_argument('--rows', type=int, default=5, help='每列样例条数')
    ap.add_argument('--header', type=int, default=1, help='表头所在行，从 1 开始')
    args = ap.parse_args()
    if args.header < 1:
        ap.error('表头行号从 1 开始')

    if not os.path.isfile(args.excel):
        sys.stderr.write('文件不存在：%s\n' % args.excel)
        sys.exit(2)

    xl = pd.ExcelFile(args.excel)
    names = [args.sheet] if args.sheet else xl.sheet_names
    out = {'file': os.path.basename(args.excel), 'sheets': []}

    for name in names:
        if name not in xl.sheet_names:
            sys.stderr.write('工作表不存在：%s（现有：%s）\n' % (name, '、'.join(xl.sheet_names)))
            sys.exit(2)
        # 保留文本编号的前导零和 NA 等业务代码。
        df = xl.parse(name, header=args.header - 1, dtype=object,
                      keep_default_na=False, na_values=['']).dropna(how='all').infer_objects()
        df.columns = [str(c).strip() for c in df.columns]
        if df.columns.has_duplicates:
            ap.error('工作表「%s」有去除空格后同名的列，请先区分列名' % name)
        cols = []
        for c in df.columns:
            s = df[c]
            kind = sniff_kind(s)
            if kind == 'date':
                # 样例只展示日期，落盘保留时间
                samples = [
                    v.strftime('%Y-%m-%d') if hasattr(v, 'strftime') else str(v)
                    for v in s.dropna().head(args.rows).tolist()
                ]
            else:
                samples = [json_val(v) for v in s.dropna().head(args.rows).tolist()]
            col = {
                'name': c,
                'kind': kind,
                'null_count': int(s.isna().sum()),
                'distinct_count': int(s.nunique(dropna=True)),
                'samples': samples,
                'stats': None,
            }
            if kind == 'number':
                ss = s.dropna()
                if len(ss):
                    col['stats'] = {
                        'min': json_val(ss.min()),
                        'max': json_val(ss.max()),
                        'sum': json_val(ss.sum()),
                        'avg': round(float(ss.mean()), 2),
                    }
            cols.append(col)
        out['sheets'].append({'name': name, 'row_count': int(len(df)), 'columns': cols})

        # 数据行落盘，给 build_dashboard.py 用（带列类型，生成 d/m 字段项直接取）
        # 文件名带表名，多工作表时不互相覆盖；日期列补 '_列名' 原值备份
        date_cols = [c for c in df.columns if sniff_kind(df[c]) == 'date']
        if any('_' + c in df.columns for c in date_cols):
            ap.error('工作表「%s」有列与日期备份字段重名' % name)
        rows = []
        for rec in df.to_dict(orient='records'):
            row = {str(k): json_val(v) for k, v in rec.items()}
            for c in date_cols:
                row['_' + str(c)] = row[str(c)]
            rows.append(row)
        safe = re.sub(r'[^\w一-鿿-]', '_', name)
        if safe != name:
            safe += '.%d' % xl.sheet_names.index(name)
        rows_path = args.excel + '.' + safe + '.rows.json'
        with open(rows_path, 'w', encoding='utf-8') as f:
            json.dump(
                {
                    'sheet': name,
                    'column_types': {c['name']: c['kind'] for c in cols},
                    'rows': rows,
                },
                f,
                ensure_ascii=False,
                allow_nan=False,
            )
        out['sheets'][-1]['rows_file'] = rows_path

    json.dump(out, sys.stdout, ensure_ascii=False, indent=2)
    sys.stdout.write('\n')


if __name__ == '__main__':
    main()
