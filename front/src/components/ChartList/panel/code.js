import i18n from '@/lang'

export default {
  type: 'code',
  title: i18n.t('charts.code.title'),
  desc: [i18n.t('charts.code.d'), i18n.t('charts.code.m')],
  icon: 'bes-code',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'codeChart',
  colorFieldTypes: [],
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
