import i18n from '@/lang'

export default {
  type: 'chanpinxian',
  title: i18n.t('charts.chanpinxian.title'),
  desc: [i18n.t('charts.chanpinxian.d'), i18n.t('charts.chanpinxian.m')],
  icon: 'bes-chanpinxian',
  dMin: 2,
  dMax: 2,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'chanpinxianChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'field',
      items: [
        {
          label: 'labelname',
          key: 'labelname',
          valuetype: 'text',
          value: ''
        }
      ]
    },
    {
      groupname: 'basic',
      items: [
        {
          label: 'labelGroupFontSize',
          key: 'labelGroupFontSize',
          valuetype: 'number',
          value: 16,
          step: 1,
          min: 10,
          max: 100
        },
        {
          label: 'labelGroupColor',
          key: 'labelGroupColor',
          valuetype: 'color',
          value: '#333'
        },
        {
          label: 'labelGroupWidth',
          key: 'labelGroupWidth',
          valuetype: 'number',
          value: 90,
          step: 1,
          min: 60,
          max: 500
        },
        {
          label: 'labelFontSize',
          key: 'labelFontSize',
          valuetype: 'number',
          value: 14,
          step: 1,
          min: 10,
          max: 100
        },
        {
          label: 'labelColor',
          key: 'labelColor',
          valuetype: 'color',
          value: '#333'
        },
        {
          label: 'labelPaddingLeft',
          key: 'labelPaddingLeft',
          valuetype: 'number',
          value: 20,
          step: 1,
          min: 10,
          max: 500
        },
        {
          label: 'labelLoop',
          key: 'labelLoop',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['loopInterval'], attr: { disabled: false } },
            { value: false, keys: ['loopInterval'], attr: { disabled: true } }
          ]
        },
        {
          label: 'loopInterval',
          key: 'loopInterval',
          valuetype: 'number',
          value: 6,
          step: 1,
          min: 6,
          max: 60,
          disabled: false
        },
        {
          label: 'rowheight',
          key: 'rowheight',
          valuetype: 'number',
          value: 50,
          step: 1,
          min: 50,
          max: 500
        },
        {
          label: 'borderwidth',
          key: 'borderwidth',
          valuetype: 'number',
          value: 1,
          step: 1,
          min: 1,
          max: 5
        },
        {
          label: 'bordercolor',
          key: 'bordercolor',
          valuetype: 'color',
          value: '#333'
        },
        {
          label: 'bgcolor',
          key: 'bgcolor',
          valuetype: 'color',
          value: 'rgba(255, 255, 255, 0)'
        },
        {
          label: 'borderRadius',
          key: 'borderRadius',
          valuetype: 'number',
          value: 50,
          step: 1,
          min: 0,
          max: 200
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
          label: 'drillable',
          key: 'drillable',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['drillfields'], attr: { disabled: false } },
            { value: false, keys: ['drillfields'], attr: { disabled: true, value: [] } }
          ]
        },
        {
          label: 'drillfields',
          key: 'drillfields',
          valuetype: 'dselect',
          value: [],
          disabled: true,
          multi: true
        },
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
      labelGroupFontSize: 16,
      labelGroupColor: '#333',
      labelGroupWidth: 90,
      labelFontSize: 14,
      labelColor: '#333',
      labelPaddingLeft: 20,
      rowheight: 50,
      borderwidth: 1,
      bordercolor: '#333',
      bgcolor: 'rgba(255, 255, 255, 0)',
      borderRadius: 50,
      jumpable: false,
      jumpConfigs: [],
      marknameshow: true,
      linkageable: false,
      linkageConfigs: [],
      labelLoop: false,
      loopInterval: 6,
      nodataAble: false
    }

    return result
  }
}
