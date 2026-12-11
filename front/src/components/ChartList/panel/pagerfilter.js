import i18n from '@/lang'

export default {
  type: 'pagerfilter',
  title: i18n.t('charts.pagerfilter.title'),
  desc: [i18n.t('charts.pagerfilter.d'), i18n.t('charts.pagerfilter.m')],
  icon: 'bes-fenye',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  needdata: true,
  componentType: 'pagerfilterChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'field',
      items: [
        {
          label: 'totalcountfield',
          key: 'totalcountfield',
          valuetype: 'text',
          value: 'totalcount'
        }
      ]
    },
    {
      groupname: 'basic',
      items: [
        {
          label: 'curpagekey',
          key: 'curpagekey',
          valuetype: 'text',
          disabled: false,
          value: 'curpage'
        },
        {
          label: 'pagesize',
          key: 'pagesize',
          valuetype: 'inputnumber',
          value: 10,
          step: 1,
          min: 1,
          max: 200
        },
        {
          label: 'simpleStyle',
          key: 'simpleStyle',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'rowheight',
          key: 'rowheight',
          valuetype: 'number',
          value: 30,
          step: 1,
          min: 20,
          max: 100
        },
        {
          label: 'hdirect',
          key: 'hdirect',
          valuetype: 'select',
          value: 'center',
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
          label: 'paddingRight',
          key: 'paddingRight',
          valuetype: 'number',
          value: 5,
          step: 1,
          min: 1,
          max: 200
        },
        {
          label: 'color',
          key: 'color',
          valuetype: 'color',
          value: '#666'
        },
        {
          label: 'activeColor',
          key: 'activeColor',
          valuetype: 'color',
          value: '#4B6EEF'
        },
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
          label: 'bordercolor',
          key: 'bordercolor',
          valuetype: 'color',
          value: '#4B6EEF'
        },
        {
          label: 'activebgcolor',
          key: 'activebgcolor',
          valuetype: 'color',
          value: '#c4dbfd'
        },
        {
          label: 'bgcolor',
          key: 'bgcolor',
          valuetype: 'color',
          value: '#fff'
        },
        {
          label: 'defaultValue',
          key: 'defaultValue',
          valuetype: 'hidden',
          value: 1
        },
        {
          label: 'autoattach',
          key: 'autoattach',
          valuetype: 'boolean',
          value: true,
          changed: [
            { value: true, keys: ['autoLoop', 'autointerval'], attr: { disabled: false } },
            { value: false, keys: ['autoLoop', 'autointerval'], attr: { disabled: true } }
          ]
        },
        {
          label: 'autoLoop',
          key: 'autoLoop',
          valuetype: 'boolean',
          value: false,
          disabled: false
        },
        {
          label: 'autointerval',
          key: 'autointerval',
          valuetype: 'number',
          value: 10,
          step: 1,
          min: 3,
          max: 120,
          disabled: false
        },
        {
          label: 'nodataAble',
          key: 'nodataAble',
          valuetype: 'boolean',
          value: false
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
      curpagekey: 'curpagekey',
      color: '#666',
      activeColor: '#4B6EEF',
      bordercolor: '#4B6EEF',
      bgcolor: '#fff',
      activebgcolor: '#c4dbfd',
      autoattach: true,
      rowheight: 30,
      defaultValue: 1,
      pagesize: 10,
      fontSize: 12,
      hdirect: 'center',
      autointerval: 10,
      autoLoop: false,
      simpleStyle: false,
      paddingRight: 5,
      totalcountfield: 'totalcount',
      nodataAble: false
    }

    return result
  }
}
