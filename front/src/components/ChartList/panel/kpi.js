import i18n from '@/lang'

export default {
  type: 'kpi',
  title: i18n.t('charts.kpi.title'),
  desc: [i18n.t('charts.kpi.d'), i18n.t('charts.kpi.m')],
  icon: 'bes-kpi',
  dMin: 0,
  dMax: 1,
  mMin: 0,
  mMax: 1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'kpiChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'kvdirect',
          key: 'kvdirect',
          valuetype: 'select',
          value: 'sx',
          options: [
            {
              label: i18n.t('charts.title.sx'),
              value: 'sx'
            },
            {
              label: i18n.t('charts.title.zy'),
              value: 'zy'
            }
          ],
          changed: [
            { value: 'zy', keys: ['labelprecent'], attr: { disabled: false } },
            { value: 'sx', keys: ['labelprecent'], attr: { disabled: true } }
          ]
        },
        {
          label: 'numalign',
          key: 'numalign',
          valuetype: 'select',
          value: 'left',
          options: [
            {
              label: i18n.t('charts.title.left'),
              value: 'left'
            },
            {
              label: i18n.t('charts.title.right'),
              value: 'right'
            },
            {
              label: i18n.t('charts.title.center'),
              value: 'center'
            }
          ]
        },

        {
          label: 'labelprecent',
          key: 'labelprecent',
          valuetype: 'number',
          value: 50,
          step: 1,
          min: 0,
          max: 100,
          disabled: true
        },
        {
          label: 'labelspanstyle',
          key: 'labelspanstyle',
          valuetype: 'textarea',
          value: ''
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
          label: 'ledAble',
          key: 'ledAble',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['weimincount'], attr: { disabled: false } },
            { value: false, keys: ['weimincount'], attr: { disabled: true } }
          ]
        },
        {
          label: 'autoScroll',
          key: 'autoScroll',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'lcdfont',
          key: 'lcdfont',
          valuetype: 'boolean',
          value: false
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
          label: 'rowheight',
          key: 'rowheight',
          valuetype: 'number',
          value: 70,
          step: 5,
          min: 25,
          max: 200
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
          label: 'borderwidth',
          key: 'borderwidth',
          valuetype: 'number',
          value: 1,
          step: 1,
          min: 0,
          max: 10
        },
        {
          label: 'bordercolor',
          key: 'bordercolor',
          valuetype: 'color',
          value: '#aaa'
        },
        {
          label: 'unit',
          key: 'unit',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'spliticon',
          key: 'spliticon',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'bgicon',
          key: 'bgicon',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'bgpos',
          key: 'bgpos',
          valuetype: 'select',
          value: '0',
          options: [
            {
              label: 'OUT',
              value: '0'
            },
            {
              label: 'INNER',
              value: '1'
            }
          ]
        },
        {
          label: 'formulaset',
          key: 'formulaset',
          valuetype: 'formulaset',
          value: ''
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
      lcdfont: false,
      numalign: 'left',
      labelprecent: 50,
      labelfontSize: 12,
      labelcolor: '#666',
      valuefontSize: 12,
      valuecolor: '#666',
      borderwidth: 1,
      bordercolor: '#aaa',
      kvdirect: 'sx',
      columncount: 3,
      rowheight: 70,
      weimincount: 1,
      formatterNum: false,
      ledAble: false,
      bgicon: '',
      formulaset: '',
      nodataAble: false,
      labelspanstyle: '',
      bgpos: '0'
    }

    return result
  }
}
