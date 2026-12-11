import { dataConverter, conflictColorArr } from '@/utils/commonDataConverter'
import {deepMerge, numberGolbalFormat} from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'
import * as echarts from 'echarts'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'histogram'
      }
    }
    // 获取attrs参数
    let attrs = json.attrs || []
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.type = json.type
    if (json.ds.d.length > 1 || (json.ds.d.length === 1 && (json.ds.m.length > 1 || json.ds.m.length === 0))) {
      return {
        type: json.type
      }
    }
    let obj = chartSrv.mergeAttrs(json.type, attrs)
    // 获取维度
    let dimValues = []
    let dimField = ''
    if (json.ds.d.length === 1) {
      let subd = json.ds.d[0]
      dimField = subd.aliasName || ''
      if (dimField === '') {
        dimField = subd.fieldName
      }
    }
    // 获取度量
    let scaleFields = []
    let scaleFields2 = []
    for (let i = 0; i < json.ds.m.length; i++) {
      let subm = json.ds.m[i]
      let scaleField = subm.aliasName || ''
      if (scaleField === '') {
        scaleField = subm.fieldName
      }
      scaleFields.push(scaleField)
      scaleFields2.push(scaleField)
    }

    let scaleFields1 = []
    for (let i = 0; i < json.ds.m.length; i++) {
      let subm = json.ds.m[i]
      let scaleField = subm.aliasName || ''
      if (scaleField === '') {
        scaleField = subm.fieldName
      }
      scaleFields1.push(scaleField)
    }
    let data = []

    result.data.forEach((item, i) => {
      if (json.ds.d.length === 1) {
        dimValues.push(item[dimField])
        if (item[scaleFields[0]] === null) {
          return
        }
        data.push({ name: item[dimField], value: item[scaleFields[0]] })
      } else {
        if (item === null) {
          return
        }
        data.push({ name: scaleFields[i], value: item })
      }
    })


    if (json.ds.d.length === 1) {
      scaleFields = dimValues
    }
    let sortData = []
    data.forEach(item => {
      sortData.push(Number(item.value))
    })

    let sortList = this.bubbleSort(sortData)

    let grouping = obj.groupsNum
    let minData = 0
    let maxData = 0
    let interval = 0
    let falgnum = 0
    if (sortList.length > 0) {
      minData = sortList[0]
      maxData = sortList[sortList.length -1]
      interval = maxData - minData
      falgnum = Math.ceil((interval / grouping)*100) /100
      if (this.hasDecimal(falgnum)) {
        falgnum = parseFloat((falgnum + 0.1).toFixed(2))
      }else {
        falgnum = falgnum +0.01
      }
    }
    maxData = parseFloat((minData + falgnum*grouping).toFixed(2))
    let list = []
    let index = 0
    while (index < grouping) {
     let tmp = []
      tmp.push(Math.ceil((minData+falgnum*index) * 100) / 100)
      tmp.push(parseFloat((Math.ceil((minData+falgnum*(index+1)) *100) /100).toFixed(2)))
      list.push(tmp)
      ++ index
    }
    let yData = []
    let yDataMax = 1
    list.forEach((item,index) => {
      item.push(this.countInRange(sortList, item[0], item[1]))
      yData.push(this.countInRange(sortList, item[0], item[1]))
    })
    yDataMax = this.findMaxValue(yData)
    let yAxisIntervar =Math.round(yDataMax + Math.ceil(yDataMax / 5))
    function renderItem(params, api) {
      var yValue = api.value(2)
      var start = api.coord([api.value(0), yValue])
      var size = api.size([api.value(1) - api.value(0), yValue])
      var style = api.style()

      return {
        type: 'rect',
        shape: {
          x: start[0] + 1,
          y: start[1],
          width: size[0] - 2,
          height: size[1]
        },
        style: style
      }
    }
    var label = null
    if (obj.labeldirection === 'heng') {
      label = {
        show: obj.showLabel,
        position: 'top',
        distance: 5,
        formatter: function (item) {
          return numberGolbalFormat(obj.formatterNum, item.data[2] !== 0 ? item.data[2] : '') + ''
        }
      }
    } else {
      label = {
        show: obj.showLabel,
        position: 'top',
        distance: -10,
        lineHeight: 12,
        formatter: function (item) {
          var value = numberGolbalFormat(obj.formatterNum, item.data[2] !== 0 ? item.data[2] : '') + ''
          var ele = ''
          for (let index = 0; index < value.length; index++) {
            ele += value[index] + '\n'
          }
          return ele
        }
      }
    }
    // var label = {
    //   show: obj.showLabel,
    //   position: 'top',
    //   distance: 5,
    //   formatter: function (item) {
    //     return item.data[2]
    //   }
    // }
    var gridarr = { bottom: obj.gridBottom + 'px', top: obj.gridTop + 'px', right: obj.gridRight + 'px', left: obj.gridLeft + 'px' }

    let seriesTmp = []
    let legendTmp = []
    list.forEach(item => {
      let seriesObj =  {
        type: 'custom',
        name: '',
        // barWidth: '200%',
        renderItem: renderItem,
        encode: {
          x: [0, 1],
          y: 2,
          tooltip: [0, 1, 2],
        },
        label: label,
        data: [],
        itemStyle: {
          color: function (val) {
            let tem = []
            scaleFields2.forEach(e => {
              if (val.data[2] === undefined || val.data[2] === null) {
                tem.push(null)
              } else {
                tem.push(Math.abs(val.data[2]))
              }
            })
            let cf = null
            if (json.extra) {
              cf = json.extra.cf
            }
            let color = conflictColorArr(scaleFields2, tem, 0, cf)
            if (!color) {
              color = val.color
            }
            return color
          }
        },
      }
      seriesObj.name = item[0] +'~'+item[1]
      seriesObj.data.push(item)
      seriesTmp.push(seriesObj)
      legendTmp.push(seriesObj.name)
    })
    let option = {
      color: obj.barcolors,
      grid: gridarr,
      tooltip: {
        show: obj.showTooltip,
        formatter: function (params) {
          let span = '<span>'+ ` [ ${params.data[0]} ~ ${params.data[1]} ) `+'</span>' +  '<div>'+` 数量：${params.data[2]}` +'</div>'
          return params.marker + span
        }
      },
      legend: {
        show: obj.showLegend && (!param.colors || param.colors.length === 0),
        left: obj.xlegend,
        icon: 'circle',
        top:  obj.ylegend,
        type: 'scroll',
        data:legendTmp,
        tooltip: {
          show: false
        },
        textStyle: {
          color: '#fff'
        }
      },
      xAxis: {
        min: minData,
        max: maxData > 0 ? maxData  : 0,
        splitNumber:obj.splitNumber,

        splitLine:{
          show:false,
        },
        axisLine:{
          lineStyle:{
            color: '#e0e6f1',
          }
        }
      },
      yAxis: {
        type: 'value',
        max: yAxisIntervar,
        min: 0,
        scale: true,
        minInterval: 0.1,
        axisLine: {
          show: true,
          lineStyle: {
            color: '#e0e6f1',
          },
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
      series:seriesTmp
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

  group: function (array, subGroupLength) {
    let index = 0
    let newArray = []
    while(index < array.length) {
      newArray.push(array.slice(index, index += subGroupLength))
    }
    return newArray
  },

  bubbleSort: function (array) {
    const len = array.length
    if (len < 2) return array
    for (let i = 0; i < len; i++) {
      for (let j = 0; j < i; j++) {
        if (array[j] > array[i]) {
          const temp = array[j]
          array[j] = array[i]
          array[i] = temp
        }
      }
    }
    return  array
  },

  hasDuplicate:function (arr) {
    return new Set(arr).size !== arr.length
  },
  countInRange: function (arr, min, max) {
    let count = 0
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] >= min && arr[i] < max) {
        count++
      }
    }
    return count
  },
  hasDecimal:function (number) {
    return !Number.isInteger(number)
  },

  findMaxValue:function (arr) {
    return Math.max(...arr)
  }
}
