import i18n from '@/lang'

export default {
  type: 'dateEvents',
  title: i18n.t('charts.dateEvents.title'),
  desc: [i18n.t('charts.dateEvents.d'), i18n.t('charts.dateEvents.m')],
  icon: 'bes-rilihuiyi',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'dateEventsChart',
  colorFieldTypes: [],
  needdata: true,
  attrs: () => [{
    groupname: 'field',
    items: [{
      label: 'dateField',
      key: 'dateField',
      valuetype: 'text',
      value: ''
    },
    {
      label: 'eventsField',
      key: 'eventsField',
      valuetype: 'text',
      value: ''
    }
    ]
  },
  {
    groupname: 'basic',
    items: [{
      label: 'fontSize',
      key: 'fontSize',
      valuetype: 'number',
      value: 12,
      step: 1,
      min: 12,
      max: 100
    },
    {
      label: 'loopPlay',
      key: 'loopPlay',
      valuetype: 'boolean',
      value: false
    },
    {
      label: 'isShowNowMonth',
      key: 'isShowNowMonth',
      valuetype: 'boolean',
      value: true
    },

    {
      label: 'rowHeight',
      key: 'rowHeight',
      valuetype: 'number',
      value: 40,
      step: 1,
      min: 1,
      max: 100
    },
    {
      label: 'contentPos',
      key: 'contentPos',
      valuetype: 'number',
      value: 0,
      step: 1,
      min: 1,
      max: 100
    },
    {
      label: 'liBgImage',
      key: 'liBgImage',
      valuetype: 'textarea',
      value: ''
    },
    {
      label: 'bgImageSize',
      key: 'bgImageSize',
      valuetype: 'number',
      value: 100,
      step: 1,
      min: 30,
      max: 120
    },
    {
      label: 'waitTime',
      key: 'waitTime',
      valuetype: 'numbertime',
      value: 2000,
      step: 1000,
      min: 1000,
      max: 10000
    },

    {
      label: 'calendarColor',
      key: 'calendarColor',
      valuetype: 'color',
      value: '#333'
    },
    {
      label: 'evtColor',
      key: 'evtColor',
      valuetype: 'color',
      value: '#333'
    },
    {
      label: 'keyset',
      key: 'keyset',
      valuetype: 'keysset',
      value: ''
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
      fontSize: 12,
      loopPlay: false,
      isShowNowMonth: true,
      rowHeight: 40,
      rowNum: 5,
      contentPos: 0,
      waitTime: 2000,
      liBgImage: '',
      bgImageSize: 100,
      headerColor: '#fff',
      headerBGC: '#fff',
      liColor: '#fff',
      dateField: '',
      eventsField: '',
      keyset: '',
      nodataAble: false,
      calendarColor: '#333',
      evtColor: '#333'
    }

    return result
  }
}
