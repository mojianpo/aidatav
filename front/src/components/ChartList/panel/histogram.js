import i18n from '@/lang'

export default {
  type: 'histogram',
  title: i18n.t('charts.zhifangtu.title'),
  desc: [i18n.t('charts.zhifangtu.d'), i18n.t('charts.zhifangtu.m')],
  icon: 'bes-histogram',
  dMin: 1,
  dMax: 1,
  mMin: 1,
  mMax: 1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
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
          value: 50,
          step: 1,
          min: 0,
          max: 200,
        },
        {
          label: 'gridTop',
          key: 'gridTop',
          valuetype: 'number',
          value: 50,
          step: 1,
          min: 0,
          max: 200,
        },
        {
          label: 'gridRight',
          key: 'gridRight',
          valuetype: 'number',
          value: 50,
          step: 1,
          min: 0,
          max: 200,
        },
        {
          label: 'gridBottom',
          key: 'gridBottom',
          valuetype: 'number',
          value: 50,
          step: 1,
          min: 0,
          max: 200,
        },
        {
          label: 'showYsplitLine',
          key: 'showYsplitLine',
          valuetype: 'boolean',
          value: true,
          changed: [
            { value: true, keys: ['ySplitLineType','ySplitLineWidth','ySplitLineColor'], attr: { disabled: false } },
            { value: false, keys: ['ySplitLineType','ySplitLineWidth','ySplitLineColor'], attr: { disabled: true } }
          ]
        },
        {
          label: 'ySplitLineType',
          key: 'ySplitLineType',
          valuetype: 'select',
          value: 'solid',
          disabled: true,
          options: [
            {
              label: i18n.t('charts.splitLine.solid'),
              value: 'solid',
            },
            {
              label: i18n.t('charts.splitLine.dashed'),
              value: 'dashed',
            },
            {
              label: i18n.t('charts.splitLine.dotted'),
              value: 'dotted',
            },
          ],
        },
        {
          label: 'ySplitLineWidth',
          key: 'ySplitLineWidth',
          valuetype: 'number',
          value: 1,
          step: 0.5,
          min: 0.5,
          max: 5,
        },
        {
          label: 'ySplitLineColor',
          key: 'ySplitLineColor',
          valuetype: 'color',
          value: '#e0e6f1'
        },
        {
          label: 'showTooltip',
          key: 'showTooltip',
          valuetype: 'boolean',
          value: true
        },
        {
          label: 'groupsNum',
          key: 'groupsNum',
          valuetype: 'number',
          value: 5,
          step: 1,
          min: 1,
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
          value: true,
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
              value: 'heng',
            },
            {
              label: i18n.t('charts.attrs.zong'),
              value: 'zong',
            },
          ],
        },
        {
          label: 'formatterNum',
          key: 'formatterNum',
          valuetype: 'numf',
          value: false,
          disabled: false,
        },
        {
          label: 'barcolors',
          key: 'barcolors',
          valuetype: 'color',
          value: '#5AAEF3'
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
      groupsNum: 5,
      showDataZoom: false,
      xlegend: 'right',
      ylegend: 'top',
      showLabel: true,
      labeldirection: 'heng',
      splitNumber: 5,
      gridLine: true,
      barcolors: '#5AAEF3',
      showSummary: true,
      drillable: false,
      dataZoomStart: 0,
      dataZoomEnd: 100,
      drillfields: [],
      nodataAble: false,
      showYsplitLine: true,
      ySplitLineType: 'solid',
      ySplitLineColor: '#e0e6f1',
      ySplitLineWidth: 1,
    }

    return result
  }
}
