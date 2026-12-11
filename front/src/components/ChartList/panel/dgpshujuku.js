import i18n from '@/lang'

export default {
  type: 'dgpshujuku',
  title: i18n.t('charts.dgpshujuku.title'),
  desc: [i18n.t('charts.dgpshujuku.d'), i18n.t('charts.dgpshujuku.m')],
  icon: 'bes-shujuku',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'dgpshujukuChart',
  needdata: true,
  colorFieldTypes: [],
  attrs: () => [{
      groupname: 'field',
      items: [{
        label: 'totalScoreField',
        key: 'totalScoreField',
        valuetype: 'text',
        value: 'lineCount'
      }, {
        label: 'unitField',
        key: 'unitField',
        valuetype: 'text',
        value: 'lineUnit'
      }, {
        label: 'dataSourcesField',
        key: 'dataSourcesField',
        valuetype: 'text',
        value: 'dataSources'
      }]
    },
    {
      groupname: 'basic',
      items: [{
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
          key: 'valueColor',
          valuetype: 'color',
          value: '#4B6EEF',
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
      items: [{
          label: 'jumpable',
          key: 'jumpable',
          valuetype: 'boolean',
          value: false,
          changed: [{
              value: true,
              keys: ['jumpConfigs'],
              attr: {
                disabled: false
              }
            },
            {
              value: false,
              keys: ['jumpConfigs'],
              attr: {
                disabled: true,
                value: []
              }
            }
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
          changed: [{
              value: true,
              keys: ['linkageConfigs'],
              attr: {
                disabled: false
              }
            },
            {
              value: false,
              keys: ['linkageConfigs'],
              attr: {
                disabled: true,
                value: []
              }
            }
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
      subtitle: '',
      subsubtitle: '',
      fontSize: 12,
      color: '#4B6EEF',
      formatterNum: false,
      formulaset: '',
      valueColor: '#4B6EEF',
      nodataAble: false,
      lineColor: '#fff',
      leftBg: '',
      rightBg: ''
    }

    return result
  }
}
