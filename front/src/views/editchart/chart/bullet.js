import { dataConverter } from '@/utils/commonDataConverter'
import { numberGolbalFormat } from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'
import * as d3 from 'd3'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'bullet'
      }
    }

    // 获取attrs参数

    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    if (!json.ds.d || !json.ds.m || json.ds.d.length < 1 || json.ds.m.length < 1) {
      return {
        type: json.type
      }
    }
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)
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

    var xAxisarr = {}
    var gridarr = []
    var bararr = []
    let dimlength = result.data.length
    // let barWidth = 30
    let barWidth = 100 / dimlength > 30 ? 30 : 600 / dimlength
    const itemStyle = {
      'type': 'bar',
      'barWidth': obj.barwidth || 60 + '%',
      'barGap': '-100%'
    }

    scaleFields.forEach((item, index) => {
      if (obj.showDataZoom) {
        gridarr.push({ bottom: obj.gridBottom + 'px', top: obj.gridTop + 'px', right: obj.gridRight + 'px', left: obj.gridLeft + 'px' })
      } else {
        gridarr.push({ bottom: obj.gridBottom + 'px', top: obj.gridTop + 'px', right: obj.gridRight + 'px', left: obj.gridLeft + 'px' })
      }
    })
    let scatarr = result.data
    let targetarr = []
    let actualarr = []
    let badarr = []
    let yAxisarr = []
    let legend = {}
    let tooltip = {}
    let max = 0
    if (scatarr.length > 0) {
      scatarr.forEach(e => {
        if (json.ds.d.length > 0 && json.ds.m.length === 2) {
          yAxisarr.push(e[dimField])
          targetarr.push({ [dimField]: e[dimField], [scaleFields[0]]: e[scaleFields[0]], value: e[scaleFields[0]] })
          actualarr.push({ [dimField]: e[dimField], [scaleFields[1]]: e[scaleFields[1]], value: e[scaleFields[1]] })
          badarr.push(0)
        }
      })
      // max = parseInt(Math.max(...actualarr) > Math.max(...targetarr) ? Math.max(...actualarr) * 1.1 : Math.max(...targetarr) * 1.1)
      var max0 = d3.max(actualarr, function (d) {
        return d.value
      })
      var max1 = d3.max(targetarr, function (d) {
        return d.value
      })
      max = parseInt((max0 > max1 ? max0 : max1) * 1.1)
      badarr.fill(max)
      bararr = [{
        'type': 'bar',
        id: 'target',
        'name': scaleFields[0],
        data: targetarr,
        'barWidth': obj.barwidth || 60 + '%',
        'z': 9,
        itemStyle: {
          normal: {
            show: 'true',
            color: obj.targetColor
          }
        },
        label: {
          show: obj.showLabel,
          position: 'right',
          distance: 5,
          formatter: function (item) {
            return numberGolbalFormat(obj.formatterNum, item.value)
          }
        }
      },
      {
        'type': 'custom',
        id: 'actual',
        'name': scaleFields[1],
        'data': actualarr,
        'z': 10,
        renderItem: (_, api) => {
          const [x, y] = api.coord([api.value(0), api.value(1)])
          // const categoryIndex = api.value(0)
          // const start = api.coord([api.value(1), categoryIndex])
          // const end = api.coord([api.value[2], categoryIndex])
          // cosnt height = api.size([0,1])[1] * 0.6
          // const apiheight = api.getHeight()
          const res = (obj.barwidth * 1.1 / 2 || barWidth / 2 * 0.6 * 1.1)
          // apiheight / dimlength
          // * (barWidth / 100) / 2
          return {
            type: 'group',
            children: [{
              type: 'line',
              shape: {
                x1: x,
                x2: x,
                y1: y - res,
                y2: y + res
              },
              style: {
                stroke: api.visual('color'),
                lineWidth: 6
              }
            }]
          }
        },
        itemStyle: {
          normal: {
            color: obj.actualColor
          }
        }
      },
      {
        ...itemStyle,
        'name': '背景值',
        'data': badarr,
        'itemStyle': {
          'color': obj.bgColor
        }
      }]
      xAxisarr = {
        type: 'value',
        data: badarr,
        splitLine: {
          show: false
        },
        max: max,
        axisLabel: {

        },
        'axisTick': {
          textStyle: {
            color: '#fff'
          }
        }
      }
      yAxisarr = {
        'data': yAxisarr,
        splitLine: {
          show: false
        },
        axisLabel: {

        }
      }
      legend = {
        show: obj.showLegend,
        left: obj.xlegend,
        top: 'top',
        data: [...scaleFields].map(name => {
          return name
        })
      }
      tooltip = {
        show: obj.showTooltip,
        padding: 10,
        borderWidth: 1,
        formatter: function (val) {
          let tem = {}
          scatarr.forEach(e => {
            if (e[dimField] === val.name) {
              tem = e
            }
          })
          return '<div >' +
            tem[dimField] +
            '</div>' +
            scaleFields[0] + '：' + numberGolbalFormat(obj.formatterNum, tem[scaleFields[0]]) + '<br>' +
            scaleFields[1] + '：' + numberGolbalFormat(obj.formatterNum, tem[scaleFields[1]]) + '<br>'
        }
      }
    }

    let option = {
      tooltip: tooltip,
      grid: gridarr[0],
      xAxis: xAxisarr,
      yAxis: yAxisarr,
      legend: legend,
      series: bararr
    }
    if (bararr.length > 0) {
      option.dataZoom = {
        type: 'slider',
        orient: 'vertical',
        left: 'left',
        show: obj.showDataZoom
      }
    }

    if (option.yAxis.length === 0) {
      option.yAxis = [{ type: 'category' }]
    }
    result.config = { option: option }
    result.json = json

    return result
  }
}
