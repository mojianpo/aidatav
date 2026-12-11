import i18n from '@/lang'

export default {
  type: 'WgMetricTrend',
  title: i18n.t('charts.WgMetricTrend.title'),
  desc: [i18n.t('charts.WgMetricTrend.d'), i18n.t('charts.WgMetricTrend.m')],
  icon: 'bes-wgdanzhibiaoqushi',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'WgMetricTrend',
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
          label: 'subsubtitle',
          key: 'subsubtitle',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'unit',
          key: 'unit',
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
          label: 'showicon',
          key: 'upDownSvg',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'picture',
          key: 'avgSvg',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'zuoyou',
          key: 'isLR',
          valuetype: 'boolean',
          value: true
        },
        {
          label: 'color',
          key: 'chartColor',
          valuetype: 'text',
          value: '#3B8BFF'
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
          value: ''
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
