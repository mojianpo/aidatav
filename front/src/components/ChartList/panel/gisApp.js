import i18n from '@/lang'

export default {
  type: 'gisApp',
  title: i18n.t('charts.gisApp.title'),
  desc: [i18n.t('charts.gisApp.d'), i18n.t('charts.gisApp.m')],
  icon: 'bes-gis',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'gisAppChart',
  needdata: true,
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'gisInfo',
          key: 'gisInfo',
          valuetype: 'gisSelect',
          value: ''
        },
        {
          label: 'urlparamAble',
          key: 'urlparamAble',
          valuetype: 'boolean',
          value: ''
        }
      ]
    },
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
    let result = {
      gisId: ''
    }
    return result
  }
}
