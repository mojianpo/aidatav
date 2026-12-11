import i18n from '@/lang'

export default {
  type: 'devicelist',
  title: i18n.t('charts.devicelist.title'),
  desc: [i18n.t('charts.devicelist.c')],
  icon: 'bes-shebeizhuangtieliebiaotu',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 1,
  cMax: -1,
  colorMin: 0,
  colorMax: 0,
  componentType: 'devicelistChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'field',
      items: [
        {
          label: 'stateField',
          key: 'stateField',
          valuetype: 'text',
          value: 'state'
        }
      ]
    },
    {
      groupname: 'basic',
      items: [
        {
          label: 'fontSize',
          key: 'fontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 10,
          max: 100
        },
        {
          label: 'color',
          key: 'color',
          valuetype: 'color',
          value: '#333'
        },
        {
          label: 'borderColor',
          key: 'borderColor',
          valuetype: 'color',
          value: '#e3e3e3'
        },
        {
          label: 'backgroundColor',
          key: 'backgroundColor',
          valuetype: 'color',
          value: 'rgba(59,139,255,0.1)'
        },
        {
          label: 'lineheight',
          key: 'lineheight',
          valuetype: 'number',
          value: 30,
          step: 1,
          min: 20,
          max: 100
        },
        {
          label: 'singleRowShow',
          key: 'singleRowShow',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'keyset',
          key: 'keyset',
          valuetype: 'keyset',
          value: ''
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
      label: 'c',
      type: 'c'
    })

    return result
  },
  defaultConfig: () => {
    let result = {
      stateField: 'state',
      lineheight: 30,
      formatterNum: false,
      fontSize: 12,
      color: '#333',
      borderColor: '#e3d3d3',
      backgroundColor: 'rgba(59,139,255,0.1)',
      keyset: '',
      nodataAble: false,
      singleRowShow: false
    }

    return result
  }
}
