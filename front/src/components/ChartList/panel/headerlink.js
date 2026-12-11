import i18n from '@/lang'

export default {
  type: 'headerlink',
  title: i18n.t('charts.headerlink.title'),
  desc: [i18n.t('charts.headerlink.d'), i18n.t('charts.headerlink.m')],
  icon: 'bes-header',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'headerlinkChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'headerkey',
          key: 'headerkey',
          valuetype: 'text',
          value: 'headerkey'
        },
        {
          label: 'centerwidth',
          key: 'centerwidth',
          valuetype: 'number',
          value: 50,
          step: 1,
          min: 0,
          max: 90
        },
        {
          label: 'rowheight',
          key: 'rowheight',
          valuetype: 'number',
          value: 50,
          step: 5,
          min: 25,
          max: 200
        },
        {
          label: 'paddingv',
          key: 'paddingv',
          valuetype: 'number',
          value: 10,
          step: 1,
          min: 1,
          max: 100
        },
        {
          label: 'centerdata',
          key: 'centerdata',
          valuetype: 'text',
          value: '',
          disabled: false
        },
        {
          label: 'centersubdata',
          key: 'centersubdata',
          valuetype: 'text',
          value: '',
          disabled: false
        },
        {
          label: 'leftdata',
          key: 'leftdata',
          valuetype: 'text',
          value: '',
          disabled: false
        },
        {
          label: 'leftsubdata',
          key: 'leftsubdata',
          valuetype: 'text',
          value: '',
          disabled: false
        },
        {
          label: 'rightdata',
          key: 'rightdata',
          valuetype: 'text',
          value: '',
          disabled: false
        },
        {
          label: 'rightsubdata',
          key: 'rightsubdata',
          valuetype: 'text',
          value: '',
          disabled: false
        },
        {
          label: 'activeValue',
          key: 'activeValue',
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
          label: 'color',
          key: 'color',
          valuetype: 'color',
          value: '#0178b7',
          disabled: false
        },
        {
          label: 'activeColor',
          key: 'activeColor',
          valuetype: 'color',
          value: '#0178b7',
          disabled: false
        },
        {
          label: 'activeBg',
          key: 'activeBg',
          valuetype: 'text',
          value: '',
          disabled: false
        },
        {
          label: 'showhome',
          key: 'showhome',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['homelink', 'hometitle', 'hometop', 'homeleft'], attr: { disabled: false } },
            { value: false, keys: ['homelink', 'hometitle', 'hometop', 'homeleft'], attr: { disabled: true } }
          ]
        }, {
          label: 'hometitle',
          key: 'hometitle',
          valuetype: 'text',
          value: '返回',
          disabled: false
        }, {
          label: 'homelink',
          key: 'homelink',
          valuetype: 'text',
          value: '#',
          disabled: false
        },
        {
          label: 'hometop',
          key: 'hometop',
          valuetype: 'number',
          value: 15,
          step: 1,
          min: 0,
          max: 200
        },
        {
          label: 'homeleft',
          key: 'homeleft',
          valuetype: 'number',
          value: 45,
          step: 1,
          min: 0,
          max: 200
        },
        {
          label: 'functionJs',
          key: 'functionJs',
          valuetype: 'textarea',
          value: ''
        }
        // {
        //   label: 'nodataAble',
        //   key: 'nodataAble',
        //   valuetype: 'boolean',
        //   value: false
        // }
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
    return result
  },
  defaultConfig: () => {
    let result = {
      autoLoop: true,
      autoClickEnable: false,
      firstok: false,
      autointerval: 5,
      rowheight: 50,
      fontSize: 12,
      color: '#0178b7',
      activeColor: '#0178b7',
      direct: 'center',
      paddingv: 10,
      rightdata: '',
      leftdata: '',
      rightsubdata: '',
      leftsubdata: '',
      nodataAble: false,
      centerwidth: 50,
      centerdata: '',
      centersubdata: '',
      activeBg: '',
      hometitle: '返回',
      hometop: 15,
      homeleft: 45,
      headerkey: 'headerkey'
    }

    return result
  }
}
