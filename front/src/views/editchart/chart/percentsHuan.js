import { dataConverter } from '@/utils/commonDataConverter'
import { numberGolbalFormat, deepMerge } from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'
import themeFacade from '@/utils/themeFacade'
import * as echarts from 'echarts'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'percentsHuan'
      }
    }
    // 获取attrs参数
    let attrs = json.attrs || []
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    result.srcdata = srcdata
    result.theme = json.themeId || 'white'
    result.type = json.type
    if (json.ds.d.length < 1 || json.ds.m.length < 1) {
      return {
        type: json.type
      }
    }

    let config = chartSrv.mergeAttrs(json.type, attrs)

    config.textColor = themeFacade[result.theme].label.color
    config.bgcolor = themeFacade[result.theme].widget.bgcolor
    let defGradientColors = [...(themeFacade[result.theme].widget.gradientColors)]
    let colormap = {}
    let fromtoset = config.fromtoset
    try {
      if (fromtoset) {
        fromtoset = JSON.parse(fromtoset)
        if (fromtoset) {
          for (let d of fromtoset) {
            let k = d.value
            colormap[k + ''] = [d.fromcolor, d.tocolor]
          }
        }
      }
    } catch (e) { }

    let w = (1 - config.huanwidth) * 100

    // 获取维度
    let dimField = ''
    if (json.ds.d.length > 0) {
      let subd = json.ds.d[0]
      dimField = subd.aliasName || ''
      if (dimField === '') {
        dimField = subd.fieldName
      }
    }

    // 获取维度
    let scaleField = ''
    if (json.ds.m.length > 0) {
      let subd = json.ds.m[0]
      scaleField = subd.aliasName || ''
      if (scaleField === '') {
        scaleField = subd.fieldName
      }
    }

    let scaleField1 = ''
    if (json.ds.m.length > 1) {
      let subd = json.ds.m[1]
      scaleField1 = subd.aliasName || ''
      if (scaleField1 === '') {
        scaleField1 = subd.fieldName
      }
    }

    let options = []
    let sumvalue = parseFloat(config.sumvalue)
    if (isNaN(sumvalue) || sumvalue <= 0) {
      sumvalue = 0
    }

    function filterItemBy (items, field, value) {
      if (items) {
        for (let item of items) {
          let name = item[field] || ''
          if (name === value) {
            return item
          }
        }
      }
      return null
    }
    result.data.forEach((item, i) => {
      let label = dimField
      let name = item[dimField] || ''
      let srcitem = filterItemBy(srcdata, json.ds.d[0].fieldName, name)
      let centertitle = ''
      let title = ''
      let subv = null
      if (scaleField1 && scaleField1 !== '') {
        subv = item[scaleField1]
        title = scaleField1 + ' : ' + numberGolbalFormat(config.formatterNum, subv)
      }

      let tooltipMsg = dimField + ' : ' + name

      let value = item[scaleField] || 0

      let v = 0
      if (sumvalue > 0) {
        v = (value * 100) / sumvalue
      }
      let gradientColors = colormap['' + value] || colormap['' + name]

      if (!gradientColors) {
        gradientColors = defGradientColors
      }
      if (config.displayPercent) {
        let t = v.toFixed(2) + '%'
        tooltipMsg = tooltipMsg + '<br/>' + scaleField + ' : ' + t
        if (config.showValue) {
          centertitle = t + '\n\n' + name
        } else {
          centertitle = name
        }
      } else {
        let t = numberGolbalFormat(config.formatterNum, value)
        if (t === null) {
          t = ''
        }
        tooltipMsg = tooltipMsg + '<br/>' + scaleField + ' : ' + t
        if (config.showValue) {
          centertitle = t + '\n\n' + name
        } else {
          centertitle = name
        }
      }
      if (title !== '') {
        tooltipMsg = tooltipMsg + '<br/>' + title
      }

      let extra = {
        label: label, value: name, data: { srcitem: srcitem, scaleField: scaleField, value: value, tooltipMsg: tooltipMsg, item: item }, item: item
      }

      let option = {
        tooltipMsg: tooltipMsg,
        color: [config.bgcolor],
        extra: extra,
        // title: {
        //   show: true,
        //   position: 'bottom',
        //   left: 'center',
        //   bottom: 0,
        //   text: `${srcdata[i].value} / ${srcdata[i].sum}G`,
        //   textStyle: {
        //     color: config.textColor,
        //     fontSize: config.fontSize,
        //     fontWeight: 'bold'
        //   }
        // },
        series: [
          {
            name: 'Line 1',
            type: 'pie',
            radius: [w + '%', '66%'],
            itemStyle: {
              normal: {
                label: {
                  show: config.showPercent,
                  position: 'center',
                  color: config.textColor,
                  fontSize: config.fontSize,
                  formatter: centertitle
                },
                labelLine: {
                  show: false
                }
              }
            },
            data: [
              {
                value: v,
                name: '01',
                label: {
                  normal: {
                    show: config.showPercent,
                    position: 'center',
                    text: title,
                    textStyle: {
                      color: config.textColor,
                      fontSize: config.fontSize,
                      fontWeight: 'bold'
                    }
                  }
                },
                itemStyle: {
                  normal: {
                    color: {
                      // 完成的圆环的颜色
                      colorStops: [
                        {
                          offset: 0,
                          color: gradientColors[0] // 0% 处的颜色
                        },
                        {
                          offset: 1,
                          color: gradientColors[1] // 100% 处的颜色
                        }
                      ]
                    },
                    label: {
                      show: false
                    },
                    labelLine: {
                      show: false
                    }
                  }
                }
              },
              {
                name: '02',
                value: 100 - v,
                itemStyle: {
                  normal: {
                    color: config.notAccColor
                  }
                }
              }
            ]
          }
        ]
      }
      if (v === 0 && sumvalue === 0) {
        option.series[0].data.splice(1, 1)
      }

      if (config.customOption) {
        let customOption = null
        try {
          // eslint-disable-next-line no-new-func
          let func = new Function('echarts', 'i', 'srcdata', config.customOption)
          customOption = func(echarts, i, srcdata)
        } catch (e) { }
        if (customOption) {
          option = deepMerge(option, customOption || {})
        }
      }
      options.push(option)
      // "text": `${srcdata[i].value} / ${srcdata[i].sum}G`,
    })
    config.options = options
    result.config = config
    result.json = json
    return result
  }
}
