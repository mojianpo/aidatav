import i18n from '@/lang'

export default {
  type: 'deviceProperty',
  title: i18n.t('charts.deviceProperty.title'),
  desc: [i18n.t('charts.deviceProperty.d')],
  icon: 'bes-shebeishuxingtu',
  dMin: 0,
  dMax: 2,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'devicePropertyChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [

        {
          label: 'keyWidth',
          key: 'keyWidth',
          valuetype: 'number',
          value: 30,
          step: 1,
          min: 10,
          max: 90
        },
        {
          label: 'rowheight',
          key: 'rowheight',
          valuetype: 'number',
          value: 40,
          step: 1,
          min: 25,
          max: 150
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
          label: 'arrowcolor',
          key: 'arrowcolor',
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
          label: 'linecolor',
          key: 'linecolor',
          valuetype: 'color',
          value: '#666'
        },
        {
          label: 'oddBgColor',
          key: 'oddBgColor',
          valuetype: 'color',
          value: 'rgba(255, 255, 255, 0)'
        },
        {
          label: 'evenBgColor',
          key: 'evenBgColor',
          valuetype: 'color',
          value: 'rgba(255, 255, 255, 0)'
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
    return result
  },
  defaultConfig: () => {
    let result = {
      keyWidth: 30,
      labelfontSize: 12,
      vdirect: 'flex-start',
      labelcolor: '#666',
      arrowcolor: '#666',
      valuefontSize: 12,
      valuecolor: '#666',
      linecolor: '#666',
      rowheight: 40,
      oddBgColor: 'rgba(255, 255, 255, 0)',
      evenBgColor: 'rgba(255, 255, 255, 0)',
      nodataAble: false
    }

    return result
  }
}
