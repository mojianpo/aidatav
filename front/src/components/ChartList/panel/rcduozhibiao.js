import i18n from '@/lang'

export default {
  type: 'rcduozhibiao',
  title: i18n.t('charts.rcduozhibiao.title'),
  desc: [i18n.t('charts.rcduozhibiao.d'), i18n.t('charts.rcduozhibiao.m')],
  icon: 'bes-rcduozhibiao',
  dMin: 0,
  dMax: 1,
  mMin: 0,
  mMax: 2,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'rcduozhibiaoChart',
  colorFieldTypes: [],
  attrs: () => [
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
          label: 'rowheight',
          key: 'rowheight',
          valuetype: 'number',
          value: 100,
          step: 1,
          min: 20,
          max: 250
        },
        {
          label: 'leftwidth',
          key: 'leftwidth',
          valuetype: 'number',
          value: 60,
          step: 1,
          min: 10,
          max: 100
        },
        {
          label: 'formatterNum',
          key: 'formatterNum',
          valuetype: 'numf',
          value: false,
          disabled: false
        },
        {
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
          label: 'ledAble',
          key: 'ledAble',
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
          label: 'bgcolors',
          key: 'bgcolors',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'showdata',
          key: 'showdata',
          valuetype: 'boolean',
          value: false,
          disabled: false,
          changed: [
            { value: true, keys: ['datafontSize', 'datacolor'], attr: { disabled: false } },
            { value: false, keys: ['datafontSize', 'datacolor'], attr: { disabled: true } }
          ]
        },
        {
          label: 'datafontSize',
          key: 'datafontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 12,
          max: 100,
          disabled: false
        },
        {
          label: 'datacolor',
          key: 'datacolor',
          valuetype: 'color',
          value: '#666',
          disabled: false
        },
        {
          label: 'nodataAble',
          key: 'nodataAble',
          valuetype: 'boolean',
          value: false,
          disabled: false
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
      leftwidth: 60,
      labelfontSize: 12,
      labelcolor: '#666',
      valuefontSize: 12,
      valuecolor: '#666',
      columncount: 3,
      rowheight: 70,
      hdirect: 'flex-start',
      formatterNum: false,
      unit: '',
      unitfontSize: 12,
      unitcolor: '#666',
      bgcolors: '',
      datacolor: '#666',
      datafontSize: 12,
      ledAble: false,
      nodataAble: false
    }

    return result
  }
}
