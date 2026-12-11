import i18n from '@/lang'

export default {
  type: 'gaojing',
  title: i18n.t('charts.gaojing.title'),
  desc: [i18n.t('charts.gaojing.c')],
  icon: 'bes-gaojing',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 2,
  colorMin: 0,
  colorMax: 0,
  componentType: 'gaojingChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'textScroll',
          key: 'autoScroll',
          valuetype: 'boolean',
          value: true,
          disabled: false
        },
        {
          label: 'qiehuanTime',
          key: 'qiehuanTime',
          valuetype: 'number',
          value: 10,
          step: 1,
          min: 1,
          max: 1000
        },
        {
          label: 'fontsize',
          key: 'fontsize',
          valuetype: 'number',
          value: 18,
          step: 1,
          min: 10,
          max: 100
        },
        {
          label: 'levelcolor',
          key: 'levelcolor',
          valuetype: 'textarea',
          value: '{"告警": "red"}'
        },
        {
          label: 'borderImage',
          key: 'borderImage',
          valuetype: 'textarea',
          value: '',
          disabled: false
        },
        {
          label: 'showAlarmIcon',
          key: 'showAlarmIcon',
          valuetype: 'boolean',
          value: true
        },
        {
          label: 'normalImage',
          key: 'normalImage',
          valuetype: 'text',
          value: '/global/thd/wj/qiangzhi.png'
        }

      ]
    },
    {
      groupname: 'interaction',
      items: [
        {
          label: 'jumpable',
          key: 'jumpable',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['jumpConfigs'], attr: { disabled: false } },
            { value: false, keys: ['jumpConfigs'], attr: { disabled: true, value: [] } }
          ]
        },
        {
          label: 'jumpConfigs',
          key: 'jumpConfigs',
          valuetype: 'table',
          value: [],
          disabled: true,
          multi: true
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
      label: 'c',
      type: 'c'
    })
    return result
  },
  defaultConfig: () => {
    let result = {
      normalImage: '/global/thd/wj/qiangzhi.png',
      showAlarmIcon: true,
      autoScroll: true,
      qiehuanTime: 15,
      levelcolor: '{"告警": "red"}',
      fontsize: 18,
      drillable: false,
      drillfields: [],
      jumpable: false,
      jumpConfigs: [],
      nodataAble: false,
      borderImage: ''
    }

    return result
  }
}
