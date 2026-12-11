import i18n from '@/lang'

export default {
  type: 'wgBrowserstatusindex',
  title: i18n.t('charts.wgBrowserstatusindex.title'),
  desc: [
    i18n.t('charts.wgBrowserstatusindex.d'),
    i18n.t('charts.wgBrowserstatusindex.m'),
  ],
  icon: 'bes-jiedianzhibiao',
  dMin: 1,
  dMax: 1,
  mMin: 1,
  mMax: 1,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'wgBrowserstatusindexChart',
  needdata: true,
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'field',
      items: [
        {
          label: 'labelField',
          key: 'labelField',
          valuetype: 'text',
          value: '',
        },
        {
          label: 'alarmField',
          key: 'alarmField',
          valuetype: 'text',
          value: '',
        },
      ],
    },
    {
      groupname: 'basic',
      items: [
        {
          label: 'labelfontSize',
          key: 'labelfontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 1,
          max: 100,
        },
        {
          label: 'top',
          key: 'top',
          valuetype: 'number',
          value: 10,
          step: 1,
          min: 1,
          max: 100,
        },
        {
          label: 'labelcolor',
          key: 'labelcolor',
          valuetype: 'color',
          value: '#ffffff',
        },
        {
          label: 'html',
          key: 'html',
          valuetype: 'textarea',
          value: '',
        },
        {
          label: 'functionJs',
          key: 'functionJs',
          valuetype: 'textarea',
          value: '',
        },
        {
          label: 'statusstr',
          key: 'statusstr',
          valuetype: 'text',
          value: '',
        },
        {
          label: 'nodataAble',
          key: 'nodataAble',
          valuetype: 'boolean',
          value: false,
        },
        {
          label: 'tooltipDataId',
          key: 'tooltipDataId',
          valuetype: 'textarea',
          value: '',
        },
        {
          label: 'nodeImagejson',
          key: 'nodeImagejson',
          valuetype: 'textarea',
          value: '',
        },
      ],
    },
    {
      groupname: 'interaction',
      items: [
        {
          label: 'drillable',
          key: 'drillable',
          valuetype: 'boolean',
          value: false,
          changed: [],
        },
        {
          label: 'drillfields',
          key: 'drillfields',
          valuetype: 'dselect',
          value: [
            {
              fieldName: i18n.t('charts.attrs.xiazuan'),
              type: 'string',
              ignore: true,
            },
          ],
          disabled: true,
          multi: true,
        },
        {
          label: 'jumpable',
          key: 'jumpable',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['jumpConfigs'], attr: { disabled: false } },
            {
              value: false,
              keys: ['jumpConfigs'],
              attr: { disabled: true, value: [] },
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
              attr: { disabled: false },
            },
            {
              value: false,
              keys: ['linkageConfigs'],
              attr: { disabled: true, value: [] },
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
      label: 'd',
      type: 'd',
    })
    result.push({
      label: 'm',
      type: 'm',
    })
    return result
  },
  defaultConfig: () => {
    let result = {
      labelfontSize: 12,
      labelcolor: '#fff',
      html: '',
      functionJs: '',
      top: 10,
      labelField: '',
      alarmField: '',
      statusstr: '',
      nodataAble: false,
      tooltipDataId: '',
    }

    return result
  },
}
