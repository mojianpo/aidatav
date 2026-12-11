import i18n from '@/lang'

export default {
  type: 'flowApp',
  title: i18n.t('charts.flowApp.title'),
  desc: [i18n.t('charts.flowApp.d'), i18n.t('charts.flowApp.m')],
  icon: 'bes-flow',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'flowAppChart',
  needdata: true,
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'renderer',
          key: 'renderer',
          valuetype: 'select',
          options: [
            {
              label: 'canvas',
              value: 'canvas'
            },
            {
              label: 'svg',
              value: 'svg'
            }
          ],
          value: 'canvas'
        },
        {
          label: 'flowJson',
          key: 'flowJson',
          valuetype: 'textarea',
          value: ''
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
      gisId: ''
    }
    return result
  }
}
