import { createParser } from '@openuidev/lang-core'
import charts from '@/components/ChartList/charts'

const modules = require.context('@/views/editchart/chart', false, /\.js$/)
const files = new Map(modules.keys().map(path => [path.slice(2, -3).toLowerCase(), path]))
export const registry = new Map()
const previews = new Set([
  'resourcePreview', 'iframe', 'video', 'flvstream', 'image', 'carousel', 'logoqiang', 'weather',
  'link', 'headerlink', 'dyEchart', 'dyEchartTab', 'dytext', 'vuecomp', 'code', 'ajax', 'diy',
  'areaImage', 'dycarousel'
])
function renderer(panel, group) {
  if (previews.has(panel.type)) return 'preview'
  if (group === 'controlPanels' || ['buttonlist', 'cascadeTitle', 'openUIChat'].includes(panel.type)) return 'control'
  if (['layout2', 'layout3', 'layoutrow', 'piaoju'].includes(panel.type)) return 'layout'
  if (['richtext', 'title'].includes(panel.type)) return 'text'
  if (panel.componentType === 'echartsChart') return 'plot'
  return 'native'
}
const definitions = {}
function register(name, fields, required = fields) {
  const properties = {}
  for (const key of fields) properties[key] = { type: ['title', 'text'].includes(key) ? 'string' : 'array' }
  definitions[name] = { type: 'object', properties, required }
}
register('Stack', ['children'])
register('Text', ['text'])
register('Form', ['title', 'fields'])
const descriptions = []
const groups = Object.keys(charts).filter(key => Array.isArray(charts[key]) &&
  (key === 'basicPabels' || (key.endsWith('Panels') && key !== 'removedPanels')))
groups.forEach(group => charts[group].forEach(panel => {
  const type = panel.type
  // 部分转换器要求的字段比设计器面板的最小值多。
  if (['scatter', 'duozhanbi', 'baifenbizhutu', 'yiqingxinxi'].includes(type)) panel = { ...panel, mMin: 2, mMax: 2 }
  if (['kpi', 'rczhibiao', 'rcduozhibiao', 'datashuxing', 'kvStatus', 'kvIcon',
    'graphState', 'kvwaterfall', 'paiming', 'zhanbi', 'imageBar'].includes(type)) panel = { ...panel, dMin: 1, mMin: 1 }
  if (type === 'freeReport') panel = { ...panel, dMin: 0 }
  if (type === 'AIMetricForecast') panel = { ...panel, dMin: 1, dMax: 1, mMin: 2, mMax: 2 }
  if (type === 'AIMetricInspect') panel = { ...panel, dMin: 1, dMax: 1, mMin: 1, mMax: 1 }
  // Filter 是 OpenUI 内置函数，组件需要独立的名称。
  const name = type === 'filter' ? 'DataFilter' : type[0].toUpperCase() + type.slice(1)
  const kind = renderer(panel, group)
  registry.set(name, { panel, kind, path: files.get(type.toLowerCase()) })
  register(name, ['title', 'columns', 'rows'], ['title', 'columns'])
  // 模型有时省略标题，直接返回组件名(列名, 数据行)。
  definitions[name].properties.title = { anyOf: [{ type: 'string' }, { type: 'array' }] }
  const hints = {
    zuzhijiagou: '编号、上级编号、名称、职位。首行为根节点，上级编号为 null，编号唯一',
    metricshow: '名称、值、总量',
    mapfiltercurrent: '名称、经纬度字符串（经度,纬度）、值',
    freemap: '名称、数值、横向相对坐标、纵向相对坐标，坐标在0到1之间',
    versionlist: '至少三列',
    statuStatistic: '名称、数量、组件',
    tline: '时间、各指标值',
    zhibiaoshuiweiqiutu: '名称、百分数、总分',
    AIMetricForecast: '时间、实际值、已有预测值，不生成预测',
    AIMetricInspect: '时间、实际值',
    percent: '0到1的小数',
    percentTiao: '0到1的小数'
  }
  let hint = hints[type] || ''
  if (kind === 'preview') hint = '仅预览'
  else if (kind === 'control') hint = '选项'
  else if (!hint && !panel.cMax && (panel.dMax || panel.mMax)) {
    hint = 'D' + panel.dMin + '~' + panel.dMax + ' M' + panel.mMin + '~' + panel.mMax
  }
  descriptions.push([name, panel.title, hint].join(' ').trim())
}))
const parser = createParser({ $defs: definitions }, 'Stack')
export const prompt = `根据用户数据和问题生成 OpenUI Lang，只输出赋值语句，不用代码围栏。沿用上文数据，缺少必要信息时用表单询问，不编造数据。
示例：
root = Stack([a,b,c])
a = Text("销售情况")
b = Bar("销售额",["城市","金额"],[["上海",12],["北京",15]])
c = Form("筛选",[["城市","select",["上海","北京"]],["起始日期","date"],["数量","number"],["说明","text"]])
数字图示例 Number("总额",["销售额"],[[27]])。过滤器示例 DataFilter("城市",["城市"],[["上海"],["北京"]])。
Stack 只放一层。Text、Form 如上。以下组件均用 Bar 的三个参数，列名和行数据必填。D 是维度列数，M 是数值指标列数，先维度后指标，-1 不限。Table 可用任意列。交叉表按行维度、列维度、指标排序。控件首列列出可选值，选中后作为下一轮消息，OpenUIChat 用于推荐追问。仅预览的组件不执行脚本或访问外部资源。表单支持 text、textarea、number、date、switch，select、radio、checkbox 需附字符串选项数组。优先用常规图表，按用户需求选择以下组件：
${descriptions.join('\n')}
同一看板的组件放在一个 Stack 中。连续排列指标卡，再连续排列图表，最后放明细表和总结。用组件标题说明图表，不在图表之间穿插 Text。界面会按可用宽度自动分栏。
每个列表中的组件都写成 组件名("标题", ["列名1","列名2"], [["甲",10],["乙",20]])，列名是一维字符串数组。始终用 root = Stack([...]) 包裹。例如：
root = Stack([a])
a = Pivottable("分月销售额",["城市","月份","销售额"],[["甲市","三月",10],["乙市","三月",20]])`

