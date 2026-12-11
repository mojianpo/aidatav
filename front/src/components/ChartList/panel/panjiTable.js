import i18n from '@/lang'

export default {
  type: 'panjiTable',
  title: i18n.t('charts.panjiTable.title'),
  desc: [i18n.t('charts.panjiTable.c')],
  icon: 'bes-fenyebiaoge',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: -1,
  colorMin: 0,
  colorMax: 0,
  componentType: 'panjiTableChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'fontSize',
          key: 'fontSize',
          valuetype: 'number',
          value: 14,
          step: 1,
          min: 10,
          max: 25
        },
        {
          label: 'topDistance',
          key: 'topDistance',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: -100,
          max: 200
        },
        {
          label: 'rightDistance',
          key: 'rightDistance',
          valuetype: 'number',
          value: 20,
          step: 1,
          min: -100,
          max: 300
        },
        {
          label: 'topnAble',
          key: 'topnAble',
          valuetype: 'boolean',
          value: true,
          changed: [
            { value: true, keys: ['topn'], attr: { disabled: false } },
            { value: false, keys: ['topn'], attr: { disabled: true } },
            { value: true, keys: ['pagesize', 'curpage', 'localpager'], attr: { disabled: true } },
            { value: false, keys: ['pagesize', 'curpage', 'localpager'], attr: { disabled: false } }
          ]
        },
        {
          label: 'topn',
          key: 'topn',
          valuetype: 'number',
          _remote: true,
          value: 5,
          step: 5,
          min: 5,
          max: 50,
          disabled: false
        },
        {
          label: 'localpager',
          key: 'localpager',
          valuetype: 'boolean',
          _remote: true,
          value: true,
          disabled: false
        },
        {
          label: 'pagesize',
          key: 'pagesize',
          valuetype: 'inputnumber',
          _remote: true,
          value: 10,
          step: 1,
          min: 1,
          max: 200,
          disabled: false
        },
        {
          label: 'curpage',
          key: 'curpage',
          valuetype: 'inputnumber',
          value: 1,
          _remote: true,
          step: 1,
          min: 1,
          max: 100
        },
        {
          label: 'columnAligns',
          key: 'columnAligns',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'columnWidth',
          key: 'columnWidth',
          valuetype: 'text',
          value: ''
        },
        {
          label: 'iconConf',
          key: 'iconConf',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'sortByJs',
          key: 'sortByJs',
          valuetype: 'textarea',
          value: ''
        }

      ]
    },
    {
      groupname: 'var',
      items: [
        {
          label: 'curpagevar',
          key: 'curpagevar',
          valuetype: 'text',
          value: 'curpage'
        },
        {
          label: 'pagesizevar',
          key: 'pagesizevar',
          valuetype: 'text',
          value: 'pagesize'
        },
        {
          label: 'topnvar',
          key: 'topnvar',
          valuetype: 'text',
          value: 'topn'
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
      label: 'c',
      type: 'c'
    })
    return result
  },
  defaultConfig: () => {
    let result = {
      iconConf: '',
      topn: 5,
      pagesize: 10,
      curpage: 1,
      topDistance: 0,
      rightDistance: 20,
      topnAble: true,
      localpager: true,
      curpagevar: 'curpage',
      pagesizevar: 'pagesize',
      topnvar: 'topn',
      fontSize: 14,
      columnAligns: '',
      columnWidth: '',
      sortByJs: ''
    }

    return result
  }
}
