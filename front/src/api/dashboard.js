// 大屏（dashboard）增删改查：全部落在本地存储（src/data/store.js）。
import {
  listDashboards,
  getDashboard,
  insertDashboard,
  updateDashboard,
  deleteDashboard,
  copyDashboard,
  insertWorksheet,
} from '@/data/store'

function idOf(p) {
  return p && typeof p === 'object' ? p.id : p
}

export function _getDashboardList() {
  return Promise.resolve({ data: { code: 200, items: listDashboards() } })
}

export function _dashboardInfo(p) {
  let dash = getDashboard(idOf(p))
  if (!dash) {
    return Promise.resolve({ data: { code: 500, item: null } })
  }
  return Promise.resolve({ data: { code: 200, item: dash } })
}

export function _updateDashboard(p) {
  updateDashboard(idOf(p), p)
  return Promise.resolve({ data: { code: 200 } })
}

export function _insertDashboard(p) {
  let row = insertDashboard(p)
  return Promise.resolve({ data: { code: 200, item: { id: row.id } } })
}

export function _renameDashboard(p) {
  updateDashboard(idOf(p), { title: p.title })
  return Promise.resolve({ data: { code: 200 } })
}

// 分析结果检查：本地无分析任务，恒可删
export function _canDeleteDashboard() {
  return Promise.resolve({ data: { item: 1 } })
}

export function _deleteDashboard(p) {
  deleteDashboard(idOf(p))
  return Promise.resolve({ data: { code: 200 } })
}

export function _copyDashboard(p) {
  copyDashboard(idOf(p), p.title)
  return Promise.resolve({ data: { code: 200 } })
}

// 重名检查
export function _exists(p) {
  p = p || {}
  let flag = listDashboards().some(
    (d) => d.title === p.title && d.id !== idOf(p)
  )
  return Promise.resolve({ data: { flag: flag } })
}

// 导入大屏（页面读文件解析后调用）：optSet=update 时覆盖同名大屏
export function _impDashboard(p) {
  p = p || {}
  let exist = listDashboards().find((d) => d.title === p.title)
  if (exist && p.optSet === 'update') {
    deleteDashboard(exist.id)
  }
  let row = insertDashboard({
    title: p.title,
    themeId: p.themeId,
    jsfragment: p.jsfragment,
    waterconfig: p.waterconfig,
    content: '[]',
  })
  let sheets = p.sheets
  if (!sheets) {
    // 兼容 content 里带组件配置的旧格式（字符串或数组两种形态）
    let cells = p.content
    if (typeof cells === 'string') {
      try {
        cells = JSON.parse(cells || '[]')
      } catch (e) {
        cells = []
      }
    }
    if (!Array.isArray(cells)) {
      cells = []
    }
    sheets = cells.map((c) => ({ gridPos: c.gridPos, content: c.content }))
  }
  ;(sheets || []).forEach((s) => {
    insertWorksheet({ dashboardId: row.id, content: s.content, gridPos: s.gridPos })
  })
  return Promise.resolve({ data: { code: 200, item: { id: row.id } } })
}

// 导出大屏数据（JSON 文件内容）：大屏行 + 各组件配置
export function _exportDashboardData(p) {
  let dash = getDashboard(idOf(p))
  if (!dash) {
    return null
  }
  let cells = []
  try {
    cells = JSON.parse(dash.content || '[]')
  } catch (e) {
    cells = []
  }
  return {
    title: dash.title,
    themeId: dash.themeId,
    jsfragment: dash.jsfragment,
    waterconfig: dash.waterconfig,
    sheets: cells.map((c) => ({ gridPos: c.gridPos, content: c.content })),
  }
}

// 项目分组：纯前端无项目，恒空
export function _getGroups() {
  return Promise.resolve({ data: { items: [] } })
}
export function _copyto() {
  return Promise.resolve({ data: { code: 200 } })
}
export function _moveto() {
  return Promise.resolve({ data: { code: 200 } })
}

// 嵌入来源检查：纯前端无白名单，恒放行
export function _checkurl() {
  return Promise.resolve({ data: { flag: true } })
}