export function parse(content) {
  let source = content.replace(/^```[^\n]*|```\s*$/g, '').trim()
  const single = source.match(/^(?:\w+\s*=\s*)?(\w+)\s*\([^\n]*\)$/)
  if (single && registry.has(single[1])) {
    source = 'root = Stack([' + source.replace(/^\w+\s*=\s*/, '') + '])'
  } else if (!/\broot\s*=/.test(source)) return [{ text: content }]
  const root = parser.parse(source).root
  if (!root || root.typeName !== 'Stack' || !root.props.children.length) throw Error()
  return root.props.children.map(({ typeName, props, partial }) => {
    if (partial) throw Error()
    const { fields, text } = props
    let { title, columns, rows } = props
    if (typeName === 'Text' && typeof text === 'string') return { text }
    const entry = registry.get(typeName)
    if (entry && Array.isArray(title) && rows === undefined) {
      rows = columns
      columns = title
      title = entry.panel.title
    }
    if (typeof title !== 'string') throw Error()
    if (typeName === 'Form' && fields.length && fields.every(field => {
      const [label, kind, choices] = field
      if (!Array.isArray(field) || typeof label !== 'string') return false
      if (['text', 'textarea', 'number', 'date', 'switch'].includes(kind)) return true
      return ['select', 'radio', 'checkbox'].includes(kind) && Array.isArray(choices) &&
        choices.length && choices.every(v => typeof v === 'string')
    })) {
      const values = fields.map(([, kind]) => {
        if (kind === 'checkbox') return []
        if (kind === 'switch') return false
        return kind === 'number' ? undefined : ''
      })
      return { title, fields, values }
    }
    if (!entry || !Array.isArray(columns) || !columns.length) throw Error()
    if (rows && columns.length === 1 && Array.isArray(columns[0])) columns = columns[0]
    if (!rows && entry.kind === 'control') {
      rows = columns.map(value => [value])
      columns = [title]
    }
    if (!rows && typeName === 'Number' && columns.every(pair => Array.isArray(pair) && pair.length === 2)) {
      rows = [columns.map(pair => pair[1])]
      columns = columns.map(pair => pair[0])
    }
    if (!columns.every(c => typeof c === 'string') || !Array.isArray(rows) ||
      !rows.every(row => Array.isArray(row) && row.length === columns.length &&
        row.every(v => v == null || ['string', 'number', 'boolean'].includes(typeof v)))) throw Error()
    return { title, columns, rows, typeName }
  })
}

