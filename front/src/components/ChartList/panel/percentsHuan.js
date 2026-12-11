import i18n from '@/lang'

export default {
  type: 'percentsHuan',
  title: i18n.t('charts.percentsHuan.title'),
  desc: [i18n.t('charts.percentsHuan.d'), i18n.t('charts.percentsHuan.m')],
  icon: 'bes-percentsHuan',
  dMin: 1,
  dMax: 1,
  mMin: 1,
  mMax: 2,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'percentsHuanChart',
  colorFieldTypes: [],
  attrs: () => [{

    groupname: 'basic',
    items: [
      {
        label: 'sumvalue',
        key: 'sumvalue',
        valuetype: 'text',
        value: '1'
      },
      {
        label: 'huanwidth',
        key: 'huanwidth',
        valuetype: 'number',
        value: 0.4,
        step: 0.1,
        min: 0.1,
        max: 1
      },
      {
        label: 'direct',
        key: 'direct',
        valuetype: 'select',
        value: 'center',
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
        label: 'columncount',
        key: 'columncount',
        valuetype: 'number',
        value: 3,
        step: 1,
        min: 1,
        max: 12
      },
      {
        label: 'singleRowShow',
        key: 'singleRowShow',
        valuetype: 'boolean',
        value: false,
        changed: [
          { value: true, keys: ['interval'], attr: { disabled: false } },
          { value: false, keys: ['interval'], attr: { disabled: true } }
        ]
      },
      {
        label: 'interval',
        key: 'interval',
        valuetype: 'number',
        value: 3,
        step: 1,
        min: 1,
        max: 60,
        disabled: true
      },
      {
        label: 'showPercent',
        key: 'showPercent',
        valuetype: 'boolean',
        value: true,
        changed: [
          { value: true, keys: ['fontSize', 'formatterNum', 'displayPercent', 'showValue'], attr: { disabled: false } },
          { value: false, keys: ['fontSize', 'formatterNum', 'displayPercent', 'showValue'], attr: { disabled: true } }
        ]
      },
      {
        label: 'showValue',
        key: 'showValue',
        valuetype: 'boolean',
        value: true,
        disabled: false
      },
      {
        label: 'displayPercent',
        key: 'displayPercent',
        valuetype: 'boolean',
        value: true,
        disabled: false
      },
      {
        label: 'fontSize',
        key: 'fontSize',
        valuetype: 'number',
        value: 12,
        step: 1,
        min: 1,
        max: 100,
        disabled: false
      },

      {
        label: 'formatterNum',
        key: 'formatterNum',
        valuetype: 'numf',
        value: false,
        disabled: false
      },
      {
        label: 'fromtoset',
        key: 'fromtoset',
        valuetype: 'fromtoset',
        value: ''
      },
      {
        label: 'notAccColor',
        key: 'notAccColor',
        valuetype: 'color',
        value: 'rgb(33,34,70)'
      },
      {
        label: 'customOption',
        key: 'customOption',
        valuetype: 'textarea',
        value: 'return {}'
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
    groupname: 'auto',
    items: [
      {
        label: 'autoClickEnable',
        key: 'autoClickEnable',
        valuetype: 'boolean',
        value: false,
        changed: [
          { value: true, keys: ['autointerval', 'autoLoop', 'firstok'], attr: { disabled: false } },
          { value: false, keys: ['autointerval', 'autoLoop', 'firstok'], attr: { disabled: true } }
        ]
      },
      {
        label: 'autointerval',
        key: 'autointerval',
        valuetype: 'number',
        value: 5,
        step: 1,
        min: 1,
        max: 30,
        disabled: true
      }, {
        label: 'autoLoop',
        key: 'autoLoop',
        valuetype: 'boolean',
        value: true,
        disabled: true
      },
      {
        label: 'firstok',
        key: 'firstok',
        valuetype: 'boolean',
        value: false,
        disabled: true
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
      label: 'm',
      type: 'm'
    })
    return result
  },
  defaultConfig: () => {
    let result = {
      fromtoset: '',
      autoLoop: true,
      autoClickEnable: false,
      firstok: false,
      autointerval: 5,
      sumvalue: '1',
      columncount: 3,
      singleRowShow: false,
      interval: 3,
      fontSize: 12,
      huanwidth: 0.4,
      showPercent: true,
      displayPercent: true,
      formatterNum: false,
      customOption: 'return {}',
      nodataAble: false
    }

    return result
  }
}
