import { dataConverter, conflictColorArr } from '@/utils/commonDataConverter'
import { numberGolbalFormat, htmlEncode, getMarkData, deepMerge, toJsonParse, isStringArray } from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'
// import bus from '@/utils/bus.js'
import * as echarts from 'echarts'

export default {
  converter: function (json, srcdata, param) {
    // bus.$on('mark' + json.type, data => {
    //   let getFieldAllValues = function (arr, f, strFlag) {
    //     let r = []
    //     arr.forEach(item => {
    //       let s = item[f.fieldName]
    //       r.push(s)
    //     })
    //     return r
    //   }
    //   let fv = getFieldAllValues(result.data, data[1])
    //   let tem = calcPoly(fv, data[0])
    //   bus.$emit('markvalue', tem)
    // })
    if (!json || !srcdata) {
      return {
        type: 'bar'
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
    result.obj = obj
    let markline = getMarkData(obj, result.data)
    // 获取维度
    let dimField = ''

    let subd = json.ds.d[0]
    dimField = subd.aliasName || ''
    if (dimField === '') {
      dimField = subd.fieldName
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

    result.data.forEach((item) => {
      let name = item[dimField] || ''
      let srcitem = filterItemBy(srcdata, subd.fieldName, name)
      item['srcitem'] = srcitem
    })

    // 获取度量
    let scaleFields = []
    let yAxisScaleFields = []
    for (let i = 0; i < json.ds.m.length; i++) {
      let subm = json.ds.m[i]
      let scaleField = subm.aliasName || ''
      if (scaleField === '') {
        scaleField = subm.fieldName
      }
      scaleFields.push(scaleField)
      yAxisScaleFields.push(subm.fieldName)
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
    var yAxisarr = {
      type: 'value',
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
    }
    if (obj.yAxisShow){
      yAxisarr = [
        {
          type: 'value',
          splitLine: {
            show: false
          },
          axisPointer: {
            type: 'line',
            show: false
          },
          position: 'left'
        },
        {
          type: 'value',
          splitLine: {
            show: false
          },
          axisPointer: {
            type: 'line',
            show: false
          },
          position: 'right'
        }
      ]
    }
    var xAxisarr = {
      type: 'category',
      boundaryGap: true,
      axisPointer: {
        type: 'shadow'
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
    var label = null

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
    let anStep = 10
    if (result.data.length >= 1000) {
      anStep = 2.5
    } else if (result.data.length >= 500) {
      anStep = 5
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
        filterName: yAxisScaleFields[index],
        type: 'bar',
        label: label,
        barWidth: obj.barwidth / scaleFields.length + '%',
        animationDelay: function (idx) {
          return idx * anStep + 100
        },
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
        },
        markLine: ml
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
          params.forEach(item => {
            tooltip += '</br>' + item.marker + item.seriesName + ' : ' + (numberGolbalFormat(obj.formatterNum, item.value[item.seriesName]))
          })
          return tooltip
        }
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
      series: bararr,
      animationEasing: 'elasticOut',
      animationDelayUpdate: function (idx) {
        return idx * 50
      }
    }
    if (obj.yAxisShow){
      let yAxis1Unit = obj.yAxis1Unit.split(',')
      let yAxis2Unit = obj.yAxis2Unit.split(',')
      yAxis1Unit.forEach(unit => {
        option.series.forEach((item, index) => {
          let name = item.filterName
          if(name.indexOf(unit) !== -1 && unit !== ''){
            item.yAxisIndex = 0
          }
        })
      })
      yAxis2Unit.forEach(unit => {
        option.series.forEach((item, index) => {
          let name = item.filterName
          if(name.indexOf(unit) !== -1 && unit !== ''){
            item.yAxisIndex = 1
          }
        })
      })
    }
    if (obj.showDataZoom) {
      option.dataZoom = {
        type: 'slider',
        show: obj.showDataZoom,
        bottom: '0%',
        start: obj.dataZoomStart,
        end: obj.dataZoomEnd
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
