// 内置示例大屏：首次打开时灌入本地存储，让纯前端开箱有图可看。
// 组件配置里的 srcdata 是各图共用的一份销售明细，图表编辑器里可直接改。

const salesRows = [
  { 月份: '1月', 地区: '华东', 销售额: 3020, 订单数: 240 },
  { 月份: '1月', 地区: '华北', 销售额: 2180, 订单数: 175 },
  { 月份: '1月', 地区: '华南', 销售额: 2560, 订单数: 205 },
  { 月份: '2月', 地区: '华东', 销售额: 3260, 订单数: 258 },
  { 月份: '2月', 地区: '华北', 销售额: 2340, 订单数: 186 },
  { 月份: '2月', 地区: '华南', 销售额: 2710, 订单数: 216 },
  { 月份: '3月', 地区: '华东', 销售额: 3580, 订单数: 281 },
  { 月份: '3月', 地区: '华北', 销售额: 2520, 订单数: 198 },
  { 月份: '3月', 地区: '华南', 销售额: 2950, 订单数: 232 },
  { 月份: '4月', 地区: '华东', 销售额: 3890, 订单数: 306 },
  { 月份: '4月', 地区: '华北', 销售额: 2760, 订单数: 214 },
  { 月份: '4月', 地区: '华南', 销售额: 3180, 订单数: 249 },
]

function ds(dFields, mFields) {
  return {
    dataid: '',
    srcdata: salesRows,
    d: dFields,
    m: mFields,
    c: [],
    filters: [],
    dd: [],
    addFields: [],
  }
}

export default [
  {
    dashboard: {
      title: '示例大屏',
      themeId: 'white',
    },
    sheets: [
      {
        gridPos: { x: 0, y: 0, w: 8, h: 7 },
        content: {
          id: 'demo-bar',
          type: 'bar',
          themeId: 'white',
          titleName: 'titleBoxNone',
          borderName: 'borderBoxNone',
          ds: ds(
            [{ fieldName: '月份', type: 'string', sortTime: 0, sort: 0 }],
            [{ fieldName: '销售额', type: 'number', sortTime: 0, sort: 0, polyModel: '总和' }]
          ),
          attrs: [],
        },
      },
      {
        gridPos: { x: 8, y: 0, w: 8, h: 7 },
        content: {
          id: 'demo-line',
          type: 'line',
          themeId: 'white',
          titleName: 'titleBoxNone',
          borderName: 'borderBoxNone',
          ds: ds(
            [{ fieldName: '月份', type: 'string', sortTime: 0, sort: 0 }],
            [{ fieldName: '订单数', type: 'number', sortTime: 0, sort: 0, polyModel: '总和' }]
          ),
          attrs: [],
        },
      },
      {
        gridPos: { x: 0, y: 7, w: 8, h: 7 },
        content: {
          id: 'demo-pie',
          type: 'pie',
          themeId: 'white',
          titleName: 'titleBoxNone',
          borderName: 'borderBoxNone',
          ds: ds(
            [{ fieldName: '地区', type: 'string', sortTime: 0, sort: 0 }],
            [{ fieldName: '销售额', type: 'number', sortTime: 0, sort: 0, polyModel: '总和' }]
          ),
          attrs: [],
        },
      },
      {
        gridPos: { x: 8, y: 7, w: 8, h: 7 },
        content: {
          id: 'demo-table',
          type: 'table',
          themeId: 'white',
          titleName: 'titleBoxNone',
          borderName: 'borderBoxNone',
          ds: ds(
            [
              { fieldName: '月份', type: 'string', sortTime: 0, sort: 0 },
              { fieldName: '地区', type: 'string', sortTime: 0, sort: 0 },
            ],
            [
              { fieldName: '销售额', type: 'number', sortTime: 0, sort: 0, polyModel: '总和' },
              { fieldName: '订单数', type: 'number', sortTime: 0, sort: 0, polyModel: '总和' },
            ]
          ),
          attrs: [],
        },
      },
    ],
  },
]
