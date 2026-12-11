import i18n from '@/lang'

export default {
  type: 'unifyKVChart',
  title: i18n.t('charts.unifyKVChart.title'),
  desc: [i18n.t('charts.unifyKVChart.d'), i18n.t('charts.unifyKVChart.m')],
  icon: 'bes-unifyKVChart',
  dMin: 1,
  dMax: 3,
  mMin: 1,
  mMax: 1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'unifyKVChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'chunkBg',
          key: 'chunkBg',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'rootH',
          key: 'rootH',
          valuetype: 'number',
          value: 100,
          step: 1,
          min: 1,
          max: 100
        },
        {
          label: 'rootColumn',
          key: 'rootColumn',
          valuetype: 'text',
          value: '30,30,30'
        },
        {
          label: 'rootRow',
          key: 'rootRow',
          valuetype: 'text',
          value: '100'
        },
        {
          label: 'rootGap',
          key: 'rootGap',
          valuetype: 'text',
          value: '10'
        },
        {
          label: 'rootjuscon',
          key: 'rootjuscon',
          valuetype: 'select',
          value: 'start',
          options: [
            {
              label: i18n.t('charts.unifyKVChart.start'),
              value: 'start'
            },
            {
              label: i18n.t('charts.unifyKVChart.end'),
              value: 'end'
            },
            {
              label: i18n.t('charts.unifyKVChart.center'),
              value: 'center'
            }
          ]
        },
        {
          label: 'roottitleposl',
          key: 'roottitleposl',
          valuetype: 'number',
          value: 40,
          step: 1,
          min: 0,
          max: 100
        },
        {
          label: 'roottitlepost',
          key: 'roottitlepost',
          valuetype: 'number',
          value: 10,
          step: 1,
          min: -30,
          max: 100
        },
        {
          label: 'roottitlefont',
          key: 'roottitlefont',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 12,
          max: 50
        },
        {
          label: 'roottitlecolor',
          key: 'roottitlecolor',
          valuetype: 'color',
          value: '#666'
        },
        {
          label: 'containerBg',
          key: 'containerBg',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'containerH',
          key: 'containerH',
          valuetype: 'number',
          value: 100,
          step: 1,
          min: 1,
          max: 100
        },
        {
          label: 'containerColumn',
          key: 'containerColumn',
          valuetype: 'text',
          value: '90'
        },
        {
          label: 'containerRow',
          key: 'containerRow',
          valuetype: 'text',
          value: '20,20,20,20'
        },
        {
          label: 'containerGap',
          key: 'containerGap',
          valuetype: 'text',
          value: '20'
        },
        {
          label: 'containerpost',
          key: 'containerpost',
          valuetype: 'number',
          value: 30,
          step: 1,
          min: 0,
          max: 100
        },
        {
          label: 'containerposl',
          key: 'containerposl',
          valuetype: 'number',
          value: 10,
          step: 1,
          min: -30,
          max: 100
        },
        {
          label: 'containerjuscon',
          key: 'containerjuscon',
          valuetype: 'select',
          value: 'start',
          options: [
            {
              label: i18n.t('charts.unifyKVChart.start'),
              value: 'start'
            },
            {
              label: i18n.t('charts.unifyKVChart.end'),
              value: 'end'
            },
            {
              label: i18n.t('charts.unifyKVChart.center'),
              value: 'center'
            }
          ]
        },
        // {
        //   label: 'childalign',
        //   key: 'childalign',
        //   valuetype: 'select',
        //   value: 'start',
        //   options: [
        //     {
        //       label: i18n.t('charts.unifyKVChart.top'),
        //       value: 'start'
        //     },
        //     {
        //       label: i18n.t('charts.unifyKVChart.bottom'),
        //       value: 'end'
        //     },
        //     {
        //       label: i18n.t('charts.unifyKVChart.center'),
        //       value: 'center'
        //     }
        //   ]
        // },
        {
          label: 'titleposl',
          key: 'titleposl',
          valuetype: 'number',
          value: 10,
          step: 1,
          min: 0,
          max: 100
        },
        {
          label: 'titlepost',
          key: 'titlepost',
          valuetype: 'number',
          value: 20,
          step: 1,
          min: -30,
          max: 100
        },
        {
          label: 'titlecolor',
          key: 'titlecolor',
          valuetype: 'color',
          value: '#666'
        },
        {
          label: 'titlefontSize',
          key: 'titlefontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'indexColumn',
          key: 'indexColumn',
          valuetype: 'text',
          value: '100'
        },
        {
          label: 'indexRow',
          key: 'indexRow',
          valuetype: 'text',
          value: '40'
        },
        {
          label: 'kvposl',
          key: 'kvposl',
          valuetype: 'number',
          value: 46,
          step: 1,
          min: 0,
          max: 100
        },
        {
          label: 'kvpost',
          key: 'kvpost',
          valuetype: 'number',
          value: 23,
          step: 1,
          min: 0,
          max: 100
        },

        {
          label: 'singleColumn',
          key: 'singleColumn',
          valuetype: 'text',
          value: '40,40'
        },
        {
          label: 'singleRow',
          key: 'singleRow',
          valuetype: 'text',
          value: '30'
        },
        {
          label: 'kcolor',
          key: 'kcolor',
          valuetype: 'text',
          value: '#666'
        },
        {
          label: 'vcolor',
          key: 'vcolor',
          valuetype: 'text',
          value: '#666'
        },
        {
          label: 'kfontSize',
          key: 'kfontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'vfontSize',
          key: 'vfontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'formulabgset',
          key: 'formulabgset',
          valuetype: 'formulabgset',
          value: ''
        },
        {
          label: 'statusImage',
          key: 'statusImage',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'functionJs',
          key: 'functionJs',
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
      chunkBg: '',
      rootH: 100,
      rootColumn: '30,30,30',
      rootRow: '100',
      rootGap: '10',
      rootjuscon: 'center',
      roottitleposl: 40,
      roottitlepost: 0,
      roottitlefont: 20,
      roottitlecolor: 'red',
      containerBg: '',
      containerH: 100,
      containerColumn: '90',
      containerRow: '20,20,20,20',
      containerGap: '20',
      containerjuscon: 'center',
      // childalign: 'center',
      titleposl: 9,
      titlepost: 20,
      titlecolor: 'rgba(11, 242, 61, 1)',
      titlefontSize: 18,
      indexColumn: '100',
      indexRow: '40',
      kvposl: '14',
      kvpost: '45',
      singleColumn: '40,40',
      singleRow: '30',
      kcolor: '#000;red',
      vcolor: '#000;red',
      kfontSize: 18,
      vfontSize: 18,
      formulabgset: '',
      statusImage: '',
      functionJs: '',
      nodataAble: false
    }

    return result
  }
}
