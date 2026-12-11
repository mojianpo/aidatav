import i18n from '@/lang'

export default {
  type: 'waterfall',
  title: i18n.t('charts.waterfall.title'),
  desc: [i18n.t('charts.waterfall.d'), i18n.t('charts.waterfall.m')],
  icon: 'bes-pubutu',
  dMin: 1,
  dMax: 1,
  mMin: 1,
  mMax: 1,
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
          label: 'showTooltip',
          key: 'showTooltip',
          valuetype: 'boolean',
          value: true
        },
        {
          label: 'showLegend',
          key: 'showLegend',
          valuetype: 'boolean',
          value: true,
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
          label: 'barcolors',
          key: 'barcolors',
          valuetype: 'color',
          value: '#33FAFE'
        },
        {
          label: 'showSummary',
          key: 'showSummary',
          valuetype: 'boolean',
          value: true
        },
        {
          label: 'direction',
          key: 'direction',
          valuetype: 'select',
          value: 'right',
          disabled: false,
          options: [
            {
              label: i18n.t('charts.attrs.directionLeft'),
              value: 'left'
            },
            {
              label: i18n.t('charts.attrs.directionRight'),
              value: 'right'
            }
          ]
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
    }, {
      groupname: 'interaction',
      items: [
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
      formatterNum: false,
      showLegend: false,
      xlegend: 'right',
      ylegend: 'top',
      showLabel: false,
      labeldirection: 'heng',
      barcolors: '#33FAFE',
      showSummary: true,
      drillable: false,
      drillfields: [],
      nodataAble: false
    }

    return result
  }
}
