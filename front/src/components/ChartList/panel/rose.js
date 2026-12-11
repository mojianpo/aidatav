import i18n from '@/lang'

export default {
  type: 'rose',
  title: i18n.t('charts.rose.title'),
  desc: [i18n.t('charts.rose.d'), i18n.t('charts.rose.m')],
  icon: 'bes-rose',
  dMin: 1,
  dMax: 1,
  mMin: 1,
  mMax: 1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 1,
  componentType: 'echartsChart',
  colorFieldTypes: ['number'],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'innerRadius',
          key: 'innerRadius',
          valuetype: 'number',
          value: 10,
          step: 1,
          min: 0,
          max: 49
        },
        {
          label: 'outerRadius',
          key: 'outerRadius',
          valuetype: 'number',
          value: 50,
          step: 1,
          min: 49,
          max: 100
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
          label: 'showTooltip',
          key: 'showTooltip',
          valuetype: 'boolean',
          value: true
        },
        {
          label: 'showLabel',
          key: 'showLabel',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['labeldirection'], attr: { disabled: false } },
            { value: false, keys: ['labeldirection'], attr: { disabled: true } }
          ]
        },
        {
          label: 'labeldirection',
          key: 'labeldirection',
          valuetype: 'select',
          value: 'heng',
          disabled: true,
          options: [
            {
              label: i18n.t('charts.attrs.heng'),
              value: 'heng'
            },
            {
              label: i18n.t('charts.attrs.zong'),
              value: 'zong'
            }
          ]
        },
        {
          label: 'colorChange',
          key: 'colorChange',
          valuetype: 'textarea',
          value: `[
            {
              "type": "linear",
              "x": 0,
              "y": 0,
              "x2": 0,
              "y2": 1,
              "colorStops": [
                {
                  "offset": 0,
                  "color": "rgba(153,185,255,1)"
                },
                {
                  "offset": 1,
                  "color": "rgba(75,110,239,1)"
                }
              ]
            },
            {
              "type": "linear",
              "x": 0,
              "y": 0,
              "x2": 0,
              "y2": 1,
              "colorStops": [
                {
                  "offset": 0,
                  "color": "rgba(250,214,119,1)"
                },
                {
                  "offset": 1,
                  "color": "rgba(244,173,66,1)"
                }
              ]
            },
            {
              "type": "linear",
              "x": 0,
              "y": 0,
              "x2": 0,
              "y2": 1,
              "colorStops": [
                {
                  "offset": 0,
                  "color": "rgba(116,205,255,1)"
                },
                {
                  "offset": 1,
                  "color": "rgba(64,159,255,1)"
                }
              ]
            },
            {
              "type": "linear",
              "x": 0,
              "y": 0,
              "x2": 0,
              "y2": 1,
              "colorStops": [
                {
                  "offset": 0,
                  "color": "rgba(133,255,210,1)"
                },
                {
                  "offset": 1,
                  "color": "rgba(0,225,228,1)"
                }
              ]
            },
            {
              "type": "linear",
              "x": 0,
              "y": 0,
              "x2": 0,
              "y2": 1,
              "colorStops": [
                {
                  "offset": 0,
                  "color": "rgba(255,221,180,1)"
                },
                {
                  "offset": 1,
                  "color": "rgba(255,102,11,1)"
                }
              ]
            },
            {
              "type": "linear",
              "x": 0,
              "y": 0,
              "x2": 0,
              "y2": 1,
              "colorStops": [
                {
                  "offset": 0,
                  "color": "rgba(189,153,255,1)"
                },
                {
                  "offset": 1,
                  "color": "rgba(162,75,239,1)"
                }
              ]
            },
            {
              "type": "linear",
              "x": 0,
              "y": 0,
              "x2": 0,
              "y2": 1,
              "colorStops": [
                {
                  "offset": 0,
                  "color": "rgba(255,171,148,1)"
                },
                {
                  "offset": 1,
                  "color": "rgba(255,52,8,1)"
                }
              ]
            },
            {
              "type": "linear",
              "x": 0,
              "y": 0,
              "x2": 0,
              "y2": 1,
              "colorStops": [
                {
                  "offset": 0,
                  "color": "rgba(156,234,207,1)"
                },
                {
                  "offset": 1,
                  "color": "rgba(2,220,80,1)"
                }
              ]
            },
            {
              "type": "linear",
              "x": 0,
              "y": 0,
              "x2": 0,
              "y2": 1,
              "colorStops": [
                {
                  "offset": 0,
                  "color": "rgba(142,133,255,1)"
                },
                {
                  "offset": 1,
                  "color": "rgba(4,85,206,1)"
                }
              ]
            },
            {
              "type": "linear",
              "x": 0,
              "y": 0,
              "x2": 0,
              "y2": 1,
              "colorStops": [
                {
                  "offset": 0,
                  "color": "rgba(243,220,104,1)"
                },
                {
                  "offset": 1,
                  "color": "rgba(0,165,205,1)"
                }
              ]
            }
          ]`,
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
      innerRadius: 10,
      outerRadius: 50,
      showLegend: false,
      showTooltip: true,
      showLabel: false,
      colorChange:[],
      labelposition: 'into',
      labelcolor: '#666',
      formatterNum: false,
      drillable: false,
      drillfields: [],
      jumpable: false,
      jumpConfigs: [],
      linkageable: false,
      linkageConfigs: [],
      nodataAble: false
    }

    return result
  }
}
