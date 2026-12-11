import i18n from '@/lang'

export default {
  type: 'yiqingxinxi',
  title: i18n.t('charts.yiqingxinxi.title'),
  desc: [i18n.t('charts.yiqingxinxi.d'), i18n.t('charts.yiqingxinxi.m')],
  icon: 'bes-yiqingzhibiaotu',
  dMin: 1,
  dMax: 1,
  mMin: 0,
  mMax: 2,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'yiqingxinxiChart',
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
          value: '#666'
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
          label: 'valueColor',
          key: 'valueColor',
          valuetype: 'color',
          value: '#666'
        },
        {
          label: 'addvaluefontSize',
          key: 'addvaluefontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 10,
          max: 100
        },
        {
          label: 'addvalueColor',
          key: 'addvalueColor',
          valuetype: 'color',
          value: '#666'
        },
        {
          label: 'alonevaluecolor',
          key: 'alonevaluecolor',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'aloneaddvaluecolor',
          key: 'aloneaddvaluecolor',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'rowheight',
          key: 'rowheight',
          valuetype: 'number',
          value: 90,
          step: 1,
          min: 20,
          max: 300
        },
        {
          label: 'columncount',
          key: 'columncount',
          valuetype: 'number',
          value: 3,
          step: 1,
          min: 1,
          max: 5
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
      formulaset: '',
      labelColor: '#666',
      fontSize: 12,
      valueColor: '#666',
      valuefontSize: 12,
      addvalueColor: '#666',
      addvaluefontSize: 12,
      alonevaluecolor: '',
      aloneaddvaluecolor: '',
      rowheight: 90,
      columncount: 3,
      formatterNum: false,
      drillable: false,
      drillfields: [],
      jumpable: false,
      jumpConfigs: [],
      linkageable: false,
      linkageConfigs: [],
      nodataAble: false
    }
    return result
  }
}
