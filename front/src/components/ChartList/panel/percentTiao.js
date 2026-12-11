import i18n from '@/lang'

export default {
  type: 'percentTiao',
  title: i18n.t('charts.percentTiao.title'),
  desc: [i18n.t('charts.percentTiao.d'), i18n.t('charts.percentTiao.m')],
  icon: 'bes-jindutiao',
  dMin: 0,
  dMax: 0,
  mMin: 1,
  mMax: 1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'percentTiaoChart',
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
          label: 'tiaoHeight',
          key: 'tiaoHeight',
          valuetype: 'number',
          value: 8,
          step: 1,
          min: 6,
          max: 20
        },
        {
          label: 'fromColor',
          key: 'fromColor',
          valuetype: 'color',
          value: 'rgb(36, 203, 255)',
          disabled: false
        },
        {
          label: 'toColor',
          key: 'toColor',
          valuetype: 'color',
          value: 'rgb(144, 0, 255)',
          disabled: false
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
          label: 'displayPercent',
          key: 'displayPercent',
          valuetype: 'boolean',
          value: true,
          disabled: true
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
      label: 'm',
      type: 'm'
    })
    return result
  },
  defaultConfig: () => {
    let result = {
      sumvalue: '1',
      fontSize: 12,
      tiaoHeight: 8,
      showPercent: true,
      displayPercent: true,
      formatterNum: false,
      fromColor: 'rgb(36, 203, 255)',
      toColor: 'rgb(144, 0, 255)',
      nodataAble: false
    }

    return result
  }
}
