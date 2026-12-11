import i18n from '@/lang'

export default {
  type: 'WgCountInfo',
  title: i18n.t('charts.WgCountInfo.title'),
  desc: [i18n.t('charts.WgCountInfo.d'), i18n.t('charts.WgCountInfo.m')],
  icon: 'bes-wgdata',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'WgCountInfo',
  needdata: true,
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        // title: '网速慢的无线子网',
        // subTitle: '反映整体无线上网速率',
        // numTitle: '平均值',
        // unit: '个',
        // num: 20000,
        // tipsTitle: '指标劣化提示',
        // percent: -20,
        // upIsGood: true,
        // tipsHtml
        // preTitle: '预期标题',
        // realTitle: '实时标题'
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
          label: 'preTitle',
          key: 'preTitle',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'realTitle',
          key: 'realTitle',
          valuetype: 'text',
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
