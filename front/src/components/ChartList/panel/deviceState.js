import i18n from '@/lang'

export default {
  type: 'deviceState',
  title: i18n.t('charts.deviceState.title'),
  desc: [i18n.t('charts.deviceState.d'), i18n.t('charts.deviceState.m')],
  icon: 'bes-shebeizhuangtaitu',
  dMin: 1,
  dMax: 1,
  mMin: 0,
  mMax: 3,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'deviceStateChart',
  colorFieldTypes: ['number'],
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
          label: 'okerrorText',
          key: 'okerrorText',
          valuetype: 'select',
          allowCreate: true,
          value: i18n.t('charts.attrs.okerror0'),
          options: [
            {
              label: i18n.t('charts.attrs.okerror0'),
              value: i18n.t('charts.attrs.okerror0')
            },
            {
              label: i18n.t('charts.attrs.okerror1'),
              value: i18n.t('charts.attrs.okerror1')
            }
          ]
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
          step: 5,
          min: 90,
          max: 200
        },
        {
          label: 'valuewidth',
          key: 'valuewidth',
          valuetype: 'number',
          value: 80,
          step: 1,
          min: 50,
          max: 300
        },
        {
          label: 'showTotalCount',
          key: 'showTotalCount',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'unit',
          key: 'unit',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'totalunit',
          key: 'totalunit',
          valuetype: 'text',
          value: ''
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
      groupname: 'colorStyle',
      items: [
        {
          label: 'nameBorderColor',
          key: 'nameBorderColor',
          valuetype: 'color',
          value: 'rgb(42, 174, 255)'
        },
        {
          label: 'nameBackgroundColor',
          key: 'nameBackgroundColor',
          valuetype: 'color',
          value: 'rgba(0, 79, 231, 0.6)'
        },
        {
          label: 'nameFontColor',
          key: 'nameFontColor',
          valuetype: 'color',
          value: '#fff'
        },
        {
          label: 'vvBorderColor',
          key: 'vvBorderColor',
          valuetype: 'color',
          value: 'rgb(42, 174, 255)'
        },
        {
          label: 'vvBackgroundColor',
          key: 'vvBackgroundColor',
          valuetype: 'color',
          value: 'rgba(23, 216, 161, 0.6)'
        },
        {
          label: 'vvFontColor',
          key: 'vvFontColor',
          valuetype: 'color',
          value: '#fff'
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
          label: 'vv0BackgroundColor',
          key: 'vv0BackgroundColor',
          valuetype: 'color',
          value: '#ff0000'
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
          label: 'vv1BackgroundColor',
          key: 'vv1BackgroundColor',
          valuetype: 'color',
          value: '#ff0000'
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
      valuewidth: 80,
      unit: '',
      totalunit: '',
      rowheight: 90,
      formatterNum: false,
      columncount: 3,
      fontSize: 12,
      showTotalCount: false,
      okerrorText: i18n.t('charts.attrs.okerror0'),
      shineAble: true,
      nameBorderColor: 'rgb(42, 174, 255)',
      nameBackgroundColor: 'rgba(0, 79, 231, 0.6)',
      nameFontColor: '#fff',
      vvBorderColor: 'rgb(42, 174, 255)',
      vvBackgroundColor: 'rgba(23, 216, 161, 0.6)',
      vvFontColor: '#fff',
      vv0Op: '==',
      vv0Value: '0',
      vv0shineAble: true,
      vv0BackgroundColor: '#ff0000',
      vv1Op: '==',
      vv1Value: '0',
      vv1shineAble: true,
      vv1BackgroundColor: '#ff0000',
      nodataAble: false
    }

    return result
  }
}
