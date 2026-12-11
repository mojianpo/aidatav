import i18n from '@/lang'

export default {
  type: 'barLineCombine',
  title: i18n.t('charts.barLineCombine.title'),
  desc: [i18n.t('charts.barLineCombine.d'), i18n.t('charts.barLineCombine.m')],
  icon: 'bes-zhuxianzuhetu',
  dMin: 1,
  dMax: 1,
  mMin: 2,
  mMax: 2,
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
          label: 'barWidth',
          key: 'barWidth',
          valuetype: 'number',
          value: 0.3,
          step: 0.1,
          min: 0.1,
          max: 1
        },
        {
          label: 'barcolors',
          key: 'barcolors',
          valuetype: 'textarea',
          value: '["rgba(75,110,239,1)","rgba(153,185,255,1)","rgba(244,173,66,1)","rgba(250,214,119,1)","rgba(64,159,255,1)","rgba(116,205,255,1)","rgba(0,225,228,1)","rgba(133,255,210,1)","rgba(255,102,11,1)","rgba(255,221,180,1)","rgba(162,75,239,1)","rgba(189,153,255,1)","rgba(255,52,8,1)","rgba(255,171,148,1)","rgba(2,220,80,1)","rgba(156,234,207,1)","rgba(4,85,206,1)","rgba(142,133,255,1)","rgba(0,165,205,1)","rgba(243,220,104,1)"]'
        },
        {
          label: 'showStyle',
          key: 'showStyle',
          valuetype: 'select',
          value: 'bar-line',
          options: [
            {
              label: i18n.t('charts.attrs.barline'),
              value: 'bar-line'
            },
            {
              label: i18n.t('charts.attrs.linebar'),
              value: 'line-bar'
            }
          ],
          changed: [
            { functionJs: 'context.clearCfEvent()' }
          ],
          disabled: false
        },

        {
          label: 'showTooltip',
          key: 'showTooltip',
          valuetype: 'boolean',
          value: true
        },
        {
          label: 'showLegend',
          key: 'showLegend',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['xlegend', 'ylegend'], attr: { disabled: false } },
            { value: false, keys: ['xlegend', 'ylegend'], attr: { disabled: true } }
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
          label: 'ylegend',
          key: 'ylegend',
          valuetype: 'select',
          value: 'top',
          disabled: true,
          options: [
            {
              label: i18n.t('charts.attrs.top'),
              value: 'top'
            },
            {
              label: i18n.t('charts.attrs.center'),
              value: 'center'
            },
            {
              label: i18n.t('charts.attrs.bottom'),
              value: 'bottom'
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
          label: 'labelcolor',
          key: 'labelcolor',
          valuetype: 'color',
          value: '#666'
        },
        {
          label: 'lineColor',
          key: 'lineColor',
          valuetype: 'color',
          value: '#f4ad00'
        },
        {
          label: 'showDataZoom',
          key: 'showDataZoom',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'roatateX',
          key: 'roatateX',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: 0,
          max: 90
        },
        {
          label: 'formatterNum',
          key: 'formatterNum',
          valuetype: 'numf',
          value: false,
          disabled: false
        },
        {
          label: 'customOption',
          key: 'customOption',
          valuetype: 'textarea',
          value: 'return {}'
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
      groupname: 'marking',
      items: [
        {
          label: 'markshow',
          key: 'markshow',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['marktype'], attr: { disabled: false } },
            { value: false, keys: ['marktype'], attr: { disabled: true, value: '' } },
            { value: true, keys: ['markmeasure'], attr: { disabled: false } },
            { value: false, keys: ['markmeasure'], attr: { disabled: true, value: '' } },
            { value: true, keys: ['marknameshow'], attr: { disabled: false } },
            { value: false, keys: ['marknameshow'], attr: { disabled: true, value: false } },
            {
              value: false,
              keys: ['marknameshow'],
              attr: { disabled: true, value: false },
            },
            {
              value: false,
              keys: ['marklinecolor'],
              attr: { disabled: true, value: 'rgba(255, 0, 0, 1)' },
            }
          ]
        },
        {
          label: 'marknameshow',
          key: 'marknameshow',
          valuetype: 'boolean',
          value: true
        },
        {
          label: 'markmeasure',
          key: 'markmeasure',
          valuetype: 'mselect',
          value: '',
          disabled: true,
          multi: false,
          changed: [
            { value: '', keys: ['marktype'], attr: { disabled: true, value: 'constant' } }
          ]
        },
        {
          label: 'marktype',
          key: 'marktype',
          valuetype: 'select',
          value: 'constant',
          disabled: true,
          options: [
            {
              label: i18n.t('charts.attrs.constant'),
              value: 'constant'
            },
            {
              label: i18n.t('charts.attrs.average'),
              value: 'average'
            },
            {
              label: i18n.t('charts.attrs.max'),
              value: 'max'
            },
            {
              label: i18n.t('charts.attrs.min'),
              value: 'min'
            }
          ],
          changed: [
            { value: 'constant', keys: ['markvalue'], attr: { disabled: false } },
            { value: 'average', keys: ['markvalue'], attr: { disabled: true, value: 0 } },
            { value: 'max', keys: ['markvalue'], attr: { disabled: true, value: 0 } },
            { value: 'min', keys: ['markvalue'], attr: { disabled: true, value: 0 } }
          ]
        },

        {
          label: 'markvalue',
          key: 'markvalue',
          valuetype: 'inputnumber',
          value: 0
        },
        {
          label: 'marklinecolor',
          key: 'marklinecolor',
          valuetype: 'color',
          value: 'red'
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
      barWidth: 0.3,
      showStyle: 'bar-line',
      formatterNum: false,
      showTooltip: true,
      showLegend: false,
      showLabel: false,
      showDataZoom: false,
      xlegend: 'right',
      ylegend: 'top',
      labelcolor: '#666',
      drillable: false,
      drillfields: [],
      jumpable: false,
      jumpConfigs: [],
      lineColor: '#f4ad00',
      barcolors: '',
      markshow: false,
      markmeasure: '',
      marktype: 'constant',
      markvalue: 0,
      marklinecolor: 'red',
      marknameshow: true,
      linkageable: false,
      linkageConfigs: [],
      nodataAble: false
    }

    return result
  }
}
