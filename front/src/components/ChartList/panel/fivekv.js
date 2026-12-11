import i18n from '@/lang'
export default {
  type: 'fivekv',
  title: i18n.t('charts.fivekv.title'),
  desc: [i18n.t('charts.fivekv.d'), i18n.t('charts.fivekv.m')],
  icon: 'bes-fenbu',
  dMin: 1,
  dMax: 1,
  mMin: 1,
  mMax: 1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'fivekvChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'fontSize',
          key: 'fontSize',
          valuetype: 'number',
          min: 10,
          max: 50,
          value: 14
        },
        {
          label: 'rateUnit',
          key: 'rateUnit',
          valuetype: 'text',
          value: '%'
        },
        {
          label: 'fivefcolor',
          key: 'fivefcolor',
          valuetype: 'color',
          value: '#87CFFA '
        },
        {
          label: 'fivevcolor',
          key: 'fivevcolor',
          valuetype: 'color',
          value: '#fff'
        },
        {
          label: 'colorJs',
          key: 'colorJs',
          valuetype: 'textarea',
          value: 'return "#74F4F8"'
        },
        {
          label: 'nodataAble',
          key: 'nodataAble',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'lrtitle',
          key: 'lrtitle',
          valuetype: 'text',
          value: ''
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
      fontSize: 14,
      fivefcolor: '#87CFFA ',
      fivevcolor: '#fff',
      rateUnit: '%',
      colorJs: 'return "#74F4F8"',
      nodataAble: false,
      lrtitle: ''
    }

    return result
  }
}
