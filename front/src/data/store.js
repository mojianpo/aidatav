// 本地存储层：大屏 / 组件（worksheet）的增删改查全部落在浏览器 localStorage。
// 双份存储关系：dashboard.content 是组件配置的内嵌副本（运行时直接渲染它），
// worksheet 按 id 独立存一份（编辑器按 id 读写），两者必须同步更新。

const KEY_DASH = 'dc_dashboards'
const KEY_SHEET = 'dc_worksheets'
const KEY_SEED = 'dc_seeded'

function read(key, fallback) {
  try {
    let raw = window.localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch (e) {
    return fallback
  }
}

function write(key, val) {
  window.localStorage.setItem(key, JSON.stringify(val))
}

export function uid(prefix) {
  return (
    (prefix || 'dc') +
    Date.now().toString(36) +
    Math.random().toString(36).slice(2, 8)
  )
}

function clone(obj) {
  return JSON.parse(JSON.stringify(obj))
}

// ---------- 大屏 ----------

export function listDashboards() {
  seed()
  return clone(read(KEY_DASH, []))
}

export function getDashboard(id) {
  seed()
  let row = read(KEY_DASH, []).find((d) => d.id === id)
  return row ? clone(row) : null
}

export function insertDashboard(row) {
  seed()
  let list = read(KEY_DASH, [])
  let item = Object.assign(
    {
      id: uid('dash'),
      title: '未命名大屏',
      projectId: '',
      themeId: 'white',
      jsfragment: '',
      waterconfig: '',
      content: '[]',
    },
    clone(row || {})
  )
  if (!item.id) {
    item.id = uid('dash')
  }
  list.push(item)
  write(KEY_DASH, list)
  return clone(item)
}

export function updateDashboard(id, patch) {
  seed()
  let list = read(KEY_DASH, [])
  let i = list.findIndex((d) => d.id === id)
  if (i < 0) {
    return null
  }
  list[i] = Object.assign({}, list[i], clone(patch || {}), { id: id })
  write(KEY_DASH, list)
  return clone(list[i])
}

// ---------- 组件（worksheet） ----------

function sheetCells(dashboardId) {
  let dash = read(KEY_DASH, []).find((d) => d.id === dashboardId)
  if (!dash) {
    return []
  }
  try {
    return JSON.parse(dash.content || '[]')
  } catch (e) {
    return []
  }
}

function saveSheetCells(dashboardId, cells) {
  updateDashboard(dashboardId, { content: JSON.stringify(cells) })
}

export function getWorksheet(id) {
  let sheet = read(KEY_SHEET, {})[id]
  return sheet ? clone(sheet) : null
}

export function insertWorksheet(param) {
  let id = uid('sheet')
  let obj =
    typeof param.content === 'string'
      ? JSON.parse(param.content || '{}')
      : clone(param.content || {})
  // 组件配置的 id 与 worksheet id 保持一致，编辑、复制、联动都按它找记录
  obj.id = id
  let content = JSON.stringify(obj)
  let sheets = read(KEY_SHEET, {})
  sheets[id] = {
    id: id,
    dashboardId: param.dashboardId,
    content: content,
    jsfragment: param.jsfragment || '',
  }
  write(KEY_SHEET, sheets)
  // 同步挂进看板内嵌副本
  let cells = sheetCells(param.dashboardId)
  cells.push({
    workSheetId: id,
    // 新组件默认给近似正方形的格子，别一上来又窄又高
    gridPos: param.gridPos || { x: 0, y: 0, w: 24, h: 12 },
    content: JSON.parse(content),
  })
  saveSheetCells(param.dashboardId, cells)
  return { id: id }
}

export function updateWorksheet(param) {
  let sheets = read(KEY_SHEET, {})
  let old = sheets[param.id]
  if (!old) {
    return false
  }
  let obj =
    typeof param.content === 'string'
      ? JSON.parse(param.content || '{}')
      : clone(param.content || {})
  // 组件配置的 id 与 worksheet id 保持一致，编辑、复制、联动都按它找记录
  obj.id = param.id
  let content = JSON.stringify(obj)
  sheets[param.id] = Object.assign({}, old, {
    content: content,
    jsfragment: param.jsfragment !== undefined ? param.jsfragment : old.jsfragment,
  })
  write(KEY_SHEET, sheets)
  // 同步看板内嵌副本：以组件记录自己的 dashboardId 为准，
  // 保存请求带来的可能是手填的地址参数，信它会同步落空、看板副本变旧
  let dashId = old.dashboardId || param.dashboardId
  let cells = sheetCells(dashId)
  let cell = cells.find((c) => c.workSheetId === param.id)
  if (cell) {
    cell.content = JSON.parse(content)
    saveSheetCells(dashId, cells)
  }
  return true
}

export function deleteWorksheet(param) {
  let sheets = read(KEY_SHEET, {})
  let old = sheets[param.id]
  let dashId = param.dashboardId || (old && old.dashboardId)
  delete sheets[param.id]
  write(KEY_SHEET, sheets)
  if (dashId) {
    saveSheetCells(
      dashId,
      sheetCells(dashId).filter((c) => c.workSheetId !== param.id)
    )
  }
  return true
}

// 导入覆盖：整份替换看板的组件，组件独立存储同步更新，双份保持一致
export function replaceDashboardSheets(dashboardId, cells) {
  let sheets = read(KEY_SHEET, {})
  // 旧组件记录整批清掉，别留孤儿
  Object.keys(sheets).forEach((id) => {
    if (sheets[id].dashboardId === dashboardId) {
      delete sheets[id]
    }
  })
  let out = []
  ;(cells || []).forEach((c) => {
    let obj =
      typeof c.content === 'string'
        ? JSON.parse(c.content || '{}')
        : clone(c.content || {})
    // 文件里带 id 就沿用，联动引用不断；缺失或和别的看板撞 id 才新建
    let id = obj.id
    if (!id || sheets[id]) {
      id = uid('sheet')
    }
    obj.id = id
    out.push({
      workSheetId: id,
      gridPos: c.gridPos || { x: 0, y: 0, w: 24, h: 12 },
      content: obj,
    })
    sheets[id] = {
      id: id,
      dashboardId: dashboardId,
      content: JSON.stringify(obj),
      jsfragment: '',
    }
  })
  write(KEY_SHEET, sheets)
  saveSheetCells(dashboardId, out)
  return out
}

// ---------- 示例灌入 ----------

export function seed() {
  if (read(KEY_SEED, false)) {
    return
  }
  write(KEY_SEED, true)
  let samples = require('./samples').default
  if (!read(KEY_DASH, []).length && samples.length) {
    samples.forEach((d) => {
      let row = insertDashboard(d.dashboard)
      ;(d.sheets || []).forEach((s) => {
        insertWorksheet({
          dashboardId: row.id,
          content: s.content,
          gridPos: s.gridPos,
        })
      })
    })
  }
}
