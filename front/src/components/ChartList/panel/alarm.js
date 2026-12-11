import i18n from '@/lang'

export default {
  type: 'alarm',
  title: i18n.t('charts.alarm.title'),
  desc: [i18n.t('charts.alarm.d'), i18n.t('charts.alarm.m')],
  icon: 'bes-gaojingsaomiao',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  needdata: true,
  componentType: 'commonChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'field',
      items: [
        {
          label: 'valueField',
          key: 'valueField',
          valuetype: 'text',
          value: 'value'
        }
      ]
    },
    {
      groupname: 'basic',
      items: [
        {
          label: 'circleBgColor',
          key: 'circleBgColor',
          valuetype: 'color',
          value: 'rgba(21, 23, 23, 0.8)'
        },
        {
          label: 'alarmVoiceAble',
          key: 'alarmVoiceAble',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['voiceurl'], attr: { disabled: false } },
            { value: false, keys: ['voiceurl'], attr: { disabled: true } }
          ]
        },
        {
          label: 'voiceurl',
          key: 'voiceurl',
          valuetype: 'text',
          value: '',
          disabled: false
        },
        {
          label: 'colorJs',
          key: 'colorJs',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'stateJs',
          key: 'stateJs',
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
      circleBgColor: 'rgba(21, 23, 23, 0.8)',
      drillable: false,
      drillfields: [],
      jumpable: false,
      jumpConfigs: [],
      linkageable: false,
      linkageConfigs: [],
      alarmVoiceAble: false,
      stateJs: '',
      colorJs: '',
      nodataAble: false,
      valueField: 'value'
    }
    return result
  }
}
