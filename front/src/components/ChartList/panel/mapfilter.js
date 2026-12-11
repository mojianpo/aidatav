import i18n from '@/lang'

export default {
  type: 'mapfilter',
  title: i18n.t('charts.mapfilter.title'),
  desc: [i18n.t('charts.mapfilter.d'), i18n.t('charts.mapfilter.m')],
  icon: 'bes-ditufiltration',
  dMin: 2,
  dMax: 3,
  mMin: 1,
  mMax: 1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'mapfilterChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'btnbottom',
          key: 'btnbottom',
          valuetype: 'number',
          value: -40,
          step: 1,
          min: -100,
          max: 100
        },
        {
          label: 'btnright',
          key: 'btnright',
          valuetype: 'number',
          value: -35,
          step: 1,
          min: -100,
          max: 100
        },
        {
          label: 'btnscale',
          key: 'btnscale',
          valuetype: 'number',
          value: 1,
          step: 0.1,
          min: 0.1,
          max: 2
        },
        {
          label: 'openline',
          key: 'openline',
          valuetype: 'boolean',
          value: false,
          disabled: true
        },
        {
          label: 'busidataid',
          key: 'busidataid',
          valuetype: 'text',
          value: '',
          disabled: false
        },
        {
          label: 'chinaurl',
          key: 'chinaurl',
          valuetype: 'text',
          value: 'chinaold.json',
          disabled: false
        },

        {
          label: 'busidatapara',
          key: 'busidatapara',
          valuetype: 'text',
          value: '',
          disabled: false
        },
        {
          label: 'btnbusidataid',
          key: 'btnbusidataid',
          valuetype: 'text',
          value: '',
          disabled: false
        },
        {
          label: 'feixiandataid',
          key: 'feixiandataid',
          valuetype: 'text',
          value: '',
          disabled: false
        },
        {
          label: 'dianweidataid',
          key: 'dianweidataid',
          valuetype: 'text',
          value: '',
          disabled: false
        },
        {
          label: 'zhiliangztdataid',
          key: 'zhiliangztdataid',
          valuetype: 'text',
          value: '',
          disabled: false
        },
        {
          label: 'gaojingdataid',
          key: 'gaojingdataid',
          valuetype: 'text',
          value: '',
          disabled: false
        },
        {
          label: 'linePointdataid',
          key: 'linePointdataid',
          valuetype: 'text',
          value: '',
          disabled: false
        },
        {
          label: 'zaikudataid',
          key: 'zaikudataid',
          valuetype: 'text',
          value: '',
          disabled: false
        },
        {
          label: 'varkey',
          key: 'varkey',
          valuetype: 'text',
          value: '',
          disabled: false
        },
        {
          label: 'tablekey',
          key: 'tablekey',
          valuetype: 'text',
          value: '',
          disabled: false
        },
        {
          label: 'width',
          key: 'width',
          valuetype: 'number',
          value: 120,
          step: 1,
          min: 20,
          max: 300
        },
        {
          label: 'rowheight',
          key: 'rowheight',
          valuetype: 'number',
          value: 50,
          step: 5,
          min: 25,
          max: 300
        },
        {
          label: 'tablestyle',
          key: 'tablestyle',
          valuetype: 'textarea',
          value: 'display: fixed;height:30%;top: 0%;left: 30%;width: 20%;'
        },
        {
          label: 'borderRadius',
          key: 'borderRadius',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: 0,
          max: 100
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
          label: 'color',
          key: 'color',
          valuetype: 'color',
          value: '#333',
          disabled: false
        },
        {
          label: 'activeColor',
          key: 'activeColor',
          valuetype: 'color',
          value: '#fff',
          disabled: false
        },
        {
          label: 'bgColor',
          key: 'bgColor',
          valuetype: 'color',
          value: '#409fff',
          disabled: false
        },
        {
          label: 'bgActiveColor',
          key: 'bgActiveColor',
          valuetype: 'color',
          value: '#ff0000',
          disabled: false
        },
        {
          label: 'bgImage',
          key: 'bgImage',
          valuetype: 'text',
          value: '',
          disabled: false
        },
        {
          label: 'activeBgImage',
          key: 'activeBgImage',
          valuetype: 'text',
          value: '',
          disabled: false
        },
        {
          label: 'leftTransSize',
          key: 'leftTransSize',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: -100,
          max: 100
        },
        {
          label: 'gradientColor',
          key: 'gradientColor',
          valuetype: 'text',
          value: 'rgb(36, 203, 255);rgb(144, 0, 255)',
          disabled: false
        },
        // {
        //   label: 'threebarColor',
        //   key: 'threebarColor',
        //   valuetype: 'text',
        //   value: 'rgba(243, 191, 110, 1);rgba(243, 191, 110, 0.5);rgba(243, 191, 110, 0.2)',
        //   disabled: false
        // },
        {
          label: 'topNameSize',
          key: 'topNameSize',
          valuetype: 'number',
          value: 26,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'topValueSize',
          key: 'topValueSize',
          valuetype: 'number',
          value: 35,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'topFormLeft',
          key: 'topFormLeft',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: -200,
          max: 200
        },
        {
          label: 'topValueLeft',
          key: 'topValueLeft',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: -200,
          max: 200
        },
        {
          label: 'topFormRight',
          key: 'topFormRight',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: -200,
          max: 200
        },
        {
          label: 'topValueRight',
          key: 'topValueRight',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: -200,
          max: 200
        },
        {
          label: 'mapBorderColor',
          key: 'mapBorderColor',
          valuetype: 'text',
          value: 'rgba(49, 248, 251, 0.5)'
        },
        {
          label: 'mapWhiteBorderBottom',
          key: 'mapWhiteBorderBottom',
          valuetype: 'text',
          value: '50.5%'
        },
        {
          label: 'mapGreyBorderBottom',
          key: 'mapGreyBorderBottom',
          valuetype: 'text',
          value: '52%'
        },
        {
          label: 'legendFontSize',
          key: 'legendFontSize',
          valuetype: 'number',
          value: 20,
          step: 1,
          min: 12,
          max: 50
        },
        {
          label: 'legendFontColor',
          key: 'legendFontColor',
          valuetype: 'text',
          value: '#ffffff'
        },
        {
          label: 'legendFontPadding',
          key: 'legendFontPadding',
          valuetype: 'number',
          value: 8,
          step: 1,
          min: 0,
          max: 100
        },
        {
          label: 'legendIconWidth',
          key: 'legendIconWidth',
          valuetype: 'number',
          value: 30,
          step: 1,
          min: 1,
          max: 100
        },
        {
          label: 'legendIconHeight',
          key: 'legendIconHeight',
          valuetype: 'number',
          value: 28,
          step: 1,
          min: 1,
          max: 100
        },
        {
          label: 'gaojingNameFontsize',
          key: 'gaojingNameFontsize',
          valuetype: 'number',
          value: 16,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'gaojingValueFontsize',
          key: 'gaojingValueFontsize',
          valuetype: 'number',
          value: 30,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'zhiliangValueFontSize',
          key: 'zhiliangValueFontSize',
          valuetype: 'number',
          value: 22,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'zhiliangqushiFontSize',
          key: 'zhiliangqushiFontSize',
          valuetype: 'number',
          value: 13,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'zhiliangNameFontSize',
          key: 'zhiliangNameFontSize',
          valuetype: 'number',
          value: 16,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'imgTietu',
          key: 'imgTietu',
          valuetype: 'text',
          value: 'ditu-tietu.png'
        },
        {
          label: 'visualMin',
          key: 'visualMin',
          valuetype: 'number',
          value: 1,
          step: 1,
          min: 0,
          max: 20
        },
        {
          label: 'imgBar',
          key: 'imgBar',
          valuetype: 'text',
          value: 'zhuzhuangtu.png'
        },
        {
          label: 'visualMapFontsize',
          key: 'visualMapFontsize',
          valuetype: 'number',
          value: 16,
          step: 1,
          min: 12,
          max: 50
        },
        {
          label: 'visualMapIconWidth',
          key: 'visualMapIconWidth',
          valuetype: 'number',
          value: 20,
          step: 1,
          min: 10,
          max: 100
        },
        {
          label: 'visualMapIconHeight',
          key: 'visualMapIconHeight',
          valuetype: 'number',
          value: 20,
          step: 1,
          min: 10,
          max: 100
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
      visualMapFontsize: 16,
      visualMapIconWidth: 20,
      visualMapIconHeight: 20,
      imgBar: 'zhuzhuangtu.png',
      visualMin: 1,
      imgTietu: 'ditu-tietu.png',
      zhiliangValueFontSize: 22,
      zhiliangqushiFontSize: 13,
      zhiliangNameFontSize: 16,
      gaojingValueFontsize: 30,
      gaojingNameFontsize: 16,
      legendIconHeight: 28,
      legendIconWidth: 30,
      legendFontPadding: 8,
      legendFontColor: '#ffffff',
      legendFontSize: 20,
      mapGreyBorderBottom: '52%',
      mapWhiteBorderBottom: '50.5%',
      mapBorderColor: 'rgba(49, 248, 251, 0.5)',
      topNameSize: 26,
      topValueSize: 35,
      topFormLeft: 0,
      topValueLeft: 0,
      topFormRight: 0,
      topValueRight: 0,
      openline: false,
      linePointdataid: '',
      gaojingdataid: '',
      zhiliangztdataid: '',
      feixiandataid: '',
      dianweidataid: '',
      mapFontSize: 24,
      chinaurl: 'chinaold.json',
      busidatapara: '',
      btnbusidataid: '',

      gradientColor: 'rgb(36, 203, 255);rgb(144, 0, 255)',
      btnscale: 1,
      btnright: -35,
      btnbottom: -40,
      tablestyle: 'display: fixed;height:30%;top: 0%;left: 30%;width: 20%;',
      tablekey: '',
      busidataid: '',
      autoLoop: true,
      autoClickEnable: false,
      firstok: false,
      autointerval: 5,
      columncount: 3,
      rowheight: 50,
      fontSize: 12,
      color: '#333',
      activeColor: '#fff',
      bgColor: '#409fff',
      bgActiveColor: '#ff0000',
      borderRadius: 0,
      activeBgImage: '',
      bgImage: '',
      leftTransSize: 0
    }

    return result
  }
}
