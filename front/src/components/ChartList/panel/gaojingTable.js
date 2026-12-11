import i18n from '@/lang'

export default {
  type: 'gaojingTable',
  title: i18n.t('charts.gaojingTable.title'),
  desc: [i18n.t('charts.gaojingTable.c')],
  icon: 'bes-gaojingliebiao',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: -1,
  colorMin: 0,
  colorMax: 0,
  componentType: 'gaojingTableChart',
  colorFieldTypes: [],
  attrs: () => [{
    groupname: 'basic',
    items: [{
      label: 'fontSize',
      key: 'fontSize',
      valuetype: 'number',
      value: 14,
      step: 1,
      min: 10,
      max: 25
    },
    {
      label: 'serivcePager',
      key: 'serivcePager',
      valuetype: 'boolean',
      value: true
    },
    {
      label: 'headerBorderColor',
      key: 'headerBorderColor',
      valuetype: 'color',
      value: '#eaeaea'
    },
    {
      label: 'headerbgColor',
      key: 'headerbgColor',
      valuetype: 'color',
      value: '#fafafa'
    },
    {
      label: 'headerFontColor',
      key: 'headerFontColor',
      valuetype: 'color',
      value: '#333'
    },
    {
      label: 'borderBottomColor',
      key: 'borderBottomColor',
      valuetype: 'color',
      value: '#eee'
    },
    {
      label: 'fontColor',
      key: 'fontColor',
      valuetype: 'color',
      value: '#949494'
    },
    {
      label: 'sortable',
      key: 'sortable',
      valuetype: 'boolean',
      value: false
    },
    {
      label: 'showTooltip',
      key: 'showTooltip',
      valuetype: 'boolean',
      value: false
    },
    {
      label: 'fontweight',
      key: 'fontweight',
      valuetype: 'number',
      value: 500,
      step: 100,
      min: 100,
      max: 800
    },
    {
      label: 'rowHeight',
      key: 'rowHeight',
      valuetype: 'number',
      value: 40,
      step: 1,
      min: 1,
      max: 100
    },
    {
      label: 'columnAligns',
      key: 'columnAligns',
      valuetype: 'text',
      value: ''
    },
    {
      label: 'columnWidthss',
      key: 'columnWidthss',
      valuetype: 'text',
      value: ''
    },
    {
      label: 'oddRowBGC',
      key: 'oddRowBGC',
      valuetype: 'color',
      value: '',
      disabled: false
    },
    {
      label: 'evenRowBGC',
      key: 'evenRowBGC',
      valuetype: 'color',
      value: '',
      disabled: false
    },
    {
      label: 'ceilHtmlJs',
      key: 'ceilHtmlJs',
      valuetype: 'textarea',
      value: ''
    }

    ]
  },
  {
    groupname: 'var',
    items: [{
      label: 'curpagevar',
      key: 'curpagevar',
      valuetype: 'text',
      value: 'curPage'
    },
    {
      label: 'pagesizevar',
      key: 'pagesizevar',
      valuetype: 'text',
      value: 'pageSize'
    },
    {
      label: 'pagetotalvar',
      key: 'pagetotalvar',
      valuetype: 'text',
      value: 'total'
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
      label: 'c',
      type: 'c'
    })
    return result
  },
  defaultConfig: () => {
    let result = {
      headerBorderColor: '#eaeaea',
      headerbgColor: '#fafafa',
      headerFontColor: '#333',
      fontColor: '#949494',
      fontweight: 500,
      rowHeight: 40,
      curpagevar: 'curPage',
      pagesizevar: 'pageSize',
      pagetotalvar: 'total',
      fontSize: 14,
      showTooltip: false,
      columnAligns: '',
      columnWidthss: '',
      borderBottomColor: '#eee',
      ceilHtmlJs: '',
      sortable: false,
      serivcePager: true,
      evenRowBGC: '',
      ceilStyleJs: ''
    }

    return result
  }
}
