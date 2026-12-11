import i18n from '@/lang'

export default {
  type: 'baifenbizhutu',
  title: i18n.t('charts.baifenbizhutu.title'),
  desc: [i18n.t('charts.baifenbizhutu.d'), i18n.t('charts.baifenbizhutu.m')],
  icon: 'bes-baifenbizhutu',
  dMin: 1,
  dMax: 1,
  mMin: 0,
  mMax: 2,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'baifenbizhutuChart',
  colorFieldTypes: [],
  attrs: () => [{
    groupname: 'basic',
    items: [{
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
      label: 'valuefontsize',
      key: 'valuefontsize',
      valuetype: 'number',
      value: 12,
      step: 1,
      min: 10,
      max: 100
    },
    {
      label: 'valuefontcolor',
      key: 'valuefontcolor',
      valuetype: 'color',
      value: '#666'
    },
    {
      label: 'firstCloumnColor',
      key: 'firstCloumnColor',
      valuetype: 'color',
      value: '#3B8BFF'
    },
    {
      label: 'secondCloumnColor',
      key: 'secondCloumnColor',
      valuetype: 'color',
      value: '#3B8BFF'
    },
    {
      label: 'thirdCloumnColor',
      key: 'thirdCloumnColor',
      valuetype: 'color',
      value: '#3B8BFF'
    },
    {
      label: 'fouthCloumnColor',
      key: 'fouthCloumnColor',
      valuetype: 'color',
      value: '#3B8BFF'
    },
    {
      label: 'isShowTooltip',
      key: 'isShowTooltip',
      valuetype: 'boolean',
      value: false
    },
    {
      label: 'toplabel',
      key: 'toplabel',
      valuetype: 'text',
      value: '0px'
    },
    {
      label: 'topvalue',
      key: 'topvalue',
      valuetype: 'text',
      value: '20px'
    },
    {
      label: 'tuPercent',
      key: 'tuPercent',
      valuetype: 'boolean',
      value: true
    },
    {
      label: 'isIncrement',
      key: 'isIncrement',
      valuetype: 'boolean',
      value: false
    },
    {
      label: 'showCompany',
      key: 'showCompany',
      valuetype: 'boolean',
      value: false
    },
    {
      label: 'wholeTop',
      key: 'wholeTop',
      valuetype: 'text',
      value: '0px'
    },
    {
      label: 'rowheight',
      key: 'rowheight',
      valuetype: 'number',
      value: 90,
      step: 1,
      min: 20,
      max: 800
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
    items: [{
      label: 'drillable',
      key: 'drillable',
      valuetype: 'boolean',
      value: false,
      changed: [{
        value: true,
        keys: ['drillfields'],
        attr: {
          disabled: false
        }
      },
      {
        value: false,
        keys: ['drillfields'],
        attr: {
          disabled: true,
          value: []
        }
      }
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
      changed: [{
        value: true,
        keys: ['jumpConfigs'],
        attr: {
          disabled: false
        }
      },
      {
        value: false,
        keys: ['jumpConfigs'],
        attr: {
          disabled: true,
          value: []
        }
      }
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
      changed: [{
        value: true,
        keys: ['linkageConfigs'],
        attr: {
          disabled: false
        }
      },
      {
        value: false,
        keys: ['linkageConfigs'],
        attr: {
          disabled: true,
          value: []
        }
      }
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
      tuPercent: true,
      labelColor: '#666',
      fontSize: 12,
      valuefontsize: 12,
      valuefontcolor: '#666',
      toplabel: '0px',
      topvalue: '20px',
      rowheight: 300,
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
