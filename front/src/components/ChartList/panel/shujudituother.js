import i18n from '@/lang'

export default {
  type: 'shujudituother',
  title: i18n.t('charts.shujudituother.title'),
  desc: [i18n.t('charts.shujudituother.d'), i18n.t('charts.shujudituother.m')],
  icon: 'bes-shujudituother',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'shujudituChartOther',
  needdata: true,
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'nodataAble',
          key: 'nodataAble',
          valuetype: 'boolean',
          value: false
        }
      ]
    },
    {
      groupname: 'interaction',
      items: [
        {
          label: 'jumpable',
          key: 'jumpable',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['jumpConfigs'], attr: { disabled: false } },
            { value: false, keys: ['jumpConfigs'], attr: { disabled: true, value: [] } }
          ]
        },
        {
          label: 'jumpConfigs',
          key: 'jumpConfigs',
          valuetype: 'table',
          value: [],
          disabled: true,
          multi: true
        },
        {
          label: 'linkageable',
          key: 'linkageable',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['linkageConfigs'], attr: { disabled: false } },
            { value: false, keys: ['linkageConfigs'], attr: { disabled: true, value: [] } }
          ]
        },
        {
          label: 'linkageConfigs',
          key: 'linkageConfigs',
          valuetype: 'linktable',
          value: [],
          disabled: false,
          multi: true
        },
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
      rootid: '1',
      id: 'id',
      pid: 'pid',
      name: 'name',
      icon: 'icon',
      position: 'position',
      boxWidth: 100,
      boxHeight: 150,
      iconWidth: 80,
      iconHeight: 95,
      namefontSize: 12,
      namefontColor: '#333',
      positionfontSize: 12,
      positionfontColor: '#333',
      lineColor: 'rgba(0, 79, 231, 0.4)',
      backgroundColor: 'rgb(42,175,255)',
      borderColor: 'rgb(42,175,255)',
      status: 'status',
      keyset: '',
      drillable: false,
      drillfields: [],
      nodataAble: false
    }

    return result
  }
}
