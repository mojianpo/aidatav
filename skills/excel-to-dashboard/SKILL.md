---
name: excel-to-dashboard
description: 根据用户上传的 Excel 生成可视化分析仪表板 JSON，可直接导入 datav 大屏前端（https://www.eoeshop.com/datav/index.html#/）。当用户提供 Excel/表格文件并要求生成仪表板、可视化分析看板、大屏时使用。
---

# Excel → datav 仪表板 JSON

把用户上传的 Excel 变成 datav 前端应用可导入的仪表板 JSON。解析和生成都是确定性脚本，模型只做判断：选图表、排版、起标题。

远程应用：https://www.eoeshop.com/datav/index.html#/

## 工作流程

### 1. 解析 Excel（脚本）

```
python -I scripts/analyze_excel.py <excel文件> [--sheet 工作表名]
```

输出每张表的列名、类型（string/number/date/bool）、样例、数值统计，并把数据行写到 `<excel>.<表名>.rows.json`。多张表时输出全部表；用户没点名就用第一张有数据的表做，交付时说明还有哪些表没做。

### 2. 规划图表（模型判断）

根据分析输出写 `charts_plan.json`。选型和槽位见 `references/charts.md`，重点：

- 标题写给看板的人看：说清「什么指标、什么维度、什么期间」，例如「各月销售额」「各区利润占比」。
- 聚合方式：金额数量用「总和」，率值单价用「平均值」，计数用「计数」。
- 布局：96 列栅格，同一行 y 相同，图表高 14、表格 12~16、数字图 7~10；4~8 个组件，重要指标放上面。
- 日期列做趋势维度、字符串分类列做对比维度；数值列进度量。

```json
{
  "title": "销售分析仪表板",
  "themeId": "white",
  "sheets": [
    {
      "type": "bar",
      "title": "各月销售额",
      "gridPos": { "x": 0, "y": 7, "w": 32, "h": 14 },
      "d": ["月份"],
      "m": ["销售额"],
      "c": [],
      "polyModel": "总和",
      "attrs": []
    }
  ]
}
```

`themeId` 可省略（默认 white）；`gridPos` 省略默认 {x:0, y:0, w:48, h:14}；`attrs` 传 [] 用默认配置。字段名必须和 Excel 列名完全一致。

### 3. 生成 JSON（脚本）

```
python -I scripts/build_dashboard.py charts_plan.json <rows.json> -o <名称>.dashboard.json
```

输出即导入格式：`{ title, themeId, jsfragment, waterconfig, sheets: [{gridPos, content}] }`。字段名写错会报错退出（响亮地失败），按提示改 plan。

### 4. 核实（脚本，交付前做）

```
python -I scripts/verify_dashboard.py <生成的.json>
```

在远程应用走一遍真实「导入JSON」按钮链路并截图（默认 `<名称>.verify.png`）。报告导入报错、图表渲染计数、每个标题是否都显示出来；任何一项不过就退出码 1，回去改 plan 重生成。截图是最终判据，交付前看一眼。

### 5. 交付

用大白话告诉对方两件事——文件在哪、怎么导入看效果，模板：

> 「Excel 已生成仪表板文件 xxx.dashboard.json（截图 xxx.verify.png 是导入后的样子）。打开 https://www.eoeshop.com/datav/index.html#/ ，弹窗里输入仪表板名称（ID 可留空自动生成），点工具栏「导入JSON」选这个文件，就会替换进当前看板并保存。以后直接看 https://www.eoeshop.com/datav/index.html#/dbpage?d=<ID> 。」

## 硬规则（已实测，别改）

- 表格类（table/lunbobiaoge/fenyelunbobiaoge/gaojingTable）的分组列放 `c`，放 `d` 只有表头没数据行；plan 里照常写 `d`，build_dashboard.py 会自动并进 `c`。
- 日期列落盘是 ISO 字符串并带 `_列名` 原值备份（analyze_excel.py 自动做）——前端 chartFacade 格式化日期前先读 `_列名` 备份，没有备份日期会被清空。
- 布尔列落盘已转「是/否」，前端原样显示布尔英文。
- 日期字段项带 `"format": "YMDHMS0"`。
- 字段名必须与 Excel 列名完全一致。

## 环境

python3 + pandas + openpyxl（读 .xls 另需 xlrd）；核实脚本另需 playwright 和联网。脚本一律 `python -I` 运行。
