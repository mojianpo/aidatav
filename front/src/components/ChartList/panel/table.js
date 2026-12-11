import i18n from '@/lang'

export default {
  type: 'table',
  title: i18n.t('charts.table.title'),
  desc: [i18n.t('charts.table.c'), i18n.t('charts.table.m')],
  icon: 'bes-table-basic',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: -1,
  cMin: 0,
  cMax: -1,
  colorMin: 0,
  colorMax: 0,
  componentType: 'tableChart',
  needdata:true,
  colorFieldTypes: [],
  attrs: () => [{
      groupname: 'basic',
      items: [{
          label: 'combineshow',
          key: 'combineshow',
          valuetype: 'boolean',
          value: false,
          disabled: false,
          changed: [{
              value: true,
              keys: ['xiaojishow'],
              attr: {
                disabled: false
              }
            },
            {
              value: false,
              keys: ['xiaojishow'],
              attr: {
                disabled: true
              }
            }
          ]
        },
        {
          label: 'xiaojishow',
          key: 'xiaojishow',
          valuetype: 'boolean',
          value: false,
          disabled: false
        },
        {
          label: 'fontSize',
          key: 'fontSize',
          valuetype: 'number',
          value: 14,
          step: 1,
          min: 12,
          max: 50
        },
        {
          label: 'autoScroll',
          key: 'autoScroll',
          valuetype: 'boolean',
          value: true,
          disabled: false
        },
        {
          label: 'showHeader',
          key: 'showHeader',
          valuetype: 'boolean',
          value: true,
          changed: [{
              value: true,
              keys: ['headerBGC'],
              attr: {
                disabled: false
              }
            },
            {
              value: false,
              keys: ['headerBGC'],
              attr: {
                disabled: true
              }
            }
          ]
        },
        {
          label: 'headerBGC',
          key: 'headerBGC',
          valuetype: 'color',
          value: 'rgba(59, 139, 255, 0.1)',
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
          label: 'columnAligns',
          key: 'columnAligns',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'hovercolor',
          key: 'hovercolor',
          valuetype: 'color',
          value: ''
        },
        {
          label: 'borderColor',
          key: 'borderColor',
          valuetype: 'color',
          value: 'rgb(82, 87, 98)'
        },
        {
          label: 'borderbottomcolor',
          key: 'borderbottomcolor',
          valuetype: 'color',
          value: 'rgb(82, 87, 98)'
        },
        {
          label: 'borderleftable',
          key: 'borderleftable',
          valuetype: 'boolean',
          value: true
        },
        {
          label: 'columnWidth',
          key: 'columnWidth',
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
          label: 'rowcalc',
          key: 'rowcalc',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'columncalc',
          key: 'columncalc',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'formatterNum',
          key: 'formatterNum',
          valuetype: 'numf',
          value: false,
          disabled: false
        },
        {
          label: 'initJs',
          key: 'initJs',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'formulaset',
          key: 'formulaset',
          valuetype: 'formulaset',
          value: ''
        },
        {
          label: 'headerstyleJs',
          key: 'headerstyleJs',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'ceilStyleJs',
          key: 'ceilStyleJs',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'ceilHtmlJs',
          key: 'ceilHtmlJs',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'labelCustomJs',
          key: 'labelCustomJs',
          valuetype: 'textarea',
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
      groupname: 'pager',
      items: [{
          label: 'pagerAble',
          key: 'pagerAble',
          valuetype: 'boolean',
          value: false,
          changed: [{
              value: true,
              keys: ['pagesize', 'pagecolor', 'pageitemsfield', 'pagecurpagefield', 'pagesizefield', 'pagetotalcountfield', 'pagerType'],
              attr: {
                disabled: false
              }
            },
            {
              value: false,
              keys: ['pagesize', 'pagecolor', 'pageitemsfield', 'pagecurpagefield', 'pagesizefield', 'pagetotalcountfield', 'pagerType'],
              attr: {
                disabled: true
              }
            }
          ]
        },
        {
          label: 'pagerType',
          key: 'pagerType',
          valuetype: 'select',
          value: '0',
          options: [{
              label: i18n.t('charts.attrs.simplePager'),
              value: '0'
            },
            {
              label: i18n.t('charts.attrs.normalPager'),
              value: '1'
            }
          ],
          disabled: false
        },
        {
          label: 'pageSize',
          key: 'pagesize',
          valuetype: 'select',
          value: 10,
          options: [{
              label: '10',
              value: 10
            },
            {
              label: '30',
              value: 30
            }, {
              label: '50',
              value: 50
            }, {
              label: '100',
              value: 100
            }, {
              label: '200',
              value: 200
            }, {
              label: '300',
              value: 300
            }, {
              label: '400',
              value: 400
            }, {
              label: '500',
              value: 500
            },
          ],

          disabled: false
        },
        {
          label: 'pagecolor',
          key: 'pagecolor',
          valuetype: 'color',
          value: '#2CDBE2',
          disabled: false
        },
        {
          label: 'pagetextcolor',
          key: 'pagetextcolor',
          valuetype: 'color',
          value: '#333',
          disabled: false
        },
        {
          label: 'pageactivecolor',
          key: 'pageactivecolor',
          valuetype: 'color',
          value: 'rgba(0, 225, 228, 1)',
          disabled: false
        },
        {
          label: 'pageitemsfield',
          key: 'pageitemsfield',
          valuetype: 'text',
          value: 'items',
          disabled: false
        },
        {
          label: 'pagecurpagefield',
          key: 'pagecurpagefield',
          valuetype: 'text',
          value: 'curpage',
          disabled: false
        },
        {
          label: 'pagesizefield',
          key: 'pagesizefield',
          valuetype: 'text',
          value: 'pagesize',
          disabled: false
        },

        {
          label: 'pagetotalcountfield',
          key: 'pagetotalcountfield',
          valuetype: 'text',
          value: 'totalcount',
          disabled: false
        }
      ]
    },
    {
      groupname: 'collect',
      items: [{
          label: 'collectColor',
          key: 'collectColor',
          valuetype: 'color',
          value: '#666'
        },
        {
          label: 'collectBgColor',
          key: 'collectBgColor',
          valuetype: 'color',
          value: '#fff'
        },
        {
          label: 'collectFontSize',
          key: 'collectFontSize',
          valuetype: 'number',
          value: 14,
          step: 1,
          min: 12,
          max: 50
        },
        {
          label: 'collectHeight',
          key: 'collectHeight',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: 0,
          max: 300
        },
        {
          label: 'collectPadding',
          key: 'collectPadding',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'collectTemplate',
          key: 'collectTemplate',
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
    result.push({
      label: 'mr',
      type: 'm'
    })
    return result
  },
  defaultConfig: () => {
    let result = {
      borderColor: 'rgb(82, 87, 98)',
      combineshow: false,
      formatterNum: false,
      showHeader: true,
      headerBGC: 'rgba(59, 139, 255, 0.1)',
      columnWidth: '',
      rowcalc: false,
      columncalc: false,
      columnAligns: '',
      columnGroupPos: '',
      columnGroupNames: '',
      initJs: '',
      labelCustomJs:'',
      collectColor: '#666',
      collectBgColor: '#fff',
      collectFontSize: 14,
      collectHeight: 0,
      collectPadding: '',
      collectTemplate: '',
      fontSize: 14,
      nodataAble: false,
      pagerAble: false,
      pagesize: 10,
      pagecolor: '#2CDBE2',
      pagetextcolor: '#333',
      pageitemsfield: 'items',
      pagecurpagefield: 'curpage',
      pagesizefield: 'pagesize',
      pagetotalcountfield: 'totalcount',
      pageactivecolor: 'rgba(0, 225, 228, 1)',
      oddRowBGC: '',
      evenRowBGC: '',
      ceilStyleJs: '',
      ceilHtmlJs: '',
      borderleftable: true,
      hovercolor: ''

    }

    return result
  }
}
