import i18n from '@/lang'

export default {
  type: 'bcStatus',
  title: i18n.t('charts.bcStatus.title'),
  desc: [i18n.t('charts.bcStatus.d'), i18n.t('charts.bcStatus.m')],
  icon: 'bes-bocezhuangtaitu',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'bcStatusChart',
  colorFieldTypes: [],
  needdata: true,
  attrs: () => [
    {
      groupname: 'field',
      items: [{
        label: 'nameField',
        key: 'nameField',
        valuetype: 'text',
        value: ''
      },
      {
        label: 'statusField',
        key: 'statusField',
        valuetype: 'text',
        value: ''
      },
      {
        label: 'percentField',
        key: 'percentField',
        valuetype: 'text',
        value: ''
      }, {
        label: 'bcCount',
        key: 'bcCount',
        valuetype: 'text',
        value: ''
      },
      {
        label: 'bcSuccess',
        key: 'bcSuccess',
        valuetype: 'text',
        value: ''
      },
      {
        label: 'bcFailed',
        key: 'bcFailed',
        valuetype: 'text',
        value: ''
      },
      {
        label: 'bcTime',
        key: 'bcTime',
        valuetype: 'text',
        value: ''
      }
      ]
    },
    {
      groupname: 'basic',
      items: [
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
          label: 'topOffset',
          key: 'topOffset',
          valuetype: 'number',
          value: 3,
          step: 1,
          min: 0,
          max: 999
        },
        {
          label: 'autoScroll',
          key: 'autoScroll',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'rowheight',
          key: 'rowheight',
          valuetype: 'number',
          value: 201,
          step: 5,
          min: 25,
          max: 999
        },
        {
          label: 'barHeight',
          key: 'barHeight',
          valuetype: 'number',
          value: 3,
          step: 1,
          min: 1,
          max: 999
        },
        {
          label: 'topTitlefontSize',
          key: 'topTitlefontSize',
          valuetype: 'number',
          value: 15,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'percentFontWeight',
          key: 'percentFontWeight',
          valuetype: 'number',
          value: 600,
          step: 100,
          min: 100,
          max: 900
        },
        {
          label: 'percentFontSize',
          key: 'percentFontSize',
          valuetype: 'number',
          value: 25,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'percentOffsetX',
          key: 'percentOffsetX',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: -100,
          max: 100
        },
        {
          label: 'percentOffsetY',
          key: 'percentOffsetY',
          valuetype: 'number',
          value: 0,
          step: 1,
          min: -100,
          max: 100
        },
        {
          label: 'barFontSize',
          key: 'barFontSize',
          valuetype: 'number',
          value: 13,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'bottomFontSize',
          key: 'bottomFontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 12,
          max: 100
        },
        {
          label: 'labelcolor',
          key: 'labelcolor',
          valuetype: 'color',
          value: '#666'
        },
        {
          label: 'bgColor',
          key: 'bgColor',
          valuetype: 'color',
          value: '#fff'
        },
        {
          label: 'borderwidth',
          key: 'borderwidth',
          valuetype: 'number',
          value: 1,
          step: 1,
          min: 0,
          max: 10
        },
        {
          label: 'bordercolor',
          key: 'bordercolor',
          valuetype: 'color',
          value: '#aaa'
        },
        {
          label: 'fontColor',
          key: 'fontColor',
          valuetype: 'color',
          value: '#333'
        },
        {
          label: 'barBgColor',
          key: 'barBgColor',
          valuetype: 'color',
          value: '#333'
        },
        {
          label: 'successColor',
          key: 'successColor',
          valuetype: 'color',
          value: '#32A17B'
        },
        {
          label: 'failColor',
          key: 'failColor',
          valuetype: 'color',
          value: '#E65451'
        },
        {
          label: 'bottomLineColor',
          key: 'bottomLineColor',
          valuetype: 'color',
          value: 'rgba(59,139,255,0.40)'
        },
        {
          label: 'keyColor',
          key: 'keyColor',
          valuetype: 'color',
          value: '#333'
        },
        {
          label: 'valueColor',
          key: 'valueColor',
          valuetype: 'color',
          value: '#333'
        },
        {
          label: 'statusHtmlJs',
          key: 'statusHtmlJs',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'blockBg',
          key: 'blockBg',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'percentTitleJs',
          key: 'percentTitleJs',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'bgicon',
          key: 'bgicon',
          valuetype: 'textarea',
          value: ''
        },
        // {
        //   label: 'bgpos',
        //   key: 'bgpos',
        //   valuetype: 'select',
        //   value: '0',
        //   options: [
        //     {
        //       label: 'OUT',
        //       value: '0'
        //     },
        //     {
        //       label: 'INNER',
        //       value: '1'
        //     }
        //   ]
        // },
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
    // result.push({
    //   label: 'dr1',
    //   type: 'c'
    // })
    return result
  },
  defaultConfig: () => {
    let result = {
      fontSize: 12,
      loopPlay: false,
      isShowNowMonth: true,
      rowHeight: 300,
      rowNum: 5,
      contentPos: 0,
      waitTime: 2000,
      liBgImage: '',
      bgImageSize: 100,
      headerColor: '#fff',
      headerBGC: '#fff',
      liColor: '#fff',
      dateField: '',
      eventsField: '',
      keyset: '',
      nodataAble: false,
      calendarColor: '#333',
      evtColor: '#333',
      bgpos: '1'
    }

    return result
  }
}
