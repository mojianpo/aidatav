import i18n from '@/lang'

export default {
  type: 'WgBarPercent',
  title: i18n.t('charts.WgBarPercent.title'),
  desc: [i18n.t('charts.WgBarPercent.d'), i18n.t('charts.WgBarPercent.m')],
  icon: 'bes-wgbarzhanbi',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'WgBarPercent',
  needdata: true,
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        // title: '',
        // formatterStr: '',
        // subtitle: '业务系统数量',
        // upIsGood: false,
        // titleField: '健康度小于80,健康度80-90,健康度大于90',
        // bgColor: '#F25750,#FFB436,#00CBAB'
        {
          label: 'formatterStr',
          key: 'formatterStr',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'subtitle',
          key: 'subtitle',
          valuetype: 'text',
          value: '业务系统数量'
        },
        {
          label: 'titleField',
          key: 'titleField',
          valuetype: 'text',
          value: '健康度小于80,健康度80-90,健康度大于90'
        },
        {
          label: 'bgColor',
          key: 'bgColor',
          valuetype: 'text',
          value: '#F25750,#FFB436,#00CBAB'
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
