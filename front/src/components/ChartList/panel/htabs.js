import i18n from '@/lang'

export default {
  type: 'htabs',
  title: i18n.t('charts.htabs.title'),
  desc: [i18n.t('charts.htabs.d'), i18n.t('charts.htabs.m')],
  icon: 'bes-htab',
  dMin: 1,
  dMax: 1,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'htabsChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'field',
      items: [
        {
          label: 'subtitlefield',
          key: 'subtitlefield',
          valuetype: 'text',
          value: ''
        }

      ]
    },
    {
      groupname: 'basic',
      items: [
        {
          label: 'width',
          key: 'width',
          valuetype: 'number',
          value: 120,
          step: 1,
          min: 20,
          max: 300
        },
        {
          label: 'rowheight',
          key: 'rowheight',
          valuetype: 'number',
          value: 50,
          step: 5,
          min: 25,
          max: 300
        },
        {
          label: 'vdirect',
          key: 'vdirect',
          valuetype: 'select',
          value: 'flex-start',
          options: [
            {
              label: i18n.t('charts.attrs.center'),
              value: 'center'
            },
            {
              label: i18n.t('charts.attrs.top'),
              value: 'flex-start'
            },
            {
              label: i18n.t('charts.attrs.bottom'),
              value: 'flex-end'
            }
          ]
        },
        {
          label: 'borderRadius',
          key: 'borderRadius',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: 0,
          max: 100
        },
        {
          label: 'marginTop',
          key: 'marginTop',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: -20,
          max: 20
        },
        {
          label: 'fontSize',
          key: 'fontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 10,
          max: 100
        },
        {
          label: 'color',
          key: 'color',
          valuetype: 'color',
          value: '#333',
          disabled: false
        },
        {
          label: 'activeColor',
          key: 'activeColor',
          valuetype: 'color',
          value: '#fff',
          disabled: false
        },
        {
          label: 'bgColor',
          key: 'bgColor',
          valuetype: 'color',
          value: '#409fff',
          disabled: false
        },
        {
          label: 'bgActiveColor',
          key: 'bgActiveColor',
          valuetype: 'color',
          value: '#ff0000',
          disabled: false
        },
        {
          label: 'bgImage',
          key: 'bgImage',
          valuetype: 'text',
          value: '',
          disabled: false
        },
        {
          label: 'activeBgImage',
          key: 'activeBgImage',
          valuetype: 'text',
          value: '',
          disabled: false
        },
        {
          label: 'leftTransSize',
          key: 'leftTransSize',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: -100,
          max: 100
        },
        {
          label: 'showarrow',
          key: 'showarrow',
          valuetype: 'boolean',
          value: true
        },
        {
          label: 'waitloadingtime',
          key: 'waitloadingtime',
          valuetype: 'number',
          value: 2,
          step: 1,
          min: 0,
          max: 20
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
            { value: true, keys: ['autointerval', 'autoLoop', 'firstok','enableTimer'], attr: { disabled: false } },
            { value: false, keys: ['autointerval', 'autoLoop', 'firstok','enableTimer'], attr: { disabled: true } },
            { value: false, keys: ['enableTimer'], attr: { value: false } },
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
          label: 'enableTimer',
          key: 'enableTimer',
          valuetype: 'boolean',
          value: false,
          disabled: true,
          changed: [
            { value: true, keys: ['autointerval'], attr: { disabled: true } },
            { value: false, keys: ['autointerval'], attr: { disabled: false } }
          ]
        }
        , {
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
    return result
  },
  defaultConfig: () => {
    let result = {
      waitloadingtime: 1,
      showarrow: true,
      autoLoop: true,
      autoClickEnable: false,
      firstok: false,
      autointerval: 5,
      enableTimer:false,
      columncount: 3,
      rowheight: 50,
      fontSize: 12,
      color: '#333',
      activeColor: '#fff',
      bgColor: '#409fff',
      bgActiveColor: '#ff0000',
      borderRadius: 0,
      activeBgImage: '',
      bgImage: '',
      leftTransSize: 0,
      subtitlefield: '',
      marginTop: 0,
      vdirect: 'flex-start',
      width: 120
    }

    return result
  }
}
