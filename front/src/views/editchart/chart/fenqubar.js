import { dataConverter, conflictColorArr } from '@/utils/commonDataConverter'
import { numberGolbalFormat, htmlEncode, getMarkData, deepMerge, toJsonParse, isStringArray } from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'
import * as echarts from 'echarts'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'fenqubar'
      }
    }

    // 获取attrs参数
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    if (json.ds.d.length > 1 || (json.ds.d.length === 1 && (json.ds.m.length === 0 || json.ds.m.length === 1))) {
      return {
        type: json.type
      }
    }
    if (json.ds.d.length < 1) {
      return result
    }

    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)
    let markline = getMarkData(obj, result.data)
    // 获取维度

    let dimField = ''

    let subd = json.ds.d[0]
    dimField = subd.aliasName || ''
    if (dimField === '') {
      dimField = subd.fieldName
    }

    // 获取度量
    let scaleFields = []

    for (let i = 0; i < json.ds.m.length; i++) {
      let subm = json.ds.m[i]
      let scaleField = subm.aliasName || ''
      if (scaleField === '') {
        scaleField = subm.fieldName
      }
      scaleFields.push(scaleField)
    }
    let scaleColor = result.scaleColor
    let customScaleColor = []
    if (obj.barcolors && isStringArray(obj.barcolors)) {
      customScaleColor = toJsonParse(obj.barcolors)
    } else {
      customScaleColor = scaleColor
    }
    let gradientColor = []
    for (var i = 0; i < customScaleColor.length; i += 2) {
      if (i + 1 < customScaleColor.length) {
        gradientColor.push(new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: customScaleColor[i] },    // 渐变开始颜色
          { offset: 1, color: customScaleColor[i+1] }     // 渐变结束颜色
        ]))
      } else {
        gradientColor.push(customScaleColor[i])
      }
    }

    var yAxisarr = []
    var xAxisarr = []
    var gridarr = []
    var bararr = []
    var dataZoomIndexs = []
    var label = null
    var height = 0
    if (obj.showDataZoom) {
      height = 85 / scaleFields.length
    } else {
      height = 92 / scaleFields.length
    }
    if (obj.labeldirection === 'heng') {
      label = {
        show: obj.showLabel,
        position: 'top',
        distance: 5,
        formatter: function (item) {
          return numberGolbalFormat(obj.formatterNum, item.value[item.seriesName]) + ''
        }
      }
    } else {
      label = {
        show: obj.showLabel,
        position: 'top',
        distance: -10,
        lineHeight: 12,
        formatter: function (item) {
          var value = numberGolbalFormat(obj.formatterNum, item.value[item.seriesName]) + ''
          var ele = ''
          for (let index = 0; index < value.length; index++) {
            ele += value[index] + '\n'
          }
          return ele
        }
      }
    }

    scaleFields.forEach((item, index) => {
      let ml = {
      }
      if (obj.markmeasure) {
        let markfname = obj.markmeasure.aliasName || obj.markmeasure.fieldName
        if (item === markfname) {
          ml = markline
        }
      }
      dataZoomIndexs.push(index)
      yAxisarr.push({
        type: 'value',
        gridIndex: index,
        name: item,
        nameLocation: 'center',
        nameTextStyle: {
          padding: obj.gridLeft - 30
        },
        axisPointer: {
          type: 'line',
          show: false
        },
        position: 'left',
        axisTick: {
          show: false,
        },
        axisLine: {
          show: true,
          lineStyle: {
            color: '#e0e6f1',
          },
        },
      })
      if (index !== 0) {
        xAxisarr.push({
          show: false,
          type: 'category',
          gridIndex: index,
          boundaryGap: true,
          axisTick: {
            show: false,
          },
          axisPointer: {
            type: 'shadow'
          },
        })
      } else {
        xAxisarr.push({
          type: 'category',
          gridIndex: index,
          boundaryGap: true,
          axisTick: {
            show: false,
          },
          axisLine: {
            show: true,
            lineStyle: {
              color: '#e0e6f1',
            },
          },
          axisPointer: {
            type: 'shadow'
          },
        })
      }
      if (obj.showDataZoom) {
        gridarr.push({ height: height - 5 + '%', bottom: 14 + (height + 2) * index + '%', right: obj.gridRight + 'px', left: obj.gridLeft + 'px' })
      } else {
        gridarr.push({ height: height - 5 + '%', bottom: 14 + (height + 2) * index + '%', right: obj.gridRight + 'px', left: obj.gridLeft + 'px' })
      }

      bararr.push({
        type: 'bar',
        xAxisIndex: index,
        yAxisIndex: index,
        label: label,
        barWidth: obj.barWidth * 100 + '%',
        markLine: ml,
        itemStyle: {
          color: function (val) {
            let tem = []
            scaleFields.forEach(e => {
              if (val.data[e] === null || val.data[e] === undefined) {
                tem.push(val.data[e])
              } else {
                tem.push(Math.abs(val.data[e]))
              }
            })
            let cf = null
            if (json.extra) {
              cf = json.extra.cf
            }
            let color = conflictColorArr(scaleFields, tem, index, cf)
            if (color === null && param.colors.length > 0) {
              color = scaleColor[val.dataIndex % scaleColor.length]
            }
            if (!color) {
              color = val.color
            }
            return color
          }
        }
      })
    })

    let option = {
      color: gradientColor,
      dataset: {
        source: result.data
      },
      tooltip: {
        show: obj.showTooltip,
        trigger: 'axis',
        axisPointer: {
          type: 'line'
        },
        formatter: function (params) {
          let tooltip = htmlEncode(params[0].name)
          params.forEach((item, i) => {
            let seriarr = params.map(e => {
              return e.seriesName
            })
            tooltip += '</br>' + item.marker + item.seriesName + ' : ' + (numberGolbalFormat(obj.formatterNum, item.value[item.seriesName]))
            if (obj.tooltipMethod === 'section') {
              if (param.colors.length > 0 && seriarr.indexOf(param.colors[0].fieldName) < 0 && params.length - 1 === i) {
                tooltip += '</br>' + item.marker + param.colors[0]._fieldName + ' : ' + (numberGolbalFormat(obj.formatterNum, item.value[param.colors[0].fieldName]))
              }
            } else {
              if (param.colors.length > 0 && seriarr.indexOf(param.colors[0].fieldName) < 0) {
                tooltip += '</br>' + item.marker + param.colors[0]._fieldName + ' : ' + (numberGolbalFormat(obj.formatterNum, item.value[param.colors[0].fieldName]))
              }
            }
          })
          return tooltip
        }
      },
      dataZoom: {
        type: 'slider',
        show: obj.showDataZoom,
        xAxisIndex: dataZoomIndexs,
        bottom: '0%'
      },
      grid: gridarr,
      xAxis: xAxisarr,
      yAxis: yAxisarr,
      legend: {
        show: obj.showLegend && (!param.colors || param.colors.length === 0),
        left: obj.xlegend,
        top: 'top',
        formatter: name => {
          name = name + ''
          if (name.length > 10) {
            name = name.slice(0, 10) + '...'
          }
          return name
        },
        tooltip: {
          show: false
        },
        textStyle: {
          color: '#fff'
        }
      },
      series: bararr
    }
    if (obj.tooltipMethod === 'section') {
      option.axisPointer = {
        show: true,
        type: 'shadow',
        link: [
          {
            xAxisIndex: 'all'
          }
        ]
      }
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
