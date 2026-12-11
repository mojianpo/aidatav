import i18n from '@/lang'

export default {
  type: 'link',
  title: i18n.t('charts.link.title'),
  desc: [i18n.t('charts.link.d'), i18n.t('charts.link.m')],
  icon: 'bes-link',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'commonChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'text',
          key: 'text',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'elicon',
          key: 'elicon',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'url',
          key: 'url',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'titlePosition',
          key: 'titlePosition',
          valuetype: 'select',
          value: 'center',
          options: [
            {
              label: i18n.t('charts.title.left'),
              value: 'flex-start'
            },
            {
              label: i18n.t('charts.title.center'),
              value: 'center'
            },
            {
              label: i18n.t('charts.title.right'),
              value: 'flex-end'
            }
          ]
        },
        {
          label: 'openmethod',
          key: 'openmethod',
          valuetype: 'select',
          value: '_blank',
          options: [
            {
              label: i18n.t('charts.attrs.blank'),
              value: '_blank'
            },
            {
              label: i18n.t('charts.attrs.self'),
              value: '_self'
            }
          ]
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
          label: 'fontweight',
          key: 'fontweight',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'color',
          key: 'color',
          valuetype: 'color',
          value: '#333'
        }
      ] },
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
      elicon: '',
      text: '',
      url: '',
      fontSize: 12,
      fontweight: false,
      color: '333',
      titlePosition: 'center',
      openmethod: 'self'
    }

    return result
  }
}
