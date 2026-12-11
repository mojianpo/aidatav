import i18n from '@/lang'

export default {
  type: 'percent',
  title: i18n.t('charts.percent.title'),
  desc: [i18n.t('charts.percent.d'), i18n.t('charts.percent.m')],
  icon: 'bes-jinduchi',
  dMin: 0,
  dMax: 0,
  mMin: 1,
  mMax: 1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'percentChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'sumvalue',
          key: 'sumvalue',
          valuetype: 'text',
          value: '1'
        },
        {
          label: 'showPercent',
          key: 'showPercent',
          valuetype: 'boolean',
          value: true,
          changed: [
            { value: true, keys: ['fontSize', 'formatterNum', 'displayPercent'], attr: { disabled: false } },
            { value: false, keys: ['fontSize', 'formatterNum', 'displayPercent'], attr: { disabled: true } }
          ]
        },
        {
          label: 'fontSize',
          key: 'fontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 1,
          max: 100,
          disabled: false
        },
        {
          label: 'displayPercent',
          key: 'displayPercent',
          valuetype: 'boolean',
          value: true,
          disabled: true
        },
        {
          label: 'formatterNum',
          key: 'formatterNum',
          valuetype: 'numf',
          value: false,
          disabled: false
        }
      ]
    },
    {
      groupname: 'style',
      items: [
        {
          label: 'localGradient',
          key: 'localGradient',
          valuetype: 'boolean',
          value: true
        },
        {
          label: 'borderWidth',
          key: 'borderWidth',
          valuetype: 'number',
          value: 3,
          step: 1,
          min: 0,
          max: 20
        },
        {
          label: 'borderGap',
          key: 'borderGap',
          valuetype: 'number',
          value: 3,
          step: 1,
          min: 0,
          max: 20
        },
        {
          label: 'borderRadius',
          key: 'borderRadius',
          valuetype: 'number',
          value: 5,
          step: 1,
          min: 0,
          max: 50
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
      label: 'm',
      type: 'm'
    })
    return result
  },
  defaultConfig: () => {
    let result = {
      sumvalue: '1',
      fontSize: 12,
      borderWidth: 3,
      borderGap: 3,
      borderRadius: 5,
      localGradient: true,
      showPercent: true,
      displayPercent: true,
      formatterNum: false,
      nodataAble: false
    }

    return result
  }
}
