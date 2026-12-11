import i18n from '@/lang'

export default {
  type: 'bar',
  title: i18n.t('charts.bar.title'),
  desc: [i18n.t('charts.bar.d'), i18n.t('charts.bar.m')],
  icon: 'bes-bar',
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
          label: 'showTooltip',
          key: 'showTooltip',
          valuetype: 'boolean',
          value: true,
        },

        {
          label: 'showDataZoom',
          key: 'showDataZoom',
          valuetype: 'boolean',
          value: false,
          changed: [
            {
              value: true,
              keys: ['dataZoomStart', 'dataZoomEnd'],
              attr: { disabled: false },
            },
            {
              value: false,
              keys: ['dataZoomStart', 'dataZoomEnd'],
              attr: { disabled: true },
            },
          ],
        },

        {
          label: 'dataZoomStart',
          key: 'dataZoomStart',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: 0,
          max: 100,
          disabled: true,
        },
        {
          label: 'dataZoomEnd',
          key: 'dataZoomEnd',
          valuetype: 'number',
          value: 100,
          step: 1,
          min: 0,
          max: 100,
          disabled: true,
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
          label: 'showLabel',
          key: 'showLabel',
          valuetype: 'boolean',
          value: false,
          changed: [
            {
              value: true,
              keys: ['labeldirection'],
              attr: { disabled: false },
            },
            {
              value: false,
              keys: ['labeldirection'],
              attr: { disabled: true },
            },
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
          label: 'formatterNum',
          key: 'formatterNum',
          valuetype: 'numf',
          value: false,
          disabled: false,
        },
        {
          label: 'barwidth',
          key: 'barwidth',
          valuetype: 'number',
          value: 50,
          step: 1,
          min: 1,
          max: 100,
        },
        {
          label: 'barcolors',
          key: 'barcolors',
          valuetype: 'textarea',
          value: '["rgba(75,110,239,1)","rgba(153,185,255,1)","rgba(244,173,66,1)","rgba(250,214,119,1)","rgba(64,159,255,1)","rgba(116,205,255,1)","rgba(0,225,228,1)","rgba(133,255,210,1)","rgba(255,102,11,1)","rgba(255,221,180,1)","rgba(162,75,239,1)","rgba(189,153,255,1)","rgba(255,52,8,1)","rgba(255,171,148,1)","rgba(2,220,80,1)","rgba(156,234,207,1)","rgba(4,85,206,1)","rgba(142,133,255,1)","rgba(0,165,205,1)","rgba(243,220,104,1)"]',
        },
        {
          label: 'customOption',
          key: 'customOption',
          valuetype: 'textarea',
          value: 'return {}',
        },
        {
          label: 'customdataJson',
          key: 'customdataJson',
          valuetype: 'textarea',
          value: '',
        },
        {
          label: 'initJs',
          key: 'initJs',
          valuetype: 'textarea',
          value: '',
        },
        {
          label: 'nodataAble',
          key: 'nodataAble',
          valuetype: 'boolean',
          value: false,
        },
      ],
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
              keys: ['marknameshow'],
              attr: { disabled: true, value: false },
            },
            {
              value: false,
              keys: ['marklinecolor'],
              attr: { disabled: true, value: 'rgba(255, 0, 0, 1)' },
            }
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
          disabled: false,
        },
        {
          label: 'marklinecolor',
          key: 'marklinecolor',
          valuetype: 'color',
          value: 'red',
        },
      ],
    },
    {
      groupname: 'yAxis',
      items: [
        {
          label: 'yAxisShow',
          key: 'yAxisShow',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['yAxis1Unit'], attr: { disabled: false } },
            {
              value: false,
              keys: ['yAxis1Unit'],
              attr: { disabled: true, value: '' },
            },
            { value: true, keys: ['yAxis2Unit'], attr: { disabled: false } },
            {
              value: false,
              keys: ['yAxis2Unit'],
              attr: { disabled: true, value: '' },
            }
          ],
        },
        {
          label: 'yAxis1Unit',
          key: 'yAxis1Unit',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'yAxis2Unit',
          key: 'yAxis2Unit',
          valuetype: 'text',
          value: ''
        },
      ],
    },
    {
      groupname: 'auto',
      items: [
        {
          label: 'autoClickEnable',
          key: 'autoClickEnable',
          valuetype: 'boolean',
          value: false,
          changed: [
            {
              value: true,
              keys: ['autointerval', 'autoLoop', 'firstok'],
              attr: { disabled: false },
            },
            {
              value: false,
              keys: ['autointerval', 'autoLoop', 'firstok'],
              attr: { disabled: true },
            },
          ],
        },
        {
          label: 'autointerval',
          key: 'autointerval',
          valuetype: 'number',
          value: 5,
          step: 1,
          min: 1,
          max: 30,
          disabled: true,
        },
        {
          label: 'autoLoop',
          key: 'autoLoop',
          valuetype: 'boolean',
          value: true,
          disabled: true,
        },
        {
          label: 'firstok',
          key: 'firstok',
          valuetype: 'boolean',
          value: false,
          disabled: true,
        },
      ],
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
            {
              value: false,
              keys: ['drillfields'],
              attr: { disabled: true, value: [] },
            },
          ],
        },
        {
          label: 'drillfields',
          key: 'drillfields',
          valuetype: 'dselect',
          value: [],
          disabled: true,
          multi: true,
        },
        {
          label: 'jumpable',
          key: 'jumpable',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['jumpConfigs'], attr: { disabled: false } },
            {
              value: false,
              keys: ['jumpConfigs'],
              attr: { disabled: true, value: [] },
            },
          ],
        },
        {
          label: 'jumpConfigs',
          key: 'jumpConfigs',
          valuetype: 'table',
          value: [],
          disabled: true,
          multi: true,
        },
        {
          label: 'linkageable',
          key: 'linkageable',
          valuetype: 'boolean',
          value: false,
          changed: [
            {
              value: true,
              keys: ['linkageConfigs'],
              attr: { disabled: false },
            },
            {
              value: false,
              keys: ['linkageConfigs'],
              attr: { disabled: true, value: [] },
            },
          ],
        },
        {
          label: 'linkageConfigs',
          key: 'linkageConfigs',
          valuetype: 'linktable',
          value: [],
          disabled: false,
          multi: true,
        },
        {
          label: 'emitKey',
          key: 'emitKey',
          valuetype: 'text',
          value: '',
        },
        {
          label: 'interactionClickJs',
          key: 'interactionClickJs',
          valuetype: 'textarea',
          value: '',
        },
      ],
    },
  ],
  scales: () => {
    let result = []
    result.push({
      label: 'd',
      type: 'd',
    })
    result.push({
      label: 'm',
      type: 'm',
    })
    return result
  },
  defaultConfig: () => {
    let result = {
      gridLeft: 50,
      gridTop: 50,
      gridRight: 50,
      gridBottom: 50,
      formatterNum: false,
      showLegend: true,
      showTooltip: true,
      showLabel: false,
      labeldirection: 'heng',
      showDataZoom: false,
      xlegend: 'right',
      drillable: false,
      drillfields: [],
      barwidth: 50,
      barcolors: '',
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
      customOption: 'return {}',
      dataZoomStart: 0,
      dataZoomEnd: 100,
      nodataAble: false,
      initJs: '',
    }

    return result
  },
}
