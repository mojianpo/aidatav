import i18n from '@/lang'

export default {
  type: 'imageBar',
  title: i18n.t('charts.imageBar.title'),
  desc: [i18n.t('charts.imageBar.d'), i18n.t('charts.imageBar.m')],
  icon: 'bes-zhanbizhutu',
  dMin: 0,
  dMax: 1,
  mMin: 0,
  mMax: 1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'imageBarChart',
  colorFieldTypes: [],
  attrs: () => [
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
          label: 'labelColor',
          key: 'labelColor',
          valuetype: 'color',
          value: '#ccc'
        },
        {
          label: 'barWidth',
          key: 'barWidth',
          valuetype: 'number',
          value: 100,
          step: 1,
          min: 10,
          max: 300
        },

        {
          label: 'bottomHeight',
          key: 'bottomHeight',
          valuetype: 'number',
          value: 66,
          step: 1,
          min: 10,
          max: 300
        },
        {
          label: 'formatterNum',
          key: 'formatterNum',
          valuetype: 'numf',
          value: false,
          disabled: false
        },
        {
          label: 'formulabgset',
          key: 'formulabgset',
          valuetype: 'formulabgset',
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
        }, {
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
      formulabgset: '',
      labelColor: 'ccc',
      fontSize: 12,
      formatterNum: false,
      drillable: false,
      drillfields: [],
      jumpable: false,
      jumpConfigs: [],
      linkageable: false,
      linkageConfigs: [],
      barWidth: 100,
      bottomHeight: 66,
      nodataAble: false
    }

    return result
  }
}
