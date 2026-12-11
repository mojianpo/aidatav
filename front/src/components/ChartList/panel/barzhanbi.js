import i18n from '@/lang'

export default {
  type: 'barzhanbi',
  title: i18n.t('charts.barzhanbi.title'),
  desc: [i18n.t('charts.barzhanbi.d'), i18n.t('charts.barzhanbi.m')],
  icon: 'bes-zhuzhanbi',
  dMin: 1,
  dMax: 1,
  mMin: 2,
  mMax: 2,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'barzhanbiChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'field',
      items: [
        {
          label: 'unitfield',
          key: 'unitfield',
          valuetype: 'text',
          value: 'unit'
        }
      ]
    },
    {
      groupname: 'basic',
      items: [
        {
          label: 'usedname',
          key: 'usedname',
          valuetype: 'text',
          value: '已用'
        },
        {
          label: 'showvalue',
          key: 'showvalue',
          valuetype: 'boolean',
          value: true
        },
        {
          label: 'labelFontSize',
          key: 'labelFontSize',
          valuetype: 'number',
          value: 14,
          step: 1,
          min: 10,
          max: 100,
          disabled: false
        },
        {
          label: 'labelColor',
          key: 'labelColor',
          valuetype: 'color',
          value: '#ccc'
        },
        {
          label: 'valueFontSize',
          key: 'valueFontSize',
          valuetype: 'number',
          value: 14,
          step: 1,
          min: 10,
          max: 100,
          disabled: false
        },
        {
          label: 'fixedtop',
          key: 'fixedtop',
          valuetype: 'inputnumber',
          value: 0,
          step: 1,
          min: -1000,
          max: 1000,
          disabled: false
        },
        {
          label: 'valueColor',
          key: 'valueColor',
          valuetype: 'color',
          value: '#ccc',
          disabled: false
        },
        {
          label: 'bottomheight',
          key: 'bottomheight',
          valuetype: 'number',
          value: 90,
          step: 1,
          min: 20,
          max: 300
        },
        {
          label: 'barcolors',
          key: 'barcolors',
          valuetype: 'textarea',
          value: '[["#0D39A7", "#0E3AA9", "#3BBBFF", "#287BAD", "#067EFA", "#0F4F9E"],["#138596","#0F204F","#2A8EB8","#127795","#03F3FE","#397AFF"],["#603569","#312663","#8B2CCB","#2E3374","#AD64F9","#7194F5"]]'
        },
        {
          label: 'barwidth',
          key: 'barwidth',
          valuetype: 'number',
          value: 50,
          step: 1,
          min: 30,
          max: 200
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
      fixedtop: 0,
      showvalue: true,
      labelFontSize: 14,
      labelColor: '#ccc',
      valueFontSize: 14,
      valueColor: '#ccc',
      bottomheight: 90,
      barwidth: 50,
      formatterNum: false,
      drillable: false,
      drillfields: [],
      jumpable: false,
      jumpConfigs: [],
      linkageable: false,
      linkageConfigs: [],
      nodataAble: false,
      usedname: '已用',
      barcolors: '[["#0D39A7", "#0E3AA9", "#3BBBFF", "#287BAD", "#067EFA", "#0F4F9E"],["#138596","#0F204F","#2A8EB8","#127795","#03F3FE","#397AFF"],["#603569","#312663","#8B2CCB","#2E3374","#AD64F9","#7194F5"]]'
    }

    return result
  }
}
