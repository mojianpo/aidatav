import i18n from '@/lang'

export default {
    type: 'systemListIdChart',
    title: i18n.t('charts.systemListIdChart.title'),
    desc: [i18n.t('charts.systemListIdChart.d'), i18n.t('charts.systemListIdChart.m')],
    icon: 'bes-xitongliebiaotu',
    dMin: 0,
    dMax: 0,
    mMin: 0,
    mMax: 0,
    cMin: 0,
    cMax: 0,
    colorMin: 0,
    colorMax: 0,
    needdata: true,
    componentType: 'systemListIdChart',
    colorFieldTypes: ['number'],
    attrs: () => [{
            groupname: 'field',
            items: [{
                    label: 'namefield',
                    key: 'namefield',
                    valuetype: 'text',
                    value: ''
                },
                {
                    label: 'systemvalue',
                    key: 'itemsfield',
                    valuetype: 'text',
                    value: ''
                },
                {
                    label: 'subnamefield',
                    key: 'subnamefield',
                    valuetype: 'text',
                    value: ''
                },
                {
                    label: 'subdatafield',
                    key: 'subdatafield',
                    valuetype: 'text',
                    value: ''
                },
                {
                    label: 'ignorefield',
                    key: 'ignorefield',
                    valuetype: 'text',
                    value: ''
                },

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
                    label: 'bgcolors',
                    key: 'backgroundcolor',
                    valuetype: 'color',
                    value: 'rgba(59,139,255,0.2)'
                },
                {
                    label: 'contentheight',
                    key: 'contentheight',
                    valuetype: 'number',
                    step: 1,
                    value: 150
                },
                {
                    label: 'valueformatfontsize',
                    key: 'valueformatfontsize',
                    valuetype: 'number',
                    value: 16,
                    step: 1,
                    min: 10,
                    max: 100
                },
                {
                    label: 'valueformatcolor',
                    key: 'valueformatcolor',
                    valuetype: 'color',
                    value: 'rgba(0, 0, 0, 1)'
                },
                {
                    label: 'kuaiheight',
                    key: 'bottomheight',
                    valuetype: 'number',
                    step: 1,
                    value: 50
                },
                {
                    label: 'countheight',
                    key: 'countheight',
                    valuetype: 'number',
                    step: 1,
                    value: 50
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
                    label: 'borderbottomcolor',
                    key: 'borderbottomcolor',
                    valuetype: 'color',
                    value: 'rgba(0, 0, 0, 1)'
                },
                {
                    label: 'topboxFontsize',
                    key: 'topboxFontsize',
                    valuetype: 'number',
                    value: 16,
                    step: 1,
                    min: 10,
                    max: 100
                },
                {
                    label: 'topboxcolor',
                    key: 'topboxcolor',
                    valuetype: 'color',
                    value: 'rgba(0,0,0,0.85)'
                },
                {
                    label: 'topboxbold',
                    key: 'topboxbold',
                    valuetype: 'number',
                    value: 500,
                    step: 100,

                },
                {
                    label: 'countsFontsize',
                    key: 'countstyleFontsize',
                    valuetype: 'number',
                    value: 16,
                    step: 1,
                    min: 10,
                    max: 100
                },
                {
                    label: 'countcolor',
                    key: 'countstylecolor',
                    valuetype: 'color',
                    value: 'rgba(0,0,0,0.85)'
                },
                {
                    label: 'countbold',
                    key: 'countstylebold',
                    valuetype: 'number',
                    value: 500,
                    step: 100,

                },
                {
                    label: 'lengthvalueFontsize',
                    key: 'lengthvalueFontsize',
                    valuetype: 'number',
                    value: 16,
                    step: 1,
                    min: 10,
                    max: 100
                },
                {
                    label: 'lengthvaluecolor',
                    key: 'lengthvaluecolor',
                    valuetype: 'color',
                    value: 'rgba(0,0,0,0.85)'
                },
                {
                    label: 'iconHtml',
                    key: 'statusHtml',
                    valuetype: 'textarea',
                    value: ''
                },
                {
                    label: 'labelimgwidth',
                    key: 'labelimgwidth',
                    valuetype: 'number',
                    value: 100,
                    step: 1
                },
                {
                    label: 'labelimgheight',
                    key: 'labelimgheight',
                    valuetype: 'number',
                    value: 50,
                    step: 1
                },

                {
                    label: 'labelimg',
                    key: 'labelimg',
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
            items: [{
                    label: 'jumpable',
                    key: 'jumpable',
                    valuetype: 'boolean',
                    value: false,
                    changed: [{
                            value: true,
                            keys: ['jumpConfigs'],
                            attr: {
                                disabled: false
                            }
                        },
                        {
                            value: false,
                            keys: ['jumpConfigs'],
                            attr: {
                                disabled: true,
                                value: []
                            }
                        }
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
                    changed: [{
                            value: true,
                            keys: ['linkageConfigs'],
                            attr: {
                                disabled: false
                            }
                        },
                        {
                            value: false,
                            keys: ['linkageConfigs'],
                            attr: {
                                disabled: true,
                                value: []
                            }
                        }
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
