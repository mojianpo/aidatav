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

export function deleteDashboard(id) {
  seed()
  write(
    KEY_DASH,
    read(KEY_DASH, []).filter((d) => d.id !== id)
  )
  // 级联删掉挂在该大屏下的组件
  let sheets = read(KEY_SHEET, {})
  Object.keys(sheets).forEach((sid) => {
    if (sheets[sid].dashboardId === id) {
      delete sheets[sid]
    }
  })
  write(KEY_SHEET, sheets)
  return true
}

export function copyDashboard(id, title) {
  let src = getDashboard(id)
  if (!src) {
    return null
  }
  let copy = insertDashboard(
    Object.assign({}, src, { id: '', title: title || src.title + ' 副本' })
  )
  // 连同组件记录一起复制，并换新 id
  let sheets = read(KEY_SHEET, {})
  let newContent = []
  try {
    newContent = JSON.parse(src.content || '[]')
  } catch (e) {
    newContent = []
  }
  newContent.forEach((cell) => {
    let old = sheets[cell.workSheetId]
    if (!old) {
      return
    }
    let nid = uid('sheet')
    sheets[nid] = { id: nid, dashboardId: copy.id, content: old.content, jsfragment: old.jsfragment || '' }
    cell.workSheetId = nid
  })
  write(KEY_SHEET, sheets)
  return updateDashboard(copy.id, { content: JSON.stringify(newContent) })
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
  let content =
    typeof param.content === 'string' ? param.content : JSON.stringify(param.content || {})
  let sheets = read(KEY_SHEET, {})
  sheets[id] = {
    id: id,
    dashboardId: param.dashboardId,
    content: content,
    jsfragment: param.jsfragment || '',
  }
  write(KEY_SHEET, sheets)
  // 同步挂进看板内嵌副本，默认摆右下角 8x6
  let cells = sheetCells(param.dashboardId)
  cells.push({
    workSheetId: id,
    gridPos: param.gridPos || { x: 0, y: 0, w: 8, h: 6 },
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
  let content =
    typeof param.content === 'string' ? param.content : JSON.stringify(param.content || {})
  sheets[param.id] = Object.assign({}, old, {
    content: content,
    jsfragment: param.jsfragment !== undefined ? param.jsfragment : old.jsfragment,
  })
  write(KEY_SHEET, sheets)
  // 同步看板内嵌副本
  let dashId = param.dashboardId || old.dashboardId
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
