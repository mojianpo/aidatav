import i18n from '@/lang'

export default {
  type: 'yunedgekv',
  title: i18n.t('charts.yunedgekv.title'),
  desc: [i18n.t('charts.yunedgekv.d'), i18n.t('charts.yunedgekv.m')],
  icon: 'bes-zuanzhibiao',
  dMin: 1,
  dMax: 1,
  mMin: 1,
  mMax: 1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'yunedgekvChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'field',
      items: [{
        label: 'tooltip',
        key: 'tooltip',
        valuetype: 'text',
        value: ''
      }]
    },
    {
      groupname: 'basic',
      items: [
        {
          label: 'autoMove',
          key: 'autoMove',
          valuetype: 'boolean',
          value: true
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
          label: 'vfontSize',
          key: 'vfontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 10,
          max: 50
        },

        {
          label: 'color',
          key: 'color',
          valuetype: 'color',
          value: '#079bd6',
          disabled: false
        },
        {
          label: 'tooltipColor',
          key: 'tooltipColor',
          valuetype: 'color',
          value: '#fff',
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
          label: 'icon',
          key: 'icon',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'rowheight',
          key: 'rowheight',
          valuetype: 'number',
          value: 100,
          step: 1,
          min: 60,
          max: 200
        },
        {
          label: 'yunedgebottom',
          key: 'yunedgebottom',
          valuetype: 'number',
          value: 1,
          step: 1,
          min: 1,
          max: 100
        },
        {
          label: 'lunboInterval',
          key: 'lunboInterval',
          valuetype: 'number',
          value: 10,
          step: 1,
          min: 5,
          max: 60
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
      tooltipColor: '#fff',
      color: '#079bd6',
      animate: false,
      formatterNum: false,
      rowheight: 100,
      cardSet: '',
      yunedgebottom: 0,
      vfontSize: 12,
      autoMove: true,
      tooltip: '',
      nodataAble: false
    }

    return result
  }
}
