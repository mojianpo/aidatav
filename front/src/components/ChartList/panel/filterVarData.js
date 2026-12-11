import i18n from '@/lang'

export default {
  type: 'filterVarData',
  title: i18n.t('charts.filterVarData.title'),
  desc: [i18n.t('charts.filterVarData.d'), i18n.t('charts.filterVarData.m')],
  icon: 'bes-vardata',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'filterVarDataChart',
  needdata: true,
  colorFieldTypes: [],
  attrs: () => [{
    groupname: 'field',
    items: [{
      label: 'labelField',
      key: 'labelField',
      valuetype: 'text',
      value: 'label'
    },
    {
      label: 'valueField',
      key: 'valueField',
      valuetype: 'text',
      value: 'id'
    },
    {
      label: 'idField',
      key: 'idField',
      valuetype: 'text',
      value: 'id'
    }
    ]
  },
  {
    groupname: 'basic',
    items: [

      {
        label: 'varnamekey',
        key: 'varnamekey',
        valuetype: 'text',
        value: ''
      },
      {
        label: 'writeplace',
        key: 'writeplace',
        valuetype: 'text',
        value: '请选择'
      },

      {
        label: 'type',
        key: 'type',
        valuetype: 'select',
        value: 'select',
        options: [
          {
            label: i18n.t('vartype.select'),
            value: 'select'
          },
          {
            label: i18n.t('vartype.tree'),
            value: 'tree'
          },
          {
            label: i18n.t('vartype.dateformatselect'),
            value: 'dateformatselect'
          },
          {
            label: i18n.t('vartype.varsortselect'),
            value: 'varsortselect'
          },
          {
            label: i18n.t('vartype.polymodelselect'),
            value: 'polymodelselect'
          }
        ],
        changed: [
          { value: 'select', keys: ['dataJs'], attr: { disabled: true } },
          { value: 'tree', keys: ['dataJs'], attr: { disabled: false } }
        ]
      },
      {
        label: 'virtualList',
        key: 'virtualList',
        valuetype: 'boolean',
        value: false,
        disabled: false
      },
      {
        label: 'multiAble',
        key: 'multiAble',
        valuetype: 'boolean',
        value: false,
        disabled: false
      },
      {
        label: 'clearable',
        key: 'clearable',
        valuetype: 'boolean',
        value: true,
        disabled: false
      },
      {
        label: 'dataJs',
        key: 'dataJs',
        valuetype: 'textarea',
        value: '',
        disabled: false
      },
      {
        label: 'defaultValue',
        key: 'defaultValue',
        valuetype: 'hidden',
        value: ''
      },
      {
        label: 'defFirstAble',
        key: 'defFirstAble',
        valuetype: 'boolean',
        value: false,
        disabled: false
      },
      {
        label: 'changedJs',
        key: 'changedJs',
        valuetype: 'textarea',
        value: '',
        disabled: false
      },
      {
        label: 'autoattach',
        key: 'autoattach',
        valuetype: 'boolean',
        value: true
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
      virtualList:false,
      dataJs: '',
      type: 'select',
      initJs: '',
      labelField: 'label',
      valueField: 'id',
      idField: 'id',
      varnamekey: '',
      defaultValue: '',
      rootId: '',
      parentId: '',
      multiAble: false,
      writeplace: '请选择',
      changedJs: '',
      nodataAble: false,
      defFirstAble: false
    }

    return result
  }
}
