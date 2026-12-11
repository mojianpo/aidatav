import { dataConverter } from '@/utils/commonDataConverter'
import {deepMerge, getMarkData, htmlEncode, numberGolbalFormat} from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'
import * as echarts from 'echarts'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'manyBar'
      }
    }
    // 获取attrs参数
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.type = json.type
    if (json.ds.d.length === 0 || json.ds.m.length === 0) {
      return {
        type: json.type
      }
    }

    // 获取attrs参数
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)
    // 获取维度
    let markline = getMarkData(obj, result.data)
    let dimValues = []
    if (json.ds.d.length > 0) {
      json.ds.d.forEach(item => {
        dimValues.push(item['aliasName'] || item['fieldName'])
      })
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
    let list = result.data.map(item => {
      for (var itemKey in item) {
        if (Array.isArray(item[itemKey])){
          item[itemKey] = item[itemKey][0]
        }
      }
      return item
    })
    srcdata = list

    if (dimValues.length >= 2){
      let tmp = []
      let srcdataTmp = []
      srcdata.forEach(item => {
        tmp.push(item[dimValues[1]])
      })

      tmp = this.noRepeat(tmp)
      tmp.forEach(i => {
        srcdata.forEach(item => {
          if (item[dimValues[1]] === i){
            srcdataTmp.push(item)
          }
        })
      })
      srcdata = srcdataTmp
    }

    let xAxisData = []
    let xAxisGroupData1 = []
    let xAxisGroupData = []
    let seriesData  = []
    let groupSeparates  = []
    let groupSeparates3 = []

    var label = null

    function getLabel(jIndex) {
      if (obj.labeldirection === 'heng') {
        label = {
          show: obj.showLabel,
          position: 'top',
          textStyle: {
            color: result.scaleColor[jIndex],
          },
          distance: 5,
          formatter: function (item) {
            return numberGolbalFormat(obj.formatterNum, item.data) + ''
          }
        }
      } else {
        label = {
          show: obj.showLabel,
          position: 'top',
          textStyle: {
            color: result.scaleColor[jIndex],
          },
          distance: -10,
          lineHeight: 12,
          formatter: function (item) {
            var value = numberGolbalFormat(obj.formatterNum, item.data) + ''
            var ele = ''
            for (let index = 0; index < value.length; index++) {
              ele += value[index] + '\n'
            }
            return ele
          }
        }
      }
      return label
    }

    if (srcdata.length > 0) {
      srcdata.forEach((item,iIndex) => {
        if (dimValues.length > 0){
          xAxisData.push(item[dimValues[0]])
          if (dimValues[1]){
            if (item[dimValues[1]] === null || item[dimValues[1]] === undefined) {
              xAxisGroupData.push('')
              xAxisGroupData1.push('')
            }else {
              xAxisGroupData.push(item[dimValues[1]])
              xAxisGroupData1.push(item[dimValues[1]])
            }
          }
          if (dimValues[2]) {
            groupSeparates3.push(item[dimValues[2]])
          }else {
            groupSeparates.push(false)
          }
        }
      })

      if (scaleFields.length > 0 ){
        scaleFields.forEach((j,jIndex) => {
          let ml = {}
          if (obj.markmeasure) {
            let markfname = obj.markmeasure.aliasName || obj.markmeasure.fieldName
            if (j === markfname) {
              ml = markline
            }
          }
          let objTmp = {
            type : 'bar',
            name: j,
            barWidth:obj.barWidth,
            markLine: ml,
            data : [],
            label:getLabel(jIndex),
            itemStyle: {
              normal:{
                color: result.scaleColor[jIndex]
              }
            }
          }

          srcdata.forEach((item, index) => {
            objTmp.data.push(item[j])
          })
          seriesData.push(objTmp)
        })

      }

    }
    let xAxisGroupData2 = this.noRepeat(xAxisGroupData1)
    xAxisGroupData2.forEach((i,iIndex) => {
      let count = xAxisGroupData1.reduce((acc, curr) => {
        if (curr === i) {
          return acc + 1
        } else {
          return acc
        }
      }, 0)
      let firstIndex = xAxisGroupData1.indexOf(i)
      let lastIndex = 0
      if (count === 1) {
        xAxisGroupData1.forEach((j,jIndex) => {
          if (j === i) {
            groupSeparates[jIndex] = true
          }
        })
      }else {
        lastIndex = xAxisGroupData1.lastIndexOf(i)
        let num = Math.floor((lastIndex - firstIndex) /2)
        xAxisGroupData1.forEach((j,index) => {
          if (j === i) {
            if (index >= firstIndex && index<=lastIndex) {
              if (index !== firstIndex+num){
                xAxisGroupData[index] = ''
                groupSeparates[index] = false
              }

              if (index === firstIndex) {
                groupSeparates[index] = true
              }else {
                groupSeparates[index] = false
              }
            }
          }
        })
      }

    })
    
    var gridarr = { bottom: obj.gridBottom + 'px', top: obj.gridTop + 'px', right: obj.gridRight + 'px', left: obj.gridLeft + 'px' }

    let legend = {
      show: obj.showLegend && (!param.colors || param.colors.length === 0),
      left: obj.xlegend,
      icon: 'circle',
      top: 'top',
      data:scaleFields,
      tooltip: {
        show: true
      },
    }

    let option = {
      color: obj.barcolors,
      grid: gridarr,
      tooltip: {
        show: obj.showTooltip,
        trigger: 'axis',
        axisPointer: {
          type: 'shadow',
        },
        formatter: function (params) {
          let tooltip = htmlEncode(params[0].name)
          params.forEach(item => {
            tooltip += '</br>' + item.marker + item.seriesName + ' : ' + (numberGolbalFormat(obj.formatterNum, item.data))
          })
          return tooltip
        }
      },
      dataZoom: {
        type: 'slider',
        show: obj.showDataZoom,
        bottom: 5,
        xAxisIndex: [0],
        start: obj.dataZoomStart,
        end: obj.dataZoomEnd,
      },
      legend: legend,
      xAxis : [ {
        position : 'bottom',
        data : xAxisData,
        axisTick : {
          length : 20
        },
        axisLine: {
          show: true,
          lineStyle: {
            color: '#e0e6f1',
          },
        },
        axisLabel : {
          margin : 10,
          rotate: -obj.roatateX,
          formatter:function(value) {
            var ret = ''
            var maxLength = 20
            var valLength = value.length
            var rowN = Math.ceil(valLength / maxLength)
            if (rowN > 1)
            {
              for (var i = 0; i < rowN; i++) {
                var temp = ''
                var start = i * maxLength
                var end = start + maxLength
                temp = value.substring(start, end) + '\n'
                ret += temp
              }
              return ret
            }
            else {
              return value
            }
          }
        }
      }, {
        position : 'bottom',
        data : xAxisGroupData,
        axisTick : {
          length : 40,
          interval : function(index, value) {
            return groupSeparates3.length > 0 ? groupSeparates3 : groupSeparates[index]
          }
        },
        axisLine: {
          show: true,
          lineStyle: {
            color: '#e0e6f1',
          },
        },
        axisLabel : {
          margin : 30,
          interval : 0,
          rotate: -obj.roatateX,

          rich : {
            offset : {
              width : 0
            }
          },
          formatter:function(value) {
            var ret = ''
            var maxLength = 20
            var valLength = value.length
            var rowN = Math.ceil(valLength / maxLength)
            if (rowN > 1)
            {
              for (var i = 0; i < rowN; i++) {
                var temp = ''
                var start = i * maxLength
                var end = start + maxLength
                temp = value.substring(start, end) + '\n'
                ret += temp
              }
              return ret
            }
            else {
              return value
            }
          }
        }
      }],
      yAxis : {
        type: 'value',
        axisLine: {
          show: obj.shoYwaxisLine,
        },
        axisTick: {
          show: false,
        },
        splitLine: {
          show: obj.showYsplitLine,
          lineStyle: {
            type: obj.ySplitLineType,
            width: obj.ySplitLineWidth,
            color: obj.ySplitLineColor,
          },
        },
      },
      series : seriesData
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
    result.json = json
    result.config = { option: option }
    return result
  },
  noRepeat:function (arr){
    var newArr = [...new Set(arr)]
    return newArr
  },
  findMaxValue:function (arr) {
    return Math.max(...arr)
  }
}
