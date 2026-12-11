import i18n from '@/lang'

export default {
  type: 'richtext',
  title: i18n.t('charts.richtext.title'),
  desc: [i18n.t('charts.richtext.d'), i18n.t('charts.richtext.m')],
  icon: 'bes-richtext',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'richtextChart',
  colorFieldTypes: [],
  needdata: true,
  attrs: () => [],
  scales: () => {
    let result = []
    return result
  },
  defaultConfig: () => {
    let result = {}

    return result
  }
}
