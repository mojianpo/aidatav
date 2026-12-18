import i18n from '@/lang'

export default {
  type: 'openUIChat',
  title: i18n.t('charts.openUIChat.title'),
  desc: [i18n.t('charts.openUIChat.d'), i18n.t('charts.openUIChat.m')],
  icon: 'openui-chat',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'openUIChatChart',
  colorFieldTypes: [],
  attrs: () => [{
    groupname: 'basic',
    items: [
      { label: 'baseurl', key: 'baseurl', valuetype: 'string', value: '' },
      { label: 'modelid', key: 'modelid', valuetype: 'string', value: '' }
    ]
  }],
  scales: () => [],
  defaultConfig: () => ({ baseurl: '', modelid: '' })
}
