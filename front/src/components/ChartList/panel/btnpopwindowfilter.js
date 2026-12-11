import i18n from '@/lang'

export default {
  type: 'btnpopwindowfilter',
  title: i18n.t('charts.btnpopwindowfilter.title'),
  desc: [i18n.t('charts.btnpopwindowfilter.d'), i18n.t('charts.btnpopwindowfilter.m')],
  icon: 'bes-anniuliebiao',
  dMin: 1,
  dMax: 1,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'btnpopwindowfilterChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'busidataid',
          key: 'busidataid',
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
          label: 'dataJs',
          key: 'dataJs',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'interactionJs',
          key: 'interactionJs',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'initJs',
          key: 'initJs',
          valuetype: 'textarea',
          value: ''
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
    }
  ],
  scales: () => {
    let result = []
    result.push({
      label: 'd',
      type: 'd'
    })
    return result
  },
  defaultConfig: () => {
    let result = {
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
      leftTransSize: 0,
      initJs: '',
      dataJs: '',
      interactionJs: ''
    }

    return result
  }
}
