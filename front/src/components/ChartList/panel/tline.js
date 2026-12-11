import i18n from '@/lang'

export default {
  type: 'tline',
  title: i18n.t('charts.tline.title'),
  desc: [i18n.t('charts.tline.d'), i18n.t('charts.tline.m')],
  icon: 'bes-jietizhexianliebiao',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  needdata: true,
  componentType: 'tlineChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'field',
      items: [
        {
          label: 'bignamefield',
          key: 'bignamefield',
          valuetype: 'text',
          value: ''
        }, {
          label: 'bigdatafield',
          key: 'bigdatafield',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'namefield',
          key: 'namefield',
          valuetype: 'text',
          value: ''
        }, {
          label: 'datafield',
          key: 'datafield',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'subnamefield',
          key: 'subnamefield',
          valuetype: 'text',
          value: ''
        }, {
          label: 'subvaluefield',
          key: 'subvaluefield',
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
          label: 'autoScroll',
          key: 'autoScroll',
          valuetype: 'boolean',
          value: true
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
          label: 'columncount',
          key: 'columncount',
          valuetype: 'number',
          value: 3,
          step: 1,
          min: 1,
          max: 12
        },
        // {
        //   label: 'appheight',
        //   key: 'appheight',
        //   valuetype: 'text',
        //   value: 300,
        //   step: 1
        // },
        {
          label: 'formatterNum',
          key: 'formatterNum',
          valuetype: 'numf',
          value: false,
          disabled: false
        },
        {
          label: 'axisLabelcolor',
          key: 'axisLabelcolor',
          valuetype: 'color',
          value: '#666'
        },
        {
          label: 'yaxisLabelcolor',
          key: 'yaxisLabelcolor',
          valuetype: 'color',
          value: '#666'
        },
        {
          label: 'topxiancolor',
          key: 'topxiancolor',
          valuetype: 'color',
          value: 'rgba(255, 0, 0, 1)'

        },
        {
          label: 'bottomxiancolor',
          key: 'bottomxiancolor',
          valuetype: 'color',
          value: 'rgba(0, 157, 255, 1)'

        },
        {
          label: 'itemStyletopcolor',
          key: 'itemStyletopcolor',
          valuetype: 'color',
          value: 'rgba(255, 0, 0, 1)'

        },
        {
          label: 'itemStylebottomcolor',
          key: 'itemStylebottomcolor',
          valuetype: 'color',
          value: 'rgba(0, 157, 255, 1)'

        },
        {
          label: 'circlecolortop',
          key: 'circlecolortop',
          valuetype: 'color',
          value: 'rgba(255, 0, 0, 1)'

        },
        {
          label: 'circlecolorbottom',
          key: 'circlecolorbottom',
          valuetype: 'color',
          value: 'rgba(0, 157, 255, 1)'

        },
        {
          label: 'fengexiancolor',
          key: 'fengexiancolor',
          valuetype: 'color',
          value: '#666'

        },
        {
          label: 'customOption',
          key: 'customOption',
          valuetype: 'textarea',
          value: 'return {}'
        },

        {
          label: 'appstyleimg',
          key: 'appstyleimg',
          valuetype: 'textarea',
          value: ''
        },

        {
          label: 'rowheight',
          key: 'rowheight',
          valuetype: 'number',
          value: 100,
          step: 1
        },
        {
          label: 'appnameimgwidth',
          key: 'appnameimgwidth',
          valuetype: 'number',
          value: 100,
          step: 1
        },
        {
          label: 'appnameimgheight',
          key: 'appnameimgheight',
          valuetype: 'number',
          value: 50,
          step: 1
        },
        {
          label: 'appnametext',
          key: 'appnametext',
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
          label: 'appnametextleft',
          key: 'appnametextleft',
          valuetype: 'number',
          value: 30,
          step: 1
        },
        {
          label: 'appnametextfontsize',
          key: 'appnametextfontsize',
          valuetype: 'number',
          value: 15,
          step: 1
        },
        {
          label: 'appnametextcolor',
          key: 'appnametextcolor',
          valuetype: 'color',
          value: '#666'

        },
        {
          label: 'appnameimg',
          key: 'appnameimg',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'labelimgwidth',
          key: 'labelimgwidth',
          valuetype: 'number',
          value: 150,
          step: 1
        },
        {
          label: 'labelimgheight',
          key: 'labelimgheight',
          valuetype: 'number',
          value: 50,
          step: 1
        },
        {
          label: 'labeltextfontsize',
          key: 'labeltextfontsize',
          valuetype: 'number',
          value: 12,
          step: 1
        },
        {
          label: 'labeltextcolor',
          key: 'labeltextcolor',
          valuetype: 'color',
          value: '#666'

        },
        {
          label: 'labelimg',
          key: 'labelimg',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'iconWidth',
          key: 'iconWidth',
          valuetype: 'number',
          value: 50,
          step: 1

        },
        {
          label: 'iconHeight',
          key: 'iconHeight',
          valuetype: 'number',
          value: 50,
          step: 1

        },
        {
          label: 'topicon',
          key: 'topicon',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'bottomicon',
          key: 'bottomicon',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'xAxisdataFormatJs',
          key: 'xAxisdataFormatJs',
          valuetype: 'textarea',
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
      gridLeft: 30,
      gridTop: 20,
      gridRight: 20,
      gridBottom: 20,
      labeldirection: 'heng',
      direction: 'right',
      iconWidth: 50,
      iconHeight: 50,
      labelimgheight: 50,
      labelimgwidth: 150,
      labeltextfontsize: 12,
      labeltextcolor: '#666',
      appheight: 300,
      appnameimgheight: 50,
      appnameimgwidth: 100,
      appnametextfontsize: 15,
      appnametextleft: 30,
      appnametextcolor: '#666',
      leftwidth: 40,
      labelfontSize: 12,
      labelcolor: '#666',
      yaxisLabelcolor: '#666',
      axisLabelcolor: '#666',
      topxiancolor: 'rgba(255, 0, 0, 1)',
      bottomxiancolor: 'rgba(0, 157, 255, 1)',
      itemStylebottomcolor: 'rgba(0, 157, 255, 1)',
      itemStyletopcolor: 'rgba(255, 0, 0, 1)',
      circlecolortop: 'rgba(255, 0, 0, 1)',
      circlecolorbottom: 'rgba(0, 157, 255, 1)',
      columncount: 3,
      rowheight: 70,
      hdirect: 'flex-start',
      formatterNum: false,
      datafield: '',
      nodataAble: false,
      autoScroll: true
    }

    return result
  }
}
