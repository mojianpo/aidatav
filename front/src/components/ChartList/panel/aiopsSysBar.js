import i18n from '@/lang'

export default {
  type: 'aiopsSysBar',
  title: i18n.t('charts.aiopsSysBar.title'),
  desc: [i18n.t('charts.aiopsSysBar.d'), i18n.t('charts.aiopsSysBar.m')],
  icon: 'bes-xitongqiehuan',
  dMin: 1,
  dMax: 1,
  mMin: 0,
  mMax: 0,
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
          label: 'fontColor',
          key: 'fontColor',
          valuetype: 'color',
          value: '#fff',
          disabled: false
        },
        {
          label: 'fontSize',
          key: 'fontSize',
          valuetype: 'number',
          value: 14,
          step: 1,
          min: 10,
          max: 100,
          disabled: false
        },
        {
          label: 'formatterNum',
          key: 'formatterNum',
          valuetype: 'numf',
          value: false
        },
        {
          label: 'colorJs',
          key: 'colorJs',
          valuetype: 'textarea',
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
        // {
        //   label: 'drillable',
        //   key: 'drillable',
        //   valuetype: 'boolean',
        //   value: false,
        //   changed: [
        //     { value: true, keys: ['drillfields'], attr: { disabled: false } },
        //     { value: false, keys: ['drillfields'], attr: { disabled: true, value: [] } }
        //   ]
        // },
        // {
        //   label: 'drillfields',
        //   key: 'drillfields',
        //   valuetype: 'dselect',
        //   value: [],
        //   disabled: true,
        //   multi: true
        // },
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
      bgColor: '#092344',
      circolor: '#6bf6ff',
      drillable: false,
      drillfields: [],
      jumpable: false,
      jumpConfigs: [],
      linkageable: false,
      linkageConfigs: [],
      formatterNum: false,
      showValue: false,
      rotateCircle: false,
      fontColor: '#fff',
      fontSize: 14,
      stopRadar: false,
      saomiaoColor: '#0bb3ff',
      colorJs: '',
      nodataAble: false
    }
    return result
  }
}
