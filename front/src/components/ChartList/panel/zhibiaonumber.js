import i18n from '@/lang'

export default {
  type: 'zhibiaonumber',
  title: i18n.t('charts.zhibiaonumber.title'),
  desc: [i18n.t('charts.zhibiaonumber.d'), i18n.t('charts.zhibiaonumber.m')],
  icon: 'bes-zhibiaoshuzi',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: -1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'zhibiaonumberChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'kvdirect',
          key: 'kvdirect',
          valuetype: 'select',
          value: 'sx',
          options: [
            {
              label: i18n.t('charts.title.sx'),
              value: 'sx'
            },
            {
              label: i18n.t('charts.title.zy'),
              value: 'zy'
            }
          ],
          changed: [
            { value: 'zy', keys: ['labelprecent'], attr: { disabled: false } },
            { value: 'sx', keys: ['labelprecent'], attr: { disabled: true } }
          ]
        },
        {
          label: 'labelprecent',
          key: 'labelprecent',
          valuetype: 'number',
          value: 50,
          step: 1,
          min: 0,
          max: 100,
          disabled: true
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
          label: 'ledAble',
          key: 'ledAble',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['weimincount'], attr: { disabled: false } },
            { value: false, keys: ['weimincount'], attr: { disabled: true } }
          ]
        },
        {
          label: 'weimincount',
          key: 'weimincount',
          valuetype: 'number',
          value: 1,
          step: 1,
          min: 1,
          max: 10,
          disabled: true
        },
        {
          label: 'rowheight',
          key: 'rowheight',
          valuetype: 'number',
          value: 70,
          step: 5,
          min: 25,
          max: 200
        },
        {
          label: 'bgicon',
          key: 'bgicon',
          valuetype: 'textarea',
          value: ''
        }, {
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
          value: 12,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'valuePadding',
          key: 'valuePadding',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: -10,
          max: 10
        },
        {
          label: 'valuecolor',
          key: 'valuecolor',
          valuetype: 'color',
          value: '#666'
        },
        {
          label: 'unit',
          key: 'unit',
          valuetype: 'text',
          value: ''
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
          label: 'statusQuanEnableJs',
          key: 'statusQuanEnableJs',
          valuetype: 'textarea',
          value: 'return false',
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
      label: 'm',
      type: 'm'
    })
    return result
  },
  defaultConfig: () => {
    let result = {
      labelprecent: 50,
      labelfontSize: 12,
      labelcolor: '#666',
      valuefontSize: 12,
      valuePadding: 0,
      valuecolor: '#666',
      kvdirect: 'sx',
      columncount: 3,
      rowheight: 70,
      weimincount: 1,
      bgicon: '',
      formatterNum: false,
      statusQuanEnableJs: 'return false',
      statusQuanColorJs: 'return "red"',
      nodataAble: false
    }

    return result
  }
}
