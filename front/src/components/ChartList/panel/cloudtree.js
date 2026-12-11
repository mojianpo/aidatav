import i18n from '@/lang'

export default {
  type: 'cloudtree',
  title: i18n.t('charts.cloudTree.title'),
  desc: [i18n.t('charts.cloudTree.d'), i18n.t('charts.cloudTree.m')],
  icon: 'bes-xitongzhuangtai',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'cloudtreeChart',
  needdata: true,
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'labelfontSize',
          key: 'labelfontSize',
          valuetype: 'number',
          value: 30,
          step: 1,
          min: 1,
          max: 100
        },
        {
          label: 'fontLength',
          key: 'fontLength',
          valuetype: 'number',
          value: 10,
          step: 1,
          min: 1,
          max: 100
        },
        {
          label: 'labelcolor',
          key: 'labelcolor',
          valuetype: 'color',
          value: '#ffffff'
        },
        {
          label: 'scaleTo',
          key: 'scaleTo',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'showLegend',
          key: 'showLegend',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'nodataAble',
          key: 'nodataAble',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'tooltipStylejson',
          key: 'tooltipStylejson',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'tooltipDataId',
          key: 'tooltipDataId',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'tooltipHtml',
          key: 'tooltipHtml',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'nodeImagejson',
          key: 'nodeImagejson',
          valuetype: 'textarea',
          value: ''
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
          ]
        },
        {
          label: 'drillfields',
          key: 'drillfields',
          valuetype: 'dselect',
          value: [{ fieldName: i18n.t('charts.attrs.xiazuan'), type: 'string', ignore: true }],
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
      nodeImagejson: '',
      tooltipStylejson: '',
      tooltipDataId: '',
      tooltipHtml: '',
      labelfontSize: 30,
      labelcolor: '#fff',
      showLegend: false,
      nodataAble: false
    }

    return result
  }
}
