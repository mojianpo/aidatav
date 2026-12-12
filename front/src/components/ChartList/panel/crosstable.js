import i18n from '@/lang'

export default {
  type: 'crosstable',
  title: i18n.t('charts.crosstable.title'),
  desc: [i18n.t('charts.crosstable.d'), i18n.t('charts.crosstable.m'), i18n.t('charts.crosstable.c')],
  icon: 'bes-crosstable',
  dMin: 0,
  dMax: -1,
  mMin: 0,
  mMax: -1,
  cMin: 0,
  cMax: -1,
  colorMin: 0,
  colorMax: 0,
  componentType: 'crosstable',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'widthMode',
          key: 'widthMode',
          valuetype: 'select',
          value: 'adaptive',
          options: [
            {
              label: i18n.t('charts.attrs.widthModeAdaptive'),
              value: 'adaptive'
            },
            {
              label: i18n.t('charts.attrs.widthModeStandard'),
              value: 'standard'
            },
            {
              label: i18n.t('charts.attrs.widthModeAuto'),
              value: 'autoWidth'
            }
          ]
        },
        {
          label: 'rowHeight',
          key: 'rowHeight',
          valuetype: 'number',
          value: 0,
          min: 0,
          max: 200
        },
        {
          label: 'headerBGC',
          key: 'headerBGC',
          valuetype: 'color',
          value: 'rgba(59, 139, 255, 0.1)'
        },
        {
          label: 'formatterNum',
          key: 'formatterNum',
          valuetype: 'numf',
          value: false,
          disabled: false
        },
        {
          label: 'statisticalC',
          key: 'statisticalC',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'statisticalL',
          key: 'statisticalL',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'nodataAble',
          key: 'nodataAble',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'customJson',
          key: 'customJson',
          valuetype: 'textarea',
          value: ''
        }
      ]
    }
  ],
  scales: () => {
    let result = []
    result.push({
      label: 'dr',
      type: 'd'
    })
    result.push({
      label: 'mr',
      type: 'm'
    })
    result.push({
      label: 'dr1',
      type: 'c'
    })
    return result
  },
  isSupported: function (d, m, c, colors) {
    return true
  },
  defaultConfig: () => {
    let result = {
      widthMode: 'adaptive',
      rowHeight: 0,
      headerBGC: 'rgba(59, 139, 255, 0.1)',
      formatterNum: false,
      statisticalC: false,
      statisticalL: false,
      nodataAble: false,
      customJson: ''
    }

    return result
  }
}
