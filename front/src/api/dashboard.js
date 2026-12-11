// 大屏（dashboard）增删改查：全部落在本地存储（src/data/store.js）。
import {
  listDashboards,
  getDashboard,
  insertDashboard,
  updateDashboard,
  replaceDashboardSheets,
} from '@/data/store'

function idOf(p) {
  return p && typeof p === 'object' ? p.id : p
}

export function _getDashboardList() {
  return Promise.resolve({ data: { code: 200, items: listDashboards() } })
}

// 按 URL 上的 dashboardId 取本地缓存：有就用它，没有就按这个 id 现建一份空缓存。
// 名称以 URL 上的 dashboardName 为准，和缓存不一致时同步进缓存。
export function _loadDashboard(p) {
  p = p || {}
  let id = p.id || ''
  let title = p.title || ''
  let items = listDashboards()
  let item = id ? items.find((d) => d.id === id) : items[0]
  if (!item) {
    let row = { content: '[]' }
    if (id) {
      row.id = id
    }
    if (title) {
      row.title = title
    }
    item = insertDashboard(row)
    items = listDashboards()
  } else if (title && title !== item.title) {
    item = updateDashboard(item.id, { title: title })
    items = listDashboards()
  }
  return Promise.resolve({ data: { code: 200, item: item, items: items } })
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

// 导入大屏数据（JSON 文件内容）并整份覆盖指定大屏：大屏行 + 各组件配置
export function _importDashboardData(p) {
  p = p || {}
  let dash = getDashboard(idOf(p))
  if (!dash) {
    return Promise.resolve({ data: { code: 500 } })
  }
  let data = p.data || {}
  let cells = replaceDashboardSheets(dash.id, data.sheets || [])
  updateDashboard(dash.id, {
    themeId: data.themeId || 'white',
    jsfragment: data.jsfragment || '',
    waterconfig:
      typeof data.waterconfig === 'string'
        ? data.waterconfig
        : JSON.stringify(data.waterconfig || ''),
  })
  return Promise.resolve({ data: { code: 200, cells: cells } })
}

// 嵌入来源检查：纯前端无白名单，恒放行
export function _checkurl() {
  return Promise.resolve({ data: { flag: true } })
}
