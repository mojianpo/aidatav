import i18n from '@/lang'

export default {
  type: 'piaoju',
  title: i18n.t('charts.piaoju.title'),
  desc: [i18n.t('charts.piaoju.d'), i18n.t('charts.piaoju.m')],
  icon: 'bes-piaoju',
  dMin: 0,
  dMax: -1,
  mMin: 0,
  mMax: -1,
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
          label: 'html',
          key: 'html',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'functionJs',
          key: 'functionJs',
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
    }, {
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
    result.push({
      label: 'd',
      type: 'd'
    })
    result.push({
      label: 'm',
      type: 'm'
    })
    return result
  },
  defaultConfig: () => {
    let result = { html: '', functionJs: '', nodataAble: false }

    return result
  }
}
