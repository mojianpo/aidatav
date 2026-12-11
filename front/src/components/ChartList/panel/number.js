import i18n from '@/lang'

export default {
  type: 'number',
  title: i18n.t('charts.number.title'),
  desc: [i18n.t('charts.number.d'), i18n.t('charts.number.m')],
  icon: 'bes-number',
  dMin: 0,
  dMax: 0,
  mMin: 1,
  mMax: -1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'numberChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'fontSize',
          key: 'fontSize',
          valuetype: 'number',
          value: 20,
          step: 1,
          min: 10,
          max: 100
        },
        {
          label: 'fontStartColor',
          key: 'fontStartColor',
          valuetype: 'color',
          value: 'rgba(153,185,255,1)'
        },
        {
          label: 'fontEndColor',
          key: 'fontEndColor',
          valuetype: 'color',
          value: 'rgba(75,110,239,1)'
        },
        {
          label: 'separator',
          key: 'separator',
          valuetype: 'text',
          value: '/'
        },
        {
          label: 'ledAble',
          key: 'ledAble',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['rowheight', 'weimincount'], attr: { disabled: false } },
            { value: false, keys: ['rowheight', 'weimincount'], attr: { disabled: true } }
          ]
        },
        {
          label: 'weimincount',
          key: 'weimincount',
          valuetype: 'number',
          value: 1,
          step: 1,
          min: 1,
          max: 10,
          disabled: true
        },
        {
          label: 'formatterNum',
          key: 'formatterNum',
          valuetype: 'numf',
          value: false,
          disabled: false,
          changed: [
            { value: 'numberK', keys: ['lang'], attr: { disabled: false } },
            { value: 'number10K', keys: ['lang'], attr: { disabled: false } },
            { value: 'number100M', keys: ['lang'], attr: { disabled: false } },
            { value: 'timeMS', keys: ['lang'], attr: { disabled: false } },
            { value: 'timeS', keys: ['lang'], attr: { disabled: false } },
            { value: 'timeM', keys: ['lang'], attr: { disabled: false } },
            { value: 'timeH', keys: ['lang'], attr: { disabled: false } },
            { value: 'KB', keys: ['lang'], attr: { disabled: false } },
            { value: 'MB', keys: ['lang'], attr: { disabled: false } },
            { value: 'GB', keys: ['lang'], attr: { disabled: false } },
            { value: 'TB', keys: ['lang'], attr: { disabled: false } }
          ],
          options: [
            {
              label: 'numberK',
              value: 'numberK'
            },
            {
              label: 'number10K',
              value: 'number10K'
            },
            {
              label: 'number100M',
              value: 'number100M'
            },
            {
              label: 'timeMS',
              value: 'timeMS'
            },
            {
              label: 'timeS',
              value: 'timeS'
            },
            {
              label: 'timeM',
              value: 'timeM'
            },
            {
              label: 'timeH',
              value: 'timeH'
            },
            {
              label: 'KB',
              value: 'KB'
            },
            {
              label: 'MB',
              value: 'MB'
            },
            {
              label: 'GB',
              value: 'GB'
            },
            {
              label: 'TB',
              value: 'TB'
            }
          ]
        },
        {
          label: 'lang',
          key: 'lang',
          valuetype: 'select',
          value: 'en',
          disabled: true,
          options: [
            {
              label:'EN',
              value: 'en'
            },
            {
              label: 'ZH',
              value: 'zh'
            },
          ]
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
      groupname: 'piaohong',
      items: [
        {
          label: 'piaohongset',
          key: 'piaohongset',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['piaohongvalue', 'piaohongcolor', 'piaolvcolor', 'showjj', 'showjt'], attr: { disabled: false } },
            { value: false, keys: ['piaohongvalue', 'piaohongcolor', 'piaolvcolor', 'showjj', 'showjt'], attr: { disabled: true } }
          ]
        },
        {
          label: 'piaohongvalue',
          key: 'piaohongvalue',
          valuetype: 'inputnumber',
          disabled: false,
          value: 0,
          tooltip: 'piaohongvaluetooltip'
        },
        {
          label: 'piaohongcolor',
          key: 'piaohongcolor',
          valuetype: 'color',
          disabled: true,
          value: '#ff0000'
        },
        {
          label: 'piaolvcolor',
          key: 'piaolvcolor',
          valuetype: 'color',
          disabled: true,
          value: '#008000'
        },
        {
          label: 'showjj',
          key: 'showjj',
          valuetype: 'boolean',
          disabled: true,
          value: false
        },
        {
          label: 'showjt',
          key: 'showjt',
          valuetype: 'boolean',
          disabled: true,
          value: false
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
      fontSize: 20,
      fontStartColor: 'rgba(153,185,255,1)',
      fontEndColor: 'rgba(75,110,239,1)',
      separator: '/',
      formatterNum: false,
      piaohongset: false,
      piaohongvalue: 0,
      piaohongcolor: '#ff0000',
      piaolvcolor: '#008000',
      showjj: false,
      showjt: false,
      ledAble: false,
      lang:'en',
      weimincount: 1,
      nodataAble: false
    }

    return result
  }
}
