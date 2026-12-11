import i18n from '@/lang'

export default {
  type: 'funnel',
  title: i18n.t('charts.funnel.title'),
  desc: [i18n.t('charts.funnel.d'), i18n.t('charts.funnel.m')],
  icon: 'bes-funnel',
  dMin: 0,
  dMax: 1,
  mMin: 1,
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
          label: 'showTooltip',
          key: 'showTooltip',
          valuetype: 'boolean',
          value: true
        },
        {
          label: 'showLegend',
          key: 'showLegend',
          valuetype: 'boolean',
          value: true
        },
        {
          label: 'fontsize',
          key: 'fontsize',
          valuetype: 'number',
          value: 10,
          step: 1,
          min: 10,
          max: 100
        },
        {
          label: 'showTag',
          key: 'showTag',
          valuetype: 'boolean',
          value: false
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
          label: 'funnelColors',
          key: 'funnelColors',
          valuetype: 'textarea',
          value: '["rgba(75,110,239,1)","rgba(153,185,255,1)","rgba(244,173,66,1)","rgba(250,214,119,1)","rgba(64,159,255,1)","rgba(116,205,255,1)","rgba(0,225,228,1)","rgba(133,255,210,1)","rgba(255,102,11,1)","rgba(255,221,180,1)","rgba(162,75,239,1)","rgba(189,153,255,1)","rgba(255,52,8,1)","rgba(255,171,148,1)","rgba(2,220,80,1)","rgba(156,234,207,1)","rgba(4,85,206,1)","rgba(142,133,255,1)","rgba(0,165,205,1)","rgba(243,220,104,1)"]'
        },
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
      showLegend: true,
      showTooltip: true,
      fontsize: 10,
      showTag: false,
      formatterNum: false,
      drillable: false,
      drillfields: [],
      jumpable: false,
      jumpConfigs: [],
      nodataAble: false
    }

    return result
  }
}
