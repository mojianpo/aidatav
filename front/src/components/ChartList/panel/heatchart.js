import i18n from '@/lang'
export default {
  type: 'heatchart',
  title: i18n.t('charts.heatmap.title'),
  desc: [i18n.t('charts.heatmap.d'), i18n.t('charts.heatmap.m')],
  icon: 'bes-relitu',
  dMin: 2,
  dMax: 2,
  mMin: 1,
  mMax: 1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'echartsChart',
  colorFieldTypes: [],
  attrs: () => [{
    groupname: 'basic',
    items: [
      {
        label: 'showLabel',
        key: 'showLabel',
        valuetype: 'boolean',
        value: false
      },
      {
        label: 'showTooltip',
        key: 'showTooltip',
        valuetype: 'boolean',
        value: true
      },
      {
        label: 'showValueRange',
        key: 'showValueRange',
        valuetype: 'boolean',
        value: false
      },
      {
        label: 'minColor',
        key: 'minColor',
        valuetype: 'color',
        value: 'rgb(246, 239, 166)'
      },
      {
        label: 'maxColor',
        key: 'maxColor',
        valuetype: 'color',
        value: 'rgb(191, 68, 76)'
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
      showTooltip: true,
      drillable: false,
      drillfields: [],
      formatterNum: false,
      showLabel: false,
      minColor: 'rgb(246, 239, 166)',
      maxColor: 'rgb(191, 68, 76)',
      showValueRange: false,
      jumpable: false,
      jumpConfigs: [],
      nodataAble: false
    }

    return result
  }
}
