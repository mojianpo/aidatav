import i18n from '@/lang'

export default {
  type: 'splitTable',
  title: i18n.t('charts.splitTable.title'),
  desc: [i18n.t('charts.splitTable.d'), i18n.t('charts.splitTable.m')],
  icon: 'bes-splittable',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'splitTableChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'codeCalc',
          key: 'codeCalc',
          valuetype: 'textarea',
          value: 'let splitData = {}; return splitData'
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
          label: 'fontColor',
          key: 'fontColor',
          valuetype: 'color',
          value: '#000'
        },
        {
          label: 'borderColor',
          key: 'borderColor',
          valuetype: 'color',
          value: '#000'
        }
      ]
    }
  ],
  scales: () => {
    let result = []
    result.push({
      label: 'dr1',
      type: 'c'
    })
    result.push({
      label: 'mr',
      type: 'm'
    })
    return result
  },
  defaultConfig: () => {
    let result = {
      codeCalc: 'let splitData = {}; return splitData',
      fontSize: 12,
      fontColor: '#000',
      borderColor: '#000'
    }

    return result
  }
}
