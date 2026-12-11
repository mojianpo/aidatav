import i18n from '@/lang'

export default {
  type: 'layout2',
  title: i18n.t('charts.layout2.title'),
  desc: [i18n.t('charts.layout2.d'), i18n.t('charts.layout2.m')],
  icon: 'bes-2buju',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'layout2Chart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'firstwh',
          key: 'firstwh',
          valuetype: 'text',
          value: '50%'
        },
        {
          label: 'direct',
          key: 'direct',
          valuetype: 'select',
          value: 'shangxia',
          options: [
            {
              label: i18n.t('charts.attrs.shangxia'),
              value: 'shangxia'
            },
            {
              label: i18n.t('charts.attrs.zuoyou'),
              value: 'zuoyou'
            }
          ]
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
      firstwh: '50%',
      emitKey: '',
      direct: 'shangxia'
    }

    return result
  }
}
