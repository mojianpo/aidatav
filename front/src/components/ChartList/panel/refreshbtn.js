import i18n from '@/lang'

export default {
  type: 'refreshbtn',
  title: i18n.t('charts.refreshbtn.title'),
  desc: [i18n.t('charts.refreshbtn.d')],
  icon: 'bes-shuaxinanniu',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'refreshbtnChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'freshWidget',
          key: 'freshWidget',
          valuetype: 'boolean',
          value: true
        },
        {
          label: 'displayname',
          key: 'displayname',
          valuetype: 'text',
          value: i18n.t('common.refresh')
        },
        {
          label: 'rowheight',
          key: 'rowheight',
          valuetype: 'number',
          value: 50,
          step: 5,
          min: 25,
          max: 300
        },
        {
          label: 'itemWidth',
          key: 'itemWidth',
          valuetype: 'number',
          value: 20,
          step: 1,
          min: 1,
          max: 100
        },
        {
          label: 'borderRadius',
          key: 'borderRadius',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: 0,
          max: 100
        },
        {
          label: 'hdirect',
          key: 'hdirect',
          valuetype: 'select',
          value: 'flex-start',
          options: [
            {
              label: i18n.t('charts.attrs.center'),
              value: 'center'
            },
            {
              label: i18n.t('charts.attrs.left'),
              value: 'flex-start'
            },
            {
              label: i18n.t('charts.attrs.right'),
              value: 'flex-end'
            }
          ]
        },
        {
          label: 'vdirect',
          key: 'vdirect',
          valuetype: 'select',
          value: 'center',
          options: [
            {
              label: i18n.t('charts.attrs.center'),
              value: 'center'
            },
            {
              label: i18n.t('charts.attrs.top'),
              value: 'flex-start'
            },
            {
              label: i18n.t('charts.attrs.bottom'),
              value: 'flex-end'
            }
          ]
        },
        {
          label: 'fontSize',
          key: 'fontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 10,
          max: 100
        },
        {
          label: 'color',
          key: 'color',
          valuetype: 'color',
          value: '#333',
          disabled: false
        },
        {
          label: 'bgColor',
          key: 'bgColor',
          valuetype: 'color',
          value: '#409fff',
          disabled: false
        },
        {
          label: 'blockpage',
          key: 'blockpage',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['blocktime'], attr: { disabled: false } },
            { value: false, keys: ['blocktime'], attr: { disabled: true } }
          ]
        },
        {
          label: 'blocktime',
          key: 'blocktime',
          valuetype: 'number',
          value: 3,
          step: 1,
          min: 1,
          max: 60,
          disabled: false
        },
        {
          label: 'freshbtnClickJs',
          key: 'freshbtnClickJs',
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
      displayname: i18n.t('common.refresh'),
      freshWidget: true,
      hdirect: 'flex-start',
      fontSize: 12,
      color: '#333',
      bgColor: '#409fff',
      direct: 'center',
      borderRadius: 0,
      freshbtnClickJs: '',
      blockpage: false,
      blocktime: 3
    }

    return result
  }
}
