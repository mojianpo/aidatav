import i18n from '@/lang'

export default {
  type: 'paomapaimingChart',
  title: i18n.t('charts.paomapaimingChart.title'),
  desc: [i18n.t('charts.paomapaimingChart.d'), i18n.t('charts.paomapaimingChart.m')],
  icon: 'bes-top5',
  dMin: 0,
  dMax: 1,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'paomapaimingChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'field',
      items: [
        {
          label: 'datafield',
          key: 'datafield',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'valuefield',
          key: 'valuefield',
          valuetype: 'text',
          value: ''
        }

      ]
    },
    {
      groupname: 'basic',
      items: [
        {
          label: 'borderName',
          key: 'borderName',
          valuetype: 'select',
          value: 'borderBoxNone',
          options: [
            {
              label: i18n.t('border.noneborder'),
              value: 'borderBoxNone'
            },
            {
              label: i18n.t('border.border0'),
              value: 'borderBox0'
            },
            {
              label: i18n.t('border.border1'),
              value: 'borderBox1'
            }, {
              label: i18n.t('border.border2'),
              value: 'borderBox2'
            }, {
              label: i18n.t('border.border3'),
              value: 'borderBox3'
            }, {
              label: i18n.t('border.border4'),
              value: 'borderBox4'
            }, {
              label: i18n.t('border.border5'),
              value: 'borderBox5'
            }, {
              label: i18n.t('border.border6'),
              value: 'borderBox6'
            }, {
              label: i18n.t('border.border7'),
              value: 'borderBox7'
            }, {
              label: i18n.t('border.border8'),
              value: 'borderBox8'
            }, {
              label: i18n.t('border.border9'),
              value: 'borderBox9'
            }, {
              label: i18n.t('border.border10'),
              value: 'borderBox10'
            }, {
              label: i18n.t('border.border11'),
              value: 'borderBox11'
            }, {
              label: i18n.t('border.border12'),
              value: 'borderBox12'
            }, {
              label: i18n.t('border.border13'),
              value: 'borderBox13'
            }, {
              label: i18n.t('border.border14'),
              value: 'borderBox14'
            }, {
              label: i18n.t('border.border15'),
              value: 'borderBox15'
            }, {
              label: i18n.t('border.border16'),
              value: 'borderBox16'
            }, {
              label: i18n.t('border.border17'),
              value: 'borderBox17'
            }, {
              label: i18n.t('border.border18'),
              value: 'borderBox18'
            }, {
              label: i18n.t('border.border19'),
              value: 'borderBox19'
            }, {
              label: i18n.t('border.border20'),
              value: 'borderBox20'
            }, {
              label: i18n.t('border.border21'),
              value: 'borderBox21'
            }, {
              label: i18n.t('border.border22'),
              value: 'borderBox22'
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
          label: 'topName',
          key: 'topName',
          valuetype: 'text',
          value: 'TOP5'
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
          label: 'paddingwidth',
          key: 'paddingwidth',
          valuetype: 'number',
          value: 5,
          step: 1,
          min: 1,
          max: 100
        },

        {
          label: 'leftNameColor',
          key: 'leftNameColor',
          valuetype: 'color',
          value: '#333'
        },
        {
          label: 'leftTypeColor',
          key: 'leftTypeColor',
          valuetype: 'color',
          value: '#333'
        },

        {
          label: 'rightTitleColor',
          key: 'rightTitleColor',
          valuetype: 'color',
          value: '#333'
        },
        {
          label: 'rightNumShow',
          key: 'rightNumShow',
          valuetype: 'boolean',
          value: false,
          changed: [
            {
              value: true,
              keys: ['rightNumColor', 'rightNumSize'],
              attr: {
                disabled: false
              }
            },
            {
              value: false,
              keys: ['rightNumColor', 'rightNumSize'],
              attr: {
                disabled: true
              }
            }
          ]
        },
        {
          label: 'rightNumColor',
          key: 'rightNumColor',
          valuetype: 'color',
          value: '#333'
        },
        {
          label: 'rightNumSize',
          key: 'rightNumSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 12,
          max: 50
        },
        {
          label: 'righteachbarHeight',
          key: 'righteachbarHeight',
          valuetype: 'number',
          value: 20,
          step: 1,
          min: 0,
          max: 100
        },
        {
          label: 'leftNameMargin',
          key: 'leftNameMargin',
          valuetype: 'number',
          value: 20,
          step: 1,
          min: 0,
          max: 100
        },
        {
          label: 'leftNameSize',
          key: 'leftNameSize',
          valuetype: 'number',
          value: 14,
          step: 1,
          min: 12,
          max: 50
        },
        {
          label: 'leftTypeSize',
          key: 'leftTypeSize',
          valuetype: 'number',
          value: 14,
          step: 1,
          min: 12,
          max: 50
        },
        {
          label: 'rightTitleSize',
          key: 'rightTitleSize',
          valuetype: 'number',
          value: 14,
          step: 1,
          min: 12,
          max: 50
        },
        {
          label: 'rightBarSize',
          key: 'rightBarSize',
          valuetype: 'number',
          value: 20,
          step: 1,
          min: 1,
          max: 150
        },

        {
          label: 'scrollInterval',
          key: 'scrollInterval',
          valuetype: 'number',
          value: 5,
          step: 1,
          min: 1,
          max: 60
        },
        {
          label: 'customOption',
          key: 'customOption',
          valuetype: 'textarea',
          value: 'return {}'
        },
        {
          label: 'subpadding',
          key: 'subpadding',
          valuetype: 'text',
          value: '0px'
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

    return result
  },
  defaultConfig: () => {
    let result = {
      paddingwidth: 5,
      scrollInterval: 5,
      columncount: 3,
      hdirect: 'flex-start',
      datafield: '',
      borderName: 'borderBoxNone',
      subpadding: '0px',
      leftNameColor: '#333',
      leftTypeColor: '#333',
      rightTitleColor: '#333',
      rightNumColor: '#333',
      rightNumSize: 12,
      rightNumShow: false,
      leftNameSize: 14,
      leftTypeSize: 14,
      rightTitleSize: 14,
      topName: 'TOP5',
      leftNameMargin: 20,
      righteachbarHeight: 20,
      rightBarSize: 20,
      valuefield: '',
      nodataAble: false
    }

    return result
  }
}
