import i18n from '@/lang'

export default {
  type: 'log4xServiceStatus',
  title: i18n.t('charts.log4xServiceStatus.title'),
  desc: [i18n.t('charts.log4xServiceStatus.d'), i18n.t('charts.log4xServiceStatus.m')],
  icon: 'bes-yichangzhuangtai',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'log4xServiceStatusChart',
  colorFieldTypes: [],
  needdata: true,
  attrs: () => [
    {
      groupname: 'field',
      items: [
        {
          label: 'labelField',
          key: 'labelField',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'alarmField',
          key: 'alarmField',
          valuetype: 'text',
          value: ''
        }
      ]
    },
    {
      groupname: 'basic',
      items: [
        {
          label: 'labelfontSize',
          key: 'labelfontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 1,
          max: 100
        },
        {
          label: 'top',
          key: 'top',
          valuetype: 'number',
          value: 10,
          step: 1,
          min: 1,
          max: 100
        },
        {
          label: 'labelcolor',
          key: 'labelcolor',
          valuetype: 'color',
          value: '#ffffff'
        },
        {
          label: 'healthcolor',
          key: 'healthcolor',
          valuetype: 'color',
          value: '#34FCFF'
        },
        {
          label: 'alarmcolor',
          key: 'alarmcolor',
          valuetype: 'color',
          value: '#FF3535'
        },
        {
          label: 'html',
          key: 'html',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'functionJs',
          key: 'functionJs',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'stateJs',
          key: 'stateJs',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'title',
          key: 'title',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'offsetValue',
          key: 'offsetValue',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: 0,
          max: 200
        },
        {
          label: 'imagetype',
          key: 'imagetype',
          valuetype: 'select',
          value: 'rect',
          options: [
            {
              label: i18n.t('charts.attr.rect'),
              value: 'rect'
            },
            {
              label: i18n.t('charts.attr.duobian'),
              value: 'duobian'
            }
          ]
        },
        {
          label: 'nodataAble',
          key: 'nodataAble',
          valuetype: 'boolean',
          value: false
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
      labelfontSize: 12,
      labelcolor: '#fff',
      html: '',
      functionJs: '',
      top: 10,
      labelField: '',
      alarmField: '',
      title: '',
      offsetValue: 0,
      nodataAble: false,
      healthcolor: '#34FCFF',
      alarmcolor: '#FF3535',
      imagetype: 'rect',
      stateJs: ''
    }
    return result
  }
}
