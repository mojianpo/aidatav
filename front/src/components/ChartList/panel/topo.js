import i18n from '@/lang'

export default {
  type: 'topo',
  title: i18n.t('charts.topo.title'),
  desc: [i18n.t('charts.topo.d'), i18n.t('charts.topo.m')],
  icon: 'bes-relation',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'commonChart',
  needdata: true,
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'field',
      items: [
        {
          label: 'srcdataEnable',
          key: 'srcdataEnable',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['nodeKey', 'nodeName', 'nodeType', 'nodeStatus', 'targetNode', 'lineValue'], attr: { disabled: true } },
            { value: false, keys: ['nodeKey', 'nodeName', 'nodeType', 'nodeStatus', 'targetNode', 'lineValue'], attr: { disabled: false } }
          ]
        },
        {
          label: 'nodeKey',
          key: 'nodeKey',
          valuetype: 'text',
          value: 'nodeKey',
          disabled: false
        },
        {
          label: 'nodeName',
          key: 'nodeName',
          valuetype: 'text',
          value: 'nodeName',
          disabled: false
        },
        {
          label: 'nodeType',
          key: 'nodeType',
          valuetype: 'text',
          value: 'nodeType',
          disabled: false
        },
        {
          label: 'nodeStatus',
          key: 'nodeStatus',
          valuetype: 'text',
          value: 'nodeStatus',
          disabled: false
        },
        {
          label: 'targetNode',
          key: 'targetNode',
          valuetype: 'text',
          value: 'targetNode',
          disabled: false
        },
        {
          label: 'lineValue',
          key: 'lineValue',
          valuetype: 'text',
          value: 'lineValue',
          disabled: false
        },
        {
          label: 'groupfield',
          key: 'groupfield',
          valuetype: 'text',
          value: 'groupName'
        },
        {
          label: 'groupnames',
          key: 'groupnames',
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
      groupname: 'basic',
      items: [
        {
          label: 'lineFontColor',
          key: 'lineColor',
          valuetype: 'color',
          value: '#333'
        },
        {
          label: 'linefontSize',
          key: 'linefontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 10,
          max: 100
        },
        {
          label: 'fontColor',
          key: 'fontColor',
          valuetype: 'color',
          value: '#333'
        },
        {
          label: 'fontSize',
          key: 'fontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 10,
          max: 50
        },
        {
          label: 'nodeStrength',
          key: 'nodeStrength',
          valuetype: 'number',
          value: -400,
          step: 100,
          min: -1000,
          max: 0
        },
        {
          label: 'lineSize',
          key: 'lineSize',
          valuetype: 'number',
          value: 80,
          step: 20,
          min: 40,
          max: 500
        },
        {
          label: 'groupnameShow',
          key: 'groupnameShow',
          valuetype: 'boolean',
          value: false,
          changed: [
            { value: true, keys: ['groupfontsize', 'groupcolor'], attr: { disabled: false } },
            { value: false, keys: ['groupfontsize', 'groupcolor'], attr: { disabled: true } }
          ]
        },
        {
          label: 'groupfontsize',
          key: 'groupfontsize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 10,
          max: 100,
          disabled: true
        },
        {
          label: 'groupcolor',
          key: 'groupcolor',
          valuetype: 'color',
          value: 'red',
          disabled: true
        },
        {
          label: 'grouplinelength',
          key: 'grouplinelength',
          valuetype: 'number',
          value: 100,
          step: 1,
          min: 0,
          max: 500
        }
      ]
    },
    {
      groupname: 'status',
      items: [
        {
          label: 'healthStatus',
          key: 'healthStatus',
          valuetype: 'text',
          value: '0'
        },
        {
          label: 'healthLineColor',
          key: 'healthLineColor',
          valuetype: 'color',
          value: '#93c62d'
        },
        {
          label: 'healthDotColor',
          key: 'healthDotColor',
          valuetype: 'color',
          value: '#555'
        },
        {
          label: 'errorLineColor',
          key: 'errorLineColor',
          valuetype: 'color',
          value: '#f76e5d'
        },
        {
          label: 'dynamicIcon',
          key: 'dynamicIcon',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'iconType',
          key: 'iconType',
          valuetype: 'select',
          value: '.png',
          options: [
            {
              label: 'png',
              value: '.png'
            },
            {
              label: 'jpg',
              value: '.jpg'
            },
            {
              label: 'jpeg',
              value: '.jpeg'
            },
            {
              label: 'svg',
              value: '.svg'
            }
          ]
        },
        {
          label: 'picSize',
          key: 'picSize',
          valuetype: 'number',
          value: 40,
          step: 5,
          min: 30,
          max: 100
        }
      ]
    },
    {
      groupname: 'interaction',
      items: [
        {
          label: 'drillable',
          key: 'drillable',
          valuetype: 'boolean',
          value: false,
          changed: [
          ]
        },
        {
          label: 'drillfields',
          key: 'drillfields',
          valuetype: 'dselect',
          value: [{ fieldName: i18n.t('charts.attrs.xiazuan'), type: 'string', ignore: true }],
          disabled: true,
          multi: true
        },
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
      nodeKey: 'nodeKey',
      nodeName: 'nodeName',
      nodeType: 'nodeType',
      nodeStatus: 'nodeStatus',
      targetNode: 'targetNode',
      fontColor: '#333',
      fontSize: 12,
      groupnameShow: false,
      groupfontsize: 12,
      groupcolor: 'red',
      nodeStrength: -400,
      lineSize: 80,
      healthStatus: '0',
      healthLineColor: '#93c62d',
      healthDotColor: '#555',
      errorLineColor: '#f76e5d',
      dynamicIcon: false,
      iconType: '.png',
      picSize: 40,
      drillable: false,
      drillfields: [{ fieldName: i18n.t('charts.attrs.xiazuan'), type: 'string' }],
      jumpable: false,
      jumpConfigs: [],
      linkageable: false,
      linkageConfigs: [],
      nameindexlength: '',
      groupfield: 'groupName',
      groupnames: '',
      grouplinelength: 0,
      srcdataEnable: false,
      nodataAble: false
    }

    return result
  }
}
