# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

DataCool（aidatav）前端，一个 Vue 2 的大屏 / BI 数据可视化产品：可拖拽的仪表盘、报表、故事板，内置大量图表与控件。中文界面，代码注释多为中文。后端为 `datacool-dvc`，前端只负责展示与编辑，数据经 HTTP/WebSocket 接口获取。

技术栈：Vue 2.6 + Element UI + Vuex + Vue Router 3，构建用 Vue CLI 3（webpack）。核心可视化：ECharts 5（含 echarts-gl / liquidfill）、D3、@antv/G6、@antv/S2。布局用 vue-grid-layout。

## 常用命令

Node 版本必须是 14（脚本不代切，切好版本再跑；`nvm use` 会弄乱当前会话的 PATH，不要写进 npm script）。安装依赖用公司内网 npm 源，见 `README.md`。

```bash
npm install --registry=http://master.repository.dev2.inner.bessystem.com:8081/repository/datacool-npm-hosted/
npm run dev     # 开发服 + 热重载
npm run build   # 构建到 ./dist
npm run lint    # 代码规范检测并自动 fix
npm run dll     # 生成 DLL 预构建包（vue/plugin/ui 三组），加速构建
```

ESLint（`@vue/standard` + prettier）：单引号、无分号、2 空格缩进。lint 未配单测框架。

## 运行时配置

`public/config.js` 在构建后由部署方编辑，挂到 `window.g`：API base、WebSocket 地址、标题、超时、主题/无数据/加载图等。**接口地址、标题等部署相关值不在 src 里改**，改 `window.g`。`src/utils/request.js` 用 `window.g.vue_app_base_api` 作为 axios baseURL，并做磐基接口的 SHA256 签名。

## 接口层

- `src/api/api.js`：所有后端 URL 常量（`CONTEXT` 为前缀，分 dashboard / storyboard / report 等域），并提供 `api.format()` 填路径参数。
- `src/api/<域>.js`：导出 `_fn()` 封装，用 `@/utils/request` 发请求。新增接口 = 在 `api.js` 加常量 + 对应域文件加封装函数。

## 路由与权限

`src/router/index.js` 全部是静态路由，多数是一次性入口页。`src/permission.js` 做全局守卫：有 token 时拉 `getRouterinfo` 存权限；否则走 `_autoLogin`。`whiteList` / `authList` 里是免登录、可分享外链的页面（`/sharepage`、`/dbpage`、`/rbpage`、`/portalapp` 等）——这类入口多用于嵌入/分享，不要给它们加鉴权。

## 国际化与主题

- `src/lang/{zh,en}.js`，全站文案（含每个图表配置项的 label）走 `i18n.t('...')`。改文案要同时看两份语言文件。
- 主题：`src/theme` + `src/utils/themeFacade.js`。图表配置里带 `themeId`（如 `white`/`blue`），渲染时据此换肤。改动视觉要同时考虑深浅两套主题。

## 核心架构：图表 / 控件的「三件套」

每个图表或控件类型由**三个文件**组成，这是本项目最关键、最需读懂多文件的结构。加一种新图表要三处一起写：

1. **配置面板 schema** — `src/components/ChartList/panel/<name>.js`
   导出 `type / title / desc / icon`、字段约束（`dMin/dMax` 维度、`mMin/mMax` 度量、`cMin/cMax`、`colorMin/colorMax`）、`componentType`（指向渲染组件名），以及 `attrs()` 返回编辑侧栏的设置分组。在 `src/components/ChartList/charts.js` 里注册（分 `echartsPanels` / `otherPanels` 等），驱动图表选择器。

2. **数据转换器** — `src/views/editchart/chart/<name>.js`
   导出 `converter(json, srcdata, param)`：把保存的配置 `json.ds`（`d`=维度、`m`=度量、`c`=颜色）+ 拉到的数据，转成渲染结果 / ECharts option。在 `src/views/editchart/chart/chartFacade.js` 里统一聚合调用。

3. **渲染组件** — `src/views/editchart/chart/comp/<name>Chart.vue`
   真正画图的 Vue 组件。运行时由面板配置里的 `componentType` 字符串，经 `RunChart.vue` 的 `<component :is>` 动态挂载。

### 渲染链路

```
看板页(views/dbpage、dbwidget)
  → components/GridLayout/DragGridLayout.vue（vue-grid-layout 排布单元格）
    → views/editchart/chart/runchart/RunChart.vue（每个单元格一个）
      → chartFacade 跑 converter 出结果
        → 按 componentType 动态渲染 comp/<name>Chart.vue
```

`componentType` 多数标准图表共用 `echartsChart`；特殊控件各用专属组件（`filterChart`、`titleChart`、`htabsChart` 等）。`runchart/RunChart.vue` 里有一批按 `compName` 分支的交互/过滤类控件逻辑，改交互前先看这里。

## 页面面（views）

不同 `views/` 目录是彼此独立的入口面：`dashboard`（仪表盘编辑器）、`dbpage`/`dbwidget`（看板展示）、`report`/`reportedit`（报表）、`story`/`gushiban`（故事板）、`yibiaoban`（仪表板）、`editchart`（图表编辑）、`portalapp`/`portalmax`（门户）、`login`、`sharepage`。改某类产物时先确认它对应的入口页与「三件套」渲染链路，别只改一处。

## 图标与静态资源

图表/控件图标是 `src/assets/icons/bes-*.svg`，由面板 schema 的 `icon` 字段引用。新增图表需配套图标。
