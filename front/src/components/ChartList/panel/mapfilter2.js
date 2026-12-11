import i18n from '@/lang'

export default {
  type: 'mapfilter2',
  title: i18n.t('charts.mapfilter2.title'),
  desc: [i18n.t('charts.mapfilter2.d'), i18n.t('charts.mapfilter2.m')],
  icon: 'bes-ditufiltration615',
  dMin: 2,
  dMax: 3,
  mMin: 1,
  mMax: 1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'mapfilter2Chart',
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
        {
          label: 'threebarColor',
          key: 'threebarColor',
          valuetype: 'text',
          value: 'rgba(243, 191, 110, 1);rgba(243, 191, 110, 0.5);rgba(243, 191, 110, 0.2)',
          disabled: false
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
      threebarColor: 'rgba(243, 191, 110, 1);rgba(243, 191, 110, 0.5);rgba(243, 191, 110, 0.2)',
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
