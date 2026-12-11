import i18n from '@/lang'

export default {
  type: 'deviceCompState',
  title: i18n.t('charts.deviceCompState.title'),
  desc: [i18n.t('charts.deviceCompState.d'), i18n.t('charts.deviceCompState.m')],
  icon: 'bes-shebeizujian',
  dMin: 2,
  dMax: 2,
  mMin: 0,
  mMax: 2,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'deviceCompStateChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'field',
      items: [
        {
          label: 'compName',
          key: 'compName',
          valuetype: 'text',
          value: 'name'
        },
        {
          label: 'compOkCount',
          key: 'compOkCount',
          valuetype: 'text',
          value: 'okcount'
        },
        {
          label: 'compErrorCount',
          key: 'compErrorCount',
          valuetype: 'text',
          value: 'errorcount'
        }
      ]
    },
    {
      groupname: 'basic',
      items: [
        {
          label: 'deviceNameDirect',
          key: 'deviceNameDirect',
          valuetype: 'select',
          value: 'zong',
          options: [
            {
              label: i18n.t('charts.attrs.zong'),
              value: 'zong'
            },
            {
              label: i18n.t('charts.attrs.heng'),
              value: 'heng'
            }
          ]
        },
        {
          label: 'deviceTitleDirect',
          key: 'deviceTitleDirect',
          valuetype: 'select',
          value: 'center',
          options: [
            {
              label: i18n.t('charts.attrs.centerail'),
              value: 'center'
            },
            {
              label: i18n.t('charts.attrs.ding'),
              value: 'left'
            }
          ]
        },
        {
          label: 'comprowheight',
          key: 'comprowheight',
          valuetype: 'number',
          value: 25,
          step: 1,
          min: 25,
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
          label: 'okerrorText',
          key: 'okerrorText',
          valuetype: 'select',
          allowCreate: true,
          value: i18n.t('charts.attrs.okerror0'),
          options: [
            {
              label: i18n.t('charts.attrs.okerror0'),
              value: i18n.t('charts.attrs.okerror0')
            },
            {
              label: i18n.t('charts.attrs.okerror1'),
              value: i18n.t('charts.attrs.okerror1')
            }
          ]
        },
        {
          label: 'columncount',
          key: 'columncount',
          valuetype: 'number',
          value: 1,
          step: 1,
          min: 1,
          max: 12
        },
        {
          label: 'rowheightauto',
          key: 'rowheightauto',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['rowheight'], attr: { disabled: true } },
            { value: false, keys: ['rowheight'], attr: { disabled: false } }
          ]
        },
        {
          label: 'rowheight',
          key: 'rowheight',
          valuetype: 'number',
          value: 90,
          step: 5,
          min: 90,
          max: 400,
          disabled: false
        },
        {
          label: 'showTotalCount',
          key: 'showTotalCount',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'shineAble',
          key: 'shineAble',
          valuetype: 'boolean',
          value: true
        },
        {
          label: 'formatterNum',
          key: 'formatterNum',
          valuetype: 'numf',
          value: false,
          disabled: false
        },
        {
          label: 'normalBgColor',
          key: 'normalBgColor',
          valuetype: 'color',
          value: '#004fe7'
        },
        {
          label: 'okBgColor',
          key: 'okBgColor',
          valuetype: 'color',
          value: '#17d8a1'
        },
        {
          label: 'errorBgColor0',
          key: 'errorBgColor0',
          valuetype: 'color',
          value: '#ececec'
        },
        {
          label: 'errorBgColor1',
          key: 'errorBgColor1',
          valuetype: 'color',
          value: '#f11100'
        },
        {
          label: 'norfontColor',
          key: 'norfontColor',
          valuetype: 'color',
          value: '#ffffff'
        },
        {
          label: 'okfontColor',
          key: 'okfontColor',
          valuetype: 'color',
          value: '#ffffff'
        },
        {
          label: 'errfontColor0',
          key: 'errfontColor0',
          valuetype: 'color',
          value: '#ffffff'
        },
        {
          label: 'errfontColor1',
          key: 'errfontColor1',
          valuetype: 'color',
          value: '#ffffff'
        },
        {
          label: 'deviceTitleColor',
          key: 'deviceTitleColor',
          valuetype: 'color',
          value: '#ffffff'
        },
        {
          label: 'nodataAble',
          key: 'nodataAble',
          valuetype: 'boolean',
          value: false
        }
      ]
    }, {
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
      deviceTitleColor: '#ffffff',
      norfontColor: '#ffffff',
      okfontColor: '#ffffff',
      errfontColor0: '#ffffff',
      errfontColor1: '#ffffff',
      deviceNameDirect: 'zong',
      normalBgColor: '#004fe7',
      okBgColor: '#17d8a1',
      errorBgColor0: '#ececec',
      errorBgColor1: '#f11100',
      deviceTitleDirect: 'center',
      rowheightauto: false,
      compName: 'name',
      compOkCount: 'okcount',
      compErrorCount: 'errorcount',
      rowheight: 90,
      formatterNum: false,
      columncount: 3,
      fontSize: 12,
      showTotalCount: false,
      okerrorText: i18n.t('charts.attrs.okerror0'),
      shineAble: true,
      nodataAble: false
    }
    return result
  }
}
