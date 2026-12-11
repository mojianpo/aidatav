import i18n from '@/lang'

export default {
  type: 'iframe',
  title: i18n.t('charts.iframe.title'),
  desc: [i18n.t('charts.iframe.d'), i18n.t('charts.iframe.m')],
  icon: 'bes-iframe',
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
          label: 'url',
          key: 'url',
          valuetype: 'text',
          value: 'http://'
        },
        {
          label: 'frameid',
          key: 'frameid',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'functionJs',
          key: 'functionJs',
          valuetype: 'textarea',
          value: ''
        }
      ]
    },
    {
      groupname: 'interaction',
      items: [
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
      url: 'http://',
      frameid: ''
    }

    return result
  }
}
