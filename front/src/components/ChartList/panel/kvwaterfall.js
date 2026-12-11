import i18n from '@/lang'

export default {
  type: 'kvwaterfall',
  title: i18n.t('charts.kvwaterfall.title'),
  desc: [i18n.t('charts.kvwaterfall.d'), i18n.t('charts.kvwaterfall.m')],
  icon: 'bes-kvpubu',
  dMin: 0,
  dMax: 1,
  mMin: 0,
  mMax: 1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'kvwaterfallChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'field',
      items: [
        {
          label: 'unitfield',
          key: 'unitfield',
          valuetype: 'text',
          value: ''
        }, {
          label: 'datafield',
          key: 'datafield',
          valuetype: 'text',
          value: ''
        }

      ]
    },
    {
      groupname: 'basic',
      items: [
        {
          label: 'gridLeft',
          key: 'gridLeft',
          valuetype: 'number',
          value: 30,
          step: 1,
          min: 0,
          max: 200
        },
        {
          label: 'gridRight',
          key: 'gridRight',
          valuetype: 'number',
          value: 20,
          step: 1,
          min: 0,
          max: 200
        },
        {
          label: 'gridTop',
          key: 'gridTop',
          valuetype: 'number',
          value: 20,
          step: 1,
          min: 0,
          max: 200
        },
        {
          label: 'gridBottom',
          key: 'gridBottom',
          valuetype: 'number',
          value: 20,
          step: 1,
          min: 0,
          max: 200
        },
        {
          label: 'showinsideLabel',
          key: 'showLabel',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['labeldirection'], attr: { disabled: false } },
            { value: false, keys: ['labeldirection'], attr: { disabled: true } }
          ]
        },
        {
          label: 'insidelabeldirection',
          key: 'labeldirection',
          valuetype: 'select',
          value: 'heng',
          disabled: true,
          options: [
            {
              label: i18n.t('charts.attrs.heng'),
              value: 'heng'
            },
            {
              label: i18n.t('charts.attrs.zong'),
              value: 'zong'
            }
          ]
        },
        {
          label: 'showSummary',
          key: 'showSummary',
          valuetype: 'boolean',
          value: true
        },
        {
          label: 'autoScroll',
          key: 'autoScroll',
          valuetype: 'boolean',
          value: true
        },
        {
          label: 'direction',
          key: 'direction',
          valuetype: 'select',
          value: 'right',
          disabled: false,
          options: [
            {
              label: i18n.t('charts.attrs.directionLeft'),
              value: 'left'
            },
            {
              label: i18n.t('charts.attrs.directionRight'),
              value: 'right'
            }
          ]
        },
        {
          label: 'hdirect',
          key: 'hdirect',
          valuetype: 'select',
          value: 'flex-start',
          options: [
            {
              label: i18n.t('charts.attrs.center'),
              value: 'center'
            },
            {
              label: i18n.t('charts.attrs.left'),
              value: 'flex-start'
            },
            {
              label: i18n.t('charts.attrs.right'),
              value: 'flex-end'
            }
          ]
        },
        {
          label: 'vdirect',
          key: 'vdirect',
          valuetype: 'select',
          value: 'center',
          options: [
            {
              label: i18n.t('charts.attrs.center'),
              value: 'center'
            },
            {
              label: i18n.t('charts.attrs.top'),
              value: 'flex-start'
            },
            {
              label: i18n.t('charts.attrs.bottom'),
              value: 'flex-end'
            }
          ]
        },
        {
          label: 'barcolors',
          key: 'barcolors',
          valuetype: 'color',
          value: '#33FAFE'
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
          label: 'rowheight',
          key: 'rowheight',
          valuetype: 'number',
          value: 100,
          step: 1,
          min: 20,
          max: 250
        },
        // {
        //   label: 'leftwidth',
        //   key: 'leftwidth',
        //   valuetype: 'number',
        //   value: 40,
        //   step: 1,
        //   min: 10,
        //   max: 100
        // },
        {
          label: 'formatterNum',
          key: 'formatterNum',
          valuetype: 'numf',
          value: false,
          disabled: false
        },
        {
          label: 'outsidelabelfontSize',
          key: 'labelfontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'outsidelabelcolor',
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
          label: 'unit',
          key: 'unit',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'unitfontSize',
          key: 'unitfontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'unitcolor',
          key: 'unitcolor',
          valuetype: 'color',
          value: '#666'
        },
        {
          label: 'formulaset',
          key: 'formulaset',
          valuetype: 'formulaset',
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
      gridLeft: 30,
      gridTop: 20,
      gridRight: 20,
      gridBottom: 20,
      labeldirection: 'heng',
      direction: 'right',
      showSummary: true,
      leftwidth: 40,
      labelfontSize: 12,
      labelcolor: '#666',
      barcolors: '#33FAFE',
      valuefontSize: 12,
      valuecolor: '#666',
      columncount: 3,
      rowheight: 70,
      hdirect: 'flex-start',
      formatterNum: false,
      unit: '',
      unitfontSize: 12,
      unitcolor: '#666',
      unitfield: '',
      datafield: '',
      formulaset: '',
      nodataAble: false,
      autoScroll: true
    }

    return result
  }
}
