// 纯前端取数：数据全部来自组件配置里的 srcdata（行数组），
// 过滤（组件过滤 / 全局过滤组件 / 联动）在本地执行，分组聚合由图表转换器完成。
import { generateDM } from '@/utils/index'
import { formatDate } from '@/utils/commonDate'
import { getDashboard } from '@/data/store'

function parseRows(srcdata) {
  if (Array.isArray(srcdata)) {
    return srcdata
  }
  if (typeof srcdata === 'string' && srcdata.trim()) {
    try {
      let arr = JSON.parse(srcdata)
      return Array.isArray(arr) ? arr : []
    } catch (e) {
      return []
    }
  }
  return []
}

function toNum(v) {
  if (typeof v === 'number') {
    return v
  }
  if (typeof v === 'string' && v.trim() !== '' && !isNaN(parseFloat(v))) {
    return parseFloat(v)
  }
  return null
}

// 操作符比较：两边都是数字比数值，否则按字符串
function compare(a, b) {
  let na = toNum(a)
  let nb = toNum(b)
  if (na !== null && nb !== null) {
    return na === nb ? 0 : na < nb ? -1 : 1
  }
  let sa = String(a === null || a === undefined ? '' : a)
  let sb = String(b === null || b === undefined ? '' : b)
  return sa === sb ? 0 : sa < sb ? -1 : 1
}

function matchCondition(v, condition, target) {
  let c = compare(v, target)
  if (condition === '等于' || condition === '') {
    return c === 0
  } else if (condition === '不等于') {
    return c !== 0
  } else if (condition === '大于') {
    return c > 0
  } else if (condition === '大于等于') {
    return c >= 0
  } else if (condition === '小于') {
    return c < 0
  } else if (condition === '小于等于') {
    return c <= 0
  }
  return c === 0
}

function isEmptyVal(v) {
  return v === null || v === undefined || v === '' || v === 'null'
}

// 应用单个过滤 bean
function matchBean(row, bean) {
  if (!bean || !bean.fieldName) {
    return true
  }
  let v = row[bean.fieldName]
  if (bean.nullFilter !== undefined && bean.nullFilter !== null) {
    return bean.nullFilter ? isEmptyVal(v) : !isEmptyVal(v)
  }
  if (bean.commonFilter) {
    let values = bean.commonFilter.values || []
    return values.some((e) => compare(v, e) === 0)
  }
  if (bean.rangeFilter) {
    let min = bean.rangeFilter.min
    let max = bean.rangeFilter.max
    if (min !== undefined && min !== null && min !== '' && compare(v, min) < 0) {
      return false
    }
    if (max !== undefined && max !== null && max !== '' && compare(v, max) > 0) {
      return false
    }
    return true
  }
  if (bean.dateFilter) {
    let values = bean.dateFilter.values || []
    let fv = formatDate(v, bean.dateFilter.dateFormat || '')
    return values.some((e) => String(fv) === String(e))
  }
  if (bean.conditionFilter && bean.conditionFilter.length) {
    return bean.conditionFilter.every((c) =>
      matchCondition(v, c.condition, c.value)
    )
  }
  return true
}

function applyBeans(rows, beans) {
  if (!beans || !beans.length) {
    return rows
  }
  return rows.filter((row) => beans.every((b) => matchBean(row, b)))
}

// 联动过滤：按联动配置的字段与取值等值（或按操作符）匹配
function applyLinkage(rows, linkage) {
  if (!linkage || linkage.ignore || !linkage.fieldName) {
    return rows
  }
  return rows.filter((row) =>
    matchCondition(row[linkage.fieldName], linkage.linkOpt || '', linkage.fieldValue)
  )
}

function dmOf(rows) {
  let dm = generateDM(rows)
  return {
    dimensions: (dm.dimensions || []).map((d) =>
      Object.assign({ aliasName: d.fieldName }, d)
    ),
    measures: (dm.measures || []).map((m) =>
      Object.assign({ aliasName: m.fieldName, polyModel: '总和' }, m)
    ),
  }
}

const OPERATORS = [
  { name: '等于', value: '等于' },
  { name: '不等于', value: '不等于' },
  { name: '大于', value: '大于' },
  { name: '大于等于', value: '大于等于' },
  { name: '小于', value: '小于' },
  { name: '小于等于', value: '小于等于' },
]

const LINK_OPERATORS = [{ name: '等于', value: '' }].concat(OPERATORS)

const POLY_FNS = [
  '计数',
  '第一个',
  '最后一个',
  '总和',
  '平均值',
  '最大值',
  '最小值',
  '极差',
  '下四分位',
  '上四分位',
  '唯一计数',
  '中位数',
  '标准差',
  '总方差',
  '方差',
].map((name) => ({ name: name, value: name }))

const DATE_FORMATS = [
  'Y',
  'QUARTER',
  'MONTH',
  'WEEK',
  'DAY',
  'HOUR',
  'MINUTE',
  'HOURMINUTE',
  'HOURMINUTESECOND',
  'YQ',
  'YM',
  'YW',
  'YMD',
  'YMD0',
  'YMD1',
  'YMDHMS',
  'YMDHMS0',
  'YMDHMS1',
  'YMDHMS2',
  'MD',
  'YMDHM',
  'YMDHM0',
  'YMDHM1',
  'MDHM',
  'DHM',
].map((code) => ({ name: formatDate(Date.now(), code) || code, value: code }))