export function chartData({ columns, rows, typeName, title }) {
  const { panel, path } = registry.get(typeName)
  const converter = modules(path).default
  if (panel.type === 'freemap') {
    if (!rows.every(row => row.length === 4 && row.slice(2).every(v => Number.isFinite(v) && v >= 0 && v <= 1))) {
      throw Error('自定义地图需要相对坐标')
    }
    const points = rows.map(([name, value, x, y]) => ({ name, value, coordinate: [x, y], text: { show: true, content: String(name) } }))
    return { json: { type: panel.type, title }, config: { ...panel.defaultConfig(), option: { points, lines: [] } } }
  }
  const org = panel.type === 'zuzhijiagou'
  const keys = ['id', 'pid', 'name', 'position']
  if (org && (columns.length < 3 || columns.length > keys.length || new Set(rows.map(r => String(r[0]))).size !== rows.length)) throw Error()
  const pivot = ['pivottable', 'crosstable', 'freeReport'].includes(panel.type)
  const columnTable = panel.cMax && !pivot
  const raw = !panel.dMax && !panel.mMax && !columnTable
  const fields = columns.map((label, i) => ({
    fieldName: org ? keys[i] : raw || columnTable || panel.type === 'liushuistate' ? label : 'col' + i, aliasName: label,
    type: rows.some(row => typeof row[i] === 'string') ? 'string' : 'number'
  }))
  let count = Math.max(panel.dMin, panel.mMax < 0 ? 0 : columns.length - panel.mMax)
  const maxDimensions = panel.dMax < 0 ? columns.length : panel.dMax
  while (count < maxDimensions && columns.length - count > panel.mMin &&
    rows.some(row => typeof row[count] === 'string')) count++
  if (!rows.length || (!raw && !columnTable && (count > maxDimensions || columns.length - count < panel.mMin))) throw Error('字段数量不符')
  const d = raw || columnTable ? [] : fields.slice(0, count)
  const m = raw || columnTable ? [] : fields.slice(count)
  if (pivot) m.forEach(field => { field.polyModel = '总和' })
  const c = columnTable ? fields : []
  if (pivot && d.length > 1) c.push(d.pop())
  let data = rows.map(row => {
    const record = {}
    fields.forEach(({ fieldName }, i) => { record[fieldName] = row[i] })
    return record
  })
  const json = { type: panel.type, title, ds: { d, m, c, colors: [] }, attrs: [], colors: [], themeId: 'white', extra: { cf: [] } }
  if (['bcStatus', 'kvStatus', 'bubbleArray', 'bubbleMap', 'flyLineMap', 'regionalMap'].includes(panel.type)) {
    json.attrs = charts.convertAttr(charts.formatAttrs(panel.attrs()))
  }
  if (panel.type === 'tiaoxingma') {
    const value = String(rows[0][0])
    if (!/^[ -~]+$/.test(value)) throw Error('条形码需要可打印的 ASCII 字符')
    json.attrs.push({ key: 'content', value })
  }
  if (panel.type === 'bcStatus' || panel.type === 'bubbleArray') {
    const key = panel.type === 'bcStatus' ? 'percentField' : 'statusField'
    json.attrs.push({ key: 'nameField', value: fields[0].fieldName }, { key, value: fields[1].fieldName })
  }
  if (panel.type === 'mapfiltercurrent') {
    if (!rows.every(row => typeof row[1] === 'string' && row[1].split(',').length === 2)) throw Error('需要经纬度')
    json.attrs.push({ key: 'chinaurl', value: 'china.json' },
      { key: 'jwdField', value: fields[1].fieldName }, { key: 'valuesField', value: m[0].fieldName })
  }
  if (panel.type === 'AIMetricForecast') {
    const times = rows.map(row => row[0])
    data = [{ data: { insightImgVo: {
      times, forecastRsts: [], insightTpsMetrics: [], metricsDynamicVos: [],
      insightFcMetrics: rows.map(([acceptTime, value]) => ({ acceptTime, value })),
      forecastMetrics: rows.map(([acceptTime, , forecastValue]) => ({ acceptTime, forecastValue }))
    } } }]
  }
  if (panel.type === 'AIMetricInspect') {
    data = [{ data: {
      times: rows.map(row => row[0]), metrics: rows.map(([acceptTime, avgValue]) => ({ acceptTime, avgValue })),
      detections: [], faultInfoList: [], detectionAnomalies: [], markAll: { leakVo: [], mistakeVo: [] }
    } }]
  }
  if (panel.type === 'zhibiaoshuiweiqiutu') {
    if (!rows.every(row => Number.isFinite(row[1]))) throw Error('需要数字')
    data = [{ scores: rows.map(([name, value]) => ({ name, value, rate: value / 100 })), totalScore: rows[0][2] }]
  }
  if (panel.type === 'metricshow') {
    data = rows.map(([name, value, sum], i) => ({ id: String(i + 1), pid: '0', name, value, sum }))
  }
  if (panel.type === 'systemListStatus') {
    json.attrs = ['bignamefield', 'bigdatafield', 'namefield', 'datafield', 'subnamefield']
      .slice(0, columns.length).map((key, i) => ({ key, value: columns[i] }))
  }
  if (panel.type === 'tline') {
    const keys = ['bignamefield', 'bigdatafield', 'namefield', 'datafield', 'subnamefield', 'subvaluefield']
    json.attrs = keys.map(key => ({ key, value: key }))
    data = [{ bignamefield: title, bigdatafield: columns.slice(1).map((namefield, i) => ({
      namefield, datafield: rows.map(row => ({ subnamefield: row[0], subvaluefield: row[i + 1] }))
    })) }]
  }
  if (panel.type === 'qrCode') json.attrs.push({ key: 'str', value: String(rows[0][0]) })
  if (org) json.attrs.push({ key: 'rootid', value: String(data[0].id) }, { key: 'rootnum', value: '0' })
  if (panel.type === 'splitTable') {
    return { json, config: panel.defaultConfig(), data: {
      type: 'column', data: [columns, ...rows].map(row => ({
        type: 'row', data: row.map(value => ({ type: 'label', data: value }))
      }))
    } }
  }
  const result = converter.converter(json, data, { dimensions: d, measures: m, colors: [] })
  return { json, srcdata: data, dimensions: d, measures: m, themeId: 'white', ...result }
}

