import i18n from '@/lang'

export default {
  type: 'force',
  title: i18n.t('charts.force.title'),
  desc: [i18n.t('charts.force.d'), i18n.t('charts.force.m')],
  icon: 'bes-lidaoxiangtu',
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
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'repulsion',
          key: 'repulsion',
          valuetype: 'inputnumber',
          value: 500
        },
        {
          label: 'edgeLength',
          key: 'edgeLength',
          valuetype: 'inputnumber',
          value: 50
        },
        {
          label: 'showLegend',
          key: 'showLegend',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['xlegend', 'ylegend', 'legendorient'], attr: { disabled: false } },
            { value: false, keys: ['xlegend', 'ylegend', 'legendorient'], attr: { disabled: true } }
          ]
        },
        {
          label: 'legendorient',
          key: 'legendorient',
          valuetype: 'select',
          value: 'vertical',
          disabled: true,
          options: [
            {
              label: i18n.t('charts.attrs.horizontal'),
              value: 'horizontal'
            },
            {
              label: i18n.t('charts.attrs.vertical'),
              value: 'vertical'
            }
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
          label: 'zoom',
          key: 'zoom',
          valuetype: 'number',
          value: 1,
          step: 0.01,
          min: 0.01,
          max: 1
        },
        {
          label: 'showLabel',
          key: 'showLabel',
          valuetype: 'boolean',
          value: true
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
      repulsion: 500,
      edgeLength: 50,
      formatterNum: false,
      drillable: false,
      drillfields: [],
      showLegend: false,
      showLabel: true,
      legentorient: 'vertical',
      xlegend: 'right',
      ylegend: 'top',
      jumpable: false,
      jumpConfigs: [],
      zoom: 1,
      nodataAble: false
    }

    return result
  }
}
