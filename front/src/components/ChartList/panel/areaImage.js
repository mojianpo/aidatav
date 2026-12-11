import i18n from '@/lang'
/*eslint-disable */
export default {
  type: 'areaImage',
  title: i18n.t('charts.areaImage.title'),
  desc: [i18n.t('charts.areaImage.d'), i18n.t('charts.areaImage.m')],
  icon: 'bes-quyu',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'areaImageChart',
  colorFieldTypes: [],
  needdata: true,
  attrs: () => [{
    groupname: 'field',
    items: [{
      label: 'dataKey',
      key: 'dataKey',
      valuetype: 'text',
      value: ''
    },
    ]
  },
  {
    groupname: 'basic',
    items: [
      {
        label: 'sucai',
        key: 'sourceImage',
        valuetype: 'imageSource',
        value: {
          group: '',
          type: '',
          id: '',
          url: ''
        }
      },
      {
        label: 'imgUrl',
        key: 'imgUrl',
        valuetype: 'text',
        value: ''
      },

      {
        label: 'enableBlockLine',
        key: 'enableBlockLine',
        valuetype: 'boolean',
        value: true
      },
      {
        label: 'itemHtml',
        key: 'itemHtml',
        valuetype: 'textarea',
        value: ''
      },
      {
        label: 'enableToolTip',
        key: 'enableToolTip',
        valuetype: 'boolean',
        value: false,
        changed: [
          { value: true, keys: ['toolTipHtml'], attr: { disabled: false } },
          { value: false, keys: ['toolTipHtml'], attr: { disabled: true } }
        ]
      },
      {
        label: 'toolTipHtml',
        key: 'toolTipHtml',
        valuetype: 'textarea',
        value: '',
        disabled: false,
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
    // result.push({
    //   label: 'dr1',
    //   type: 'c'
    // })
    return result
  },
  defaultConfig: () => {
    let result = {
      sourceImage: {},
      imgUrl: '',
      dataKey: '',
      enableToolTip: '',
      enableBlockLine: true,
      itemHtml: ''
    }

    return result
  }
}
