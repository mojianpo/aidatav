import i18n from '@/lang'

export default {
  type: 'freeReport',
  title: i18n.t('charts.freeReport.title'),
  desc: [
    i18n.t('charts.freeReport.c'),
    i18n.t('charts.freeReport.d'),
    i18n.t('charts.freeReport.m'),
  ],
  icon: 'bes-table',
  dMin: 80,
  dMax: -1,
  mMin: 0,
  mMax: -1,
  cMin: 0,
  cMax: -1,
  colorMin: 0,
  colorMax: 0,
  componentType: 'freeReportChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'customOption',
          key: 'customOption',
          valuetype: 'textarea',
          value: 'return { hierarchyType: "grid" }',
        },
        {
          label: 'paginationAble',
          key: 'paginationAble',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['pagesize'], attr: { disabled: false } },
            {
              value: false,
              keys: ['pagesize'],
              attr: { disabled: true },
            },
          ],
        },
        {
          label: 'pagesize',
          key: 'pagesize',
          valuetype: 'number',
          value: 5,
          step: 1,
          min: 5,
          max: 500,
          disabled: true,
        },
        {
          label: 'themeName',
          key: 'themeName',
          valuetype: 'select',
          value: 'default',
          options: [
            {
              label: '默认',
              value: 'default',
            },
            {
              label: '多彩',
              value: 'colorful',
            },
            {
              label: '简约',
              value: 'gray',
            },
          ],
        },
        {
          label: 'themeColor',
          key: 'themeColor',
          valuetype: 'color',
          value: '#4b6eef ',
        },
        {
          label: 'freereportchartset',
          key: 'freereportchartset',
          valuetype: 'freereportchartset',
          value: '{}',
        },
      ],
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
            {
              value: true,
              keys: ['jumpConfigs'],
              attr: {
                disabled: false,
              },
            },
            {
              value: false,
              keys: ['jumpConfigs'],
              attr: {
                disabled: true,
                value: [],
              },
            },
          ],
        },
        {
          label: 'jumpConfigs',
          key: 'jumpConfigs',
          valuetype: 'table',
          value: [],
          disabled: true,
          multi: true,
        },
        {
          label: 'linkageable',
          key: 'linkageable',
          valuetype: 'boolean',
          value: false,
          changed: [
            {
              value: true,
              keys: ['linkageConfigs'],
              attr: {
                disabled: false,
              },
            },
            {
              value: false,
              keys: ['linkageConfigs'],
              attr: {
                disabled: true,
                value: [],
              },
            },
          ],
        },
        {
          label: 'linkageConfigs',
          key: 'linkageConfigs',
          valuetype: 'linktable',
          value: [],
          disabled: false,
          multi: true,
        },
        {
          label: 'emitKey',
          key: 'emitKey',
          valuetype: 'text',
          value: '',
        },
        {
          label: 'interactionClickJs',
          key: 'interactionClickJs',
          valuetype: 'textarea',
          value: '',
        },
      ],
    },
  ],
  scales: () => {
    let result = []
    result.push({
      label: 'dr',
      type: 'd',
    })
    result.push({
      label: 'dr1',
      type: 'c',
    })
    result.push({
      label: 'mr',
      type: 'm',
    })

    return result
  },
  defaultConfig: () => {
    let result = {
      pagesize: 5,
      paginationAble: false,
      customOption: 'return { hierarchyType: "grid" }',
      themeName: 'default',
      themeColor: '#4b6eef',
      freereportchartset: '{}',
    }

    return result
  },
}
