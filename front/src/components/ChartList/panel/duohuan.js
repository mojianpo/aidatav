import i18n from '@/lang'

export default {
  type: 'duohuan',
  title: i18n.t('charts.duohuan.title'),
  desc: [i18n.t('charts.duohuan.d'), i18n.t('charts.duohuan.m')],
  icon: 'bes-duohuan',
  dMin: 1,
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
          label: 'gridLeft',
          key: 'gridLeft',
          valuetype: 'number',
          value: 40,
          step: 1,
          min: 0,
          max: 100
        },
        {
          label: 'gridTop',
          key: 'gridTop',
          valuetype: 'number',
          value: 26,
          step: 1,
          min: 0,
          max: 100
        },
        {
          label: 'gridHeight',
          key: 'gridHeight',
          valuetype: 'number',
          value: 21,
          step: 1,
          min: 0,
          max: 100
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
          value: false
        },
        {
          label: 'legendPadding',
          key: 'legendPadding',
          valuetype: 'number',
          value: 15,
          step: 1,
          min: 1,
          max: 100
        },
        {
          label: 'legendFont',
          key: 'legendFont',
          valuetype: 'number',
          value: 14,
          step: 1,
          min: 1,
          max: 50
        },
        {
          label: 'legendGap',
          key: 'legendGap',
          valuetype: 'number',
          value: 5,
          step: 1,
          min: 1,
          max: 50
        },
        {
          label: 'legendcolor',
          key: 'legendcolor',
          valuetype: 'color',
          value: '#4B6EEF'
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
          label: 'customdataJson',
          key: 'customdataJson',
          valuetype: 'textarea',
          value: ''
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
      gridLeft: 40,
      gridTop: 26,
      gridHeight: 21,
      formatterNum: false,
      showLegend: false,
      showTooltip: true,
      labeldirection: 'heng',
      showDataZoom: false,
      drillable: false,
      drillfields: [],
      barwidth: 50,
      jumpable: false,
      jumpConfigs: [],
      linkageable: false,
      linkageConfigs: [],
      customOption: 'return {}',
      legendPadding: 15,
      legendFont: 14,
      legendGap: 5,
      legendcolor: '#4B6EEF',
      nodataAble: false
    }

    return result
  }
}
