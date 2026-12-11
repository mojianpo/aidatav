import i18n from '@/lang'

export default {
  type: 'bullet',
  title: i18n.t('charts.bullet.title'),
  desc: [i18n.t('charts.bullet.d'), i18n.t('charts.bullet.m')],
  icon: 'bes-bullet',
  dMin: 1,
  dMax: 1,
  mMin: 2,
  mMax: 2,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'echartsChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'gridLeft',
          key: 'gridLeft',
          valuetype: 'number',
          value: 50,
          step: 1,
          min: 0,
          max: 200
        },
        {
          label: 'gridTop',
          key: 'gridTop',
          valuetype: 'number',
          value: 50,
          step: 1,
          min: 0,
          max: 200
        },
        {
          label: 'gridRight',
          key: 'gridRight',
          valuetype: 'number',
          value: 50,
          step: 1,
          min: 0,
          max: 200
        },
        {
          label: 'gridBottom',
          key: 'gridBottom',
          valuetype: 'number',
          value: 50,
          step: 1,
          min: 0,
          max: 200
        },

        {
          label: 'showTooltip',
          key: 'showTooltip',
          valuetype: 'boolean',
          value: true
        },

        {
          label: 'showDataZoom',
          key: 'showDataZoom',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'showLegend',
          key: 'showLegend',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['xlegend'], attr: { disabled: false } },
            { value: false, keys: ['xlegend'], attr: { disabled: true } }
          ]
        },
        {
          label: 'xlegend',
          key: 'xlegend',
          valuetype: 'select',
          value: 'right',
          disabled: true,
          options: [
            {
              label: i18n.t('charts.attrs.left'),
              value: 'left'
            },
            {
              label: i18n.t('charts.attrs.center'),
              value: 'center'
            },
            {
              label: i18n.t('charts.attrs.right'),
              value: 'right'
            }
          ]
        },
        {
          label: 'showLabel',
          key: 'showLabel',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'actualColor',
          key: 'actualColor',
          valuetype: 'color',
          value: '#000000',
          disabled: false
        },
        {
          label: 'targetColor',
          key: 'targetColor',
          valuetype: 'color',
          value: '#2b5498',
          disabled: false
        },
        {
          label: 'bgColor',
          key: 'bgColor',
          valuetype: 'color',
          value: '#dbe4f3',
          disabled: false
        },
        {
          label: 'formatterNum',
          key: 'formatterNum',
          valuetype: 'numf',
          value: false,
          disabled: false
        },
        {
          label: 'barwidth',
          key: 'barwidth',
          valuetype: 'number',
          value: 20,
          step: 1,
          min: 1,
          max: 100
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
    result.push({
      label: 'm',
      type: 'm'
    })
    return result
  },

  defaultConfig: () => {
    let result = {
      gridLeft: 50,
      gridTop: 50,
      gridRight: 50,
      gridBottom: 50,
      showLegend: false,
      showTooltip: true,
      showLabel: false,
      showDataZoom: false,
      formatterNum: false,
      actualColor: '#000000',
      targetColor: '#2b5498',
      bgColor: '#dbe4f3',
      xlegend: 'right',
      drillable: false,
      drillfields: [],
      barwidth: 20,
      jumpable: false,
      jumpConfigs: [],
      nodataAble: false
    }

    return result
  }
}
