import i18n from '@/lang'

export default {
  type: 'timeline',
  title: i18n.t('charts.timeline.title'),
  desc: [i18n.t('charts.timeline.d'), i18n.t('charts.timeline.m')],
  icon: 'bes-shijianzhou',
  dMin: 2,
  dMax: 2,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'commonChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'nodetype',
          key: 'nodetype',
          valuetype: 'select',
          value: 'default',
          options: [
            {
              label: i18n.t('charts.attrs.default'),
              value: 'default'
            },
            {
              label: i18n.t('charts.attrs.picture'),
              value: 'picture'
            }
          ],
          changed: [
            { value: 'default', keys: ['picture'], attr: { disabled: true } },
            { value: 'picture', keys: ['picture'], attr: { disabled: false } }
          ]
        },
        {
          label: 'picture',
          key: 'picture',
          valuetype: 'text',
          value: '',
          disabled: true
        },
        {
          label: 'nodeSize',
          key: 'nodeSize',
          valuetype: 'number',
          value: 5,
          step: 1,
          min: 1,
          max: 50
        },
        {
          label: 'sideMargin',
          key: 'sideMargin',
          valuetype: 'number',
          value: 50,
          step: 5,
          min: 20,
          max: 100
        },
        {
          label: 'intervalspace',
          key: 'intervalspace',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: 0,
          max: 20
        },

        {
          label: 'thickness',
          key: 'thickness',
          valuetype: 'number',
          value: 3,
          step: 1,
          min: 1,
          max: 20
        },
        {
          label: 'linecolor',
          key: 'linecolor',
          valuetype: 'color',
          value: '#636363'
        },
        {
          label: 'selectStrokeColor',
          key: 'selectStrokeColor',
          valuetype: 'color',
          value: '#00BAFF'
        },
        {
          label: 'upfontcolor',
          key: 'upfontcolor',
          valuetype: 'color',
          value: '#666'
        },
        {
          label: 'downfontcolor',
          key: 'downfontcolor',
          valuetype: 'color',
          value: '#666'
        },
        {
          label: 'upfontSize',
          key: 'upfontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 1,
          max: 100
        },
        {
          label: 'downfontSize',
          key: 'downfontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 1,
          max: 100
        },
        {
          label: 'upshifting',
          key: 'upshifting',
          valuetype: 'number',
          value: 20,
          step: 2,
          min: -200,
          max: 200
        },
        {
          label: 'downshifting',
          key: 'downshifting',
          valuetype: 'number',
          value: 20,
          step: 2,
          min: -200,
          max: 200
        },

        {
          label: 'interval',
          key: 'interval',
          valuetype: 'number',
          value: 3,
          step: 1,
          min: 1,
          max: 20
        },
        {
          label: 'verhor',
          key: 'verhor',
          valuetype: 'select',
          value: 'horizontal',
          options: [
            {
              label: i18n.t('charts.attrs.vertical'),
              value: 'vertical'
            },
            {
              label: i18n.t('charts.attrs.horizontal'),
              value: 'horizontal'
            }
          ]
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
      label: 'm',
      type: 'm'
    })
    return result
  },
  defaultConfig: () => {
    let result = {
      nodetype: 'default',
      picture: '',
      linecolor: '#636363',
      selectStrokeColor: '#00BAFF',
      upfontcolor: '#666',
      downfontcolor: '#666',
      upfontSize: 12,
      downfontSize: 12,
      upshifting: 20,
      downshifting: 20,
      nodeSize: 5,
      sideMargin: 50,
      intervalspace: 0,
      thickness: 3,
      interval: 3,
      verhor: 'horizontal',
      nodataAble: false
    }

    return result
  }
}
