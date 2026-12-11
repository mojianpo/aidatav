import i18n from '@/lang'

export default {
  type: 'mapfiltercurrent',
  title: i18n.t('charts.mapfiltercurrent.title'),
  desc: [i18n.t('charts.mapfiltercurrent.d'), i18n.t('charts.mapfiltercurrent.m')],
  icon: 'bes-zhuxingditu',
  dMin: 2,
  dMax: 3,
  mMin: 1,
  mMax: 1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'mapfiltercurrentChart',
  colorFieldTypes: [],
  attrs: () => [{
    groupname: 'field',
    items: [{
      label: 'jwdField',
      key: 'jwdField',
      valuetype: 'text',
      value: ''
    },
    {
      label: 'valuesField',
      key: 'valuesField',
      valuetype: 'text',
      value: ''
    }
    ]
  },
  {
    groupname: 'basic',
    items: [{
      label: 'chinaurl',
      key: 'chinaurl',
      valuetype: 'text',
      value: '',
      disabled: false
    },
    {
      label: 'fontSize',
      key: 'fontSize',
      valuetype: 'number',
      value: 12,
      step: 1,
      min: 10,
      max: 100
    },
    {
      label: 'mapFontSize',
      key: 'mapFontSize',
      valuetype: 'number',
      value: 24,
      step: 1,
      min: 10,
      max: 100
    },
    {
      label: 'linesFontWeight',
      key: 'linesFontWeight',
      valuetype: 'number',
      value: 500,
      step: 100,
      min: 100,
      max: 800
    },
    {
      label: 'linesColor',
      key: 'linesColor',
      valuetype: 'color',
      value: 'rgba(239,169,16,1)'
    },
    {
      label: 'areaColor',
      key: 'areaColor',
      valuetype: 'color',
      value: '#fff'
    },
    {
      label: 'shadowColor',
      key: 'shadowColor',
      valuetype: 'color',
      value: '#18c8c3'
    },
    {
      label: 'mapShadowBlur',
      key: 'mapShadowBlur',
      valuetype: 'number',
      value: 4,
      step: 1,
      min: 0,
      max: 20
    },
    {
      label: 'mapborderWidth',
      key: 'mapborderWidth',
      valuetype: 'number',
      value: 2,
      step: 1,
      min: 1,
      max: 10
    },
    {
      label: 'mapborderColor',
      key: 'mapborderColor',
      valuetype: 'color',
      value: '#0fd5ff'
    },
    {
      label: 'mapSkew',
      key: 'mapSkew',
      valuetype: 'text',
      value: '33deg'
    },
    {
      label: 'hoverColor',
      key: 'hoverColor',
      valuetype: 'color',
      value: '#0966ff'
    },
    {
      label: 'hoverFontSizeColor',
      key: 'hoverFontSizeColor',
      valuetype: 'color',
      value: '#fff',
      disabled: false
    },
    {
      label: 'xiazuan',
      key: 'xiazuan',
      valuetype: 'boolean',
      value: false
    },
    // {
    //   label: 'xiazuanJs',
    //   key: 'xiazuanJs',
    //   valuetype: 'textarea',
    //   value: ''
    // },
    {
      label: 'textureImage',
      key: 'textureImage',
      valuetype: 'text',
      value: '',
      disabled: false
    },
    {
      label: 'threebarColor',
      key: 'threebarColor',
      valuetype: 'text',
      value: 'rgba(239,169,16,1);rgba(239,169,16,0.5);rgba(239,169,16,0.1)',
      disabled: false
    },
    {
      label: 'customOption',
      key: 'customOption',
      valuetype: 'textarea',
      value: 'return {}'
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
      mapFontSize: 24,
      chinaurl: '',
      fontSize: 12,
      linesColor: 'rgba(239,169,16,1)',
      areaColor: '#fff',
      shadowColor: '#18c8c3',
      hoverColor: '#0966ff',
      mapborderColor: '#0fd5ff',
      mapShadowBlur: '4',
      mapborderWidth: 2,
      hoverFontSizeColor: '#fff',
      mapSkew: '33deg',
      textureImage: '',
      threebarColor: 'rgba(239,169,16,1);rgba(239,169,16,0.5);rgba(239,169,16,0.1)',
      linesFontWeight: 500,
      customOption: 'return {}'
    }

    return result
  }
}
