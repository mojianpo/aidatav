import { dataConverter } from '@/utils/commonDataConverter'
import { numberGolbalFormat, deepMerge } from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'
import * as echarts from 'echarts'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'kLine'
      }
    }
    if (json.ds.d.length > 1 || json.ds.m.length > 4) {
      return {
        type: json.type
      }
    }
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    let scaleColor = result.scaleColor
    let upColor = '#ec0000'
    let upBorderColor = '#8a0000'
    let downColor = '#00da3c'
    let downBorderColor = '#008f28'
    if (result.data.length > 0) {
      if (Object.keys(result.data[0]).length !== 5) {
        return {
          type: json.type
        }
      }
    }
    let mname
    if (json.ds.d.length > 0) {
      mname = !json.ds.d[0].aliasName ? json.ds.d[0].fieldName : json.ds.d[0].aliasName
    }
    // 获取attrs参数
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)
    let data = []

    for (var i = 0; i < result.data.length; i++) {
      let tem = Object.values(result.data[i])
      data.push(tem)
    }
    var gridarr = []
    gridarr.push({ bottom: obj.gridBottom + 'px', top: obj.gridTop + 'px', right: obj.gridRight + 'px', left: obj.gridLeft + 'px' })
    function splitData (rawData) {
      var categoryData = []
      var values = []
      for (var i = 0; i < rawData.length; i++) {
        categoryData.push(rawData[i].splice(0, 1)[0])
        values.push(rawData[i])
      }
      return {
        categoryData: categoryData,
        values: values
      }
    }
    let data0 = splitData(data)
    function calculateMA (dayCount) {
      var result = []
      for (var i = 0, len = data0.values.length; i < len; i++) {
        if ((i + 1) < dayCount) {
          result.push('-'); continue
        }
        var sum = 0
        for (var j = 0; j < dayCount; j++) {
          sum += data0.values[i - j][1]
        }
        result.push(sum / dayCount)
      }
      return result
    }
    let option = {
      color: scaleColor,
      grid: gridarr[0],
      tooltip: {
        show: obj.showTooltip,
        trigger: 'axis',
        axisPointer: {
          type: 'cross'
        },
        formatter: params => {
          let name = ''
          let open = ''
          let close = ''
          let low = ''
          let high = ''
          let other = ''
          params.forEach((e, i) => {
            if (e.seriesType === 'candlestick') {
              name = params[i].axisValue + '</br>'
              open = params[i].marker + '开' + ': ' + numberGolbalFormat(obj.formatterNum, params[i].value[1]) + '</br>'
              close = params[i].marker + '收' + ': ' + numberGolbalFormat(obj.formatterNum, params[i].value[2]) + '</br>'
              low = params[i].marker + '低' + ': ' + numberGolbalFormat(obj.formatterNum, params[i].value[3]) + '</br>'
              high = params[i].marker + '高' + ': ' + numberGolbalFormat(obj.formatterNum, params[i].value[4]) + '</br>'
            } else {
              other += params[i].marker + params[i].seriesName + ': ' + numberGolbalFormat(obj.formatterNum, params[i].value) + '</br>'
            }
          })

          let tooltip = name + open + close + low + high + other
          return tooltip
        }
      },
      dataZoom: {
        type: 'slider',
        show: obj.showDataZoom,
        xAxisIndex: [0]
      },
      xAxis: {
        type: 'category',
        data: data0.categoryData
      },
      yAxis: {
        scale: true
      },
      legend: {
        show: obj.showLegend,
        left: obj.xlegend,
        data: [mname, 'MA5', 'MA10', 'MA20', 'MA30']
      },
      series: [
        {
          name: mname,
          type: 'candlestick',
          data: data0.values,
          itemStyle: {
            color: upColor,
            color0: downColor,
            borderColor: upBorderColor,
            borderColor0: downBorderColor
          }
        },
        {
          name: 'MA5',
          type: 'line',
          data: calculateMA(5),
          smooth: true,
          lineStyle: {
            opacity: 0.5
          }
        },
        {
          name: 'MA10',
          type: 'line',
          data: calculateMA(10),
          smooth: true,
          lineStyle: {
            opacity: 0.5
          }
        },
        {
          name: 'MA20',
          type: 'line',
          data: calculateMA(20),
          smooth: true,
          lineStyle: {
            opacity: 0.5
          }
        },
        {
          name: 'MA30',
          type: 'line',
          data: calculateMA(30),
          smooth: true,
          lineStyle: {
            opacity: 0.5
          }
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
