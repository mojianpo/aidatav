import i18n from '@/lang'

export default {
  type: 'dytext',
  title: i18n.t('charts.dytext.title'),
  desc: [i18n.t('charts.dytext.d'), i18n.t('charts.dytext.m')],
  icon: 'bes-dytext',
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
          label: 'varreplace',
          key: 'varreplace',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'functionJs',
          key: 'functionJs',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'initJs',
          key: 'initJs',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'nodataAble',
          key: 'nodataAble',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'refreshData',
          key: 'refreshData',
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
    let result = { html: '', functionJs: '', varreplace: false, nodataAble: false, initJs: '', refreshData: false }

    return result
  }
}
