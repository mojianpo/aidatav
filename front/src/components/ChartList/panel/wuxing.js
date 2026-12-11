import i18n from '@/lang'

export default {
  type: 'wuxing',
  title: i18n.t('charts.wuxing.title'),
  desc: [i18n.t('charts.wuxing.d'), i18n.t('charts.wuxing.m')],
  icon: 'bes-5xing',
  dMin: 1,
  dMax: 1,
  mMin: 1,
  mMax: -1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  needdata: true,
  componentType: 'wuxingChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'field',
      items: [
        {
          label: 'icon',
          key: 'icon',
          valuetype: 'text',
          value: ''
        }
      ]
    },
    {
      groupname: 'basic',
      items: [
        {
          label: 'labeldirect',
          key: 'labeldirect',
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
        },
        {
          label: 'hdirect',
          key: 'hdirect',
          valuetype: 'select',
          value: 'flex-start',
          options: [
            {
              label: i18n.t('charts.attrs.center'),
              value: 'center'
            },
            {
              label: i18n.t('charts.attrs.left'),
              value: 'flex-start'
            },
            {
              label: i18n.t('charts.attrs.right'),
              value: 'flex-end'
            }
          ]
        },
        {
          label: 'vdirect',
          key: 'vdirect',
          valuetype: 'select',
          value: 'flex-start',
          options: [
            {
              label: i18n.t('charts.attrs.center'),
              value: 'center'
            },
            {
              label: i18n.t('charts.attrs.top'),
              value: 'flex-start'
            },
            {
              label: i18n.t('charts.attrs.bottom'),
              value: 'flex-end'
            }
          ]
        },
        {
          label: 'columncount',
          key: 'columncount',
          valuetype: 'number',
          value: 3,
          step: 1,
          min: 1,
          max: 12
        },
        {
          label: 'rowheight',
          key: 'rowheight',
          valuetype: 'number',
          value: 100,
          step: 1,
          min: 70,
          max: 250
        },
        {
          label: 'iconWZhanbi',
          key: 'iconWZhanbi',
          valuetype: 'number',
          value: 30,
          step: 1,
          min: 1,
          max: 50
        },
        {
          label: 'leftBorderWidth',
          key: 'leftBorderWidth',
          valuetype: 'number',
          value: 10,
          step: 1,
          min: 1,
          max: 50
        },
        {
          label: 'leftBorderHeight',
          key: 'leftBorderHeight',
          valuetype: 'number',
          value: 55,
          step: 1,
          min: 1,
          max: 100
        },
        {
          label: 'labelfontSize',
          key: 'labelfontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'labelcolor',
          key: 'labelcolor',
          valuetype: 'color',
          value: '#666'
        },
        {
          label: 'valuefontSize',
          key: 'valuefontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'valuedefaultcolor',
          key: 'valuedefaultcolor',
          valuetype: 'color',
          value: '#ccc'
        }, {
          label: 'valuecolor',
          key: 'valuecolor',
          valuetype: 'color',
          value: '#666'
        },
        {
          label: 'valuetotal',
          key: 'valuetotal',
          valuetype: 'number',
          value: 5,
          step: 1,
          min: 1,
          max: 50
        },
        {
          label: 'nodataAble',
          key: 'nodataAble',
          valuetype: 'boolean',
          value: false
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
          label: 'linkageable',
          key: 'linkageable',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['linkageConfigs'], attr: { disabled: false } },
            { value: false, keys: ['linkageConfigs'], attr: { disabled: true, value: [] } }
          ]
        },
        {
          label: 'linkageConfigs',
          key: 'linkageConfigs',
          valuetype: 'linktable',
          value: [],
          disabled: false,
          multi: true
        },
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
      icon: '',
      labelfontSize: 12,
      labelcolor: '#666',
      valuefontSize: 12,
      valuecolor: '#666',
      hdirect: 'flex-start',
      vdirect: 'flex-start',
      iconZhanbi: 30,
      columncount: 3,
      rowheight: 100,
      leftBorderHeight: 55,
      leftBorderWidth: 10,
      ledAble: false,
      labeldirect: 'shangxia',
      nodataAble: false
    }

    return result
  }
}
