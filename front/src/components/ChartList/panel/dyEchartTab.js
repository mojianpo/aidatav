import i18n from '@/lang'

export default {
  type: 'dyEchartTab',
  title: i18n.t('charts.dyEchartTab.title'),
  desc: [i18n.t('charts.dyEchartTab.d'), i18n.t('charts.dyEchartTab.m')],
  icon: 'bes-echarts_tab',
  dMin: 0,
  dMax: -1,
  mMin: 0,
  mMax: -1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'echartsTabChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'functionJs',
          key: 'functionJs',
          valuetype: 'textarea',
          value: 'return []'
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
      groupname: 'tab',
      items: [
        {
          label: 'bgcolor',
          key: 'bgcolor',
          valuetype: 'color',
          value: 'rgba(0,119,160,0.2)'
        },
        {
          label: 'bgactcolor',
          key: 'bgactcolor',
          valuetype: 'color',
          value: '#00c9d3'
        },
        {
          label: 'loopTab',
          key: 'loopTab',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['interval'], attr: { disabled: false } },
            { value: false, keys: ['interval'], attr: { disabled: true } }
          ]
        },
        {
          label: 'interval',
          key: 'interval',
          valuetype: 'number',
          value: 3,
          step: 1,
          min: 1,
          max: 60,
          disabled: false
        },
        {
          label: 'tabprecent',
          key: 'tabprecent',
          valuetype: 'number',
          value: 10,
          step: 1,
          min: 0,
          max: 100
        },
        {
          label: 'tabheight',
          key: 'tabheight',
          valuetype: 'number',
          value: 30,
          step: 5,
          min: 25,
          max: 100
        },
        {
          label: 'transx',
          key: 'transx',
          valuetype: 'number',
          value: -15,
          step: 0.5,
          min: -50,
          max: 0
        },
        {
          label: 'tabFontSize',
          key: 'tabFontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'tabcolor',
          key: 'tabcolor',
          valuetype: 'color',
          value: '#f2f2f2'
        },
        {
          label: 'tabactcolor',
          key: 'tabactcolor',
          valuetype: 'color',
          value: '#003768'
        }
      ]
    }, {
      groupname: 'interaction',
      items: [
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
      tabheight: 30,
      transx: -15,
      tabprecent: 10,
      tabFontSize: 12,
      tabactcolor: '#003768',
      tabcolor: '#f2f2f2',
      bgcolor: 'rgba(0,119,160,0.2)',
      bgactcolor: '#00c9d3',
      functionJs: 'return []',
      nodataAble: false
    }

    return result
  }
}
