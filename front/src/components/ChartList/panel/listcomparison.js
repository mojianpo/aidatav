import i18n from '@/lang'

export default {
  type: 'listcomparison',
  title: i18n.t('charts.listcomparison.title'),
  desc: [
    i18n.t('charts.listcomparison.d'), i18n.t('charts.listcomparison.m')
  ],
  icon: 'bes-lunbobiaoge',
  dMin: 1,
  dMax: 1,
  mMin: 0,
  mMax: 4,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'listcomparisonChart',
  colorFieldTypes: [],
  attrs: () => [{
    groupname: 'basic',
    items: [{
      label: 'biaogeFontSize',
      key: 'biaogeFontSize',
      valuetype: 'number',
      value: 12,
      step: 1,
      min: 12,
      max: 100
    },
    {
      label: 'showNo',
      key: 'showNo',
      valuetype: 'boolean',
      value: false,
      changed: [{
        value: true,
        keys: ['nochar', 'nocharcolor', 'noborderimage', 'nobordersize'],
        attr: {
          disabled: false
        }
      },
      {
        value: false,
        keys: ['nochar', 'nocharcolor', 'noborderimage', 'nobordersize'],
        attr: {
          disabled: true
        }
      }
      ]
    },
    {
      label: 'nochar',
      key: 'nochar',
      valuetype: 'text',
      value: '',
      disabled: false
    },
    {
      label: 'nocharcolor',
      key: 'nocharcolor',
      valuetype: 'color',
      value: '#4B6EEF',
      disabled: false
    },
    {
      label: 'noborderimage',
      key: 'noborderimage',
      valuetype: 'textarea',
      value: '',
      disabled: false
    },
    {
      label: 'nobordersize',
      key: 'nobordersize',
      valuetype: 'number',
      value: 65,
      step: 1,
      min: 1,
      max: 100,
      disabled: false
    },
    {
      label: 'showHeader',
      key: 'showHeader',
      valuetype: 'boolean',
      value: true,
      changed: [{
        value: true,
        keys: ['headerFontSize', 'headerHei'],
        attr: {
          disabled: false
        }
      },
      {
        value: false,
        keys: ['headerFontSize', 'headerHei'],
        attr: {
          disabled: true
        }
      }
      ]
    },
    {
      label: 'headerHei',
      key: 'headerHei',
      valuetype: 'number',
      value: 35,
      step: 1,
      min: 1,
      max: 100,
      disabled: false
    },
    {
      label: 'headerFontSize',
      key: 'headerFontSize',
      valuetype: 'number',
      value: 12,
      step: 1,
      min: 12,
      max: 100,
      disabled: false
    },
    {
      label: 'headerMarginTop',
      key: 'headerMarginTop',
      valuetype: 'number',
      value: 0,
      step: 1,
      min: 0,
      max: 100,
      disabled: false
    },
    {
      label: 'loopPlay',
      key: 'loopPlay',
      valuetype: 'boolean',
      value: true,
      changed: [{
        value: true,
        keys: ['rowHeight'],
        attr: {
          disabled: true
        }
      },
      {
        value: false,
        keys: ['rowHeight'],
        attr: {
          disabled: false
        }
      },
      {
        value: false,
        keys: ['rowNum'],
        attr: {
          disabled: true
        }
      }, {
        value: false,
        keys: ['waitTime'],
        attr: {
          disabled: true
        }
      }
      ]
    },
    {
      label: 'rowHeight',
      key: 'rowHeight',
      valuetype: 'number',
      value: 40,
      step: 1,
      min: 1,
      max: 100,
      disabled: true
    },
    {
      label: 'rowNum',
      key: 'rowNum',
      valuetype: 'number',
      value: 5,
      step: 1,
      min: 1,
      max: 100
    },
    {
      label: 'waitTime',
      key: 'waitTime',
      valuetype: 'numbertime',
      value: 2000,
      step: 1000,
      min: 1000,
      max: 10000
    },
    {
      label: 'offsetPos',
      key: 'offsetPos',
      valuetype: 'number',
      value: 0,
      step: 1,
      min: -20,
      max: 100
    },
    {
      label: 'columnAligns',
      key: 'columnAligns',
      valuetype: 'text',
      value: ''
    },

      // {
      //   label: 'transiationSpeed',
      //   key: 'transiationSpeed',
      //   valuetype: 'number',
      //   value: 1,
      //   step: 1,
      //   min: 1,
      //   max: 10
      // },
    {
      label: 'headerColor',
      key: 'headerColor',
      valuetype: 'color',
      value: '#ffffff'
    },
    {
      label: 'headerBGC',
      key: 'headerBGC',
      valuetype: 'color',
      value: 'rgba(59, 139, 255, 0.1)'
    },
    {
      label: 'headerBottom',
      key: 'headerBottom',
      valuetype: 'color',
      value: 'rgba(0, 0, 0, 0)'
    },
    {
      label: 'liColor',
      key: 'liColor',
      valuetype: 'color',
      value: 'rgb(0,211,216)'
    },
    {
      label: 'oddRowBGC',
      key: 'oddRowBGC',
      valuetype: 'color',
      value: 'rgba(0,0,0,0)'
    }, {
      label: 'evenRowBGC',
      key: 'evenRowBGC',
      valuetype: 'color',
      value: 'rgba(0,0,0,0)'
    },
    {
      label: 'leftGradientColor',
      key: 'leftGradientColor',
      valuetype: 'text',
      value: 'to right,#093452, #00597b,#0080a0,#00abc1,#00d6da'
    },
    {
      label: 'rightGradientColor',
      key: 'rightGradientColor',
      valuetype: 'text',
      value: 'to right,#2d2541, #59305a,#8d3666,#bf3e62,#e8544f'
    }
      // {
      //   label: 'nodataAble',
      //   key: 'nodataAble',
      //   valuetype: 'boolean',
      //   value: false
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
      label: 'dr1',
      type: 'c'
    })
    return result
  },
  defaultConfig: () => {
    let result = {
      loopPlay: true,
      textScroll: true,
      showNo: false,
      showHeader: true,
      biaogeFontSize: 12,
      headerFontSize: 12,
      waitTime: 2000,
      ratioField: '',
      processBarEnable: false,
      sumvalue: 1,
      headerBottom: '#fff',
      tiaoHeight: 4,
      headerBGC: '#00BAFF',
      oddRowBGC: 'rgba(59, 139, 255, 0.1)',
      evenRowBGC: 'rgba(4, 164, 176, 1)',
      nochar: '',
      nocharcolor: '#4B6EEF',
      columnWidths: '',
      tabprecent: 10,
      tabactcolor: '#003768',
      tabcolor: '#999',
      bgcolor: 'rgba(0,119,160,0.2)',
      bgactcolor: '#00c9d3',
      tabFontSize: 12,
      showImage: false,
      setFieldImage: [],
      stateField: 'state',
      colorField: '',
      colorFieldType: 'background-color',
      itemBgSize: 75,
      noborderimage: '',
      columnAligns: '',
      nobordersize: 65,
      columnGroupPos: '',
      columnGroupNames: '',
      initJs: '',
      headerColor: '#ffffff',
      headerHei: 35,
      columntextcolors: '',
      imgstyle: '',
      rowHeight: 0,
      linkColumn: '',
      columnStyle: '',
      leftGradientColor: 'to right,#093452, #00597b,#0080a0,#00abc1,#00d6da',
      rightGradientColor: 'to right,#2d2541, #59305a,#8d3666,#bf3e62,#e8544f',
      offsetPos: 0
      // transiationSpeed: 1
    }

    return result
  }
}
