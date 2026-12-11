import i18n from '@/lang'

export default {
  type: 'filter',
  title: i18n.t('charts.filter.filter'),
  desc: [i18n.t('charts.filter.c')],
  icon: 'bes-shujuguolv',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 1,
  colorMin: 0,
  colorMax: 0,
  componentType: 'filterChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'filterConfig',
          key: 'filterConfig',
          valuetype: 'filterConfig',
          value: '{}'
        },
        {
          label: 'filterValue',
          key: 'filterValue',
          valuetype: 'hidden',
          value: '{}'
        },
        {
          label: 'autoattach',
          key: 'autoattach',
          valuetype: 'boolean',
          value: true
        },
        {
          label: 'initJs',
          key: 'initJs',
          valuetype: 'textarea',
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
      filterConfig: '{}',
      filterValue: '{}',
      autoattach: true
    }

    return result
  }
}
