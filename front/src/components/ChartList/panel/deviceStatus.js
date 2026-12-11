import i18n from '@/lang'

export default {
  type: 'deviceStatus',
  title: i18n.t('charts.deviceStatus.title'),
  desc: [i18n.t('charts.deviceStatus.d'), i18n.t('charts.deviceStatus.m')],
  icon: 'bes-shebeizhuangtai',
  dMin: 1,
  dMax: 1,
  mMin: 1,
  mMax: 1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'deviceStatusChart',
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
          value: 150,
          step: 5,
          min: 100,
          max: 400
        },
        {
          label: 'rybset',
          key: 'rybset',
          valuetype: 'rybset',
          value: ''
        },
        {
          label: 'cirnamecolor',
          key: 'cirnamecolor',
          valuetype: 'color',
          value: '#fff'
        },
        {
          label: 'cirvaluecolor',
          key: 'cirvaluecolor',
          valuetype: 'color',
          value: '#fff'
        },
        {
          label: 'cirnamesize',
          key: 'cirnamesize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 10,
          max: 50
        },
        {
          label: 'cirvaluesize',
          key: 'cirvaluesize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 10,
          max: 50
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
      groupname: 'auto',
      items: [
        {
          label: 'autoClickEnable',
          key: 'autoClickEnable',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['autointerval', 'autoLoop', 'firstok'], attr: { disabled: false } },
            { value: false, keys: ['autointerval', 'autoLoop', 'firstok'], attr: { disabled: true } }
          ]
        },
        {
          label: 'autointerval',
          key: 'autointerval',
          valuetype: 'number',
          value: 5,
          step: 1,
          min: 1,
          max: 30,
          disabled: true
        }, {
          label: 'autoLoop',
          key: 'autoLoop',
          valuetype: 'boolean',
          value: true,
          disabled: true
        },
        {
          label: 'firstok',
          key: 'firstok',
          valuetype: 'boolean',
          value: false,
          disabled: true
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
      formatterNum: false,
      columncount: 3,
      rowheight: 150,
      cardSet: '',
      cirnamecolor: '#fff',
      cirvaluecolor: '#fff',
      cirnamesize: 12,
      cirvaluesize: 12,
      nodataAble: false
    }

    return result
  }
}
