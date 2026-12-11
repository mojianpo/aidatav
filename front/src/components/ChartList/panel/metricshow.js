import i18n from '@/lang'

export default {
  type: 'metricshow',
  title: i18n.t('charts.metricshow.title'),
  desc: [i18n.t('charts.metricshow.d'), i18n.t('charts.metricshow.m')],
  icon: 'bes-fenleibiaoge',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'metricshowChart',
  needdata: true,
  colorFieldTypes: [],
  attrs: () => [{
    groupname: 'field',
    items: [
      {
        label: 'rootid',
        key: 'rootid',
        valuetype: 'text',
        value: '0'
      },
      {
        label: 'id',
        key: 'id',
        valuetype: 'text',
        value: 'id'
      },
      {
        label: 'pid',
        key: 'pid',
        valuetype: 'text',
        value: 'pid'
      },
      {
        label: 'treename',
        key: 'name',
        valuetype: 'text',
        value: 'name'
      },
      {
        label: 'formatterStr',
        key: 'formatterStr',
        valuetype: 'text',
        value: 'subTitle'
      },
      {
        label: 'rightsubdata',
        key: 'rightsubdata',
        valuetype: 'text',
        value: 'subScore'
      },
      {
        label: 'value',
        key: 'value',
        valuetype: 'text',
        value: 'value'
      },
      {
        label: 'sum',
        key: 'sum',
        valuetype: 'text',
        value: 'sum'
      },
      {
        label: 'starNumber',
        key: 'starNumber',
        valuetype: 'text',
        value: 'starNumber'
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
    groupname: 'basic',
    items: [{
      label: 'tiaocolor',
      key: 'tiaocolor',
      valuetype: 'color',
      value: '#409fff'
    },
    {
      label: 'tiaobgcolor',
      key: 'tiaobgcolor',
      valuetype: 'color',
      value: '#4b6eef'
    },
    {
      label: 'firstfontSize',
      key: 'firstfontSize',
      valuetype: 'number',
      value: 12,
      step: 1,
      min: 10,
      max: 100
    },
    {
      label: 'firstlabelColor',
      key: 'firstlabelColor',
      valuetype: 'color',
      value: '#666'
    },
    {
      label: 'firstrightfontsize',
      key: 'firstrightfontsize',
      valuetype: 'number',
      value: 12,
      step: 1,
      min: 10,
      max: 100
    },
    {
      label: 'firstrightfontColor',
      key: 'firstrightfontColor',
      valuetype: 'color',
      value: '#666'
    },
    {
      label: 'secondfontSize',
      key: 'secondfontSize',
      valuetype: 'number',
      value: 12,
      step: 1,
      min: 10,
      max: 100
    },
    {
      label: 'secondlabelColor',
      key: 'secondlabelColor',
      valuetype: 'color',
      value: '#666'
    },
    {
      label: 'secondrightfontsize',
      key: 'secondrightfontsize',
      valuetype: 'number',
      value: 12,
      step: 1,
      min: 10,
      max: 100
    },
    {
      label: 'secondrightfontColor',
      key: 'secondrightfontColor',
      valuetype: 'color',
      value: '#666'
    },
    {
      label: 'rowheight',
      key: 'rowheight',
      valuetype: 'number',
      value: 90,
      step: 1,
      min: 50,
      max: 300
    },
    {
      label: 'show5xing',
      key: 'show5xing',
      valuetype: 'boolean',
      value: false,
      changed: [
        { value: true, keys: ['xingActiveColor', 'xingValueJs'], attr: { disabled: false } },
        { value: false, keys: ['xingActiveColor', 'xingValueJs'], attr: { disabled: true } }
      ]
    },
    {
      label: 'xingActiveColor',
      key: 'xingActiveColor',
      valuetype: 'color',
      value: '#4B6EEF',
      disabled: false
    },
    {
      label: 'xingValueJs',
      key: 'xingValueJs',
      valuetype: 'textarea',
      value: 'return value;',
      disabled: false
    },
    {
      label: 'ceilheight',
      key: 'ceilheight',
      valuetype: 'number',
      value: 5,
      step: 1,
      min: 1,
      max: 50
    },
    {
      label: 'formatterNum',
      key: 'formatterNum',
      valuetype: 'numf',
      value: false,
      disabled: false
    }
      // {
      //   label: 'formulaset',
      //   key: 'formulaset',
      //   valuetype: 'formulaset',
      //   value: ''
      // }
    ]
  },
  {
    groupname: 'interaction',
    items: [{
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
      srcdataEnable: false,
      rootid: '0',
      id: 'id',
      pid: 'pid',
      name: 'name',
      value: 'value',
      sum: 'sum',
      formatterStr: 'subTitle',
      rightsubdata: 'subScore',
      tiaocolor: '#409fff',
      tiaobgcolor: '#4b6eef',
      firstfontSize: 12,
      firstlabelColor: '#666',
      firstrightfontsize: 12,
      firstrightfontColor: '#666',
      secondfontSize: 12,
      secondlabelColor: '#666',
      secondrightfontsize: 12,
      secondrightfontColor: '#666',
      rowheight: 90,
      ceilheight: 5,
      formatterNum: false,
      formulaset: 'formulaset',
      expandLevel: 0,
      show5xing: false,
      xingActiveColor: '#4B6EEF',
      xingValueJs: 'return value;',
      nodataAble: false
    }
    return result
  }
}
