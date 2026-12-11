import i18n from '@/lang'

export default {
  type: 'panjiSelect',
  title: i18n.t('charts.pnajiSelect.title'),
  desc: [i18n.t('charts.pnajiSelect.d'), i18n.t('charts.pnajiSelect.m')],
  icon: 'bes-wgfilter',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'panjiSelectChart',
  needdata: true,
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'clusterid',
          key: 'clusterid',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'namespaceid',
          key: 'namespaceid',
          valuetype: 'text',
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
          changed: []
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
          changed: [{ value: true, keys: ['jumpConfigs'], attr: { disabled: false } }, { value: false, keys: ['jumpConfigs'], attr: { disabled: true, value: [] } }]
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
          changed: [{ value: true, keys: ['linkageConfigs'], attr: { disabled: false } }, { value: false, keys: ['linkageConfigs'], attr: { disabled: true, value: [] } }]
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
      dataid: '',
      detailpageid: '',
      pageid: '',
      nodataAble: false
    }

    return result
  }
}
