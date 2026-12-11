import i18n from '@/lang'

export default {
  type: 'statusLineChart',
  title: i18n.t('charts.statusLineChart.title'),
  desc: [i18n.t('charts.statusLineChart.d'), i18n.t('charts.statusLineChart.m')],
  icon: 'bes-jiekouzhuangtaitu',
  dMin: 1,
  dMax: 1,
  mMin: 2,
  mMax: 2,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  needdata: true,
  componentType: 'statusLineChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'field',
      items: [
        {
          label: 'hisdata',
          key: 'hisdata',
          valuetype: 'text',
          value: 'hisdata'
        }
      ]
    },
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
          max: 100,
          disabled: false
        },
        {
          label: 'color',
          key: 'color',
          valuetype: 'color',
          value: '#333',
          disabled: false
        },
        {
          label: 'titleAble',
          key: 'titleAble',
          valuetype: 'boolean',
          value: true,
          changed: [
            { value: false, keys: ['titleFontSize', 'titleColor', 'titleHeight'], attr: { disabled: true } },
            { value: true, keys: ['titleFontSize', 'titleColor', 'titleHeight'], attr: { disabled: false } }
          ]
        },
        {
          label: 'titleFontSize',
          key: 'titleFontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 10,
          max: 100,
          disabled: false
        },
        {
          label: 'titleColor',
          key: 'titleColor',
          valuetype: 'color',
          value: '#fff',
          disabled: false
        },
        {
          label: 'titleHeight',
          key: 'titleHeight',
          valuetype: 'number',
          value: 30,
          step: 1,
          min: 1,
          max: 200,
          disabled: false
        },

        {
          label: 'columncount',
          key: 'columncount',
          valuetype: 'number',
          value: 1,
          step: 1,
          min: 1,
          max: 12
        },
        {
          label: 'rowheight',
          key: 'rowheight',
          valuetype: 'number',
          value: 90,
          step: 1,
          min: 90,
          max: 400
        },
        {
          label: 'vv0Op',
          key: 'vv0Op',
          valuetype: 'select',
          value: '==',
          options: [
            {
              label: '==',
              value: '=='
            },
            {
              label: '!=',
              value: '!='
            },
            {
              label: '>',
              value: '>'
            },
            {
              label: '>=',
              value: '>='
            },
            {
              label: '<',
              value: '<'
            },
            {
              label: '<=',
              value: '<='
            }
          ]
        },
        {
          label: 'vv0Value',
          key: 'vv0Value',
          valuetype: 'text',
          value: '0'
        },
        {
          label: 'vv0shineAble',
          key: 'vv0shineAble',
          valuetype: 'boolean',
          value: true
        },
        {
          label: 'vv1Op',
          key: 'vv1Op',
          valuetype: 'select',
          value: '==',
          options: [
            {
              label: '==',
              value: '=='
            },
            {
              label: '!=',
              value: '!='
            },
            {
              label: '>',
              value: '>'
            },
            {
              label: '>=',
              value: '>='
            },
            {
              label: '<',
              value: '<'
            },
            {
              label: '<=',
              value: '<='
            }
          ]
        },
        {
          label: 'vv1Value',
          key: 'vv1Value',
          valuetype: 'text',
          value: '0'
        },
        {
          label: 'vv1shineAble',
          key: 'vv1shineAble',
          valuetype: 'boolean',
          value: true
        },
        {
          label: 'unit',
          key: 'unit',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'linealias',
          key: 'linealias',
          valuetype: 'text',
          value: '请求总数,请求成功率,响应及时率'
        },
        {
          label: 'customOption',
          key: 'customOption',
          valuetype: 'textarea',
          value: 'return { tooltip: { trigger: "axis", formatter: "{b}: {c}" } }'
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
      linealias: '请求总数,请求成功率,响应及时率',
      fontSize: 12,
      color: '#333',
      hisdata: 'hisdata',
      columncount: 1,
      rowheight: 90,
      vv0Op: '==',
      vv0Value: '0',
      vv0shineAble: true,
      vv1Op: '==',
      vv1Value: '0',
      vv1shineAble: true,
      unit: '',
      titleFontSize: 12,
      titleColor: '#fff',
      titleHeight: 20,
      titleAble: true,
      customOption: 'return { tooltip: { trigger: "axis", formatter: "{b}: {c}" } }',
      nodataAble: false
    }

    return result
  }
}
