import i18n from '@/lang'
export default {
  type: 'fenqubar',
  title: i18n.t('charts.fenqubar.title'),
  desc: [i18n.t('charts.fenqubar.d'), i18n.t('charts.fenqubar.m')],
  icon: 'bes-fenquzhutu',
  dMin: 1,
  dMax: 1,
  mMin: 2,
  mMax: -1,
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
          value: '["rgba(75,110,239,1)","rgba(153,185,255,1)","rgba(244,173,66,1)","rgba(250,214,119,1)","rgba(64,159,255,1)","rgba(116,205,255,1)","rgba(0,225,228,1)","rgba(133,255,210,1)","rgba(255,102,11,1)","rgba(255,221,180,1)","rgba(162,75,239,1)","rgba(189,153,255,1)","rgba(255,52,8,1)","rgba(255,171,148,1)","rgba(2,220,80,1)","rgba(156,234,207,1)","rgba(4,85,206,1)","rgba(142,133,255,1)","rgba(0,165,205,1)","rgba(243,220,104,1)"]',
        },
        {
          label: 'gridLeft',
          key: 'gridLeft',
          valuetype: 'number',
          value: 50,
          step: 1,
          min: 20,
          max: 200
        },
        {
          label: 'gridRight',
          key: 'gridRight',
          valuetype: 'number',
          value: 50,
          step: 1,
          min: 20,
          max: 200
        },
        {
          label: 'showTooltip',
          key: 'showTooltip',
          valuetype: 'boolean',
          value: true,
          changed: [
            { value: true, keys: ['tooltipMethod'], attr: { disabled: false } },
            { value: false, keys: ['tooltipMethod'], attr: { disabled: true } }
          ]
        },
        {
          label: 'tooltipMethod',
          key: 'tooltipMethod',
          valuetype: 'select',
          value: 'singlePoint',
          disabled: true,
          options: [
            {
              label: i18n.t('charts.attrs.singlePoint'),
              value: 'singlePoint'
            },
            {
              label: i18n.t('charts.attrs.section'),
              value: 'section'
            }
          ]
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
          value: true,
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
          value: 0,
          disabled: false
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
      barcolors: '',
      gridLeft: 50,
      gridRight: 50,
      formatterNum: false,
      showLegend: true,
      showTooltip: true,
      tooltipMethod: 'singlePoint',
      showLabel: false,
      labeldirection: 'heng',
      showDataZoom: false,
      xlegend: 'right',
      drillable: false,
      drillfields: [],
      jumpable: false,
      jumpConfigs: [],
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
