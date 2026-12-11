import i18n from '@/lang'

/*eslint-disable*/
export default {
  type: 'varfilter',
  title: i18n.t('charts.varfilter.title'),
  desc: [i18n.t('charts.varfilter.d'), i18n.t('charts.varfilter.m')],
  icon: 'bes-var',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'varfilterChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'type',
          key: 'type',
          valuetype: 'select',
          value: 'string',
          options: [
            {
              label: i18n.t('vartype.string'),
              value: 'string',
            },
            {
              label: i18n.t('vartype.number'),
              value: 'number',
            },
            {
              label: i18n.t('vartype.date'),
              value: 'date',
            },
            {
              label: i18n.t('vartype.radio'),
              value: 'radio',
            },
            {
              label: i18n.t('vartype.select'),
              value: 'select',
            },
          ],
          changed: [
            {
              value: 'date',
              keys: ['dateType', 'dateformateself', 'unlinkpanels'],
              attr: {
                disabled: false,
              },
            },
            {
              value: 'date',
              keys: [
                'defaultValue',
                'optionValue',
                'optionLabel',
                'defaultNumberValue',
                'optionNumberValue',
              ],
              attr: {
                disabled: true,
              },
            },
            {
              value: 'date',
              keys: ['defaultValue'],
              attr: {
                noDisplay: true,
              },
            },
            {
              value: 'string',
              keys: ['defaultValue', 'optionValue'],
              attr: {
                disabled: false,
              },
            },
            {
              value: 'string',
              keys: [
                'dateType',
                'defaultNumberValue',
                'optionLabel',
                'optionNumberValue',
                'dateformateself',
                'unlinkpanels',
              ],
              attr: {
                disabled: true,
              },
            },
            {
              value: 'number',
              keys: ['defaultValue', 'optionValue'],
              attr: {
                disabled: false,
              },
            },
            {
              value: 'number',
              keys: [
                'dateType',
                'dateformateself',
                'optionLabel',
                'unlinkpanels',
              ],
              attr: {
                disabled: true,
              },
            },
            {
              value: 'radio',
              keys: [
                'dateType',
                'dateformateself',
                'optionLabel',
                'unlinkpanels',
              ],
              attr: {
                disabled: true,
              },
            },
            {
              value: 'select',
              keys: ['dateType', 'dateformateself', 'unlinkpanels'],
              attr: {
                disabled: true,
              },
            },
          ],
        },

        {
          label: 'dateType',
          key: 'dateType',
          valuetype: 'select',
          value: i18n.t('datatype.date'),
          disabled: false,
          options: [
            {
              label: i18n.t('datatype.date'),
              value: i18n.t('datatype.date'),
            },
            {
              label: i18n.t('datatype.time'),
              value: i18n.t('datatype.time'),
            },
            {
              label: i18n.t('datatype.datetime'),
              value: i18n.t('datatype.datetime'),
            },
            {
              label: i18n.t('datatype.daterange'),
              value: i18n.t('datatype.daterange'),
            },
            {
              label: i18n.t('datatype.datetimerange'),
              value: i18n.t('datatype.datetimerange'),
            },
            {
              label: i18n.t('datatype.datetimenumrange'),
              value: i18n.t('datatype.datetimenumrange'),
            },
          ],
          changed: [
            {
              functionJs:
                'var cc = context.getAttrValue("type");if(cc !=="date"){ return true;}else{ if(value !== "年月日"){return true;}else {return false;}}',
              keys: ['dateformateself'],
              attr: {
                disabled: true,
              },
            },
            {
              functionJs:
                'var cc = context.getAttrValue("type");if(cc ==="date" && value === "年月日"){ return true;}else{return false;}',
              keys: ['dateformateself'],
              attr: {
                disabled: false,
              },
            },
          ],
        },
        {
          label: 'dateformateself',
          key: 'dateformateself',
          valuetype: 'select',
          value: 'yyyy-MM-dd',
          allowCreate: true,
          disabled: false,
          options: [
            {
              label: 'yyyy-MM-dd',
              value: 'yyyy-MM-dd',
            },
            {
              label: 'yyyyMMdd',
              value: 'yyyyMMdd',
            },
            {
              label: 'yyyy-MM',
              value: 'yyyy-MM',
            },
            {
              label: 'yyyyMM',
              value: 'yyyyMM',
            },
          ],
          changed: [],
        },
        {
          label: 'varfilterkey',
          key: 'key',
          valuetype: 'text',
          value: '',
        },
        {
          label: 'defaultValue',
          key: 'defaultValue',
          valuetype: 'text',
          disabled: false,
          value: '',
        },
        {
          label: 'placeholder',
          key: 'placeholder',
          valuetype: 'text',
          disabled: false,
          value: '',
        },
        {
          label: 'optionValue',
          key: 'optionValue',
          valuetype: 'text',
          disabled: false,
          value: '',
        },
        {
          label: 'optionLabel',
          key: 'optionLabel',
          valuetype: 'text',
          disabled: false,
          value: '',
        },
        {
          label: 'unlinkpanels',
          key: 'unlinkpanels',
          valuetype: 'boolean',
          value: false,
          disabled: false,
        },
        {
          label: 'autoattach',
          key: 'autoattach',
          valuetype: 'boolean',
          value: true,
        },
        {
          label: 'dateclearable',
          key: 'dateclearable',
          valuetype: 'boolean',
          value: true,
        },
        {
          label: 'selectType',
          key: 'selectType',
          valuetype: 'boolean',
          value: false,
        },
        {
          label: 'diyRange',
          key: 'diyRange',
          valuetype: 'boolean',
          value: false,
        },
        {
          label: 'diyRangeJs',
          key: 'diyRangeJs',
          valuetype: 'textarea',
          value: `return {
          shortcuts: [{
            text: '最近一周',
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
              picker.$emit('pick', [start, end]);
            }
          }, {
            text: '最近一个月',
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
              picker.$emit('pick', [start, end]);
            }
          }, {
            text: '最近三个月',
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
              picker.$emit('pick', [start, end]);
            }
          }]
        }`,
        },
        {
          label: 'initJs',
          key: 'initJs',
          valuetype: 'textarea',
          value: '',
        },
        {
          label: 'changeJs',
          key: 'changeJs',
          valuetype: 'textarea',
          value: '',
        },
      ],
    },
  ],
  scales: () => {
    let result = []
    return result
  },
  defaultConfig: () => {
    let result = {
      type: 'string',
      dateType: i18n.t('datatype.date'),
      key: '',
      defaultValue: '',
      optionValue: '',
      unlinkpanels: false,
      dateformateself: 'yyyy-MM-dd',
      autoattach: true,
      placeholder: '',
      selectType: false,
      dateclearable: true,
    }

    return result
  },
}
