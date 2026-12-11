import i18n from '@/lang'

export default {
  type: 'resourcePreview',
  title: i18n.t('charts.resourcePreview.title'),
  desc: [i18n.t('charts.resourcePreview.d'), i18n.t('charts.resourcePreview.m')],
  icon: 'bes-wenjianyulan',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'resourcePreviewChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'chooseRes',
          key: 'chooseRes',
          valuetype: 'dialoginput',
          value: '{}'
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
      chooseRes: '{}'
    }

    return result
  }
}
