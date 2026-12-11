import { dataConverter, conflictColorArr } from '@/utils/commonDataConverter'
import { numberGolbalFormat, htmlEncode, getMarkData, deepMerge, toJsonParse, isStringArray } from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'
import * as echarts from 'echarts'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'barLineCombine'
      }
    }
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    // result.srcdata = srcdata
    result.type = json.type
    if (json.ds.d.length < 1 || json.ds.m.length < 2) {
      return result
    }
    let scaleColor = result.scaleColor
    // 获取attrs参数
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)
    result.obj = obj
    let markline = getMarkData(obj, result.data)
    let lineColor = obj.lineColor
    // 获取维度
    let subd = json.ds.d[0]
    let dimField = subd.aliasName || ''
    if (dimField === '') {
      dimField = subd.fieldName
    }

    let xAxisData = []
    let data0 = []
    let data1 = []

    let scaleFields1 = []
    for (let i = 0; i < json.ds.m.length; i++) {
      let subm = json.ds.m[i]
      let scaleField = subm.aliasName || ''
      if (scaleField === '') {
        scaleField = subm.fieldName
      }
      scaleFields1.push(scaleField)
    }
    let submb = json.ds.m[0]
    let scaleFieldName0 = submb.aliasName || ''
    if (scaleFieldName0 === '') {
      scaleFieldName0 = submb.fieldName
    }

    let subml = json.ds.m[1]
    let scaleFieldName1 = subml.aliasName || ''
    if (scaleFieldName1 === '') {
      scaleFieldName1 = subml.fieldName
    }
    result.data.forEach(item => {
      xAxisData.push(item[dimField])
      data0.push(item[scaleFieldName0])
      data1.push(item[scaleFieldName1])
    })
    let markname = ''
    if (obj.markmeasure) {
      markname = obj.markmeasure.aliasName || obj.markmeasure.fieldName
    }

    let customScaleColor = []
    if (obj.barcolors && isStringArray(obj.barcolors)) {
      customScaleColor = toJsonParse(obj.barcolors)
    } else {
      customScaleColor = scaleColor
    }
    function gradientColor(color0, color1) {
      return new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        { offset: 0, color: color0 },    // 渐变开始颜色
        { offset: 1, color: color1 }     // 渐变结束颜色
      ])
    }

    let color = []
    if (obj.showStyle.split('-')[0] === 'bar') {
      color = [gradientColor(customScaleColor[0], customScaleColor[1]), obj.lineColor]
    } else {
      color = [obj.lineColor, gradientColor(customScaleColor[0], customScaleColor[1])]
    }

    let option = {
      color: color,
      dataset: {
        source: result.data
      },
      tooltip: {
        show: obj.showTooltip,
        trigger: 'axis',
        formatter: function (params) {
          let tooltip = htmlEncode(params[0].name)

          params.forEach((pe, peinx) => {
            tooltip += '</br>' + pe.marker + pe.seriesName + ' : ' + (numberGolbalFormat(obj.formatterNum, pe.data))
          })
          return tooltip
        }
      },
      legend: {
        data: [scaleFieldName0, scaleFieldName1],
        show: obj.showLegend && (!param.colors || param.colors.length === 0),
        x: obj.xlegend,
        y: obj.ylegend,
        formatter: name => {
          name = name + ''
          if (name.length > 10) {
            name = name.slice(0, 10) + '...'
          }
          return name
        }
      },
      dataZoom: {
        type: 'slider',
        show: obj.showDataZoom,
        xAxisIndex: [0]
      },
      xAxis: [
        {
          type: 'category',
          data: xAxisData,
          axisLine: {
            show: true,
            lineStyle: {
              color: '#e0e6f1'
            }
          },
          axisTick: {
            show: false,
          },
          axisLabel: {
            rotate: -obj.roatateX
          },
          axisPointer: {
            type: 'shadow'
          }
        }
      ],
      yAxis: [
        {
          type: 'value',
          name: scaleFieldName0,
          axisLine: {
            show: true,
            lineStyle: {
              color: '#e0e6f1'
            }
          },
          axisLabel: {
            show: true
          },
          splitLine: {
            show: true,
          },
          axisTick: {
            show: false
          }
        },
        {
          type: 'value',
          name: scaleFieldName1,
          splitLine: {
            show: false
          },
          axisLine: {
            show: true,
            lineStyle: {
              color: '#e0e6f1'
            }
          },
          axisTick: {
            show: false
          }
        }
      ],
      series: [
        {
          name: scaleFieldName0,
          type: obj.showStyle.split('-')[0],
          barWidth: obj.barWidth * 100 + '%',
          yAxisIndex: 0,
          itemStyle: {
            color: function (val) {
              let c = null
              if (obj.showStyle.split('-')[0] === 'bar') {
                let tem = []
                scaleFields1.forEach(e => {
                  if (val.data === undefined || val.data === null) {
                    tem.push(null)
                  } else {
                    tem.push(Math.abs(val.data))
                  }
                })
                let cf = null
                if (json.extra) {
                  cf = json.extra.cf
                }
                let color = conflictColorArr(scaleFields1, tem, 0, cf)
                if (color === null && param.colors.length > 0) {
                  color = scaleColor[val.dataIndex % scaleColor.length]
                }
                c = color
              } else {
                c = lineColor
              }
              if (!c) {
                c = val.color
              }
              return c
            }
          },
          markLine: scaleFieldName0 === markname ? markline : {},
          lineStyle: {
            color: lineColor
          },
          label: {
            show: obj.showLabel,
            position: 'top',
            distance: 5,
            align: 'right',
            color: obj.labelcolor,
            formatter: function (item) {
              return numberGolbalFormat(obj.formatterNum, item.value)
            }
          },
          data: data0,
          smooth: true
        },
        {
          name: scaleFieldName1,
          type: obj.showStyle.split('-')[1],
          barWidth: obj.barWidth * 100 + '%',
          itemStyle: {
            color: function (val) {
              if (obj.showStyle.split('-')[1] === 'bar') {
                let tem = []
                scaleFields1.forEach(e => {
                  if (val.data === undefined || val.data === null) {
                    tem.push(null)
                  } else {
                    tem.push(Math.abs(val.data))
                  }
                })
                let cf = null
                if (json.extra) {
                  cf = json.extra.cf
                }
                let color = conflictColorArr(scaleFields1, tem, 1, cf)
                if (color === null && param.colors.length > 0) {
                  color = scaleColor[val.dataIndex % scaleColor.length]
                }
                if (!color) {
                  color = val.color
                }
                return color
              } else {
                return lineColor
              }
            }
          },
          lineStyle: {
            color: lineColor
          },
          markLine: scaleFieldName1 === markname ? markline : {},
          yAxisIndex: 1,
          label: {
            show: obj.showLabel,
            color: obj.labelcolor,
            position: 'top',
            distance: 5,
            align: 'left',
            formatter: function (item) {
              return numberGolbalFormat(obj.formatterNum, item.value)
            }
          },
          data: data1,
          smooth: true
        }
      ]
    }
    if (obj.customOption) {
      let customOption = null
      try {
        // eslint-disable-next-line no-new-func
        let func = new Function('echarts', obj.customOption)
        customOption = func(echarts)
      } catch (e) { }
      if (customOption) {
        option = deepMerge(option, customOption || {})
      }
    }
    result.config = { option: option }
    result.json = json
    return result
  }
}
