import { dataConverter } from '@/utils/commonDataConverter'
import { numberGolbalFormat, htmlEncode, getMarkData, deepMerge, toJsonParse, isStringArray } from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'
import * as echarts from 'echarts'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'tiaoxingduijitu'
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

    let ydatas = []
    result.data.forEach((item) => {
      let name = item[dimField] || ''
      ydatas.push(name)
      let srcitem = filterItemBy(srcdata, subd.fieldName, name)
      item['srcitem'] = srcitem
    })

    var yAxisarr = {
      type: 'category',
      boundaryGap: true,
      data: ydatas,
      axisTick: {
        show: false,
      },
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
      splitLine: {
        show: true,
      },
    }
    var xAxisarr = {
      type: 'value',
      boundaryGap: true,
      axisTick: {
        show: false,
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
    var bararr = []
    var label = null
    if (obj.labeldirection === 'heng') {
      label = {
        show: obj.showLabel,
        position: 'inside',
        distance: 5,
        color: obj.labelcolor,
        zIndex: 2,
        formatter: function (item) {
          return numberGolbalFormat(obj.formatterNum, item.value[item.seriesName]) + ''
        }
      }
    } else {
      label = {
        show: obj.showLabel,
        position: 'in',
        distance: -10,
        lineHeight: 12,
        color: obj.labelcolor,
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
      bararr.push({
        name: item,
        zlevel: 1,
        type: 'bar',
        stack: 'heap',
        label: label,
        markLine: ml,
        barWidth: obj.barWidth
      })
    })
    let max = 0
    result.data.forEach(e => {
      let v = 0
      scaleFields.forEach(k => {
        if (e[k]) {
          v = v + e[k]
        }
      })
      if (max < v) {
        max = v
      }
    })
    max = max * 1.2
    // xAxisarr.forEach(e => {
    //   e.max = max
    // })
    let maxdata = new Array(result.data.length)
    maxdata.fill(max)
    // bararr.push({ zlevel: 0, name: '', type: 'bar', data: maxdata, barGap: '-150%', barWidth: obj.barWidth * 2, itemStyle: { normal: { barBorderRadius: 0, color: 'rgba(0,0,0,0.1)', borderColor: obj.borderColor, borderWidth: 1 } }, label: { show: false } })
    let option = {
      color: gradientColor,
      dataset: {
        source: result.data
      },
      tooltip: {
        show: obj.showTooltip,
        trigger: 'axis',
        formatter: function (params) {
          let tooltip = '<span style="word-break: break-word;">' + htmlEncode(params[0].name) + '</span>'
          // 反转顺序
          for (let i = params.length - 1; i >= 0; i--) {
            let item = params[i]
            if (item.seriesName !== '') {
              tooltip += '</br>' + item.marker + item.seriesName + ' : ' + (numberGolbalFormat(obj.formatterNum, item.value[item.seriesName]))
            }
          }
          return tooltip
        }
      },
      dataZoom: {
        type: 'slider',
        show: obj.showDataZoom,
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
