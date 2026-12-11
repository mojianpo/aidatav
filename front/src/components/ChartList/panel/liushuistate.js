import i18n from '@/lang'

export default {
  type: 'liushuistate',
  title: i18n.t('charts.liushuistate.title'),
  desc: [i18n.t('charts.liushuistate.d'), i18n.t('charts.liushuistate.m')],
  icon: 'bes-liushuizhuangtai',
  dMin: 2,
  dMax: 2,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'liushuistateChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'rowwidth',
          key: 'rowwidth',
          valuetype: 'number',
          value: 120,
          step: 1,
          min: 60,
          max: 300
        },
        {
          label: 'linewidth',
          key: 'linewidth',
          valuetype: 'number',
          value: 50,
          step: 1,
          min: 30,
          max: 300
        },
        {
          label: 'nodewidth',
          key: 'nodewidth',
          valuetype: 'number',
          value: 50,
          step: 1,
          min: 30,
          max: 300
        },
        {
          label: 'namesize',
          key: 'namesize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'namecolor',
          key: 'namecolor',
          valuetype: 'color',
          value: '#666'
        },
        {
          label: 'icon0',
          key: 'icon0',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'icon1',
          key: 'icon1',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'lineicon',
          key: 'lineicon',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'alarmvalue',
          key: 'alarmvalue',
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
    return result
  },
  defaultConfig: () => {
    let result = {
      rowwidth: 120,
      linewidth: 50,
      nodewidth: 50,
      namesize: 12,
      namecolor: '#666',
      alarmvalue: '',
      nodataAble: false
    }
    return result
  }
}
