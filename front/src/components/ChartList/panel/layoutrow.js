import i18n from '@/lang'

export default {
  type: 'layoutrow',
  title: i18n.t('charts.layoutrow.title'),
  desc: [i18n.t('charts.layoutrow.d'), i18n.t('charts.layoutrow.m')],
  icon: 'bes-layoutcolumn',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'layoutrowChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'rowheight',
          key: 'rowheight',
          valuetype: 'number',
          value: 200,
          step: 1,
          min: 1,
          max: 600
        },
        {
          label: 'layoutItemMarginBottom',
          key: 'layoutItemMarginBottom',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: 0,
          max: 200
        },
        {
          label: 'showJs',
          key: 'showJs',
          valuetype: 'textarea',
          value: 'return true;'
        }
      ]
    },
    {
      groupname: 'code',
      items: [
        {
          label: 'functionJs',
          key: 'functionJs',
          valuetype: 'textarea',
          value: 'return [{type:"blank"},{type:"blank"}]'
        }
      ]
    },

    {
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
    return result
  },
  defaultConfig: () => {
    let result = {
      functionJs: 'return [{type:"blank"},{type:"blank"}]',
      rowheight: 200,
      emitKey: '',
      showJs: 'return true;'
    }

    return result
  }
}
