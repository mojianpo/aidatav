import i18n from '@/lang'

export default {
  type: 'tiaoxingma',
  title: i18n.t('charts.tiaoxingma.title'),
  desc: [i18n.t('charts.tiaoxingma.d'), i18n.t('charts.tiaoxingma.m')],
  icon: 'bes-tiaoxingma',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'commonChart',
  needdata: true,
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'content',
          key: 'content',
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
          label: 'barHeight',
          key: 'barHeight',
          valuetype: 'number',
          value: 40,
          step: 1,
          min: 20,
          max: 300
        },
        {
          label: 'barMargin',
          key: 'barMargin',
          valuetype: 'number',
          value: 2,
          step: 1,
          min: 0,
          max: 50
        },
        {
          label: 'background',
          key: 'background',
          valuetype: 'color',
          value: '#fff'
        },
        {
          label: 'lineColor',
          key: 'lineColor',
          valuetype: 'color',
          value: '#000'
        },
        {
          label: 'displayValue',
          key: 'displayValue',
          valuetype: 'boolean',
          value: true,
          changed: [
            { value: true, keys: ['fontSize', 'textMargin', 'textAlign', 'textPosition'], attr: { disabled: false } },
            { value: false, keys: ['fontSize', 'textMargin', 'textAlign', 'textPosition'], attr: { disabled: true } }
          ]
        },
        {
          label: 'fontSize',
          key: 'fontSize',
          valuetype: 'number',
          value: 20,
          step: 1,
          min: 12,
          max: 100,
          disabled: false
        },
        {
          label: 'textMargin',
          key: 'textMargin',
          valuetype: 'number',
          value: 2,
          step: 1,
          min: 0,
          max: 50,
          disabled: false
        },
        {
          label: 'textAlign',
          key: 'textAlign',
          valuetype: 'select',
          value: 'center',
          options: [
            {
              label: i18n.t('charts.attrs.left'),
              value: 'left'
            },
            {
              label: i18n.t('charts.attrs.center'),
              value: 'center'
            },
            {
              label: i18n.t('charts.attrs.right'),
              value: 'right'
            }
          ],
          disabled: false
        },
        {
          label: 'textPosition',
          key: 'textPosition',
          valuetype: 'select',
          value: 'bottom',
          options: [
            {
              label: i18n.t('charts.attrs.top'),
              value: 'top'
            },
            {
              label: i18n.t('charts.attrs.bottom'),
              value: 'bottom'
            }
          ],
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
    return result
  },
  defaultConfig: () => {
    let result = {
      content: '',
      barHeight: 40,
      barMargin: 2,
      background: '#fff',
      lineColor: '#000',
      displayValue: true,
      fontSize: 20,
      textAlign: 'center',
      textPosition: 'bottom',
      textMargin: 2,
      varreplace: false,
      nodataAble: false
    }

    return result
  }
}
