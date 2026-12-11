import i18n from '@/lang'

export default {
  type: 'clock',
  title: i18n.t('charts.clock.title'),
  desc: [i18n.t('charts.clock.d'), i18n.t('charts.clock.m')],
  icon: 'bes-clock',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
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
          label: 'fontsize',
          key: 'fontsize',
          valuetype: 'number',
          value: 16,
          step: 1,
          min: 10,
          max: 100
        },
        {
          label: 'color',
          key: 'color',
          valuetype: 'color',
          value: '#4B6EEF'
        },
        {
          label: 'hdirect',
          key: 'hdirect',
          valuetype: 'select',
          value: 'center',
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
          label: 'clockformat',
          key: 'clockformat',
          valuetype: 'select',
          value: 'YYYY-MM-DD HH:mm:ss',
          options: [
            {
              label: 'YYYY-MM-DD HH:mm:ss',
              value: 'YYYY-MM-DD HH:mm:ss'
            },
            {
              label: 'YYYY-MM-DD',
              value: 'YYYY-MM-DD'
            },
            {
              label: 'HH:mm:ss',
              value: 'HH:mm:ss'
            },
            {
              label: '',
              value: ''
            }
          ]
        },
        {
          label: 'showicon',
          key: 'showicon',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['iconfontsize', 'iconfontcolor'], attr: { disabled: false } },
            { value: false, keys: ['iconfontsize', 'iconfontcolor'], attr: { disabled: true } }
          ]
        },
        {
          label: 'iconfontsize',
          key: 'iconfontsize',
          valuetype: 'number',
          value: 16,
          step: 1,
          min: 10,
          max: 100,
          disabled: false
        },
        {
          label: 'iconfontcolor',
          key: 'iconfontcolor',
          valuetype: 'color',
          value: '#4B6EEF',
          disabled: false
        },
        {
          label: 'showWeek',
          key: 'showWeek',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['weekpos'], attr: { disabled: false } },
            { value: false, keys: ['weekpos'], attr: { disabled: true } }
          ]
        },
        {
          label: 'weekpos',
          key: 'weekpos',
          valuetype: 'select',
          value: '0',
          disabled: true,
          options: [
            {
              label: i18n.t('charts.attrs.weekpos0'),
              value: '0'
            },
            {
              label: i18n.t('charts.attrs.weekpos1'),
              value: '1'
            }
          ]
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
      fontsize: 16,
      color: '#4B6EEF',
      clockformat: 'YYYY-MM-DD HH:mm:ss',
      showWeek: false,
      weekpos: '0',
      showicon: false,
      iconfontsize: 16,
      iconfontcolor: '#4B6EEF',
      hdirect: 'center'
    }
    return result
  }
}
