import i18n from '@/lang'

export default {
  type: 'zuzhijiagou',
  title: i18n.t('charts.zuzhijiagou.title'),
  desc: [i18n.t('charts.zuzhijiagou.d'), i18n.t('charts.zuzhijiagou.m')],
  icon: 'bes-zuzhijigoutu',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'echartsChart',
  needdata: true,
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'field',
      items: [
        {
          label: 'treetype',
          key: 'treetype',
          valuetype: 'select',
          value: 'horizontal',
          options: [
            {
              label: i18n.t('charts.title.zy'),
              value: 'horizontal'
            },
            {
              label: i18n.t('charts.title.sx'),
              value: 'vertical'
            }
          ]
        },
        {
          label: 'treelock',
          key: 'treelock',
          valuetype: 'select',
          value: true,
          options: [
            {
              label: i18n.t('charts.title.locked'),
              value: false
            },
            {
              label: i18n.t('charts.title.unlocked'),
              value: true
            }
          ]
        },
        {
          label: 'rootnum',
          key: 'rootnum',
          valuetype: 'text',
          value: '0'
        },
        {
          label: 'rootid',
          key: 'rootid',
          valuetype: 'text',
          value: '1'
        },
        {
          label: 'id',
          key: 'id',
          valuetype: 'text',
          value: 'id'
        },
        {
          label: 'pid',
          key: 'pid',
          valuetype: 'text',
          value: 'pid'
        },
        {
          label: 'name',
          key: 'name',
          valuetype: 'text',
          value: 'name'
        },
        {
          label: 'position',
          key: 'position',
          valuetype: 'text',
          value: 'position'
        },
        {
          label: 'icon',
          key: 'icon',
          valuetype: 'text',
          value: 'icon'
        },
        {
          label: 'status',
          key: 'status',
          valuetype: 'text',
          value: 'status'
        }
      ]
    },
    {
      groupname: 'basic',
      items: [
        {
          label: 'boxWidth',
          key: 'boxWidth',
          valuetype: 'text',
          value: '100'
        },
        {
          label: 'boxHeight',
          key: 'boxHeight',
          valuetype: 'text',
          value: '150'
        },
        {
          label: 'iconWidth',
          key: 'iconWidth',
          valuetype: 'text',
          value: '80'
        },
        {
          label: 'iconHeight',
          key: 'iconHeight',
          valuetype: 'text',
          value: '95'
        },
        {
          label: 'namefontSize',
          key: 'namefontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 10,
          max: 100
        },
        {
          label: 'namefontColor',
          key: 'namefontColor',
          valuetype: 'color',
          value: '#333'
        },
        {
          label: 'positionfontSize',
          key: 'positionfontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 10,
          max: 100
        },
        {
          label: 'positionfontColor',
          key: 'positionfontColor',
          valuetype: 'color',
          value: '#333'
        },
        {
          label: 'lineColor',
          key: 'lineColor',
          valuetype: 'color',
          value: 'rgba(0,79,231,0.4)'
        },
        {
          label: 'backgroundColor',
          key: 'backgroundColor',
          valuetype: 'color',
          value: 'rgb(42,175,255)'
        },
        {
          label: 'borderColor',
          key: 'borderColor',
          valuetype: 'color',
          value: 'rgb(42,175,255)'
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
      rootid: '1',
      id: 'id',
      pid: 'pid',
      name: 'name',
      icon: 'icon',
      position: 'position',
      boxWidth: 100,
      boxHeight: 150,
      iconWidth: 80,
      iconHeight: 95,
      namefontSize: 12,
      namefontColor: '#333',
      positionfontSize: 12,
      positionfontColor: '#333',
      lineColor: 'rgba(0, 79, 231, 0.4)',
      backgroundColor: 'rgb(42,175,255)',
      borderColor: 'rgb(42,175,255)',
      status: 'status',
      keyset: '',
      drillable: false,
      drillfields: [],
      nodataAble: false
    }

    return result
  }
}
