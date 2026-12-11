import i18n from '@/lang'

export default {
  type: 'duozhanbi',
  title: i18n.t('charts.duozhanbi.title'),
  desc: [i18n.t('charts.duozhanbi.d'), i18n.t('charts.duozhanbi.m')],
  icon: 'bes-zongbaifenbitiaoxingtu',
  dMin: 1,
  dMax: 1,
  mMin: 0,
  mMax: 3,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'duozhanbiChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'subname',
          key: 'subname',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'subnameleftPadding',
          key: 'subnameleftPadding',
          valuetype: 'number',
          value: 60,
          step: 1,
          min: 0,
          max: 300
        },
        {
          label: 'subnamerightPadding',
          key: 'subnamerightPadding',
          valuetype: 'number',
          value: 30,
          step: 1,
          min: 0,
          max: 300
        },
        {
          label: 'subnamefontsize',
          key: 'subnamefontsize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 10,
          max: 100
        },
        {
          label: 'subnamefontweight',
          key: 'subnamefontweight',
          valuetype: 'number',
          value: 0,
          step: 100,
          min: 0,
          max: 1000
        },
        {
          label: 'subnamecolor',
          key: 'subnamecolor',
          valuetype: 'color',
          value: '#000'
        },
        {
          label: 'tiaocolor',
          key: 'tiaocolor',
          valuetype: 'color',
          value: '#409fff'
        },
        {
          label: 'righttiaocolor',
          key: 'righttiaocolor',
          valuetype: 'color',
          value: '#409fff'
        },

        {
          label: 'tiaocolorable',
          key: 'tiaocolorable',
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
          label: 'labelposition',
          key: 'labelposition',
          valuetype: 'select',
          value: 'letf',
          options: [
            {
              label: i18n.t('charts.attrs.left'),
              value: 'letf'
            },
            {
              label: i18n.t('charts.attrs.top'),
              value: 'top'
            }
          ]
        },
        {
          label: 'labelColor',
          key: 'labelColor',
          valuetype: 'color',
          value: '#666'
        },
        {
          label: 'labelwidth',
          key: 'labelwidth',
          valuetype: 'number',
          value: 120,
          step: 1,
          min: 20,
          max: 300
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
          label: 'rightfontColor',
          key: 'rightfontColor',
          valuetype: 'color',
          value: '#666'
        },
        {
          label: 'rightValueShow',
          key: 'rightValueShow',
          valuetype: 'boolean',
          value: true
        },
        {
          label: 'rightSecondValueShow',
          key: 'rightSecondValueShow',
          valuetype: 'boolean',
          value: true
        },
        {
          label: 'rightwidth',
          key: 'rightwidth',
          valuetype: 'number',
          value: 150,
          step: 1,
          min: 50,
          max: 300
        },
        {
          label: 'rowheight',
          key: 'rowheight',
          valuetype: 'number',
          value: 90,
          step: 1,
          min: 20,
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
          label: 'columncount',
          key: 'columncount',
          valuetype: 'number',
          value: 3,
          step: 1,
          min: 1,
          max: 5
        },
        {
          label: 'formatterNum',
          key: 'formatterNum',
          valuetype: 'numf',
          value: false,
          disabled: false
        },
        {
          label: 'formulaset',
          key: 'formulaset',
          valuetype: 'formulaset',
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
      labelposition: 'left',
      tiaocolor: '#409fff',
      righttiaocolor: '#409fff',
      tiaobgcolor: '#4b6eef',
      labelColor: '#666',
      fontSize: 12,
      rightfontsize: 12,
      rightfontweight: 0,
      rightfontColor: '#666',
      rightwidth: 150,
      rowheight: 90,
      ceilheight: 5,
      columncount: 3,
      formatterNum: false,
      drillable: false,
      drillfields: [],
      jumpable: false,
      jumpConfigs: [],
      linkageable: false,
      linkageConfigs: [],
      labelwidth: 120,
      subname: '',
      subnamefontsize: 12,
      subnameleftPadding: 60,
      subnamerightPadding: 30,
      subnamefontweight: 0,
      subnamecolor: '#000',
      rightValueShow: true,
      rightSecondValueShow: true,
      tiaocolorable: false,
      nodataAble: false
    }

    return result
  }
}
