import i18n from '@/lang'

export default {
  type: 'zhibiaoshuiweitu',
  title: i18n.t('charts.zhibiaoshuiweitu.title'),
  desc: [i18n.t('charts.zhibiaoshuiweitu.d'), i18n.t('charts.zhibiaoshuiweitu.m')],
  icon: 'bes-shuiweizhibiao',
  dMin: 1,
  dMax: 1,
  mMin: 2,
  mMax: 2,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'shuiweituChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'cirvaluesize',
          key: 'fontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 10,
          max: 100
        },
        {
          label: 'cirnamesize',
          key: 'cirnamesize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 10,
          max: 100
        },
        {
          label: 'cirvaluecolor',
          key: 'color',
          valuetype: 'color',
          value: '#4B6EEF'
        },
        {
          label: 'titleColor',
          key: 'titleColor',
          valuetype: 'color',
          value: '#4B6EEF'
        },
        {
          label: 'shuiColor',
          key: 'shuiColor',
          valuetype: 'color',
          value: '#4B6EEF'
        },
        {
          label: 'borderColor',
          key: 'borderColor',
          valuetype: 'color',
          value: '#4B6EEF'
        },
        {
          label: 'columncount',
          key: 'columncount',
          valuetype: 'number',
          value: 3,
          step: 1,
          min: 1,
          max: 12
        },
        {
          label: 'radius',
          key: 'radius',
          valuetype: 'number',
          value: 160,
          step: 1,
          min: 1,
          max: 600
        },
        {
          label: 'showDetail',
          key: 'showDetail',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'DetailCirnamesize',
          key: 'DetailCirnamesize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 10,
          max: 100
        },
        {
          label: 'DetailCirnameColor',
          key: 'DetailCirnameColor',
          valuetype: 'color',
          value: '#4B6EEF'
        },
        {
          label: 'detailmoleSize',
          key: 'detailmoleSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 10,
          max: 100
        },
        {
          label: 'detaiLmoleColor',
          key: 'detaiLmoleColor',
          valuetype: 'color',
          value: '#4B6EEF'
        },
        // {
        //   label: 'displayPercent',
        //   key: 'displayPercent',
        //   valuetype: 'boolean',
        //   value: false,
        //   changed: [
        //     { value: true, keys: ['formatterNum'], attr: { disabled: true } },
        //     { value: false, keys: ['formatterNum'], attr: { disabled: false } }
        //   ]
        // },
        {
          label: 'waveTextType',
          key: 'waveTextType',
          valuetype: 'select',
          value: 'num',
          options: [
            {
              label: i18n.t('charts.attrs.numbershow'),
              value: 'num'
            },
            {
              label: i18n.t('charts.attrs.displayPercent'),
              value: 'ratio'
            },
            {
              label: i18n.t('charts.attrs.customPostfix'),
              value: 'custom'
            }
          ],
          changed: [
            { value: 'ratio', keys: ['formatterNum'], attr: { disabled: true } },
            { value: 'custom', keys: ['formatterNum'], attr: { disabled: true } },
            { value: 'custom', keys: ['customUnit'], attr: { disabled: false } }
          ]
        },
        {
          label: 'customUnit',
          key: 'customUnit',
          valuetype: 'text',
          value: '',
          disabled: true
        },
        {
          label: 'formatterNum',
          key: 'formatterNum',
          valuetype: 'numf',
          value: false,
          disabled: false
        },
        {
          label: 'formulabgset',
          key: 'formulabgset',
          valuetype: 'formulasimpleset',
          value: ''
        },
        {
          label: 'customOption',
          key: 'customOption',
          valuetype: 'textarea',
          value: 'return {}'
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
      formatterNum: false,
      color: '#4B6EEF',
      shuiColor: '#4B6EEF',
      borderColor: '#4B6EEF',
      cirnamesize: '#4B6EEF',
      DetailCirnamesize: '12',
      DetailCirnameColor: '#4B6EEF',
      detailmoleSize: '12',
      detaiLmoleColor: '#4B6EEF',
      radius: 160,
      columncount: 3,
      displayPercent: false,
      fontSize: 12,
      textshow: false,
      customOption: 'return {}',
      nodataAble: false
    }

    return result
  }
}
