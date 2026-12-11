import i18n from '@/lang'

export default {
  type: 'zhibiaolist',
  title: i18n.t('charts.zhibiaolist.title'),
  desc: [i18n.t('charts.zhibiaolist.d'), i18n.t('charts.zhibiaolist.m')],
  icon: 'bes-zhibiaoliebiao',
  dMin: 1,
  dMax: 1,
  mMin: 1,
  mMax: -1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  needdata: true,
  componentType: 'zhibiaolistChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'showNo',
          key: 'showNo',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['xuhaotitle', 'xuhaostyle', 'xuhaoColor', 'xuhaodirection'], attr: { disabled: false } },
            { value: false, keys: ['xuhaotitle', 'xuhaostyle', 'xuhaoColor', 'xuhaodirection'], attr: { disabled: true } }
          ]
        },
        {
          label: 'xuhaotitle',
          key: 'xuhaotitle',
          valuetype: 'text',
          value: 'No.',
          disabled: false
        },
        {
          label: 'xuhaostyle',
          key: 'xuhaostyle',
          valuetype: 'textarea',
          value: '{ "border": "1px solid transparent","padding": "10px","margin-right": "10px"}',
          disabled: false
        },
        {
          label: 'xuhaoColor',
          key: 'xuhaoColor',
          valuetype: 'color',
          value: '#409fff',
          disabled: false
        },
        {
          label: 'rowheight',
          key: 'rowheight',
          valuetype: 'number',
          value: 40,
          step: 1,
          min: 20,
          max: 200
        },
        {
          label: 'leftWidth',
          key: 'leftWidth',
          valuetype: 'number',
          value: 50,
          step: 1,
          min: 1,
          max: 100
        },
        {
          label: 'spaceCenterY',
          key: 'spaceCenterY',
          valuetype: 'number',
          value: 50,
          step: 1,
          min: 1,
          max: 300
        },
        {
          label: 'rowbgimage',
          key: 'rowbgimage',
          valuetype: 'textarea',
          value: ''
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
          label: 'labelPadding',
          key: 'labelPadding',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'valuefontSize',
          key: 'valuefontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'valuecolor',
          key: 'valuecolor',
          valuetype: 'color',
          value: '#666'
        },
        {
          label: 'valuePadding',
          key: 'valuePadding',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'rowPaddingBottom',
          key: 'rowPaddingBottom',
          valuetype: 'number',
          value: 10,
          step: 1,
          min: 0,
          max: 100
        },
        {
          label: 'unit',
          key: 'unit',
          valuetype: 'text',
          value: '',
          disabled: false
        },
        {
          label: 'valuehdirect',
          key: 'valuehdirect',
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
          label: 'autoScroll',
          key: 'autoScroll',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'formatterNum',
          key: 'formatterNum',
          valuetype: 'numf',
          value: false,
          disabled: false,
          changed: [
            { value: 'numberK', keys: ['lang'], attr: { disabled: false } },
            { value: 'number10K', keys: ['lang'], attr: { disabled: false } },
            { value: 'number100M', keys: ['lang'], attr: { disabled: false } },
            { value: 'timeMS', keys: ['lang'], attr: { disabled: false } },
            { value: 'timeS', keys: ['lang'], attr: { disabled: false } },
            { value: 'timeM', keys: ['lang'], attr: { disabled: false } },
            { value: 'timeH', keys: ['lang'], attr: { disabled: false } },
            { value: 'KB', keys: ['lang'], attr: { disabled: false } },
            { value: 'MB', keys: ['lang'], attr: { disabled: false } },
            { value: 'GB', keys: ['lang'], attr: { disabled: false } },
            { value: 'TB', keys: ['lang'], attr: { disabled: false } }
          ],
          options: [
            {
              label: 'numberK',
              value: 'numberK'
            },
            {
              label: 'number10K',
              value: 'number10K'
            },
            {
              label: 'number100M',
              value: 'number100M'
            },
            {
              label: 'timeMS',
              value: 'timeMS'
            },
            {
              label: 'timeS',
              value: 'timeS'
            },
            {
              label: 'timeM',
              value: 'timeM'
            },
            {
              label: 'timeH',
              value: 'timeH'
            },
            {
              label: 'KB',
              value: 'KB'
            },
            {
              label: 'MB',
              value: 'MB'
            },
            {
              label: 'GB',
              value: 'GB'
            },
            {
              label: 'TB',
              value: 'TB'
            }
          ]
        },
        {
          label: 'lang',
          key: 'lang',
          valuetype: 'select',
          value: 'en',
          disabled: true,
          options: [
            {
              label:'EN',
              value: 'en'
            },
            {
              label: 'ZH',
              value: 'zh'
            },
          ]
        },
        {
          label: 'statusQuanEnable',
          key: 'statusQuanEnable',
          valuetype: 'boolean',
          value: false,
          disabled: false,
          changed: [
            { value: true, keys: ['statusQuanColorJs'], attr: { disabled: false } },
            { value: false, keys: ['statusQuanColorJs'], attr: { disabled: true } },
            { value: true, keys: ['showStatusQuanEnable'], attr: { disabled: false } },
            { value: false, keys: ['showStatusQuanEnable'], attr: { disabled: true } }
          ]
        },
        {
          label: 'showStatusQuanEnable',
          key: 'showStatusQuanEnable',
          valuetype: 'boolean',
          value: true,
          disabled: false
        },
        {
          label: 'statusQuanColorJs',
          key: 'statusQuanColorJs',
          valuetype: 'textarea',
          value: 'return "red"',
          disabled: false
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
      labelfontSize: 12,
      leftWidth: 50,
      spaceCenterY: 50,
      labelcolor: '#666',
      valuefontSize: 12,
      valuecolor: '#666',
      rowbgimage: '',
      labelPadding: '',
      valuePadding: '',
      rowheight: 50,
      formatterNum: false,
      statusQuanEnable: false,
      autoScroll: false,
      rowPaddingBottom: 10,
      unit: '',
      valuehdirect: 'flex-start',
      statusQuanColorJs: 'return "red"',
      nodataAble: false
    }

    return result
  }
}
