// 大屏（dashboard）增删改查：全部落在本地存储（src/data/store.js）。
import {
  listDashboards,
  getDashboard,
  insertDashboard,
  updateDashboard,
  deleteDashboard,
  copyDashboard,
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

// 导入大屏（本地导入由页面读文件后调用）
export function _impDashboard(p) {
  p = p || {}
  let row = insertDashboard(p)
  return Promise.resolve({ data: { code: 200, item: { id: row.id } } })
}

// 导出 / 上传地址：纯前端用文件对话框，无服务端地址
export function _exportDashboardUrl() {
  return ''
}
export function _uploadurl() {
  return ''
}

// 导出 PDF / 图片：纯前端在页面里用截图实现，这里占位
export function _exportPdf() {
  return Promise.resolve({ data: {} })
}
export function _exportImage() {
  return Promise.resolve({ data: {} })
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
