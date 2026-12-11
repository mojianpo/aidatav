import i18n from '@/lang'

export default {
  type: 'cloudform',
  title: i18n.t('charts.cloudform.title'),
  desc: [i18n.t('charts.cloudform.d'), i18n.t('charts.cloudform.m')],
  icon: 'bes-wgtitle',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'cloudformChart',
  needdata: true,
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'bgimage',
          key: 'bgimage',
          valuetype: 'textarea',
          value: '/pagemock/global/bg/bg14.svg'
        },
        {
          label: 'compTheme',
          key: 'compTheme',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'title',
          key: 'title',
          valuetype: 'text',
          value: '总览'
        },
        {
          label: 'fontSize',
          key: 'fontSize',
          valuetype: 'number',
          value: 16,
          step: 1,
          min: 10,
          max: 100
        },
        {
          label: 'fontcolor',
          key: 'fontcolor',
          valuetype: 'color',
          value: '#24515D'
        },
        {
          label: 'fontweight',
          key: 'fontweight',
          valuetype: 'boolean',
          value: false
        },

        {
          label: 'dataid',
          key: 'dataid',
          valuetype: 'text',
          value: ''
        },

        {
          label: 'detailpageid',
          key: 'detailpageid',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'pageid',
          key: 'pageid',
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
      bgimage: '/pagemock/global/bg/bg14.svg',
      title: '总览',
      fontcolor: '#24515D',
      fontSize: 16,
      fontweight: false,
      dataid: '',
      detailpageid: '',
      pageid: '',
      nodataAble: false
    }

    return result
  }
}
