import i18n from '@/lang'

export default {
  type: 'dyEchart',
  title: i18n.t('charts.dyEchart.title'),
  desc: [i18n.t('charts.dyEchart.d'), i18n.t('charts.dyEchart.m')],
  icon: 'bes-echarts',
  dMin: 0,
  dMax: -1,
  mMin: 0,
  mMax: -1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'echartsChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'functionJs',
          key: 'functionJs',
          valuetype: 'textarea',
          value: 'return {}'
        },
        {
          label: 'customdataEevent',
          key: 'customdataEevent',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'initJs',
          key: 'initJs',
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
    let result = { functionJs: 'return {}', customdataEevent: '', nodataAble: false, initJs: '' }

    return result
  }
}
