import i18n from '@/lang'

export default {
  type: 'manyLine',
  title: i18n.t('charts.manyLine.title'),
  desc: [i18n.t('charts.manyLine.d'), i18n.t('charts.manyLine.m')],
  icon: 'bes-manyLine',
  dMin: 2,
  dMax: 3,
  mMin: 1,
  mMax: -1,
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
          value: 90,
          step: 1,
          min: 0,
          max: 200,
        },
        {
          label: 'shoYwaxisLine',
          key: 'shoYwaxisLine',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['labeldirection'], attr: { disabled: false } },
            { value: false, keys: ['labeldirection'], attr: { disabled: true } }
          ]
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
          label: 'showLegend',
          key: 'showLegend',
          valuetype: 'boolean',
          value: true,
          changed: [
            { value: true, keys: ['xlegend'], attr: { disabled: false } },
            { value: false, keys: ['xlegend'], attr: { disabled: true } },
          ],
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
              value: 'left',
            },
            {
              label: i18n.t('charts.attrs.center'),
              value: 'center',
            },
            {
              label: i18n.t('charts.attrs.right'),
              value: 'right',
            },
          ],
        },
        {
          label: 'strokeWidth',
          key: 'strokeWidth',
          valuetype: 'number',
          value: 2,
          step: 0.5,
          min: 0.5,
          max: 5,
        },
        {
          label: 'curve',
          key: 'curve',
          valuetype: 'boolean',
          value: true,
        },
        {
          label: 'areaOpacity',
          key: 'areaOpacity',
          valuetype: 'boolean',
          value: false,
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
            { value: true, keys: ['labeldirection','labelPos'], attr: { disabled: false } },
            { value: false, keys: ['labeldirection','labelPos'], attr: { disabled: true } },
          ],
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
          label: 'labelPos',
          key: 'labelPos',
          valuetype: 'select',
          value: 'top',
          disabled: true,
          options: [
            {
              label: i18n.t('charts.attrs.top'),
              value: 'top',
            },
            {
              label: i18n.t('charts.attrs.bottom'),
              value: 'bottom',
            },
            {
              label: i18n.t('charts.attrs.left'),
              value: 'left',
            },
            {
              label: i18n.t('charts.attrs.right'),
              value: 'right',
            },
            {
              label: i18n.t('charts.attrs.inside'),
              value: 'inside',
            },
          ],
        },
        {
          label: 'formatterNum',
          key: 'formatterNum',
          valuetype: 'numf',
          value: false,
          disabled: false
        },
        {
          label: 'showDataZoom',
          key: 'showDataZoom',
          valuetype: 'boolean',
          value: false,
          changed: [
            {
              value: true,
              keys: ['dataZoomStart','dataZoomEnd'],
              attr: { disabled: false },
            },
            {
              value: false,
              keys: ['dataZoomStart','dataZoomEnd'],
              attr: { disabled: true },
            }
          ]
        },
        {
          label: 'dataZoomStart',
          key: 'dataZoomStart',
          valuetype: 'number',
          disabled: true,
          value: 0,
          step: 1,
          min: 0,
          max: 100,
        },
        {
          label: 'dataZoomEnd',
          key: 'dataZoomEnd',
          valuetype: 'number',
          disabled: true,
          value: 100,
          step: 1,
          min: 0,
          max: 100,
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
            {
              value: false,
              keys: ['marktype'],
              attr: { disabled: true, value: '' },
            },
            { value: true, keys: ['markmeasure'], attr: { disabled: false } },
            {
              value: false,
              keys: ['markmeasure'],
              attr: { disabled: true, value: '' },
            },
            { value: true, keys: ['marknameshow'], attr: { disabled: false } },
            {
              value: false,
              keys: ['marknameshow'],
              attr: { disabled: true, value: false },
            },
            {
              value: false,
              keys: ['marklinecolor'],
              attr: { disabled: true, value: 'rgba(255, 0, 0, 1)' },
            },
          ],
        },
        {
          label: 'marknameshow',
          key: 'marknameshow',
          valuetype: 'boolean',
          value: true,
        },
        {
          label: 'markmeasure',
          key: 'markmeasure',
          valuetype: 'mselect',
          value: '',
          disabled: true,
          multi: false,
          changed: [
            {
              value: '',
              keys: ['marktype'],
              attr: { disabled: true, value: 'constant' },
            },
          ],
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
              value: 'constant',
            },
            {
              label: i18n.t('charts.attrs.average'),
              value: 'average',
            },
            {
              label: i18n.t('charts.attrs.max'),
              value: 'max',
            },
            {
              label: i18n.t('charts.attrs.min'),
              value: 'min',
            },
          ],
          changed: [
            {
              value: 'constant',
              keys: ['markvalue'],
              attr: { disabled: false },
            },
            {
              value: 'average',
              keys: ['markvalue'],
              attr: { disabled: true, value: 0 },
            },
            {
              value: 'max',
              keys: ['markvalue'],
              attr: { disabled: true, value: 0 },
            },
            {
              value: 'min',
              keys: ['markvalue'],
              attr: { disabled: true, value: 0 },
            },
          ],
        },

        {
          label: 'markvalue',
          key: 'markvalue',
          valuetype: 'inputnumber',
          value: 0,
        },
        {
          label: 'marklinecolor',
          key: 'marklinecolor',
          valuetype: 'color',
          value: 'red',
        },
      ],
    },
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
      shoYwaxisLine: false,
      showDataZoom: false,
      formatterNum: false,
      showLegend: true,
      curve: true,
      groupsNum: 5,
      areaOpacity: false,
      strokeWidth: 2,
      xlegend: 'right',
      ylegend: 'top',
      labeldirection: 'heng',
      labelPos: 'top',
      showLabel: false,
      splitNumber: 5,
      gridLine: true,
      barcolors: '#5AAEF3',
      showSummary: true,
      drillable: false,
      drillfields: [],
      dataZoomStart: 0,
      dataZoomEnd: 100,
      nodataAble: false,
      markshow: false,
      markmeasure: '',
      marktype: 'constant',
      markvalue: 0,
      marklinecolor: 'red',
      marknameshow: true,
      showYsplitLine: true,
      ySplitLineType: 'solid',
      ySplitLineColor: '#e0e6f1',
      ySplitLineWidth: 1,
    }

    return result
  }
}
