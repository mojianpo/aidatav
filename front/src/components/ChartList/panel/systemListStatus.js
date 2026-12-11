import i18n from '@/lang'

export default {
    type: 'systemListStatus',
    title: i18n.t('charts.systemListStatus.title'),
    desc: [i18n.t('charts.systemListStatus.d'), i18n.t('charts.systemListStatus.m')],
    icon: 'bes-xitongliebiaozhuangtaitu',
    dMin: 0,
    dMax: 0,
    mMin: 0,
    mMax: 0,
    cMin: 0,
    cMax: 0,
    colorMin: 0,
    colorMax: 0,
    needdata: true,
    componentType: 'systemListStatusChart',
    colorFieldTypes: ['number'],
    attrs: () => [{
            groupname: 'field',
            items: [{
                    label: 'bignamefield',
                    key: 'bignamefield',
                    valuetype: 'text',
                    value: ''
                }, {
                    label: 'statefield',
                    key: 'bigdatafield',
                    valuetype: 'text',
                    value: ''
                },
                {
                    label: 'shujufield1',
                    key: 'namefield',
                    valuetype: 'text',
                    value: ''
                }, {
                    label: 'shujufield2',
                    key: 'datafield',
                    valuetype: 'text',
                    value: ''
                },
                {
                    label: 'shujufield3',
                    key: 'subnamefield',
                    valuetype: 'text',
                    value: ''
                }
            ]
        },
        {
            groupname: 'basic',
            items: [{
                    label: 'columncount',
                    key: 'columncount',
                    valuetype: 'number',
                    value: 1,
                    step: 1,
                    min: 1,
                    max: 12
                },
                {
                    label: 'contentheight',
                    key: 'contentheight',
                    valuetype: 'number',
                    step: 1,
                    value: 135
                },
                {
                    label: 'topheight',
                    key: 'topheight',
                    valuetype: 'number',
                    step: 1,
                    value: 45
                },
                {
                    label: 'bottomheight',
                    key: 'bottomheight',
                    valuetype: 'number',
                    step: 1,
                    value: 90
                },
                {
                    label: 'contentborder',
                    key: 'contentborder',
                    valuetype: 'number',
                    step: 1,
                    value: 5
                },

                {
                    label: 'contentbordercolor',
                    key: 'contentbordercolor',
                    valuetype: 'color',
                    value: '#e6e6e6'
                },
                {
                    label: 'leftFontsize',
                    key: 'leftFontsize',
                    valuetype: 'number',
                    value: 16,
                    step: 1,
                    min: 10,
                    max: 100
                },
                {
                    label: 'leftcolor',
                    key: 'leftcolor',
                    valuetype: 'color',
                    value: 'rgba(0,0,0,0.85)'
                },
                {
                    label: 'leftbold',
                    key: 'leftbold',
                    valuetype: 'number',
                    value: 500,
                    step: 100,

                },

                {
                    label: 'countstyleFontsize',
                    key: 'countstyleFontsize',
                    valuetype: 'number',
                    value: 16,
                    step: 1,
                    min: 10,
                    max: 100
                },
                {
                    label: 'countstylecolor',
                    key: 'countstylecolor',
                    valuetype: 'color',
                    value: 'rgba(0,0,0,0.85)'
                },
                {
                    label: 'countstylebold',
                    key: 'countstylebold',
                    valuetype: 'number',
                    value: 500,
                    step: 100,

                },

                {
                    label: 'dataoptionFontsize',
                    key: 'dataoptionFontsize',
                    valuetype: 'number',
                    value: 16,
                    step: 1,
                    min: 10,
                    max: 100
                },
                {
                    label: 'dataoptioncolor',
                    key: 'dataoptioncolor',
                    valuetype: 'color',
                    value: 'rgba(0,0,0,0.85)'
                },
                {
                    label: 'dataoptionbold',
                    key: 'dataoptionbold',
                    valuetype: 'number',
                    value: 500,
                    step: 100,

                },

                {
                    label: 'subnameFontsize',
                    key: 'subnameFontsize',
                    valuetype: 'number',
                    value: 16,
                    step: 1,
                    min: 10,
                    max: 100
                },
                {
                    label: 'subnamecolor',
                    key: 'subnamecolor',
                    valuetype: 'color',
                    value: 'rgba(0,0,0,0.85)'
                },
                {
                    label: 'subnamebold',
                    key: 'subnamebold',
                    valuetype: 'number',
                    value: 500,
                    step: 100,

                },
                {
                    label: 'countFormats',
                    key: 'countFormats',
                    valuetype: 'text',
                    value: ''
                },
                {
                    label: 'okcountFormats',
                    key: 'okcountFormats',
                    valuetype: 'text',
                    value: ''
                },
                {
                    label: 'errorcountFormats',
                    key: 'errorcountFormats',
                    valuetype: 'text',
                    value: ''
                },
                {
                    label: 'normalfontcolor',
                    key: 'normalfontcolor',
                    valuetype: 'color',
                    value: 'rgba(89,89,89,1)'
                },
                {
                    label: 'normalfontsize',
                    key: 'normalfontsize',
                    valuetype: 'number',
                    value: 14,
                    step: 1,
                    min: 10,
                    max: 100
                },
                {
                    label: 'statusHtml',
                    key: 'statusHtml',
                    valuetype: 'textarea',
                    value: ''
                },
                {
                    label: 'formatterNum',
                    key: 'formatterNum',
                    valuetype: 'numf',
                    value: false,
                    disabled: false
                },
                {
                    label: 'nodataAble',
                    key: 'nodataAble',
                    valuetype: 'boolean',
                    value: false
                }
            ]
        },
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
            valuewidth: 80,
            unit: '',
            totalunit: '',
            rowheight: 90,
            formatterNum: false,
            columncount: 3,
            fontSize: 12,
            showTotalCount: false,
            shineAble: true,
            nodataAble: false,
            leftFontsize: 16
        }

        return result
    }
}
