import i18n from '@/lang'

export default {
  type: 'wsstream',
  title: i18n.t('charts.wsstream.title'),
  desc: [i18n.t('charts.wsstream.d'), i18n.t('charts.wsstream.m')],
  icon: 'bes-websocket',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'wsstreamChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'wscode',
          key: 'wscode',
          valuetype: 'text',
          value: '001'
        },
        {
          label: 'url',
          key: 'url',
          valuetype: 'text',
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
      wscode: '001',
      url: ''
    }

    return result
  }
}
