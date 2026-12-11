import i18n from '@/lang'

export default {
  type: 'shuiweitu',
  title: i18n.t('charts.shuiweitu.title'),
  desc: [i18n.t('charts.shuiweitu.d'), i18n.t('charts.shuiweitu.m')],
  icon: 'bes-liquid',
  dMin: 1,
  dMax: 1,
  mMin: 1,
  mMax: -1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'shuiweituChart',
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
          label: 'color',
          key: 'color',
          valuetype: 'color',
          value: 'rgba(86, 185, 248, 1)'
        },
        {
          label: 'bgColor',
          key: 'bgColor',
          valuetype: 'color',
          value: 'rgba(51, 66, 127, 0.7)'
        },
        // {
        //   label: 'borderColor',
        //   key: 'borderColor',
        //   valuetype: 'color',
        //   value: '#4B6EEF'
        // },
        {
          label: 'columncount',
          key: 'columncount',
          valuetype: 'number',
          value: 3,
          step: 1,
          min: 1,
          max: 12
        },
        {
          label: 'textshow',
          key: 'textshow',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'sumvalue',
          key: 'sumvalue',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'displayPercent',
          key: 'displayPercent',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['formatterNum'], attr: { disabled: true } },
            { value: false, keys: ['formatterNum'], attr: { disabled: false } }
          ]
        },
        {
          label: 'formatterNum',
          key: 'formatterNum',
          valuetype: 'numf',
          value: false,
          disabled: false
        },
        {
          label: 'customOption',
          key: 'customOption',
          valuetype: 'textarea',
          value: 'return {}'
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
      color: 'rgba(86, 185, 248, 1)',
      bgColor: 'rgba(51, 66, 127, 0.7)',
      // borderColor: '#4B6EEF',
      columncount: 3,
      displayPercent: false,
      fontSize: 12,
      textshow: false,
      customOption: 'return {}',
      nodataAble: false
    }

    return result
  }
}
