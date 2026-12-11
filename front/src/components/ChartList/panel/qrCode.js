import i18n from '@/lang'

export default {
  type: 'qrCode',
  title: i18n.t('charts.qrCode.title'),
  desc: [i18n.t('charts.qrCode.d'), i18n.t('charts.qrCode.m')],
  icon: 'bes-ercode',
  dMin: 0,
  dMax: -1,
  mMin: 0,
  mMax: -1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'qrCode',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'str',
          key: 'str',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'varreplace',
          key: 'varreplace',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'padding',
          key: 'padding',
          valuetype: 'number',
          value: 10,
          step: 1,
          min: 0,
          max: 200
        },
        {
          label: 'nodataAble',
          key: 'nodataAble',
          valuetype: 'boolean',
          value: false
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
      str: '',
      varreplace: false,
      nodataAble: false
    }

    return result
  }
}
