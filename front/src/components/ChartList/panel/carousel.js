import i18n from '@/lang'

export default {
  type: 'carousel',
  title: i18n.t('charts.carousel.title'),
  desc: [i18n.t('charts.carousel.d'), i18n.t('charts.carousel.m')],
  icon: 'bes-imageplay',
  dMin: 1,
  dMax: 1,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'carouselChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'fit',
          key: 'fit',
          valuetype: 'select',
          value: 'fill',
          options: [
            { label: 'fill', value: 'fill' },
            { label: 'contain', value: 'contain' },
            { label: 'cover', value: 'cover' },
            { label: 'scale-down', value: 'scale-down' },
            { label: 'none', value: 'none' }
          ]
        },
        {
          label: 'posdirection',
          key: 'direction',
          valuetype: 'select',
          value: 'horizontal',
          options: [
            {
              label: i18n.t('charts.attrs.horizontal'),
              value: 'horizontal'
            },
            {
              label: i18n.t('charts.attrs.vertical'),
              value: 'vertical'
            }
          ]
        }, {
          label: 'timerInterval',
          key: 'timerInterval',
          valuetype: 'number',
          value: 3,
          step: 1,
          min: 1,
          max: 60

        }
      ]
    },
  ],
  scales: () => {
    let result = []
    return result
  },
  defaultConfig: () => {
    let result = { fit: 'fill', direction: 'horizontal', timerInterval: 3 }

    return result
  }
}
