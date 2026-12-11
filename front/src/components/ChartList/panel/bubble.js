import i18n from '@/lang'

export default {
  type: 'bubble',
  title: i18n.t('charts.bubble.title'),
  desc: [i18n.t('charts.bubble.d'), i18n.t('charts.bubble.m')],
  icon: 'bes-qipaotu',
  dMin: 1,
  dMax: 1,
  mMin: 1,
  mMax: 1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 1,
  componentType: 'commonChart',
  colorFieldTypes: ['number'],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'bottomPadding',
          key: 'bottomPadding',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: 0,
          max: 300
        },
        {
          label: 'fillEnable',
          key: 'fillEnable',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['labelColor'], attr: { disabled: false } },
            { value: false, keys: ['labelColor'], attr: { disabled: true } }
          ]
        },
        {
          label: 'labelColor',
          key: 'labelColor',
          valuetype: 'color',
          value: '#fff',
          disabled: true
        },
        {
          label: 'formatterNum',
          key: 'formatterNum',
          valuetype: 'numf',
          value: false,
          disabled: false
        },
        {
          label: 'colorJs',
          key: 'colorJs',
          valuetype: 'textarea',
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
          label: 'drillable',
          key: 'drillable',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['drillfields'], attr: { disabled: false } },
            { value: false, keys: ['drillfields'], attr: { disabled: true, value: [] } }
          ]
        },
        {
          label: 'drillfields',
          key: 'drillfields',
          valuetype: 'dselect',
          value: [],
          disabled: true,
          multi: true
        },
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
      formatterNum: false,
      labelColor: '#fff',
      drillable: false,
      drillfields: [],
      jumpable: false,
      jumpConfigs: [],
      linkageable: false,
      linkageConfigs: [],
      colorJs: '',
      nodataAble: false,
      bottomPadding: 0
    }

    return result
  }
}
