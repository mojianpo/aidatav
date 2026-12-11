import i18n from '@/lang'

export default {
  type: 'baobiaotou',
  title: i18n.t('charts.baobiaotou.title'),
  desc: [i18n.t('charts.baobiaotou.d'), i18n.t('charts.baobiaotou.m')],
  icon: 'bes-baobiaotou',
  dMin: 1,
  dMax: 1,
  mMin: 1,
  mMax: -1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  needdata: true,
  componentType: 'baobiaotouChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'field',
      items: [
        {
          label: 'icon',
          key: 'icon',
          valuetype: 'text',
          value: 'icon'
        },
        {
          label: 'iconWidth',
          key: 'iconWidth',
          valuetype: 'number',
          value: 30,
          step: 1,
          min: 1,
          max: 250
        },
        {
          label: 'iconHeight',
          key: 'iconHeight',
          valuetype: 'number',
          value: 30,
          step: 1,
          min: 1,
          max: 250
        },
        {
          label: 'formatterStr',
          key: 'formatterStr',
          valuetype: 'text',
          value: 'subTitle'
        },
        {
          label: 'rightsubdata',
          key: 'rightsubdata',
          valuetype: 'text',
          value: 'subScore'
        },
        {
          label: 'valueStyle',
          key: 'valueStyle',
          valuetype: 'text',
          value: 'valueStyle'
        }
      ]
    },
    {
      groupname: 'basic',
      items: [
        {
          label: 'splitcha',
          key: 'splitcha',
          valuetype: 'text',
          value: '/'
        },
        {
          label: 'itembg',
          key: 'itembg',
          valuetype: 'text',
          value: ''
        },
        // {
        //   label: 'columncount',
        //   key: 'columncount',
        //   valuetype: 'number',
        //   value: 3,
        //   step: 1,
        //   min: 1,
        //   max: 12
        // },
        {
          label: 'rowheight',
          key: 'rowheight',
          valuetype: 'number',
          value: 100,
          step: 1,
          min: 70,
          max: 250
        },
        {
          label: 'formatterNum',
          key: 'formatterNum',
          valuetype: 'numf',
          value: false,
          disabled: false
        }, {
          label: 'labelfontSize',
          key: 'labelfontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'labelcolor',
          key: 'labelcolor',
          valuetype: 'color',
          value: '#666'
        },
        {
          label: 'valuefontSize',
          key: 'valuefontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'valuecolor',
          key: 'valuecolor',
          valuetype: 'color',
          value: '#666'
        },
        {
          label: 'valueNumeratorfontSize',
          key: 'valueNumeratorfontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'valueNumeratorcolor',
          key: 'valueNumeratorcolor',
          valuetype: 'color',
          value: '#666'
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
        // {
        //   label: 'jumpable',
        //   key: 'jumpable',
        //   valuetype: 'boolean',
        //   value: false,
        //   changed: [
        //     { value: true, keys: ['jumpConfigs'], attr: { disabled: false } },
        //     { value: false, keys: ['jumpConfigs'], attr: { disabled: true, value: [] } }
        //   ]
        // },
        // {
        //   label: 'jumpConfigs',
        //   key: 'jumpConfigs',
        //   valuetype: 'table',
        //   value: [],
        //   disabled: true,
        //   multi: true
        // },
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
      icon: 'icon',
      iconHeight: 30,
      iconWidth: 30,
      formatterStr: 'subTitle',
      rightsubdata: 'subScore',
      valueStyle: 'valueStyle',
      labelfontSize: 12,
      labelcolor: '#666',
      valuefontSize: 12,
      valueNumeratorcolor: '#666',
      valueNumeratorfontSize: 12,
      valuecolor: '#666',
      hdirect: 'flex-start',
      vdirect: 'center',
      splitcha: '/',
      columncount: 3,
      rowheight: 100,
      weimincount: 1,
      formatterNum: false,
      ledAble: false,
      nodataAble: false
    }

    return result
  }
}
