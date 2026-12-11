import i18n from '@/lang'

export default {
  type: 'versionlist',
  title: i18n.t('charts.versionlist.title'),
  desc: [i18n.t('charts.versionlist.c')],
  icon: 'bes-rizhitu',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 4,
  cMax: 4,
  colorMin: 0,
  colorMax: 0,
  componentType: 'versionlistChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'field',
      items: [
        {
          label: 'typeField',
          key: 'typeField',
          valuetype: 'text',
          value: 'type'
        }

      ]
    },
    {
      groupname: 'basic',
      items: [
        {
          label: 'lineheight',
          key: 'lineheight',
          valuetype: 'number',
          value: 24,
          step: 1,
          min: 24,
          max: 150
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
          value: '#333'
        },
        {
          label: 'blockcolor',
          key: 'blockcolor',
          valuetype: 'color',
          value: '#fff'
        },
        {
          label: 'blockbgcolor',
          key: 'blockbgcolor',
          valuetype: 'color',
          value: '#00c1de'
        },
        {
          label: 'borderColor',
          key: 'borderColor',
          valuetype: 'color',
          value: '#e3e3e3'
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
      label: 'c',
      type: 'c'
    })

    return result
  },
  defaultConfig: () => {
    let result = {
      linkField: '',
      typeField: 'type',
      formatterNum: false,
      fontSize: 12,
      color: '#333',
      lineheight: 24,
      blockbgcolor: '#00c1de',
      blockcolor: '#fff',
      borderColor: '#e3d3d3',
      nodataAble: false
    }

    return result
  }
}
