import { dataConverter } from '@/utils/commonDataConverter'
import { numberGolbalFormat, htmlEncode, getMarkData, deepMerge } from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'
import * as echarts from 'echarts'
import colorSrc from '@/utils/colorSrc.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'heapline'
      }
    }

    // 获取attrs参数
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    // result.srcdata = srcdata
    result.type = json.type
    if (json.ds.d.length > 1 || (json.ds.d.length === 1 && (json.ds.m.length === 0))) {
      return {
        type: json.type
      }
    }
    if (json.ds.d.length < 1) {
      return result
    }

    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)
    result.obj = obj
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
    var yAxisarr = {
      type: 'value',
      axisPointer: {
        type: 'line',
        show: false
      },
      position: 'left',
      axisTick: {
        show: false
      },
      axisLine: {
        show: true,
        lineStyle: {
          color: '#e0e6f1',
        },
      },
    }
    var xAxisarr = {
      type: 'category',
      boundaryGap: true,
      axisTick: {
        show: false
      },
      axisPointer: {
        type: 'shadow'
      },
      axisLine: {
        show: true,
        lineStyle: {
          color: '#e0e6f1',
        },
      },
    }
    var gridarr = { bottom: obj.gridBottom + 'px', top: obj.gridTop + 'px', right: obj.gridRight + 'px', left: obj.gridLeft + 'px' }
    var heaplinearr = []
    // var height = 0
    // var dataZoomIndexs = []
    // if (obj.showDataZoom) {
    //   height = 85 / 1
    // } else {
    //   height = 92 / 1
    // }
    var label = null

    if (obj.labeldirection === 'heng') {
      label = {
        show: obj.showLabel,
        position: 'inside',
        distance: 5,
        zIndex: 2,
        formatter: function (item) {
          return numberGolbalFormat(obj.formatterNum, item.value[item.seriesName]) + ''
        }
      }
    } else {
      label = {
        show: obj.showLabel,
        position: 'inside',
        distance: -10,
        lineHeight: 12,
        zIndex: 2,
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
      // dataZoomIndexs.push(index)

      let areacolor = scaleColor[index] + '00'
      if (obj.areaOpacity) {
        areacolor = scaleColor[index] + 'f2'
      }
      heaplinearr.push({
        type: 'line',
        stack: 'heapline',
        symbol: 'circle',
        lineStyle: {
          width: obj.strokeWidth
        },
        itemStyle: {
          normal: {
            areaStyle: {
              // eslint-disable-next-line no-undef
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                offset: 0,
                color: colorSrc.torgba(areacolor)
              }, {
                offset: 1,
                color: colorSrc.torgba(scaleColor[index] + '00')
              }], false)
            }
          }
        },
        markLine: ml,
        smooth: obj.curve,
        label: label,
        showSymbol: obj.curveBreak ,
      })
    })

    let option = {
      color: scaleColor,
      dataset: {
        source: result.data
      },
      tooltip: {
        show: obj.showTooltip,
        trigger: 'axis',
        formatter: function (params) {
          let tooltip = htmlEncode(params[0].name)
          params.forEach(item => {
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
        show: obj.showLegend,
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
      series: heaplinearr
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
