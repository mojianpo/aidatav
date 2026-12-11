import i18n from '@/lang'

export default {
  type: 'logoqiang',
  title: i18n.t('charts.logoqiang.title'),
  desc: [i18n.t('charts.logoqiang.d'), i18n.t('charts.logoqiang.m')],
  icon: 'bes-logoqiang',
  dMin: 1,
  dMax: 1,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'logoqiangChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'logoWidth',
          key: 'logoWidth',
          valuetype: 'number',
          value: 80,
          step: 1,
          min: 1,
          max: 100
        },
        {
          label: 'logoHeight',
          key: 'logoHeight',
          valuetype: 'number',
          value: 45,
          step: 1,
          min: 1,
          max: 100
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
          label: 'height',
          key: 'height',
          valuetype: 'number',
          value: 100,
          step: 5,
          min: 50,
          max: 200
        },
        {
          label: 'borderRadius',
          key: 'borderRadius',
          valuetype: 'number',
          value: 5,
          step: 1,
          min: 0,
          max: 200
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

    return result
  },
  defaultConfig: () => {
    let result = {
      logoWidth: 80,
      height: 100,
      columncount: 3,
      logoHeight: 45,
      borderRadius: 5,
      nodataAble: false,
      hdirect: 'flex-start'
    }

    return result
  }
}
