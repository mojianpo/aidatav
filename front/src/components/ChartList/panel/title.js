import i18n from '@/lang'

export default {
  type: 'title',
  title: i18n.t('charts.title.title'),
  desc: [i18n.t('charts.title.d'), i18n.t('charts.title.m')],
  icon: 'bes-biaoti',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  needdata: true,
  componentType: 'titleChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'subtitle',
          key: 'subtitle',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'titlehidden',
          key: 'titlehidden',
          valuetype: 'hidden',
          value: 'true'
        },

        {
          label: 'subfontweight',
          key: 'subfontweight',
          valuetype: 'number',
          value: 0,
          step: 100,
          min: 0,
          max: 900
        },

        {
          label: 'titlePosition',
          key: 'titlePosition',
          valuetype: 'select',
          value: 'center',
          options: [
            {
              label: i18n.t('charts.title.left'),
              value: 'flex-start'
            },
            {
              label: i18n.t('charts.title.center'),
              value: 'center'
            },
            {
              label: i18n.t('charts.title.right'),
              value: 'flex-end'
            }
          ]
        },
        {
          label: 'bgstyle',
          key: 'bgstyle',
          valuetype: 'select',
          value: '0.png',
          options: [
            {
              label: '',
              value: ''
            },
            {
              label: i18n.t('charts.title.bg1'),
              value: '0.png'
            },
            {
              label: i18n.t('charts.title.bg2'),
              value: '1.png'
            },
            {
              label: i18n.t('charts.title.bg3'),
              value: '2.png'
            },
            {
              label: i18n.t('charts.title.bg4'),
              value: '3.svg'
            },
            {
              label: i18n.t('charts.title.bg5'),
              value: '4.png'
            },
            {
              label: i18n.t('charts.title.bg6'),
              value: '5.png'
            },
            {
              label: i18n.t('charts.title.bg7'),
              value: '6.png'
            },
            {
              label: i18n.t('charts.title.bg8'),
              value: '7.svg'
            },
            {
              label: i18n.t('charts.title.bg9'),
              value: '8.png'
            },
            {
              label: i18n.t('charts.title.bg10'),
              value: '10.png'
            },
            {
              label: i18n.t('charts.title.bg11'),
              value: '11.png'
            },
            {
              label: i18n.t('charts.title.bg12'),
              value: '12.png'
            },
            {
              label: i18n.t('charts.title.bg13'),
              value: '13.svg'
            },
            {
              label: i18n.t('charts.title.bg14'),
              value: '14.png'
            },
            {
              label: i18n.t('charts.title.bg15'),
              value: '15.png'
            }
          ]
        },
        {
          label: 'bgstyleHeight',
          key: 'bgstyleHeight',
          valuetype: 'number',
          value: 50,
          step: 1,
          min: 0,
          max: 100
        },
        {
          label: 'bgstyleWidth',
          key: 'bgstyleWidth',
          valuetype: 'number',
          value: 50,
          step: 1,
          min: 0,
          max: 100
        },
        {
          label: 'titleDyFill',
          key: 'titleDyFill',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'selfBgUrl',
          key: 'selfBgUrl',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'functionJs',
          key: 'functionJs',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'initJs',
          key: 'initJs',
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

    return result
  },
  defaultConfig: () => {
    let result = {
      titlehidden: true,
      subfontweight: 0,
      titlePosition: 'center',
      bgstyle: '0.png',
      bgstyleHeight: 50,
      bgstyleWidth: 50,
      functionJs: '',
      selfBgUrl: '',
      titleDyFill: false,
      nodataAble: false,
      subtitle: ''
    }

    return result
  }
}
