import i18n from '@/lang'

export default {
  type: 'wgtianti',
  title: i18n.t('charts.wgtianti.title'),
  desc: [i18n.t('charts.wgtianti.d'), i18n.t('charts.wgtianti.m')],
  icon: 'bes-wgtianti',
  dMin: 0,
  dMax: 1,
  mMin: 0,
  mMax: 2,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'wgtiantiChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'showNo',
          key: 'showNo',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['xuhaotitle', 'xuhaostyle', 'xuhaoColor'], attr: { disabled: false } },
            { value: false, keys: ['xuhaotitle', 'xuhaostyle', 'xuhaoColor'], attr: { disabled: true } }
          ]
        },
        {
          label: 'xuhaotitle',
          key: 'xuhaotitle',
          valuetype: 'text',
          value: 'No.',
          disabled: false
        },
        {
          label: 'xuhaostyle',
          key: 'xuhaostyle',
          valuetype: 'textarea',
          value: '',
          disabled: false
        },
        {
          label: 'xuhaoColor',
          key: 'xuhaoColor',
          valuetype: 'color',
          value: '#409fff',
          disabled: false
        },
        {
          label: 'color',
          key: 'color',
          valuetype: 'color',
          value: '#409fff',
          disabled: false
        },
        {
          label: 'tiaobgcolor',
          key: 'tiaobgcolor',
          valuetype: 'color',
          value: 'rgba(0,119,160,0.2)',
          disabled: false
        },
        {
          label: 'tiaotextcolor',
          key: 'tiaotextcolor',
          valuetype: 'color',
          value: '#409fff',
          disabled: false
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
          label: 'rowheight',
          key: 'rowheight',
          valuetype: 'number',
          value: 40,
          step: 1,
          min: 20,
          max: 250
        },
        {
          label: 'tiaoheight',
          key: 'tiaoheight',
          valuetype: 'number',
          value: 25,
          step: 1,
          min: 5,
          max: 100
        },
        {
          label: 'columnWidth',
          key: 'columnWidth',
          valuetype: 'text',
          value: '20%,60%,20%'
        },
        {
          label: 'unit',
          key: 'unit',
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
          label: 'stcolorset',
          key: 'stcolorset',
          valuetype: 'stcolorset',
          value: ''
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
      showNo: false,
      rowheight: 40,
      tiaoheight: 25,
      formatterNum: false,
      drillable: false,
      drillfields: [],
      jumpable: false,
      jumpConfigs: [],
      linkageable: false,
      linkageConfigs: [],
      xuhaotitle: '',
      xuhaostyle: '',
      xuhaoColor: '#409fff',
      color: '#409fff',
      tiaotextcolor: '#409fff',
      tiaobgcolor: 'rgba(0,119,160,0.2)',
      columnWidth: '20%,60%,20%',
      fontSize: 12,
      unit: '',
      stcolorset: ''
    }

    return result
  }
}
