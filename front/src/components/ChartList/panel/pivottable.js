import i18n from '@/lang'

export default {
  type: 'pivottable',
  title: i18n.t('charts.pivottable.title'),
  desc: [i18n.t('charts.pivottable.d'), i18n.t('charts.pivottable.m'), i18n.t('charts.pivottable.c')],
  icon: 'bes-pivottable',
  dMin: 0,
  dMax: -1,
  mMin: 0,
  mMax: -1,
  cMin: 0,
  cMax: -1,
  colorMin: 0,
  colorMax: 0,
  componentType: 'pivottable',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'rowHeight',
          key: 'rowHeight',
          valuetype: 'number',
          value: 0,
          min: 0,
          max: 200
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
          label: 'nodataAble',
          key: 'nodataAble',
          valuetype: 'boolean',
          value: false
        }
      ]
    }, {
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
      formatterNum: false,
      statisticalC: false,
      headerBGC: 'rgba(59, 139, 255, 0.1)',
      statisticalL: false,
      nodataAble: false,
      rowHeight: 0
    }

    return result
  }
}
