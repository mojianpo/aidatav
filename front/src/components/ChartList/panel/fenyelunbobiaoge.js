import i18n from '@/lang'

export default {
  type: 'fenyelunbobiaoge',
  title: i18n.t('charts.fenyelunbobiaoge.title'),
  desc: [i18n.t('charts.fenyelunbobiaoge.c')],
  icon: 'bes-fenyeliebiaotu',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: -1,
  colorMin: 0,
  colorMax: 0,
  componentType: 'fenyelunbobiaogeChart',
  colorFieldTypes: [],
  attrs: () => [{
    groupname: 'field',
    items: [{
      label: 'stateField',
      key: 'stateField',
      valuetype: 'text',
      value: 'state'
    },
    {
      label: 'colorField',
      key: 'colorField',
      valuetype: 'text',
      value: ''
    },
    {
      label: 'ratioField',
      key: 'ratioField',
      valuetype: 'text',
      value: ''
    }
    ]
  },
  {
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
      label: 'loopPlay',
      key: 'loopPlay',
      valuetype: 'boolean',
      value: true,
      changed: [{
        value: true,
        keys: ['ispager'],
        attr: {
          disabled: true
        }
      },
      {
        value: false,
        keys: ['ispager'],
        attr: {
          disabled: false
        }
      },
        {
          value: false,
          keys: ['rowNum'],
          attr: {
            disabled: true,
          },
        },
      ]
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
        label: 'ispager',
        key: 'ispager',
        valuetype: 'boolean',
        value: false,
        changed: [{
          value: true,
          keys: ['pageColor'],
          attr: {
            disabled: false
          }
        },
          {
            value: true,
            keys: ['loopPlay'],
            attr: {
              disabled: true
            }
          },
          {
            value: false,
            keys: ['pageColor'],
            attr: {
              disabled: true
            }
          },
          {
            value: false,
            keys: ['loopPlay'],
            attr: {
              disabled: false
            }
          }
        ]
      },
      {
        label: 'pageColor',
        key: 'pageColor',
        valuetype: 'color',
        value: 'rgba(59, 139, 255, 0)',
        disabled: true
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
      label: 'columnGroupPos',
      key: 'columnGroupPos',
      valuetype: 'text',
      value: ''
    },
    {
      label: 'columnGroupNames',
      key: 'columnGroupNames',
      valuetype: 'text',
      value: ''
    },
    {
      label: 'rowHeight',
      key: 'rowHeight',
      valuetype: 'number',
      value: 0,
      step: 1,
      min: 0,
      max: 100
    },
    {
      label: 'columnWidths',
      key: 'columnWidths',
      valuetype: 'text',
      value: ''
    },
    {
      label: 'columnAligns',
      key: 'columnAligns',
      valuetype: 'text',
      value: ''
    },
    {
      label: 'linkColumn',
      key: 'linkColumn',
      valuetype: 'text',
      value: ''
    },
    {
      label: 'columntextcolors',
      key: 'columntextcolors',
      valuetype: 'text',
      value: ''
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
      label: 'colorSet',
      key: 'colorSet',
      valuetype: 'boolean',
      value: false,
      changed: [{
        value: true,
        keys: ['headerColor', 'headerBGC', 'oddRowBGC', 'evenRowBGC', 'bottomLineBGC', 'itemBgSize', 'headerBottomLineBGC'],
        attr: {
          disabled: false
        }
      },
      {
        value: false,
        keys: ['headerColor', 'headerBGC', 'oddRowBGC', 'evenRowBGC', 'bottomLineBGC', 'itemBgSize', 'headerBottomLineBGC'],
        attr: {
          disabled: true
        }
      }
      ]
    },
    {
      label: 'headerColor',
      key: 'headerColor',
      valuetype: 'color',
      value: '#ffffff',
      disabled: true
    },
    {
      label: 'headerBGC',
      key: 'headerBGC',
      valuetype: 'color',
      value: 'rgba(59, 139, 255, 0.1)',
      disabled: true
    },
    {
      label: 'oddRowBGC',
      key: 'oddRowBGC',
      valuetype: 'color',
      value: 'rgba(123, 198, 217, 1)',
      disabled: true
    },
    {
      label: 'evenRowBGC',
      key: 'evenRowBGC',
      valuetype: 'color',
      value: 'rgba(4, 164, 176, 1)',
      disabled: true
    },
    {
      label: 'bottomLineBGC',
      key: 'bottomLineBGC',
      valuetype: 'color',
      value: '#4B6EEF',
      disabled: true
    },
    {
      label: 'headerBottomLineBGC',
      key: 'headerBottomLineBGC',
      valuetype: 'color',
      value: 'rgb(82, 87, 98)',
      disabled: true
    },
    {
      label: 'itemBgSize',
      key: 'itemBgSize',
      valuetype: 'number',
      value: 75,
      step: 1,
      min: 1,
      max: 100,
      disabled: true
    },

    {
      label: 'ishover',
      key: 'ishover',
      valuetype: 'boolean',
      value: false,
      changed: [{
        value: true,
        keys: ['hoverStyle'],
        attr: {
          disabled: false
        }
      },
      {
        value: false,
        keys: ['hoverStyle'],
        attr: {
          disabled: true
        }
      }
      ]
    },
    {
      label: 'hoverStyle',
      key: 'hoverStyle',
      valuetype: 'textarea',
      value: '{}',
      disabled: true
    },
    {
      label: 'processBarEnable',
      key: 'processBarEnable',
      valuetype: 'boolean',
      value: false,
      changed: [{
        value: true,
        keys: ['gradientColor', 'sumvalue', 'tiaoHeight'],
        attr: {
          disabled: false
        }
      },
      {
        value: false,
        keys: ['gradientColor', 'sumvalue', 'tiaoHeight'],
        attr: {
          disabled: true
        }
      }
      ]
    },
    {
      label: 'gradientColor',
      key: 'gradientColor',
      valuetype: 'text',
      value: 'rgb(36, 203, 255),rgb(144, 0, 255)',
      disabled: false
    },
    {
      label: 'sumvalue',
      key: 'sumvalue',
      valuetype: 'text',
      value: '1',
      disabled: false
    },
    {
      label: 'tiaoHeight',
      key: 'tiaoHeight',
      valuetype: 'number',
      value: 4,
      step: 1,
      min: 1,
      max: 20,
      disabled: true
    },
    {
      label: 'formatterNum',
      key: 'formatterNum',
      valuetype: 'numf',
      value: false,
      disabled: false
    },
    {
      label: 'colorFieldType',
      key: 'colorFieldType',
      valuetype: 'select',
      options: [{
        label: i18n.t('charts.attrs.backgroundColor'),
        value: 'background-color'
      },
      {
        label: i18n.t('charts.attrs.color'),
        value: 'color'
      }
      ],
      value: 'background-color'
    },
    {
      label: 'keyset',
      key: 'keyset',
      valuetype: 'keyset',
      value: ''
    },
    {
      label: 'nodataAble',
      key: 'nodataAble',
      valuetype: 'boolean',
      value: false
    },
    {
      label: 'textScroll',
      key: 'textScroll',
      valuetype: 'boolean',
      value: true
    }
    ]
  },
  {
    groupname: 'type',
    items: [{
      label: 'showImage',
      key: 'showImage',
      valuetype: 'boolean',
      value: false,
      disabled: false,
      changed: [{
        value: true,
        keys: ['setFieldImage', 'imgstyle'],
        attr: {
          disabled: false
        }
      },
      {
        value: false,
        keys: ['setFieldImage', 'imgstyle'],
        attr: {
          disabled: true
        }
      }
      ]
    },
    {
      label: 'setFieldImage',
      key: 'setFieldImage',
      valuetype: 'setImage',
      value: [],
      disabled: false
    },
    {
      label: 'imgstyle',
      key: 'imgstyle',
      valuetype: 'textarea',
      value: '',
      disabled: false

    }
    ]
  },
  {
    groupname: 'TABGroup',
    items: [{
      label: 'groupfield',
      key: 'groupfield',
      valuetype: 'text',
      value: '',
      changed: [{
        functionJs: 'return value.length > 0',
        keys: ['tabprecent', 'tabheight', 'transx', 'tabFontSize', 'tabcolor', 'tabactcolor', 'bgcolor', 'bgactcolor', 'loopTab'],
        attr: {
          disabled: false
        }
      },
      {
        functionJs: 'return value.length === 0',
        keys: ['tabprecent', 'tabheight', 'transx', 'tabFontSize', 'tabcolor', 'tabactcolor', 'bgcolor', 'bgactcolor', 'loopTab'],
        attr: {
          disabled: true
        }
      }
      ]
    },
    {
      label: 'tabprecent',
      key: 'tabprecent',
      valuetype: 'number',
      value: 10,
      step: 1,
      min: 0,
      max: 100,
      disabled: true
    },
    {
      label: 'tabheight',
      key: 'tabheight',
      valuetype: 'number',
      value: 30,
      step: 5,
      min: 25,
      max: 100
    },
    {
      label: 'transx',
      key: 'transx',
      valuetype: 'number',
      value: -15,
      step: 0.5,
      min: -50,
      max: 0
    },
    {
      label: 'tabFontSize',
      key: 'tabFontSize',
      valuetype: 'number',
      value: 12,
      step: 1,
      min: 12,
      max: 100,
      disabled: true
    },
    {
      label: 'tabcolor',
      key: 'tabcolor',
      valuetype: 'color',
      value: '#999',
      disabled: true
    },
    {
      label: 'tabactcolor',
      key: 'tabactcolor',
      valuetype: 'color',
      value: '#003768',
      disabled: true
    },
    {
      label: 'bgcolor',
      key: 'bgcolor',
      valuetype: 'color',
      value: 'rgba(0,119,160,0.2)',
      disabled: false
    },
    {
      label: 'bgactcolor',
      key: 'bgactcolor',
      valuetype: 'color',
      value: '#00c9d3',
      disabled: false
    },
    {
      label: 'loopTab',
      key: 'loopTab',
      valuetype: 'boolean',
      value: false,
      disabled: true,
      changed: [{
        value: true,
        keys: ['interval'],
        attr: {
          disabled: false
        }
      },
      {
        value: false,
        keys: ['interval'],
        attr: {
          disabled: true
        }
      }
      ]
    },
    {
      label: 'interval',
      key: 'interval',
      valuetype: 'number',
      value: 3,
      step: 1,
      min: 1,
      max: 10,
      disabled: false
    },
    {
      label: 'initJs',
      key: 'initJs',
      valuetype: 'textarea',
      value: ''
    }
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
      rowNum: 5,
      waitTime: 2000,
      ratioField: '',
      processBarEnable: false,
      sumvalue: 1,
      tiaoHeight: 4,
      colorSet: false,
      headerBGC: 'rgba(59, 139, 255, 0.1)',
      oddRowBGC: 'rgba(123, 198, 217, 1)',
      evenRowBGC: 'rgba(4, 164, 176, 1)',
      bottomLineBGC: '#4B6EEF',
      nochar: '',
      nocharcolor: '#4B6EEF',
      columnWidths: '',
      groupfield: '',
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
      gradientColor: 'rgb(36, 203, 255),rgb(144, 0, 255)',
      headerHei: 35,
      columntextcolors: '',
      imgstyle: '',
      rowHeight: 0,
      linkColumn: '',
      nodataAble: false,
      ishover: false,
      hoverStyle: '{}',
      ispager: false,
      pageStyle: '{}',
      pageColor: 'rgba(59, 139, 255, 0)'
    }

    return result
  }
}
