import i18n from '@/lang'

export default {
  type: 'jianshuxingtu',
  title: i18n.t('charts.jianshuxingtu.title'),
  desc: [i18n.t('charts.jianshuxingtu.d'), i18n.t('charts.jianshuxingtu.m')],
  icon: 'bes-jianshuxing',
  dMin: 0,
  dMax: 1,
  mMin: 0,
  mMax: 1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'jianshuxingtuChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'field',
      items: [
        {
          label: 'unitfield',
          key: 'unitfield',
          valuetype: 'text',
          value: ''
        }
      ]
    },
    {
      groupname: 'basic',
      items: [
        {
          label: 'hdirect',
          key: 'hdirect',
          valuetype: 'select',
          value: 'flex-start',
          options: [
            {
              label: i18n.t('charts.attrs.center'),
              value: 'center'
            },
            {
              label: i18n.t('charts.attrs.left'),
              value: 'flex-start'
            },
            {
              label: i18n.t('charts.attrs.right'),
              value: 'flex-end'
            }
          ]
        },
        {
          label: 'vdirect',
          key: 'vdirect',
          valuetype: 'select',
          value: 'center',
          options: [
            {
              label: i18n.t('charts.attrs.center'),
              value: 'center'
            },
            {
              label: i18n.t('charts.attrs.top'),
              value: 'flex-start'
            },
            {
              label: i18n.t('charts.attrs.bottom'),
              value: 'flex-end'
            }
          ]
        },
        {
          label: 'columncount',
          key: 'columncount',
          valuetype: 'number',
          value: 3,
          step: 1,
          min: 1,
          max: 12
        },
        {
          label: 'contentpadding',
          key: 'contentpadding',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: 0,
          max: 50
        },
        {
          label: 'rowheight',
          key: 'rowheight',
          valuetype: 'number',
          value: 100,
          step: 1,
          min: 20,
          max: 250
        },
        {
          label: 'itembg',
          key: 'itembg',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'formatterNum',
          key: 'formatterNum',
          valuetype: 'numf',
          value: false,
          disabled: false
        }, {
          label: 'labelfontSize',
          key: 'labelfontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'labelcolor',
          key: 'labelcolor',
          valuetype: 'color',
          value: '#666'
        },
        {
          label: 'valuefontSize',
          key: 'valuefontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'valuecolor',
          key: 'valuecolor',
          valuetype: 'color',
          value: '#666'
        },
        {
          label: 'valueborder',
          key: 'valueborder',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: 0,
          max: 5
        },
        {
          label: 'formulaset',
          key: 'formulaset',
          valuetype: 'formulavalueset',
          value: ''
        },
        {
          label: 'unit',
          key: 'unit',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'unitfontSize',
          key: 'unitfontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'unitcolor',
          key: 'unitcolor',
          valuetype: 'color',
          value: '#666'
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
      labelprecent: 50,
      labelfontSize: 12,
      labelcolor: '#666',
      valuefontSize: 12,
      valuecolor: '#666',
      borderwidth: 1,
      bordercolor: '#aaa',
      columncount: 3,
      rowheight: 70,
      hdirect: 'flex-start',
      weimincount: 1,
      formatterNum: false,
      unit: '',
      unitfontSize: 12,
      unitcolor: '#666',
      unitfield: '',
      nodataAble: false,
      contentpadding: 0,
      itembg: '',
      formulaset: '',
      valueborder: 0
    }

    return result
  }
}
