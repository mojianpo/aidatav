import i18n from '@/lang'

export default {
  type: 'WgCountPie',
  title: i18n.t('charts.WgCountPie.title'),
  desc: [i18n.t('charts.WgCountPie.d'), i18n.t('charts.WgCountPie.m')],
  icon: 'bes-wgshuliangpie',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'WgCountPie',
  needdata: true,
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        // title: '网速慢的无线子网',
        {
          label: 'formatterStr',
          key: 'formatterStr',
          valuetype: 'text',
          value: ''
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
