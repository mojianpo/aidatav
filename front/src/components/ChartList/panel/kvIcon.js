import i18n from '@/lang'

export default {
  type: 'kvIcon',
  title: i18n.t('charts.kvIcon.title'),
  desc: [i18n.t('charts.kvIcon.d'), i18n.t('charts.kvIcon.m')],
  icon: 'bes-KVtubiaotu',
  dMin: 0,
  dMax: 2,
  mMin: 0,
  mMax: 1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'kvIconChart',
  colorFieldTypes: [],
  needdata: true,
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'valueAlign',
          key: 'valueAlign',
          valuetype: 'select',
          value: 'flex-start',
          options: [
            {
              label: i18n.t('charts.title.left'),
              value: 'flex-start'
            },
            {
              label: i18n.t('charts.title.right'),
              value: 'flex-end'
            },
            {
              label: i18n.t('charts.title.center'),
              value: 'center'
            }
          ]
        },
        {
          label: 'labelAlgin',
          key: 'labelAlgin',
          valuetype: 'select',
          value: 'flex-start',
          options: [
            {
              label: i18n.t('charts.title.left'),
              value: 'flex-start'
            },
            {
              label: i18n.t('charts.title.right'),
              value: 'flex-end'
            },
            {
              label: i18n.t('charts.title.center'),
              value: 'center'
            }
          ]
        },
        {
          label: 'iconPercent',
          key: 'iconPercent',
          valuetype: 'number',
          value: 50,
          step: 1,
          min: 0,
          max: 100,
        },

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
          label: 'topOffset',
          key: 'topOffset',
          valuetype: 'number',
          value: 35,
          step: 1,
          min: 0,
          max: 100
        },
        {
          label: 'ledAble',
          key: 'ledAble',
          valuetype: 'boolean',
          value: false,

        },
        {
          label: 'autoScroll',
          key: 'autoScroll',
          valuetype: 'boolean',
          value: false
        },

        {
          label: 'rowheight',
          key: 'rowheight',
          valuetype: 'number',
          value: 100,
          step: 5,
          min: 50,
          max: 300
        },
        {
          label: 'labelfontSize',
          key: 'labelfontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'labelcolor',
          key: 'labelcolor',
          valuetype: 'color',
          value: '#666'
        },
        {
          label: 'valuefontSize',
          key: 'valuefontSize',
          valuetype: 'number',
          value: 16,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'valuecolor',
          key: 'valuecolor',
          valuetype: 'color',
          value: '#333'
        },
        {
          label: 'unit',
          key: 'unit',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'borderwidth',
          key: 'borderwidth',
          valuetype: 'number',
          value: 2,
          step: 1,
          min: 0,
          max: 50
        },
        {
          label: 'bordercolor',
          key: 'bordercolor',
          valuetype: 'color',
          value: '#aaa'
        },
        {
          label: 'borderRadius',
          key: 'borderRadius',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 0,
          max: 200
        },
        {
          label: 'bgangle',
          key: 'bgangle',
          valuetype: 'number',
          value: 180,
          step: 1,
          min: 0,
          max: 360
        },
        {
          label: 'bgstartcolor',
          key: 'bgstartcolor',
          valuetype: 'color',
          value: '#ffffff'
        },
        {
          label: 'bgendcolor',
          key: 'bgendcolor',
          valuetype: 'color',
          value: '#E1F5FF'
        },
        {
          label: 'keyset',
          key: 'keyset',
          valuetype: 'keyssetbg',
          value: ''
        },
        {
          label: 'iconJs',
          key: 'iconJs',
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

    return result
  },
  defaultConfig: () => {
    let result = {
      valueAlign: 'flex-start',
      labelAlgin: 'flex-start',
      iconPercent: 50,
      columncount: 3,
      topOffset: 35,
      ledAble: false,
      rowheight: 100,
      labelfontSize: 12,
      labelcolor: '#666',
      valuefontSize: 16,
      valuecolor: '#333',
      borderwidth: 2,
      bordercolor: '#aaa',
      borderRadius: 12,
      bgangle: 180,
      bgstartcolor: '#ffffff',
      bgendcolor: '#E1F5FF',
      unit: '',
      keyset: '',
      iconJs: '',
      nodataAble: false,

    }

    return result
  }
}
