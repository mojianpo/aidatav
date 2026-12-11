import i18n from '@/lang'

export default {
  type: 'gauge',
  title: i18n.t('charts.gauge.title'),
  desc: [i18n.t('charts.gauge.d'), i18n.t('charts.gauge.m')],
  icon: 'bes-gauge',
  dMin: 0,
  dMax: 0,
  mMin: 1,
  mMax: 1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'echartsChart',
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
          label: 'fontcolor',
          key: 'fontcolor',
          valuetype: 'color',
          value: 'rgba(0,0,0,1)'
        },
        {
          label: 'gradientStartCol',
          key: 'gradientStartCol',
          valuetype: 'color',
          value: 'rgba(19,109,255,1)'
        },
        {
          label: 'gradientEndCol',
          key: 'gradientEndCol',
          valuetype: 'color',
          value: 'rgba(19,194,171,1)'
        },
        {
          label: 'loopbgCol',
          key: 'loopbgCol',
          valuetype: 'color',
          value: 'rgba(0,0,0,0.12)'
        },
        {
          label: 'needleCol',
          key: 'needleCol',
          valuetype: 'color',
          value: '#0099CC'
        },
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
      fontcolor: 'rgba(0,0,0,1)',
      gradientStartCol: 'rgba(19,109,255,1)',
      gradientEndCol: 'rgba(19,194,171,1)',
      loopbgCol: 'rgba(0,0,0,0.12)',
      needleCol: '#0099CC',
      nodataAble: false
    }

    return result
  }
}
