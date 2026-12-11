import i18n from '@/lang'

export default {
  type: 'kaoheState',
  title: i18n.t('charts.kaoheState.title'),
  desc: [i18n.t('charts.kaoheState.c')],
  icon: 'bes-kaohezhuangtaitu',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 3,
  colorMin: 0,
  colorMax: 0,
  componentType: 'kaoheStateChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'field',
      items: [
        {
          label: 'titleField',
          key: 'titleField',
          valuetype: 'text',
          value: ''
        }
      ]
    },
    {
      groupname: 'basic',
      items: [
        {
          label: 'titleFontSize',
          key: 'titleFontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 10,
          max: 100
        },
        {
          label: 'titleColor',
          key: 'titleColor',
          valuetype: 'color',
          value: '#fff'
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
          label: 'rowheight',
          key: 'rowheight',
          valuetype: 'number',
          value: 90,
          step: 5,
          min: 25,
          max: 300
        },
        {
          label: 'hdirect',
          key: 'hdirect',
          valuetype: 'select',
          value: 'flex-start',
          options: [
            {
              label: i18n.t('charts.attrs.center'),
              value: 'center'
            },
            {
              label: i18n.t('charts.attrs.left'),
              value: 'flex-start'
            },
            {
              label: i18n.t('charts.attrs.right'),
              value: 'flex-end'
            }
          ]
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
          label: 'kaoheset',
          key: 'kaoheset',
          valuetype: 'kaoheset',
          value: ''
        },
        {
          label: 'kaoherowset',
          key: 'kaoherowset',
          valuetype: 'kaoherowset',
          value: ''
        },
        {
          label: 'detailShowLast',
          key: 'detailShowLast',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'kaohedialogColor',
          key: 'kaohedialogColor',
          valuetype: 'color',
          value: 'rgb(0, 186, 255)'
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
      kaoherowset: '',
      titleColor: '#fff',
      titleFontSize: 12,
      formatterNum: false,
      columncount: 3,
      direct: 'center',
      rowheight: 90,
      fontSize: 12,
      kaoheset: '',
      hdirect: 'flex-start',
      titleField: '',
      borderRadius: 5,
      detailShowLast: false,
      kaohedialogColor: 'rgb(0, 186, 255)'
    }

    return result
  }
}
