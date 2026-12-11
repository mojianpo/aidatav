import i18n from '@/lang'

export default {
  type: 'nodeState',
  title: i18n.t('charts.nodeState.title'),
  desc: [i18n.t('charts.nodeState.d'), i18n.t('charts.nodeState.m')],
  icon: 'bes-jiedianzhuangtai',
  dMin: 1,
  dMax: 1,
  mMin: 1,
  mMax: 1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'nodeStateChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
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
          label: 'columncount',
          key: 'columncount',
          valuetype: 'number',
          value: 1,
          step: 1,
          min: 1,
          max: 12
        },
        {
          label: 'rowheight',
          key: 'rowheight',
          valuetype: 'number',
          value: 50,
          step: 5,
          min: 25,
          max: 200
        },
        {
          label: 'nodeStyle',
          key: 'nodeStyle',
          valuetype: 'select',
          value: '',
          options: [
            {
              label: i18n.t('bubbleStyle.def'),
              value: ''
            },
            {
              label: i18n.t('bubbleStyle.def1'),
              value: '1'
            },
            {
              label: i18n.t('bubbleStyle.def2'),
              value: '2'
            }
          ]
        },
        {
          label: 'nodeset',
          key: 'nodeset',
          valuetype: 'nodeset',
          value: ''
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
      formatterNum: false,
      columncount: 1,
      rowheight: 50,
      fontSize: 12,
      cardSet: '',
      nodeStyle: '',
      nodataAble: false
    }

    return result
  }
}
