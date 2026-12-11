import i18n from '@/lang'

export default {
  type: 'timelineMeet',
  title: i18n.t('charts.timelineMeet.title'),
  desc: [i18n.t('charts.timelineMeet.d'), i18n.t('charts.timelineMeet.m')],
  icon: 'bes-xingqihuiyi',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'timelineMeetChart',
  colorFieldTypes: [],
  needdata: true,
  attrs: () => [{
    groupname: 'field',
    items: [{
      label: 'meetField',
      key: 'meetField',
      valuetype: 'text',
      value: ''
    },
    {
      label: 'weekField',
      key: 'weekField',
      valuetype: 'text',
      value: ''
    },
    {
      label: 'timeDisField',
      key: 'timeDisField',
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
      label: 'fontColor',
      key: 'fontColor',
      valuetype: 'color',
      value: '#fff'
    },
    {
      label: 'weekBgColor',
      key: 'weekBgColor',
      valuetype: 'color',
      value: 'rgba(0,0,0,0)'
    },
    {
      label: 'weekColor',
      key: 'weekColor',
      valuetype: 'color',
      value: '#8ea5cd'
    },
    {
      label: 'activeStyle',
      key: 'activeStyle',
      valuetype: 'textarea',
      value: ''
    },
    {
      label: 'leftTimefontSize',
      key: 'leftTimefontSize',
      valuetype: 'number',
      value: 12,
      step: 1,
      min: 12,
      max: 100
    },
    {
      label: 'leftTimeColor',
      key: 'leftTimeColor',
      valuetype: 'color',
      value: '#8ea5cd'
    },
    {
      label: 'timelineColor',
      key: 'timelineColor',
      valuetype: 'color',
      value: '#1f2647'
    },
    {
      label: 'textPos',
      key: 'textPos',
      valuetype: 'text',
      value: 'center'
    },
    {
      label: 'blockWidth',
      key: 'blockWidth',
      valuetype: 'text',
      value: '94%'
    },
    {
      label: 'blockRadius',
      key: 'blockRadius',
      valuetype: 'number',
      value: 0,
      step: 1,
      min: 0,
      max: 100
    },
    {
      label: 'meetMaxNum',
      key: 'meetMaxNum',
      valuetype: 'number',
      value: 4,
      step: 1,
      min: 1,
      max: 7
    },
    {
      label: 'meetStyle',
      key: 'meetStyle',
      valuetype: 'textarea',
      value: ''
    },
    {
      label: 'meetActiveStyle',
      key: 'meetActiveStyle',
      valuetype: 'textarea',
      value: ''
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
      fontColor: '#fff',
      weekBgColor: 'rgba(0,0,0,0)',
      weekColor: '#8ea5cd',
      meetField: '',
      weekField: '',
      timeDisField: '',
      keyset: '',
      activeStyle: '',
      leftTimefontSize: 12,
      leftTimeColor: '#8ea5cd',
      timelineColor: '1f2647',
      blockWidth: '94%',
      textPos: 'center',
      meetMaxNum: 4,
      blockRadius: 0,
      meetStyle: '',
      meetActiveStyle: '',
      loopPlay: false

    }

    return result
  }
}
