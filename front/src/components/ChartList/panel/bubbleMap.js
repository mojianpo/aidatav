import i18n from '@/lang'

export default {
  type: 'bubbleMap',
  title: i18n.t('charts.bubbleMap.title'),
  desc: [i18n.t('charts.bubbleMap.d'), i18n.t('charts.bubbleMap.m')],
  icon: 'bes-qipaoditu',
  dMin: 1,
  dMax: 2,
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
          label: 'maptree',
          key: 'maptree',
          valuetype: 'maptree',
          value: 'china'
        },
        {
          label: 'mapjsonurl',
          key: 'mapjsonurl',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'dataOrderAble',
          key: 'dataOrderAble',
          valuetype: 'boolean',
          value: true
        },
        {
          label: 'warnvalue',
          key: 'warnvalue',
          valuetype: 'inputnumber',
          value: 0,
          step: 1,
          min: 0
        },
        {
          label: 'cityname',
          key: 'cityname',
          valuetype: 'boolean',
          value: true,
          changed: [
            { value: true, keys: ['fontColor', 'fontSize'], attr: { disabled: false } },
            { value: false, keys: ['fontColor', 'fontSize'], attr: { disabled: true } }
          ]
        },
        {
          label: 'fontColor',
          key: 'fontColor',
          valuetype: 'color',
          value: '#000000',
          disabled: false
        },
        {
          label: 'fontSize',
          key: 'fontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 10,
          max: 100,
          disabled: false
        },
        {
          label: 'formatterNum',
          key: 'formatterNum',
          valuetype: 'numf',
          value: false,
          disabled: false
        },
        {
          label: 'initJs',
          key: 'initJs',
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
      groupname: 'map',
      items: [
        {
          label: 'mapScale',
          key: 'mapScale',
          valuetype: 'number',
          value: 1,
          step: 0.05,
          min: 0.1,
          max: 2
        },
        {
          label: 'transformX',
          key: 'transformX',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: -50,
          max: 50
        },
        {
          label: 'transformY',
          key: 'transformY',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: -50,
          max: 50
        },
        {
          label: 'mapcolor',
          key: 'mapcolor',
          valuetype: 'color',
          value: '#d0cece'
        },
        {
          label: 'mapcolorconfig',
          key: 'mapcolorconfig',
          valuetype: 'textarea',
          value: '{}'
        },
        {
          label: 'shadowcolor',
          key: 'shadowcolor',
          valuetype: 'color',
          value: 'rgb(184, 196, 203)'
        },
        {
          label: 'shadowValue',
          key: 'shadowValue',
          valuetype: 'number',
          value: 5,
          step: 1,
          min: 0,
          max: 10
        },
        {
          label: 'strokecolor',
          key: 'strokecolor',
          valuetype: 'color',
          value: '#8c7474'
        },
        {
          label: 'strokewcolor',
          key: 'strokewcolor',
          valuetype: 'color',
          value: '#8c7474'
        },
        {
          label: 'maptextconfig',
          key: 'maptextconfig',
          valuetype: 'textarea',
          value: '{"河北省": {"x": -5,"y": 25},"天津市": {"y":5},"澳门特别行政区": {"x":-20,"y":25},"香港特别行政区": {"x":20,"y":10},"广东省": {"x":0,"y":8},"山西省": {"y":20}}'
        }
      ]
    },
    {
      groupname: 'bubble',
      items: [
        {
          label: 'bubbleBling',
          key: 'bubbleBling',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'bubbleStyle',
          key: 'bubbleStyle',
          valuetype: 'select',
          value: '',
          options: [
            {
              label: i18n.t('bubbleStyle.def'),
              value: ''
            },
            {
              label: i18n.t('bubbleStyle.def1'),
              value: '1'
            },
            {
              label: i18n.t('bubbleStyle.def2'),
              value: '2'
            }
          ]
        },
        {
          label: 'bubbleStartColor',
          key: 'bubbleStartColor',
          valuetype: 'color',
          value: '#00ff00'
        },
        {
          label: 'bubbleStopColor',
          key: 'bubbleStopColor',
          valuetype: 'color',
          value: '#ff0000'
        },
        {
          label: 'bubblecolorconfig',
          key: 'bubblecolorconfig',
          valuetype: 'textarea',
          value: '{}'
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
            { value: true, keys: ['drillfields'], attr: { disabled: false } },
            { value: false, keys: ['drillfields'], attr: { disabled: true, value: [] } }
          ]
        },
        {
          label: 'drillfields',
          key: 'drillfields',
          valuetype: 'dselect',
          value: [],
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
        }, {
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
      maptree: 'china',
      mapScale: 1,
      transformX: 0,
      transformY: 0,
      bubbleStyle: '',
      warnvalue: 0,
      mapcolor: '#d0cece',
      cityname: true,
      fontColor: '#000000',
      fontSize: 12,
      shadowValue: 5,
      shadowcolor: 'rgb(184, 196, 203)',
      strokewcolor: '#8c7474',
      strokecolor: '#8c7474',
      bubbleBling: false,
      bubbleStartColor: '#00ff00',
      bubbleStopColor: '#ff0000',
      formatterNum: false,
      drillable: false,
      drillfields: [],
      jumpable: false,
      jumpConfigs: [],
      linkageable: false,
      linkageConfigs: [],
      mapjsonurl: '',
      dataOrderAble: true,
      nodataAble: false,
      initJs: ''
    }

    return result
  }
}
