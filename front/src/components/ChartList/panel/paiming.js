import i18n from '@/lang'

export default {
  type: 'paiming',
  title: i18n.t('charts.paiming.title'),
  desc: [i18n.t('charts.paiming.d'), i18n.t('charts.paiming.m')],
  icon: 'bes-paiming',
  dMin: 0,
  dMax: 1,
  mMin: 0,
  mMax: 1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'paimingChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'loopPlay',
          key: 'loopPlay',
          valuetype: 'boolean',
          value: true
        },
        {
          label: 'showNo',
          key: 'showNo',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['xuhaotitle', 'xuhaostyle', 'xuhaoColor', 'xuhaodirection'], attr: { disabled: false } },
            { value: false, keys: ['xuhaotitle', 'xuhaostyle', 'xuhaoColor', 'xuhaodirection'], attr: { disabled: true } }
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
          value: '{ "border": "1px solid transparent","padding": "10px","margin-right": "10px"}',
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
          label: 'xuhaodirection',
          key: 'xuhaodirection',
          valuetype: 'select',
          value: 'shangxia',
          disabled: false,
          options: [
            {
              label: i18n.t('charts.attrs.shangxia'),
              value: 'shangxia'
            },
            {
              label: i18n.t('charts.attrs.zuoyou'),
              value: 'zuoyou'
            }
          ]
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
          label: 'valuefontSize',
          key: 'valuefontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'showValue',
          key: 'showValue',
          valuetype: 'boolean',
          value: true,
          changed: [
            { value: true, keys: ['rightwidth'], attr: { disabled: false } },
            { value: false, keys: ['rightwidth'], attr: { disabled: true } }
          ]
        },
        {
          label: 'rightwidth',
          key: 'rightwidth',
          valuetype: 'number',
          value: 100,
          step: 1,
          min: 1,
          max: 200,
          disabled: false
        },
        {
          label: 'tiaocolor',
          key: 'tiaocolor',
          valuetype: 'color',
          value: '#409fff'
        },
        {
          label: 'shinecolor',
          key: 'shinecolor',
          valuetype: 'color',
          value: 'rgba(40, 248, 255,1)'
        },
        {
          label: 'tiaobgcolor',
          key: 'tiaobgcolor',
          valuetype: 'color',
          value: '#0A2556'
        },

        {
          label: 'rowNum',
          key: 'rowNum',
          valuetype: 'number',
          value: 5,
          step: 1,
          min: 1,
          max: 30
        },
        {
          label: 'tiaoheight',
          key: 'tiaoheight',
          valuetype: 'number',
          value: 6,
          step: 1,
          min: 1,
          max: 50
        },
        {
          label: 'showInsideqiu',
          key: 'showInsideqiu',
          valuetype: 'boolean',
          value: true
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
        },
        {
          label: 'unit',
          key: 'unit',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'preunit',
          key: 'preunit',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'cardset',
          key: 'cardset',
          valuetype: 'cardset',
          value: ''
        },
        {
          label: 'reverseAble',
          key: 'reverseAble',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'nogroup',
          key: 'nogroup',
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
      nogroup: false,
      loopPlay: true,
      showNo: false,
      tiaocolor: '#409fff',
      rowNum: 5,
      tiaoheight: 6,
      waitTime: 2000,
      formatterNum: false,
      drillable: false,
      drillfields: [],
      jumpable: false,
      jumpConfigs: [],
      linkageable: false,
      linkageConfigs: [],
      xuhaodirection: 'shangxia',
      xuhaotitle: '',
      xuhaostyle: '{ "border": "1px solid transparent","padding": "10px","margin-right": "10px"}',
      nodataAble: false,
      preunit: '',
      unit: '',
      tiaobgcolor: '#0A2556',
      shinecolor: 'rgba(40, 248, 255,1)',
      cardSet: '',
      rightwidth: 100,
      labelfontSize: 12,
      valuefontSize: 12,
      reverseAble: false
    }

    return result
  }
}
