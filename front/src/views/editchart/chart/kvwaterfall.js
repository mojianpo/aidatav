import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'
import { htmlEncode, deepMerge, numberGolbalFormat } from '@/utils/index.js'
import * as echarts from 'echarts'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'kvwaterfall'
      }
    }
    // 获取attrs参数
    let attrs = json.attrs || []
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    let scaleColor = result.scaleColor

    let obj = chartSrv.mergeAttrs(json.type, attrs)
    let labelName = ''
    let valueName = ''
    if (json.ds) {
      if (json.ds.d && json.ds.d.length > 0) {
        labelName = json.ds.d[0].aliasName || json.ds.d[0].fieldName
      }
      if (json.ds.m && json.ds.m.length > 0) {
        valueName = json.ds.m[0].aliasName || json.ds.m[0].fieldName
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
    let datas = []
    result.data.forEach((item, i) => {
      let name = item[labelName]
      let v = item[valueName]
      let srcitem = filterItemBy(srcdata, json.ds.d[0].fieldName, name)

      let title = htmlEncode(name) + '  ' + valueName + ':' + v
      let newitem = { [labelName]: name, [valueName]: v, title: title, srcitem: srcitem }
      if (obj.unitfield && srcitem) {
        let vv = srcitem[obj.unitfield]
        newitem[obj.unitfield] = vv
      }
      if (obj.datafield && srcitem) {
        let vv = srcitem[obj.datafield]
        if (vv && typeof vv === 'string') {
          vv = JSON.parse(vv)
        }
        if (!vv) {
          vv = []
        }
        newitem[obj.datafield] = vv
      }
      datas.push(newitem)
    })
    // if (datas.length % 2 !== 0) {
    //   datas.push({})
    // }
    let options = []
    datas.forEach((item, i) => {
      let xData = []
      let data1 = []
      let data2 = []
      if (item[obj.datafield]) {
        item[obj.datafield].forEach(item => {
          xData.push(item.name)
          data1.push(item.value)
        })
      }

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
        color: scaleColor,
        grid: { bottom: obj.gridBottom + 'px', top: obj.gridTop + 'px', right: obj.gridRight + 'px', left: obj.gridLeft + 'px' },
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
              color: obj.barcolors
            },
            data: data1
          }
        ]
      }
      let dataParam = {}
      dataParam.srcdata = srcdata
      dataParam.data = result.data
      dataParam.themeId = json.themeId || 'white'
      dataParam.type = json.type
      if (obj.customOption) {
        let customOption = null
        try {
          // eslint-disable-next-line no-new-func
          let func = new Function('echarts', 'dataParam', obj.customOption)
          customOption = func(echarts, dataParam)
        } catch (e) { }
        if (customOption) {
          option = deepMerge(option, customOption || {})
        }
      }
      options.push(option)
    })
    result.data = datas
    obj.labelName = labelName
    obj.valueName = valueName
    result.obj = obj
    obj.json = json
    obj.cfarr = result.cfarr
    result.json = json
    result.config = { options: options }
    result.init = function (el) { }
    result.disposeDom = function (el) { }
    return result
  }
}
