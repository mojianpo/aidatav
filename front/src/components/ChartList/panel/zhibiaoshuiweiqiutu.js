import i18n from '@/lang'

export default {
  type: 'zhibiaoshuiweiqiutu',
  title: i18n.t('charts.zhibiaoshuiweiqiutu.title'),
  desc: [i18n.t('charts.zhibiaoshuiweiqiutu.d'), i18n.t('charts.zhibiaoshuiweiqiutu.m')],
  icon: 'bes-tijian',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  needdata: true,
  componentType: 'shuiweiqiutuChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'field',
      items: [
        {
          label: 'scoresField',
          key: 'scoresField',
          valuetype: 'text',
          value: 'scores'
        },
        {
          label: 'totalScoreField',
          key: 'totalScoreField',
          valuetype: 'text',
          value: 'totalScore'
        }
      ]
    },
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
          label: 'centerLabel',
          key: 'centerLabel',
          valuetype: 'text',
          value: '健康度'
        },
        {
          label: 'color',
          key: 'color',
          valuetype: 'color',
          value: '#4B6EEF'
        },
        {
          label: 'valuecolor',
          key: 'valuecolor',
          valuetype: 'color',
          value: '#4B6EEF'
        },

        {
          label: 'cirscale',
          key: 'cirscale',
          valuetype: 'number',
          value: 0.5,
          step: 0.05,
          min: 0,
          max: 1
        },
        {
          label: 'stopOpacity',
          key: 'stopOpacity',
          valuetype: 'number',
          value: 1,
          step: 0.1,
          min: 0,
          max: 1
        },
        {
          label: 'ellipseStrokeWidth',
          key: 'ellipseStrokeWidth',
          valuetype: 'number',
          value: 3,
          step: 1,
          min: 0,
          max: 20
        },
        {
          label: 'shuiweiqiutubg',
          key: 'shuiweiqiutubg',
          valuetype: 'textarea',
          value: ''
        },

        {
          label: 'centerColor',
          key: 'centerColor',
          valuetype: 'color',
          value: '#fff'
        },
        {
          label: 'ballcenterColor',
          key: 'ballcenterColor',
          valuetype: 'color',
          value: '#151a43'
        },
        {
          label: 'formatterNum',
          key: 'formatterNum',
          valuetype: 'numf',
          value: false,
          disabled: false
        },
        {
          label: 'colorJs',
          key: 'colorJs',
          valuetype: 'textarea',
          value: 'return ["#74F4F8", "#74F4F8"]'
        },
        {
          label: 'shuiweiqiucolorJs',
          key: 'shuiweiqiucolorJs',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'shuiweiwaiquanImgJs',
          key: 'shuiweiwaiquanImgJs',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'shuiweineiquanImgJs',
          key: 'shuiweineiquanImgJs',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'totalScoreStatus',
          key: 'totalScoreStatus',
          valuetype: 'text',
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
      totalScoreStatus: '',
      formatterNum: false,
      color: '#4B6EEF',
      valuecolor: '#4B6EEF',
      fontSize: 12,
      cirscale: 0.5,
      stopOpacity: 1,
      ellipseStrokeWidth: 3,
      scores: 'scores',
      totalScore: 'totalScore',
      centerLabel: '健康度',
      colorJs: 'return ["#74F4F8", "#74F4F8"]',
      ballcenterColor: '#151a43',
      shuiweiqiucolorJs: '',
      shuiweiwaiquanImgJs: '',
      shuiweineiquanImgJs: '',
      centerColor: '#fff',
      nodataAble: false
    }

    return result
  }
}
