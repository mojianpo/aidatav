import i18n from '@/lang'

export default {
  type: 'marquee',
  title: i18n.t('charts.marquee.title'),
  desc: [i18n.t('charts.marquee.d'), i18n.t('charts.marquee.m')],
  icon: 'bes-paomadengtu',
  dMin: 1,
  dMax: 1,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'marqueeChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'verhor',
          key: 'verhor',
          valuetype: 'select',
          value: 'toleft',
          options: [
            {
              label: i18n.t('charts.attrs.toleft'),
              value: 'toleft'
            },
            {
              label: i18n.t('charts.attrs.toright'),
              value: 'toright'
            }
          ]
        },

        {
          label: 'speeds',
          key: 'speeds',
          valuetype: 'number',
          value: 3,
          step: 1,
          min: 1,
          max: 10
        },
        {
          label: 'fontSize',
          key: 'fontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 1,
          max: 100,
          disabled: false
        }
      ]
    }, {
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
      label: 'm',
      type: 'm'
    })
    return result
  },
  defaultConfig: () => {
    let result = {
      verhor: 'toleft',
      speeds: 3,
      fontSize: 12
    }

    return result
  }
}
