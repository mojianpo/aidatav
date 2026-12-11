import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'
import { numberGolbalFormat, htmlEncode, calcPoly } from '@/utils/index.js'
import * as d3 from 'd3'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'relation'
      }
    }

    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    result.type = json.type
    if (json.ds.d.length < 2 || json.ds.m.length < 1) {
      return result
    }

    // 获取attrs参数
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)
    let scaleColor = result.scaleColor

    // 获取维度
    let subd0 = json.ds.d[0]
    let dimField0 = subd0.aliasName || ''
    if (dimField0 === '') {
      dimField0 = subd0.fieldName
    }

    let subd1 = json.ds.d[1]
    let dimField1 = subd1.aliasName || ''
    if (dimField1 === '') {
      dimField1 = subd1.fieldName
    }

    let subm = json.ds.m[0]
    let scaleField = subm.aliasName || ''
    let polyModel = subm.polyModel

    if (scaleField === '') {
      scaleField = subm.fieldName
    }

    let sourceNodeMap = {}
    let targetNodeMap = {}

    let nodes = []
    let links = []

    srcdata.forEach(item => {
      let sourceName = item[subd0.fieldName]
      let targetName = item[subd1.fieldName]
      let targetValue = item[subm.fieldName]
      links.push({ source: sourceName, target: targetName })

      if (sourceNodeMap[sourceName] === undefined || sourceNodeMap[sourceName] === null) {
        sourceNodeMap[sourceName] = []
      }
      sourceNodeMap[sourceName].push(targetValue)

      if (targetNodeMap[targetName] === undefined || targetNodeMap[targetName] === null) {
        targetNodeMap[targetName] = []
      }
      targetNodeMap[targetName].push(targetValue)
    })

    let categories = []
    let i = 0
    for (let key in sourceNodeMap) {
      categories.push({ name: key })
      let value = calcPoly(sourceNodeMap[key], polyModel)
      nodes.push({ name: key, value: value, category: i++ })
    }
    for (let key in targetNodeMap) {
      categories.push({ name: key })
      let value = calcPoly(targetNodeMap[key], polyModel)
      nodes.push({ name: key, value: value, category: i++ })
    }
    var min = d3.min(nodes, function (d) {
      return d.value
    })
    var max = d3.max(nodes, function (d) {
      return d.value
    })
    var linear = d3
      .scaleLinear()
      .domain([min, max])
      .range([5, 50])
    let option = {
      color: scaleColor,
      tooltip: {
        formatter: function (item) {
          let ret = ''
          if (item.value !== null && item.value !== undefined) {
            ret = htmlEncode(item.name) + ': ' + numberGolbalFormat(obj.formatterNum, item.value)
          } else {
            ret = htmlEncode(item.name)
          }

          return ret
        }
      },
      legend: {
        show: obj.showLegend,
        data: categories.map(item => {
          return item.name
        }),
        type: 'scroll',
        orient: obj.legendorient,
        left: obj.xlegend,
        top: obj.ylegend
      },
      series: {
        type: 'graph',
        layout: 'circular',
        circular: {
          rotateLabel: true
        },
        label: {
          show: obj.showLabel
        },
        categories: categories,
        // symbol: obj.nodeShape,
        symbolSize: value => {
          return linear(value)
        },
        roam: true,
        data: nodes,
        links: links,
        itemStyle: {
          shadowBlur: 10,
          shadowColor: 'rgba(0,0,0,0.3)'
        },
        lineStyle: {
          curveness: 0.3,
          color: 'source'
        },
        emphasis: {
          lineStyle: {
            width: 10
          }
        }
      }
    }

    result.config = { option: option }
    result.json = json

    return result
  }
}
