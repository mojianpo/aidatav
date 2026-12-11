import i18n from '@/lang'

export default {
  type: 'danshuiweitu',
  title: i18n.t('charts.danshuiweitu.title'),
  desc: [i18n.t('charts.danshuiweitu.d'), i18n.t('charts.danshuiweitu.m')],
  icon: 'bes-danshuiweitu',
  dMin: 0,
  dMax: 0,
  mMin: 1,
  mMax: 1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'danshuiweituChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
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
          label: 'color',
          key: 'color',
          valuetype: 'color',
          value: '#4B6EEF'
        },
        {
          label: 'valuecolor',
          key: 'valuecolor',
          valuetype: 'color',
          value: '#4B6EEF'
        },
        {
          label: 'startcolor',
          key: 'startcolor',
          valuetype: 'color',
          value: '#3DE7C9'
        },
        {
          label: 'endcolor',
          key: 'endcolor',
          valuetype: 'color',
          value: '#00BAFF'
        },
        {
          label: 'scalexy',
          key: 'scalexy',
          valuetype: 'number',
          value: 0.5,
          step: 0.01,
          min: 0.1,
          max: 1
        },
        {
          label: 'rowheight',
          key: 'rowheight',
          valuetype: 'number',
          value: 30,
          step: 1,
          min: 10,
          max: 150
        },
        {
          label: 'namebottom',
          key: 'namebottom',
          valuetype: 'boolean',
          value: false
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
      label: 'm',
      type: 'm'
    })
    return result
  },
  defaultConfig: () => {
    let result = {
      formatterNum: false,
      rowheight: 30,
      scalexy: 0.5,
      color: '#4B6EEF',
      valuecolor: '#4B6EEF',
      startcolor: '#3DE7C9',
      endcolor: '#00BAFF',
      fontSize: 12,
      namebottom: false,
      nodataAble: false
    }

    return result
  }
}