export default {
  // 取数主接口：过滤后的明细行 + 维度度量推导
  _getFilter2(param) {
    param = param || {}
    let rows = parseRows(param.srcdata)
    rows = applyBeans(rows, (param.filters || []).concat(param.gfs || []))
    rows = applyLinkage(rows, param.linkage)
    let dm = dmOf(rows)
    return Promise.resolve({
      compId: param.compId || '',
      items: rows,
      dimensions: dm.dimensions,
      measures: dm.measures,
      extra: { time: Date.now() },
    })
  },

  // 拓扑族取数：数据来自服务端数据集，纯前端无数据源，返回空结果
  _getFilter() {
    return Promise.resolve({
      data: { items: [], dimensions: [], measures: [], extra: { time: 0 } },
    })
  },

  // 过滤组件取值列表（普通字段）
  _getCommonfilter(param) {
    param = param || {}
    let rows = applyBeans(parseRows(param.srcdata), param.filters || [])
    let values = []
    rows.forEach((row) => {
      let v = row[param.fieldName]
      if (!isEmptyVal(v) && !values.some((e) => compare(e, v) === 0)) {
        values.push(v)
      }
    })
    return Promise.resolve({ data: { items: values } })
  },

  // 过滤组件取值列表（日期字段，按格式码格式化后取值）
  _getDatefilter(param) {
    param = param || {}
    let rows = applyBeans(parseRows(param.srcdata), param.filters || [])
    let values = []
    rows.forEach((row) => {
      let v = formatDate(row[param.fieldName], param.dateFormat || '')
      if (!isEmptyVal(v) && !values.some((e) => String(e) === String(v))) {
        values.push(v)
      }
    })
    return Promise.resolve({ data: { items: values } })
  },

  // 数据预览
  _getDSDATA(param) {
    param = param || {}
    let rows = parseRows(param.srcdata)
    rows = applyBeans(rows, param.gfs || [])
    return Promise.resolve({
      data: { items: rows, extra: { time: Date.now() } },
    })
  },

  // 按数据推导维度度量
  _getDM(dsid, data) {
    let dm = dmOf(parseRows(data))
    return Promise.resolve({ data: dm })
  },

  _getNAME(dsid) {
    return Promise.resolve({ data: { id: dsid, name: dsid } })
  },

  // 数据集列表：纯前端数据写在组件里，无独立数据集
  _getDsList() {
    return Promise.resolve({ data: { items: [] } })
  },

  _getScalesFn() {
    return Promise.resolve({ data: { items: POLY_FNS } })
  },

  _getDateFormatTypes() {
    return Promise.resolve({ data: { items: DATE_FORMATS } })
  },

  _getDateTypes() {
    return Promise.resolve({ data: { items: DATE_FORMATS } })
  },

  _getNumberOperators() {
    return Promise.resolve({ data: { items: OPERATORS } })
  },

  _getOperators() {
    return Promise.resolve({ data: { items: OPERATORS } })
  },

  _getLinkOperators() {
    return Promise.resolve({ data: { items: LINK_OPERATORS } })
  },

  // 看板运行数据：从本地存储读大屏
  _getDbviewData(param) {
    param = param || {}
    let dash = getDashboard(param.id)
    if (!dash) {
      return Promise.resolve({ data: null })
    }
    return Promise.resolve({
      data: {
        item: {
          title: dash.title,
          themeId: dash.themeId,
          jsfragment: dash.jsfragment,
          content: dash.content,
        },
        compType: 0,
        data: { content: dash.content },
        water: dash.waterconfig || '',
      },
    })
  },

  // 页面模板渲染：本地无模板引擎，原样返回内容由前端填充
  _ftl(param) {
    param = param || {}
    return Promise.resolve({ data: { data: param.content || '' } })
  },

  // 流程图模板变量替换
  _dataConvert(param) {
    param = param || {}
    let s = String(param.content || '')
    let obj = param.obj || {}
    Object.keys(obj).forEach((k) => {
      s = s.split('${' + k + '}').join(obj[k])
    })
    try {
      return Promise.resolve({ status: 200, data: JSON.parse(s) })
    } catch (e) {
      return Promise.resolve({ status: 200, data: s })
    }
  },

  // 第三方接口数据查询（控件自带 url，浏览器直连）
  _restApiSimpleQuery(json) {
    json = json || {}
    let init = {
      method: (json.method || 'post').toUpperCase(),
      headers: json.headers || {},
    }
    if (init.method !== 'GET' && init.method !== 'HEAD') {
      init.body = json.body || ''
    }
    return window
      .fetch(json.url, init)
      .then((res) => res.json())
      .then((data) => ({ data: data }))
  },

  // 资源库（服务端资源）：纯前端无资源库，恒空
  _types() {
    return Promise.resolve({ data: { items: [] } })
  },
  _getResGroupList() {
    return Promise.resolve({ data: { items: [] } })
  },
  _getResList() {
    return Promise.resolve({ data: { page: { lst: [] } } })
  },
  _exportList() {
    return Promise.resolve({ data: {} })
  },

  // 上传/导出地址：纯前端用文件对话框，无服务端地址
  _uploadurl() {
    return ''
  },
  _exportDashboardUrl() {
    return ''
  },

  // axios CancelToken 兼容桩（旧代码会挂 source/token）
  source: null,
}
