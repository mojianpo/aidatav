import i18n from '@/lang'

export default {
  type: 'WgMultiMetricTrend',
  title: i18n.t('charts.WgMultiMetricTrend.title'),
  desc: [i18n.t('charts.WgMultiMetricTrend.d'), i18n.t('charts.WgMultiMetricTrend.m')],
  icon: 'bes-wgduozhibiaoqushi',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'WgMultiMetricTrend',
  needdata: true,
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        // tipsHtml
        {
          label: 'formatterStr',
          key: 'formatterStr',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'tipsTitle',
          key: 'tipsTitle',
          valuetype: 'text',
          value: '指标劣化提示'
        },
        {
          label: 'tipsHtml',
          key: 'tipsHtml',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'upIsGood',
          key: 'upIsGood',
          valuetype: 'boolean',
          value: false
        },
        // 转换数据
        {
          label: 'functionJs',
          key: 'functionJs',
          valuetype: 'textarea',
          value: `  // 示例数据
          return {
            // 单位列表           
            unitList:['Gbps','个'],
            // 维度信息
            infoList:[ {
              label: '总流量',
              unit: 'Gbps',
              num: 20000,
              yAxisIndex:0,
              percent: -20
            },
            {
              label: '额定带宽',
              unit: 'Gbps',
              num: 20000,
              yAxisIndex:0,
              percent: 0
            },
            {
              label: '互联网端口数量',
              unit: '个',
              yAxisIndex:1,
              num: 20000,
              percent: 20
            }],
            // 数据
            chartList:[
              [1, 2, 2, 3, 4, 4, 10],
              [1, 2, 2, 3, 4, 4, 9],
              [1, 2, 2, 3, 4, 4, 8]
            ]
          }`
        }
      ]
    },

    {
      groupname: 'interaction',
      items: [
        {
          label: 'emitKey',
          key: 'emitKey',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'interactionClickJs',
          key: 'interactionClickJs',
          valuetype: 'textarea',
          value: ''
        }
      ]
    }
  ],
  scales: () => {
    let result = []
    result.push({
      label: 'd',
      type: 'd'
    })
    result.push({
      label: 'm',
      type: 'm'
    })
    return result
  },
  defaultConfig: () => {
    let result = {
    }

    return result
  }
}
