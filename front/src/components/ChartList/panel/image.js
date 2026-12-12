import i18n from '@/lang'

export default {
  type: 'image',
  title: i18n.t('charts.image.title'),
  desc: [i18n.t('charts.image.d'), i18n.t('charts.image.m')],
  icon: 'bes-image',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'imageChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'url',
          key: 'url',
          valuetype: 'text',
          value: '',
          bundleAble: true
        },
        {
          label: 'fit',
          key: 'fit',
          valuetype: 'select',
          value: 'fill',
          bundleAble: true,
          options: [
            {
              label: 'fill',
              value: 'fill'
            },
            {
              label: 'contain',
              value: 'contain'
            },
            {
              label: 'cover',
              value: 'cover'
            },
            {
              label: 'none',
              value: 'none'
            },
            {
              label: 'scale-down',
              value: 'scale-down'
            }
          ]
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
    return result
  },
  defaultConfig: () => {
    let result = { url: '', fit: 'fill' }

    return result
  }
}
