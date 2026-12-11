import i18n from '@/lang'

export default {
  type: 'treemenu',
  title: i18n.t('charts.treemenu.title'),
  desc: [i18n.t('charts.treemenu.d'), i18n.t('charts.treemenu.m')],
  icon: 'bes-treemenu',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'treemenuChart',
  needdata: true,
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'field',
      items: [
        {
          label: 'srcdataEnable',
          key: 'srcdataEnable',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['rootid', 'id', 'pid', 'name', 'key', 'status'], attr: { disabled: true } },
            { value: false, keys: ['rootid', 'id', 'pid', 'name', 'key', 'status'], attr: { disabled: false } }
          ]
        },
        {
          label: 'rootid',
          key: 'rootid',
          valuetype: 'text',
          value: '0',
          disabled: false
        },
        {
          label: 'id',
          key: 'id',
          valuetype: 'text',
          value: 'id',
          disabled: false
        },
        {
          label: 'pid',
          key: 'pid',
          valuetype: 'text',
          value: 'pid',
          disabled: false
        },
        {
          label: 'treename',
          key: 'name',
          valuetype: 'text',
          value: 'name',
          disabled: false
        },
        {
          label: 'key',
          key: 'key',
          valuetype: 'text',
          value: 'key',
          disabled: false
        },
        {
          label: 'status',
          key: 'status',
          valuetype: 'text',
          value: 'status',
          disabled: false
        }
      ]
    },
    {
      groupname: 'basic',
      items: [
        {
          label: 'leafStateEnable',
          key: 'leafStateEnable',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['errorStatusValue'], attr: { disabled: false } },
            { value: false, keys: ['errorStatusValue'], attr: { disabled: true } }
          ]
        },
        {
          label: 'errorStatusValue',
          key: 'errorStatusValue',
          valuetype: 'text',
          value: '1',
          disabled: false
        },
        {
          label: 'fontSize',
          key: 'fontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'dyLevelFontSizeAble',
          key: 'dyLevelFontSizeAble',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['dyLevelFontSize'], attr: { disabled: false } },
            { value: false, keys: ['dyLevelFontSize'], attr: { disabled: true } }
          ]
        },
        {
          label: 'dyLevelFontSize',
          key: 'dyLevelFontSize',
          valuetype: 'number',
          value: 1,
          step: 1,
          min: 1,
          max: 100,
          disabled: true
        },
        {
          label: 'expandLevel',
          key: 'expandLevel',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: 0,
          max: 10
        },
        {
          label: 'selectBgColor',
          key: 'selectBgColor',
          valuetype: 'color',
          value: '#4B6EEF'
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
      srcdataEnable: false,
      rootid: '0',
      id: 'id',
      pid: 'pid',
      name: 'name',
      icon: 'icon',
      status: 'status',
      errorStatusValue: '1',
      selectBgColor: '#4B6EEF',
      fontSize: 12,
      key: 'key',
      keyset: '',
      leafStateEnable: false,
      jumpable: false,
      jumpConfigs: [],
      autoClickEnable: false,
      autoLoop: true,
      autointerval: 5,
      firstok: false,
      dyLevelFontSize: 1,
      dyLevelFontSizeAble: false,
      expandLevel: 0,
      nodataAble: false
    }
    return result
  }
}
