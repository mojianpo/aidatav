import i18n from '@/lang'

export default {
  type: 'layout3',
  title: i18n.t('charts.layout3.title'),
  desc: [i18n.t('charts.layout3.d'), i18n.t('charts.layout3.m')],
  icon: 'bes-3buju',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'layout3Chart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'compWidth',
          key: 'compWidth',
          valuetype: 'text',
          value: '50%'
        },
        {
          label: 'compHeight',
          key: 'compHeight',
          valuetype: 'text',
          value: '50%'
        },
        {
          label: 'layout',
          key: 'layout',
          valuetype: 'iconselect',
          value: 'layout0',
          options: [
            {
              label: i18n.t('charts.attrs.layout0'),
              value: 'layout0'
            },
            {
              label: i18n.t('charts.attrs.layout1'),
              value: 'layout1'
            },
            {
              label: i18n.t('charts.attrs.layout2'),
              value: 'layout2'
            },
            {
              label: i18n.t('charts.attrs.layout3'),
              value: 'layout3'
            },
            {
              label: i18n.t('charts.attrs.layout4'),
              value: 'layout4'
            },
            {
              label: i18n.t('charts.attrs.layout5'),
              value: 'layout5'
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
          value: 'return [{type:"blank"},{type:"blank"},{type:"blank"}]'
        }
      ]
    },
    {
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
      functionJs: 'return [{type:"blank"},{type:"blank"},{type:"blank"}]',
      compWidth: '50%',
      compHeight: '50%',
      direct: 'layout0'
    }

    return result
  }
}
