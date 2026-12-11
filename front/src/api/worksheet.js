// 组件（worksheet）增删改查：全部落在本地存储（src/data/store.js）。
import {
  getWorksheet,
  insertWorksheet,
  updateWorksheet,
  deleteWorksheet,
} from '@/data/store'

function idOf(p) {
  return p && typeof p === 'object' ? p.id : p
}

export function _worksheetInfo(p) {
  let sheet = getWorksheet(idOf(p))
  if (!sheet) {
    return Promise.resolve({ data: { code: 500, item: null } })
  }
  return Promise.resolve({ data: { code: 200, item: sheet } })
}

export function _insertsheetInfo(p) {
  p = p || {}
  let r = insertWorksheet(p)
  return Promise.resolve({ data: { code: 200, item: { id: r.id } } })
}

export function _uodatesheetInfo(p) {
  let ok = updateWorksheet(p || {})
  // 找不到要更新的组件就报失败，别让界面显示保存成功而实际没存上
  return Promise.resolve({ data: { code: ok ? 200 : 500 } })
}

// 分析结果检查：本地无分析任务，恒可删
export function _canDeleteWorksheet() {
  return Promise.resolve({ data: { item: 1 } })
}

export function _deleteWorksheet(p) {
  deleteWorksheet(p || {})
  return Promise.resolve({ data: { code: 200 } })
}

export function _copysheet(p) {
  p = p || {}
  let src = getWorksheet(idOf(p))
  if (!src) {
    return Promise.resolve({ data: { code: 500 } })
  }
  let r = insertWorksheet({
    dashboardId: p.dashboardId || src.dashboardId,
    content: src.content,
  })
  return Promise.resolve({ data: { code: 200, item: { id: r.id } } })
}

// 组件图片资源列表：纯前端无图片库，恒空
export function _images() {
  return Promise.resolve({ data: { items: [] } })
}