export function chartOption(item) {
  const { panel } = registry.get(item.typeName)
  const { option } = chartData(item).config
  // 设计器中的图表常使用深色底和固定边距，对话卡片为白底且宽度会随列数改变。
  const legendColor = '#44546a'
  for (const legend of [].concat(option.legend || [])) {
    legend.textStyle = { ...legend.textStyle, color: legendColor }
    if (['pie', 'rose'].includes(panel.type)) {
      Object.assign(legend, { type: 'scroll', orient: 'horizontal', left: 'center', top: 'auto', bottom: 0 })
    }
  }
  for (const axis of [].concat(option.xAxis || [], option.yAxis || [])) {
    axis.axisLabel = { ...axis.axisLabel, color: legendColor, hideOverlap: true }
  }
  if (['bar', 'line', 'heapbar', 'heapline', 'manyBar', 'manyLine', 'tiao', 'barLineCombine'].includes(panel.type)) {
    const grids = [].concat(option.grid || [])
    if (grids.length === 1) {
      Object.assign(grids[0], { containLabel: true, left: 8, right: 16, top: 46, bottom: option.dataZoom ? 42 : 12 })
    }
  }
  if (panel.type === 'force' || panel.type === 'relation') {
    // 同一节点可以同时是起点和终点，图引擎要求节点名称唯一。
    const graph = option.series
    graph.data = Array.from(new Map(graph.data.map(node => [node.name, node])).values())
  }
  return { ...option, tooltip: { ...option.tooltip, renderMode: 'richText', formatter: null } }
}
