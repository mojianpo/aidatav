import i18n from '@/lang'

export default {
  type: 'video',
  title: i18n.t('charts.video.title'),
  desc: [i18n.t('charts.video.d'), i18n.t('charts.video.m')],
  icon: 'bes-video',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'videoChart',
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
          label: 'controls',
          key: 'controls',
          valuetype: 'boolean',
          value: true
        },
        {
          label: 'muted',
          key: 'muted',
          valuetype: 'boolean',
          value: true
        },
        {
          label: 'autoplayvideo',
          key: 'autoplayvideo',
          valuetype: 'boolean',
          value: true
        },
        {
          label: 'loop',
          key: 'loop',
          valuetype: 'boolean',
          value: true
        },
        {
          label: 'localcamera',
          key: 'localcamera',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['wsconn', 'wscode'], attr: { disabled: false } },
            { value: false, keys: ['wsconn', 'wscode'], attr: { disabled: true } }
          ]
        },
        {
          label: 'wsconn',
          key: 'wsconn',
          valuetype: 'boolean',
          value: false,
          disabled: true
        },
        {
          label: 'wscode',
          key: 'wscode',
          valuetype: 'text',
          value: '001',
          disabled: true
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
      autoplayvideo: true,
      controls: true,
      loop: true,
      localcamera: false,
      wsconn: false,
      wscode: '001',
      muted: true
    }

    return result
  }
}
