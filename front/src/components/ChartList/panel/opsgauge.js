import i18n from '@/lang'

export default {
  type: 'opsgauge',
  title: i18n.t('charts.opsgauge.title'),
  desc: [i18n.t('charts.opsgauge.d'), i18n.t('charts.opsgauge.m')],
  icon: 'bes-dongtaiyibiaopan',
  dMin: 0,
  dMax: 0,
  mMin: 1,
  mMax: 1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'commonChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'maxVal',
          key: 'maxVal',
          valuetype: 'text',
          value: '100'
        },
        {
          label: 'formatterNum',
          key: 'formatterNum',
          valuetype: 'numf',
          value: false,
          disabled: false
        },
        {
          label: 'nodataAble',
          key: 'nodataAble',
          valuetype: 'boolean',
          value: false
        }
      ]
    },
    {
      groupname: 'color',
      items: [
        {
          label: 'outerEdgeCol',
          key: 'outerEdgeCol',
          valuetype: 'color',
          value: '#3e8992'
        },
        {
          label: 'tickColMaj',
          key: 'tickColMaj',
          valuetype: 'color',
          value: '#FFFFFF'
        },
        {
          label: 'tickColMin',
          key: 'tickColMin',
          valuetype: 'color',
          value: '#315272'
        },
        {
          label: 'needleCol',
          key: 'needleCol',
          valuetype: 'color',
          value: '#fefefe'
        },
        {
          label: 'shadowCol',
          key: 'shadowCol',
          valuetype: 'color',
          value: '#00FFFF'
        },
        {
          label: 'fontColor',
          key: 'fontColor',
          valuetype: 'color',
          value: '#fefefe'
        }
      ]
    }, {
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
      label: 'm',
      type: 'm'
    })
    return result
  },
  defaultConfig: () => {
    let result = {
      maxVal: 100,
      formatterNum: false,
      innerCol: '#fff',
      outerEdgeCol: '#0099CC',
      tickColMaj: '#0099CC',
      tickColMin: '#000',
      needleCol: '#0099CC',
      pivotCol: '#999',
      nodataAble: false
    }

    return result
  }
}
