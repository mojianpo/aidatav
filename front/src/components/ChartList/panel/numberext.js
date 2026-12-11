import i18n from '@/lang'

export default {
  type: 'numberext',
  title: i18n.t('charts.numberext.title'),
  desc: [i18n.t('charts.numberext.d'), i18n.t('charts.numberext.m')],
  icon: 'bes-shuzizhibiao',
  dMin: 0,
  dMax: 0,
  mMin: 1,
  mMax: -1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'rczhibiaoChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'rclayouttype',
          key: 'rclayouttype',
          valuetype: 'select',
          value: 'r',
          options: [
            {
              label: i18n.t('charts.title.rlayouttype'),
              value: 'r'
            },
            {
              label: i18n.t('charts.title.clayouttype'),
              value: 'c'
            }
          ],
          changed: [

          ]
        },
        {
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
          label: 'unit',
          key: 'unit',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'labelpos',
          key: 'labelpos',
          valuetype: 'inputnumber',
          value: 50,
          step: 0.5,
          min: -50,
          max: 100
        },
        {
          label: 'labelpos1',
          key: 'labelpos1',
          valuetype: 'inputnumber',
          value: 0,
          step: 0.5,
          min: -50,
          max: 100
        },
        {
          label: 'valuepos',
          key: 'valuepos',
          valuetype: 'inputnumber',
          value: 0,
          step: 0.5,
          min: -50,
          max: 100
        },
        {
          label: 'valuepos1',
          key: 'valuepos1',
          valuetype: 'inputnumber',
          value: 0,
          step: 0.5,
          min: -50,
          max: 100
        },
        {

          label: 'valueanimate',
          key: 'valueanimate',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'bgicon',
          key: 'bgicon',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'formulaset',
          key: 'formulaset',
          valuetype: 'formulaset',
          value: ''
        },
        {
          label: 'formatterNum',
          key: 'formatterNum',
          valuetype: 'numf',
          value: false,
          disabled: false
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
        // {
        //   label: 'linkageable',
        //   key: 'linkageable',
        //   valuetype: 'boolean',
        //   value: false,
        //   changed: [
        //     { value: true, keys: ['linkageConfigs'], attr: { disabled: false } },
        //     { value: false, keys: ['linkageConfigs'], attr: { disabled: true, value: [] } }
        //   ]
        // },
        // {
        //   label: 'linkageConfigs',
        //   key: 'linkageConfigs',
        //   valuetype: 'linktable',
        //   value: [],
        //   disabled: false,
        //   multi: true
        // },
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
      rclayouttype: 'r',
      labelfontSize: 12,
      labelcolor: '#666',
      valuefontSize: 12,
      valuecolor: '#666',
      valueanimate: false,
      formatterNum: false,
      bgicon: '',
      labelpos: 50,
      labelpos1: 0,
      valuepos: 0,
      valuepos1: 0,
      formulaset: '',
      unit: '',
      nodataAble: false
    }

    return result
  }
}
