import i18n from '@/lang'

export default {
  type: 'huankv',
  title: i18n.t('charts.huankv.title'),
  desc: [i18n.t('charts.huankv.d'), i18n.t('charts.huankv.m')],
  icon: 'bes-shanxingzhibiao',
  dMin: 1,
  dMax: 1,
  mMin: 1,
  mMax: 1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'huankvChart',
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
          max: 50
        },
        {
          label: 'valuefontSize',
          key: 'valuefontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 10,
          max: 100
        },

        {
          label: 'showTooltip',
          key: 'showTooltip',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'color',
          key: 'color',
          valuetype: 'color',
          value: '#2e7474',
          disabled: false
        },
        {
          label: 'valuecolor',
          key: 'valuecolor',
          valuetype: 'color',
          value: '#2e7474',
          disabled: false
        },
        {
          label: 'bgcolors',
          key: 'bgcolors',
          valuetype: 'text',
          value: '#D11D1D;#F13672;#FF7534;#FFE184',
          disabled: false
        },
        {
          label: 'posArr',
          key: 'posArr',
          valuetype: 'textarea',
          value: '[  { "top": "5%", "left": "-20%" },  { "top": "15%", "left": "50%" },  { "top": "45%", "left": "55%" },  { "top": "75%", "left": "40%" }]',
          disabled: false
        },
        {
          label: 'firstrowheight',
          key: 'firstrowheight',
          valuetype: 'number',
          value: 300,
          step: 1,
          min: 60,
          max: 600
        },
        {
          label: 'otherrowheight',
          key: 'otherrowheight',
          valuetype: 'number',
          value: 200,
          step: 1,
          min: 60,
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
          label: 'formulaset',
          key: 'formulaset',
          valuetype: 'formulaset',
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
      fontSize: 12,
      valuefontSize: 12,
      color: '#2e7474',
      valuecolor: '#2e7474',
      formatterNum: false,
      firstrowheight: 300,
      otherrowheight: 200,
      bgcolors: '#D11D1D;#F13672;#FF7534;#FFE184',
      posArr: '[  { "top": "5%", "left": "-20%" },  { "top": "15%", "left": "50%" },  { "top": "45%", "left": "55%" },  { "top": "75%", "left": "40%" }]',
      formulaset: '',
      showTooltip: false,
      nodataAble: false
    }

    return result
  }
}
