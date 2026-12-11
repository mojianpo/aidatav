import i18n from '@/lang'

export default {
  type: 'flvstream',
  title: i18n.t('charts.flvstream.title'),
  desc: [i18n.t('charts.flvstream.d'), i18n.t('charts.flvstream.m')],
  icon: 'bes-flvstream',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'flvstreamChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'src',
          key: 'src',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'autoplayvideo',
          key: 'autoplayvideo',
          valuetype: 'boolean',
          value: false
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
      src: '',
      autoplayvideo: false
    }

    return result
  }
}
