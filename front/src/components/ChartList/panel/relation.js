import i18n from '@/lang'

export default {
  type: 'relation',
  title: i18n.t('charts.relation.title'),
  desc: [i18n.t('charts.relation.d'), i18n.t('charts.relation.m')],
  icon: 'bes-guanxitu',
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
      nodataAble: false
    }

    return result
  }
}
