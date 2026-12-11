import i18n from '@/lang'

export default {
  type: 'statuStatistic',
  title: i18n.t('charts.statuStatistic.title'),
  desc: [i18n.t('charts.statuStatistic.c')],
  icon: 'bes-jiankangtongji',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 3,
  cMax: 3,
  colorMin: 0,
  colorMax: 0,
  componentType: 'statuStatisticChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'columncount',
          key: 'columncount',
          valuetype: 'number',
          value: 3,
          step: 1,
          min: 1,
          max: 12
        },

        {
          label: 'rowheight',
          key: 'rowheight',
          valuetype: 'number',
          value: 300,
          step: 1,
          min: 50,
          max: 1000
        },
        {
          label: 'formatterNum',
          key: 'formatterNum',
          valuetype: 'numf',
          value: false,
          disabled: false
        },

        {
          label: 'nameSize',
          key: 'nameSize',
          valuetype: 'number',
          value: 18,
          step: 1,
          min: 8,
          max: 100
        },
        {
          label: 'nameBold',
          key: 'nameBold',
          valuetype: 'boolean',
          value: false
        },

        {
          label: 'numminlen',
          key: 'numminlen',
          valuetype: 'number',
          value: 3,
          step: 1,
          min: 1,
          max: 10
        },
        {
          label: 'numfontSize',
          key: 'numfontSize',
          valuetype: 'number',
          value: 30,
          step: 1,
          min: 8,
          max: 100
        },
        {
          label: 'lifontSize',
          key: 'lifontSize',
          valuetype: 'number',
          value: 30,
          step: 1,
          min: 8,
          max: 100
        },
        {
          label: 'nameColor',
          key: 'nameColor',
          valuetype: 'color',
          value: 'rgb(0, 230, 118)'
        },
        {
          label: 'numColor',
          key: 'numColor',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'liColor',
          key: 'liColor',
          valuetype: 'color',
          value: 'rgb(0, 230, 118)'
        },
        {
          label: 'nameLeft',
          key: 'nameLeft',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: 0,
          max: 100
        },
        {
          label: 'numLeft',
          key: 'numLeft',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: 0,
          max: 100
        },
        {
          label: 'liLeft',
          key: 'liLeft',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: 0,
          max: 100
        },
        {
          label: 'nameTop',
          key: 'nameTop',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: 0,
          max: 100
        },
        {
          label: 'numTop',
          key: 'numTop',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: 0,
          max: 100
        },
        {
          label: 'liTop',
          key: 'liTop',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: 0,
          max: 100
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
      label: 'c',
      type: 'c'
    })
    return result
  },
  defaultConfig: () => {
    let result = {
      columncount: 3,
      rowheight: 300,
      formatterNum: false,
      numminlen: 3,
      numColor: '',
      numfontSize: 30,
      nameColor: 'rgb(0, 230, 118)',
      nameBold: false,
      nameSize: 18,
      lifontSize: 30,
      liColor: 'rgb(0, 230, 118)',
      nameLeft: 0,
      numLeft: 0,
      liLeft: 0,
      nameTop: 0,
      numTop: 0,
      liTop: 0,
      nodataAble: false
    }

    return result
  }
}
