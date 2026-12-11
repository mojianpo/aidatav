import i18n from '@/lang'

export default {
  type: 'liushuixian',
  title: i18n.t('charts.liushuixian.title'),
  desc: [i18n.t('charts.liushuixian.d'), i18n.t('charts.liushuixian.m')],
  icon: 'bes-liushuixian',
  dMin: 1,
  dMax: -1,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'liushuixianChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'rowwidth',
          key: 'rowwidth',
          valuetype: 'number',
          value: 5,
          step: 1,
          min: 1,
          max: 50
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
          label: 'messagesize',
          key: 'messagesize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'messagecolor',
          key: 'messagecolor',
          valuetype: 'color',
          value: '#666'
        },
        {
          label: 'modelsize',
          key: 'modelsize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'modelcolor',
          key: 'modelcolor',
          valuetype: 'color',
          value: '#666'
        },
        {
          label: 'stinfo',
          key: 'stinfo',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'sttooltip',
          key: 'sttooltip',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'modelrows',
          key: 'modelrows',
          valuetype: 'select',
          value: i18n.t('charts.liushuixian.first'),
          options: [
            {
              label: i18n.t('charts.liushuixian.first'),
              value: 'first'
            },
            {
              label: i18n.t('charts.liushuixian.last'),
              value: 'last'
            },
            {
              label: i18n.t('charts.liushuixian.all'),
              value: 'all'
            }
          ]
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
      label: 'm',
      type: 'm'
    })
    return result
  },
  defaultConfig: () => {
    let result = {
      rowwidth: 5,
      linewidth: 50,
      nodewidth: 50,
      namesize: 12,
      namecolor: '#666',
      stinfo: '',
      sttooltip: '',
      modelrows: 'first',
      messagesize: 12,
      messagecolor: '#666',
      modelsize: 12,
      modelcolor: '#666',
      nodataAble: false
    }

    return result
  }
}
