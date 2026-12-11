import i18n from '@/lang'

export default {
  type: 'diy',
  title: i18n.t('charts.diy.title'),
  desc: [i18n.t('charts.diy.d'), i18n.t('charts.diy.m')],
  icon: 'bes-diy',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'diyChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'hbColor',
          key: 'hbColor',
          valuetype: 'color',
          value: '#fff'
        },
        {
          label: 'brushColor',
          key: 'brushColor',
          valuetype: 'color',
          value: '#333'
        },
        {
          label: 'brushSize',
          key: 'brushSize',
          valuetype: 'number',
          value: 5,
          step: 1,
          min: 1,
          max: 50
        },
        {
          label: 'scale',
          key: 'scale',
          valuetype: 'number',
          value: 1,
          step: 0.05,
          min: 0.1,
          max: 2
        },
        {
          label: 'borderRadius',
          key: 'borderRadius',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: 0,
          max: 50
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
      hbColor: '#fff',
      brushSize: 5,
      brushColor: '#333',
      scale: 1,
      borderRadius: 0
    }

    return result
  }
}
