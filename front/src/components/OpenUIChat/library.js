import { createParser } from '@openuidev/lang-core'
import charts from '@/components/ChartList/charts'

const modules = require.context('@/views/editchart/chart', false, /^\.\/(bar|heapbar|manyBar|fenqubar|barLineCombine|histogram|tiao|duibitiao|tiaoxingduijitu|waterfall|line|manyLine|heapline|fenquline|kLine|treemap|pie|sunburst|rose|huanduibi|percentHuan|duohuan|gauge|baifenbiyibiaopan|scatter|funnel|bullet|radar|heatchart|sankey|force|relation|zuzhijiagou)\.js$/)
const registry = new Map()
const definitions = {}
function register(name, fields) {
  const properties = {}
  for (const key of fields) properties[key] = { type: ['title', 'text'].includes(key) ? 'string' : 'array' }
  definitions[name] = { type: 'object', properties, required: fields }
}
register('Stack', ['children'])
register('Text', ['text'])
register('Form', ['title', 'fields'])
register('Table', ['title', 'columns', 'rows'])
const descriptions = []
modules.keys().forEach(path => {
  const type = path.slice(2, -3)
  let panel = charts.paneByType(type)
  if (!panel || panel.componentType !== 'echartsChart') return
  // 散点图转换器按固定顺序读取横、纵两个指标。
  if (type === 'scatter') panel = { ...panel, mMin: 2, mMax: 2 }
  const name = type[0].toUpperCase() + type.slice(1)
  registry.set(name, { panel, converter: modules(path).default })
  register(name, ['title', 'columns', 'rows'])
  descriptions.push(type === 'zuzhijiagou'
    ? name + ' 组织架构图，列依次为编号、上级编号、名称、职位。首行为根节点，上级编号为 null，编号唯一。'
    : name + ' ' + panel.title + ' 维度' + panel.dMin + '-' + panel.dMax + ' 指标' + panel.mMin + '-' + panel.mMax)
})
const parser = createParser({ $defs: definitions }, 'Stack')
export const prompt = `根据用户数据和问题生成 OpenUI Lang，只输出赋值语句，不用代码围栏。沿用上文数据，缺少必要信息时用表单询问，不编造数据。
示例：
root = Stack([a,b,c])
a = Text("销售情况")
b = Bar("销售额",["城市","金额"],[["上海",12],["北京",15]])
c = Form("筛选",[["城市","select",["上海","北京"]],["起始日期","date"],["数量","number"],["说明","text"]])
Stack 只放一层，可自由组合 Text、Form、Table 和图表。表格 Table 与所有图表的参数和 Bar 一致，先维度后数值指标，-1 表示不限。表单支持 text、textarea、number、date、switch，select、radio、checkbox 需附字符串选项数组。可用图表：
${descriptions.join('\n')}`

export function parse(content) {
  if (!/\broot\s*=/.test(content)) return [{ text: content }]
  const root = parser.parse(content.replace(/^```[^\n]*|```\s*$/g, '')).root
  if (!root || root.typeName !== 'Stack' || !root.props.children.length) throw Error()
  return root.props.children.map(({ typeName, props, partial }) => {
    if (partial) throw Error()
    const { title, fields, columns, rows, text } = props
    if (typeName === 'Text' && typeof text === 'string') return { text }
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
    if (!columns.length || !columns.every(c => typeof c === 'string') ||
      !rows.every(row => Array.isArray(row) && row.length === columns.length &&
        row.every(v => v == null || ['string', 'number', 'boolean'].includes(typeof v)))) throw Error()
    if (typeName !== 'Table' && !registry.has(typeName)) throw Error()
    return { title, columns, rows, typeName }
  })
}

export function chartOption({ columns, rows, typeName }) {
  const { panel, converter } = registry.get(typeName)
  const org = panel.type === 'zuzhijiagou'
  const keys = ['id', 'pid', 'name', 'position']
  if (org && (columns.length < 3 || columns.length > keys.length || new Set(rows.map(r => String(r[0]))).size !== rows.length)) throw Error()
  const fields = columns.map((label, i) => ({ fieldName: org ? keys[i] : 'col' + i, aliasName: label }))
  let count = Math.max(panel.dMin, panel.mMax < 0 ? 0 : columns.length - panel.mMax)
  const maxDimensions = panel.dMax < 0 ? columns.length : panel.dMax
  while (count < maxDimensions && columns.length - count > panel.mMin &&
    rows.some(row => typeof row[count] === 'string')) count++
  if (!rows.length || (!org && (count > maxDimensions || columns.length - count < panel.mMin))) throw Error()
  const d = org ? [] : fields.slice(0, count)
  const m = org ? [] : fields.slice(count)
  const data = rows.map(row => {
    const record = {}
    fields.forEach(({ fieldName }, i) => { record[fieldName] = row[i] })
    return record
  })
  const json = { type: panel.type, ds: { d, m, c: [] }, attrs: [], colors: [], themeId: 'white' }
  if (org) json.attrs.push({ key: 'rootid', value: String(data[0].id) }, { key: 'rootnum', value: '0' })
  const { option } = converter.converter(json, data, { dimensions: d, measures: m, colors: [] }).config
  if (panel.type === 'force' || panel.type === 'relation') {
    // 同一节点可以同时是起点和终点，图引擎要求节点名称唯一。
    const graph = option.series
    graph.data = Array.from(new Map(graph.data.map(node => [node.name, node])).values())
  }
  return { ...option, tooltip: { ...option.tooltip, renderMode: 'richText', formatter: null } }
}
