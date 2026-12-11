import { dataConverter, conflictColorArr } from '@/utils/commonDataConverter'
import { numberGolbalFormat, htmlEncode, deepMerge } from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'
import * as echarts from 'echarts'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'waterfall'
      }
    }
    // 获取attrs参数
    let attrs = json.attrs || []
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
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
    for (let i = 0; i < json.ds.m.length; i++) {
      let subm = json.ds.m[i]
      let scaleField = subm.aliasName || ''
      if (scaleField === '') {
        scaleField = subm.fieldName
      }
      scaleFields.push(scaleField)
    }
    let scaleColor = result.scaleColor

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
    let xData = []
    let data1 = []
    let data2 = []
    data.forEach(item => {
      xData.push(item.name)
      data1.push(item.value)
    })
    if (data1.length > 0) {
      if (obj.showSummary) {
        let sum = data1.reduce((prev, cur, index, array) => {
          return prev + cur
        })
        let vv = 0
        if (('' + sum).indexOf('.') >= 0) {
          vv = sum.toFixed(2)
        } else {
          vv = sum.toFixed(0)
        }
        data1.push(vv)
        xData.push('总量')
        let a = 0
        for (let i = 1; i < data1.length; i++) {
          data2.push(a)
          a += data1[i - 1]
        }
        data2.push(0)
      } else {
        let sum = data1.reduce((prev, cur, index, array) => {
          return prev + cur
        })
        let vv = 0
        if (('' + sum).indexOf('.') >= 0) {
          vv = sum.toFixed(2)
        } else {
          vv = sum.toFixed(0)
        }
        data1.push(vv)
        xData.push('总量')
        let a = 0
        for (let i = 1; i < data1.length; i++) {
          data2.push(a)
          a += data1[i - 1]
        }
        data1.pop()
        xData.pop()
      }
    }
    if (obj.direction === 'left') {
      data2.reverse()
      data1.reverse()
      xData.reverse()
    }
    if (json.ds.d.length === 1) {
      scaleFields = dimValues
    }
    let mName = json.ds.m[0].aliasName || json.ds.m[0].fieldName

    var label = null

    if (obj.labeldirection === 'heng') {
      label = {
        show: obj.showLabel,
        position: 'top',
        distance: 5,
        formatter: function (item) {
          return numberGolbalFormat(obj.formatterNum, item.value)
        }
      }
    } else {
      label = {
        show: obj.showLabel,
        position: 'top',
        distance: -10,
        lineHeight: 12,
        formatter: function (item) {
          var value = numberGolbalFormat(obj.formatterNum, item.value) + ''
          var ele = ''
          for (let index = 0; index < value.length; index++) {
            ele += value[index] + '\n'
          }
          return ele
        }
      }
    }
    let option = {
      color: obj.barcolors,
      tooltip: {
        show: obj.showTooltip,
        trigger: 'axis',
        axisPointer: {
          type: 'shadow'
        },
        formatter: params => {
          let p = params[1] || params[0]
          let t = numberGolbalFormat(obj.formatterNum, p.value)
          if (t === null) {
            t = ''
          }
          return htmlEncode(p.name) + ' : ' + t
        }
      },
      legend: {
        show: obj.showLegend,
        x: obj.xlegend,
        y: obj.ylegend,
        data: [mName],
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
      xAxis: {
        type: 'category',
        splitLine: { show: false },
        data: xData
      },
      yAxis: {
        type: 'value',
        name: mName,
        nameLocation: 'middle',
        nameGap: 55,
        splitLine: { show: true }
      },
      series: [
        {
          name: '辅助',
          type: 'bar',
          stack: '总量',
          itemStyle: {
            barBorderColor: 'rgba(0,0,0,0)',
            color: 'rgba(0,0,0,0)'
          },
          emphasis: {
            itemStyle: {
              barBorderColor: 'rgba(0,0,0,0)',
              color: 'rgba(0,0,0,0)'
            }
          },
          data: data2
        },
        {
          name: mName,
          type: 'bar',
          stack: '总量',
          label: label,
          itemStyle: {
            color: function (val) {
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
              if (!color) {
                color = val.color
              }
              return color
            }
          },
          data: data1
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
    result.json = json
    result.config = { option: option }

    return result
  }
}
