import i18n from '@/lang'

export default {
  type: 'baifenbiyibiaopan',
  title: i18n.t('charts.baifenbiyibiaopan.title'),
  desc: [i18n.t('charts.baifenbiyibiaopan.d'), i18n.t('charts.baifenbiyibiaopan.m')],
  icon: 'bes-baifenbiyibiaopan',
  dMin: 1,
  dMax: 1,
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
          label: 'floatIntType',
          key: 'floatIntType',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'bigPosX',
          key: 'bigPosX',
          valuetype: 'number',
          value: 50,
          step: 1,
          min: 0,
          max: 100
        },
        {
          label: 'bigPosY',
          key: 'bigPosY',
          valuetype: 'number',
          value: 50,
          step: 1,
          min: 0,
          max: 100
        },
        {
          label: 'spaceCenterX',
          key: 'spaceCenterX',
          valuetype: 'number',
          value: 33,
          step: 1,
          min: 0,
          max: 50
        },
        {
          label: 'spaceCenterY',
          key: 'spaceCenterY',
          valuetype: 'number',
          value: 10,
          step: 1,
          min: 0,
          max: 50
        },
        {
          label: 'bigRadius',
          key: 'bigRadius',
          valuetype: 'number',
          value: 30,
          step: 1,
          min: 0,
          max: 100
        },
        {
          label: 'smallRadius',
          key: 'smallRadius',
          valuetype: 'number',
          value: 15,
          step: 1,
          min: 0,
          max: 100
        },
        {
          label: 'bigFont',
          key: 'bigFont',
          valuetype: 'number',
          value: 40,
          step: 1,
          min: 0,
          max: 100
        },
        {
          label: 'smallFont',
          key: 'smallFont',
          valuetype: 'number',
          value: 25,
          step: 1,
          min: 0,
          max: 100
        },
        {
          label: 'bigSplitLinelen',
          key: 'bigSplitLinelen',
          valuetype: 'number',
          value: 25,
          step: 1,
          min: 0,
          max: 100
        },
        {
          label: 'smallSplitLinelen',
          key: 'smallSplitLinelen',
          valuetype: 'number',
          value: 20,
          step: 1,
          min: 0,
          max: 100
        },
        {
          label: 'bigTitleFontSize',
          key: 'bigTitleFontSize',
          valuetype: 'number',
          value: 20,
          step: 1,
          min: 0,
          max: 100
        },
        {
          label: 'smallTitleFontSize',
          key: 'smallTitleFontSize',
          valuetype: 'number',
          value: 15,
          step: 1,
          min: 0,
          max: 100
        },
        {
          label: 'bigTitleFontPos',
          key: 'bigTitleFontPos',
          valuetype: 'number',
          value: 60,
          step: 1,
          min: 0,
          max: 150
        },
        {
          label: 'smallTitleFontPos',
          key: 'smallTitleFontPos',
          valuetype: 'number',
          value: 70,
          step: 1,
          min: 0,
          max: 150
        },
        {
          label: 'bigTitleFontColor',
          key: 'bigTitleFontColor',
          valuetype: 'color',
          value: '#fff'
        },
        {
          label: 'smallTitleFontColor',
          key: 'smallTitleFontColor',
          valuetype: 'color',
          value: '#f60000'
        },

        {
          label: 'centerColorTop',
          key: 'centerColorTop',
          valuetype: 'color',
          value: '#00f0ff'
        },
        {
          label: 'centerColorBottom',
          key: 'centerColorBottom',
          valuetype: 'color',
          value: '#00f0ff'
        },

        {
          label: 'ringColor',
          key: 'ringColor',
          valuetype: 'text',
          value: '#6dfbff,#6dfbff,#6dfbff'
        },
        {
          label: 'formatterStr',
          key: 'formatterStr',
          valuetype: 'text',
          value: '使用率'
        },
        {
          label: 'formatterNum',
          key: 'formatterNum',
          valuetype: 'numf',
          value: false,
          disabled: false
        },
        {
          label: 'unit',
          key: 'unit',
          valuetype: 'text',
          value: '%'
        },
        {
          label: 'customOption',
          key: 'customOption',
          valuetype: 'textarea',
          value: 'return {}'
        },
        {
          label: 'customdataJson',
          key: 'customdataJson',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'formulasimpleset',
          key: 'formulasimpleset',
          valuetype: 'formulasimpleset',
          value: ''
        },
        {
          label: 'nodataAble',
          key: 'nodataAble',
          valuetype: 'boolean',
          value: false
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
      floatIntType: false,
      formatterNum: false,
      customOption: 'return {}',
      spaceCenterX: 33,
      spaceCenterY: 10,
      bigRadius: 30,
      smallRadius: 15,
      bigFont: 40,
      smallFont: 25,
      bigSplitLinelen: 25,
      smallSplitLinelen: 20,
      bigTitleFontSize: 20,
      smallTitleFontSize: 15,
      bigTitleFontPos: 60,
      smallTitleFontPos: 70,
      bigTitleFontColor: '#fff',
      smallTitleFontColor: '#f60000',
      formatterStr: '使用率',
      ringColor: '#6dfbff,#6dfbff,#6dfbff',
      unit: '%',
      bigPosX: 50,
      bigPosY: 50,
      formulasimpleset: '',
      centerColorTop: '#00f0ff',
      centerColorBottom: '#00f0ff',
      nodataAble: false
    }

    return result
  }
}
