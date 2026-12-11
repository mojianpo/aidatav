import i18n from '@/lang'

export default {
  type: 'zhanbi',
  title: i18n.t('charts.zhanbi.title'),
  desc: [i18n.t('charts.zhanbi.d'), i18n.t('charts.zhanbi.m')],
  icon: 'bes-baifenbitiaoxingtu',
  dMin: 0,
  dMax: 1,
  mMin: 0,
  mMax: 1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'zhanbiChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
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
          label: 'rightfontsize',
          key: 'rightfontsize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 10,
          max: 100
        },
        {
          label: 'rightfontweight',
          key: 'rightfontweight',
          valuetype: 'number',
          value: 0,
          step: 100,
          min: 0,
          max: 1000
        },
        {
          label: 'tuPercent',
          key: 'tuPercent',
          valuetype: 'boolean',
          value: true
        },
        // {
        //   label: 'zhiTextAlign',
        //   key: 'zhiTextAlign',
        //   valuetype: 'text',
        //   value: 'left'
        // },
        {
          label: 'hengxiangShow',
          key: 'hengxiangShow',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'autoScroll',
          key: 'autoScroll',
          valuetype: 'boolean',
          value: false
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
          label: 'ceilheight',
          key: 'ceilheight',
          valuetype: 'number',
          value: 5,
          step: 1,
          min: 1,
          max: 50
        },
        {
          label: 'vdirect',
          key: 'vdirect',
          valuetype: 'select',
          value: 'flex-start',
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
          label: 'formatterNum',
          key: 'formatterNum',
          valuetype: 'numf',
          value: false,
          disabled: false
        },
        {
          label: 'formulalabelable',
          key: 'formulalabelable',
          valuetype: 'boolean',
          value: true,
          changed: [
            { value: true, keys: ['formulaset'], attr: { disabled: false } },
            { value: false, keys: ['formulaset'], attr: { disabled: true } }
          ]
        },
        {
          disabled: false,
          label: 'formulaset',
          key: 'formulaset',
          valuetype: 'formulaset',
          value: ''
        },
        {
          label: 'unit',
          key: 'unit',
          valuetype: 'text',
          value: '次'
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
          label: 'drillable',
          key: 'drillable',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['drillfields'], attr: { disabled: false } },
            { value: false, keys: ['drillfields'], attr: { disabled: true, value: [] } }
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
      vdirect: 'flex-start',
      tiaocolor: '#409fff',
      tiaobgcolor: '#4b6eef',
      labelColor: '#666',
      unit: '次',
      fontSize: 12,
      rightfontsize: 12,
      rightfontweight: 0,
      rowheight: 90,
      ceilheight: 5,
      tuPercent: true,
      // zhiTextAlign: 'left',
      formatterNum: false,
      drillable: false,
      drillfields: [],
      jumpable: false,
      jumpConfigs: [],
      linkageable: false,
      linkageConfigs: [],
      formulalabelable: true,
      nodataAble: false
    }

    return result
  }
}
