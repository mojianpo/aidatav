import i18n from '@/lang'

export default {
  type: 'reel',
  title: i18n.t('charts.reel.title'),
  desc: [i18n.t('charts.reel.d'), i18n.t('charts.reel.m')],
  icon: 'bes-reel',
  dMin: 1,
  dMax: 1,
  mMin: 1,
  mMax: 1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'commonChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'upTextshifting',
          key: 'upTextshifting',
          valuetype: 'number',
          value: -20,
          step: 1,
          min: -100,
          max: 100
        },
        {
          label: 'upTextsize',
          key: 'upTextsize',
          valuetype: 'number',
          value: 25,
          step: 1,
          min: 10,
          max: 50
        },
        {
          label: 'upTextcolor',
          key: 'upTextcolor',
          valuetype: 'color',
          value: '#4B6EEF'
        },
        {
          label: 'downTextshifting',
          key: 'downTextshifting',
          valuetype: 'number',
          value: 40,
          step: 1,
          min: -100,
          max: 100
        },
        {
          label: 'downTextsize',
          key: 'downTextsize',
          valuetype: 'number',
          value: 25,
          step: 1,
          min: 10,
          max: 50
        },
        {
          label: 'downTextcolor',
          key: 'downTextcolor',
          valuetype: 'color',
          value: '#4B6EEF'
        },
        {
          label: 'reelInterval',
          key: 'interval',
          valuetype: 'numbertime',
          value: 4000,
          step: 1000,
          min: 1000,
          max: 10000
        },
        {
          label: 'formatterNum',
          key: 'formatterNum',
          valuetype: 'numf',
          value: false,
          disabled: false
        },
        {
          label: 'keyset',
          key: 'keyset',
          valuetype: 'keyset',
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
      upTextshifting: -20,
      upTextsize: 25,
      upTextcolor: '#4B6EEF',
      downTextshifting: 40,
      downTextsize: 25,
      downTextcolor: '#4B6EEF',
      reelInterval: 4000,
      formatterNum: false,
      nodataAble: false
    }
    return result
  }
}
