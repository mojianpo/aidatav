import { dataConverter, conflictColorArr } from '@/utils/commonDataConverter'
import { numberGolbalFormat, htmlEncode, getMarkData, deepMerge, toJsonParse, isStringArray } from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'
import * as echarts from 'echarts'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'tiao'
      }
    }

    // 获取attrs参数
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    // result.srcdata = srcdata
    result.type = json.type
    if (!json.ds.d || !json.ds.m || json.ds.d.length < 1 || json.ds.m.length < 1) {
      return {
        type: json.type
      }
    }
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)
    let markline = getMarkData(obj, result.data, result.type)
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
        gradientColor.push(new echarts.graphic.LinearGradient(1, 0, 0, 0, [
          { offset: 0, color: customScaleColor[i] },    // 渐变开始颜色
          { offset: 1, color: customScaleColor[i+1] }     // 渐变结束颜色
        ]))
      } else {
        gradientColor.push(customScaleColor[i])
      }
    }

    var yAxisarr = {
      type: 'category',
      boundaryGap: true,
      axisPointer: {
        type: 'shadow'
      },
      axisTick: {
        show: false,
      },
      axisLine: {
        show: true,
        lineStyle: {
          color: '#e0e6f1',
        },
      },
      splitLine: {
        show: true
      },
    }
    var xAxisarr = {
      type: 'value',
      position: 'bottom',
      axisPointer: {
        type: 'line',
        lineStyle: {
          color: '#ffffff',
          opacity: 0
        }
      },
      axisLine: {
        show: true,
        lineStyle: {
          color: '#e0e6f1',
        },
      },
      axisTick: {
        show: false,
      }
    }
    var gridarr = { bottom: obj.gridBottom + 'px', top: obj.gridTop + 'px', right: obj.gridRight + 'px', left: obj.gridLeft + 'px' }
    var bararr = []
    // var dataZoomIndexs = []

    let label = {
      show: obj.showLabel,
      position: 'right',
      distance: 5,
      formatter: function (item) {
        return numberGolbalFormat(obj.formatterNum, item.value[item.seriesName]) + ''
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

      bararr.push({
        name: item,
        type: 'bar',
        label: label,
        barWidth: 50 / scaleFields.length + '%',
        markLine: ml,
        itemStyle: {
          color: function (val) {
            let tem = []
            scaleFields.forEach(e => {
              if (val.data[e] === undefined || val.data[e] === null) {
                tem.push(null)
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
        formatter: function (params) {
          let tooltip = htmlEncode(params[0].name)
          params.forEach((item, peinx) => {
            tooltip += '</br>' + item.marker + item.seriesName + ' : ' + (numberGolbalFormat(obj.formatterNum, item.value[item.seriesName]))
          })
          return tooltip
        }
      },
      dataZoom: {
        type: 'slider',
        show: obj.showDataZoom,
        // xAxisIndex: dataZoomIndexs,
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
