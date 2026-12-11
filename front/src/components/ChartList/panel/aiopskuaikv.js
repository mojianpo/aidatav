import i18n from '@/lang'

export default {
  type: 'aiopskuaikv',
  title: i18n.t('charts.aiopskuaikv.title'),
  desc: [i18n.t('charts.aiopskuaikv.d'), i18n.t('charts.aiopskuaikv.m')],
  icon: 'bes-kvkuai',
  dMin: 1,
  dMax: 1,
  mMin: 1,
  mMax: 1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'aiopskuaikvChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        // {
        //   label: 'subtitle',
        //   key: 'subtitle',
        //   valuetype: 'text',
        //   value: ''
        // },
        {
          label: 'subsubtitle',
          key: 'subsubtitle',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'fontSize',
          key: 'fontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 10,
          max: 100
        },
        {
          label: 'valueColor',
          key: 'color',
          valuetype: 'color',
          value: '#4B6EEF',
          disabled: false
        },
        {
          label: 'color',
          key: 'valueColor',
          valuetype: 'color',
          value: '#4B6EEF',
          disabled: false
        },
        // {
        //   label: 'formulaset',
        //   key: 'formulaset',
        //   valuetype: 'formulaset',
        //   value: ''
        // },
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
      subtitle: '',
      subsubtitle: '',
      fontSize: 12,
      color: '#4B6EEF',
      formatterNum: false,
      formulaset: '',
      valueColor: '#4B6EEF',
      nodataAble: false,
      lineColor: '#fff',
      leftBg: '',
      rightBg: ''
    }

    return result
  }
}
