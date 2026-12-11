import i18n from '@/lang'

export default {
  type: 'indexcard',
  title: i18n.t('charts.indexcard.title'),
  desc: [i18n.t('charts.indexcard.d'), i18n.t('charts.indexcard.m')],
  icon: 'bes-lunbokv',
  dMin: 1,
  dMax: 1,
  mMin: 1,
  mMax: 1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'commonChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'upperFontSize',
          key: 'upperFontSize',
          valuetype: 'number',
          min: 10,
          max: 100,
          value: 55
        },
        {
          label: 'upperFontColor',
          key: 'upperFontColor',
          valuetype: 'color',
          value: '#00FCFC'
        },
        {
          label: 'belowFontSize',
          key: 'belowFontSize',
          valuetype: 'number',
          min: 10,
          max: 100,
          value: 55
        },
        {
          label: 'timeOut',
          key: 'timeOut',
          valuetype: 'number',
          min: 5,
          max: 30,
          value: 5
        },

        {
          label: 'belowFontColor',
          key: 'belowFontColor',
          valuetype: 'color',
          value: '#00FCFC'
        },
        {
          label: 'unitType',
          key: 'unitType',
          valuetype: 'select',
          value: 'prefix',
          options: [
            {
              label: i18n.t('charts.title.prefix'),
              value: 'prefix'
            },
            {
              label: i18n.t('charts.title.suffix'),
              value: 'suffix'
            }
          ]
        },
        {
          label: 'unit',
          key: 'unit',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'unitFontColor',
          key: 'unitFontColor',
          valuetype: 'color',
          value: '#00FCFC'
        },
        {
          label: 'unitFontSize',
          key: 'unitFontSize',
          valuetype: 'number',
          min: 10,
          max: 100,
          value: 55
        },
        {
          label: 'midLineColor',
          key: 'midLineColor',
          valuetype: 'color',
          value: '#00FCFC'
        },
        {
          label: 'innerRectColor',
          key: 'innerRectColor',
          valuetype: 'color',
          value: '#00FCFC'
        },
        {
          label: 'outerRectColor',
          key: 'outerRectColor',
          valuetype: 'color',
          value: '#00FCFC'
        },
        {
          label: 'angleColor',
          key: 'angleColor',
          valuetype: 'color',
          value: '#00FCFC'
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
      upperFontSize: 55,
      upperFontColor: '#FFFFFF',
      belowFontSize: 55,
      belowFontColor: '#FFFFFF',
      unitFontSize: 55,
      unitFontColor: '#FFFFFF',
      midLineColor: '#FFFFFF',
      innerRectColor: '#00FCFC',
      outerRectColor: '#00FCFC',
      angleColor: '#FFFFFF',
      drillable: false,
      drillfields: [],
      jumpable: false,
      jumpConfigs: [],
      linkageable: false,
      linkageConfigs: [],
      timeOut: 5,
      nodataAble: false
    }

    return result
  }
}
