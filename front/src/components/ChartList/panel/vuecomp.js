import i18n from '@/lang'

export default {
  type: 'vuecomp',
  title: i18n.t('charts.vuecomp.title'),
  desc: [i18n.t('charts.vuecomp.d'), i18n.t('charts.vuecomp.m')],
  icon: 'bes-vue',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  needdata: true,
  componentType: 'vuecompChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'titlehiddenSwitch',
          key: 'titlehiddenSwitch',
          valuetype: 'boolean',
          value: false,
        },
      ],
    },
    {
      groupname: 'interaction',
      items: [
        {
          label: 'emitKey',
          key: 'emitKey',
          valuetype: 'text',
          value: '',
        },
        {
          label: 'interactionClickJs',
          key: 'interactionClickJs',
          valuetype: 'textarea',
          value: '',
        },
      ],
    },
  ],
  scales: () => {
    let result = []
    return result
  },
  defaultConfig: () => {
    let result = {
      value: '',
      titlehiddenSwitch: false,
    }

    return result
  },
}
