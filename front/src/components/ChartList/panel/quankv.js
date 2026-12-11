import i18n from '@/lang'

export default {
  type: 'quankv',
  title: i18n.t('charts.quankv.title'),
  desc: [i18n.t('charts.quankv.d'), i18n.t('charts.quankv.m')],
  icon: 'bes-quanzhibiao',
  dMin: 1,
  dMax: 1,
  mMin: 1,
  mMax: 1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'quankvChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'subtitle',
          key: 'subtitle',
          valuetype: 'text',
          value: ''
        },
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
          label: 'showTooltip',
          key: 'showTooltip',
          valuetype: 'boolean',
          value: false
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
          label: 'color',
          key: 'color',
          valuetype: 'color',
          value: '#fff',
          disabled: false
        },
        {
          label: 'valueColor',
          key: 'valueColor',
          valuetype: 'color',
          value: '#fff',
          disabled: false
        },
        {
          label: 'fillColor',
          key: 'fillColor',
          valuetype: 'color',
          value: '#040e4f',
          disabled: false
        },
        {
          label: 'animate',
          key: 'animate',
          valuetype: 'boolean',
          value: false,
          changed: [
          ]
        },
        {
          label: 'showCenterHuan',
          key: 'showCenterHuan',
          valuetype: 'boolean',
          value: false,
          disabled: false
        },
        {
          label: 'bgcolors',
          key: 'bgcolors',
          valuetype: 'text',
          value: '#256AFF;#FFAC58;#FF3D85;#42E1D4;#B05FFF;#4888FF;#64FEFF',
          disabled: false
        },
        {
          label: 'border',
          key: 'border',
          valuetype: 'number',
          value: 5,
          step: 1,
          min: 0,
          max: 30
        },
        {
          label: 'rowheight',
          key: 'rowheight',
          valuetype: 'number',
          value: 200,
          step: 1,
          min: 60,
          max: 300
        },
        {
          label: 'posArr',
          key: 'posArr',
          valuetype: 'textarea',
          value: '[{ "top": "20%", "left": "35%" }, { "top": "18%", "right": "20%" }, { "top": "35%", "left": "15%" }, { "top": "50%", "right": "10%" }, { "top": "65%", "left": "20%" }, { "top": "75%", "right": "15%" }]',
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
      color: '#fff',
      animate: false,
      formatterNum: false,
      rowheight: 200,
      bgcolors: '#256AFF;#FFAC58;#FF3D85;#42E1D4;#B05FFF;#4888FF;#64FEFF',
      border: 5,
      formulaset: '',
      showCenterHuan: false,
      subtitle: '',
      valueColor: '#fff',
      fillColor: '#040e4f',
      posArr: '[{ "top": "20%", "left": "35%" }, { "top": "18%", "right": "20%" }, { "top": "35%", "left": "15%" }, { "top": "50%", "right": "10%" }, { "top": "65%", "left": "20%" }, { "top": "75%", "right": "15%" }]',
      showTooltip: false,
      nodataAble: false
    }

    return result
  }
}
