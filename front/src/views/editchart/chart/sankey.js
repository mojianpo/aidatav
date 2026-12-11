import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'
import { numberGolbalFormat, htmlEncode, calcPoly } from '@/utils/index.js'
import themeFacade from '@/utils/themeFacade'
// import * as d3 from 'd3'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'sankey'
      }
    }

    if (json.ds.d.length > 2 || json.ds.m.length > 1) {
      return {
        type: json.type
      }
    }

    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    result.srcdata = srcdata
    result.type = json.type
    if (json.ds.d.length < 2 || json.ds.m.length < 1) {
      return result
    }

    let scaleColor = result.scaleColor
    // 获取attrs参数
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)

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
    let polyModel = subm.polyModel

    let scaleField = subm.aliasName || ''
    if (scaleField === '') {
      scaleField = subm.fieldName
    }

    let nodes = []
    let links = []

    srcdata.forEach(item => {
      let sourceName = item[subd0.fieldName]
      let targetName = item[subd1.fieldName]
      let targetValue = item[subm.fieldName] || 0
      let srcnames = [subd0.fieldName, subd1.fieldName]
      let names = [dimField0, dimField1]
      let values = [sourceName, targetName]

      let linkIndex = links.findIndex((e) => {
        return e.source === sourceName && e.target === targetName
      })
      if (linkIndex === -1) {
        links.push({
          source: sourceName,
          target: targetName,
          value: [targetValue],
          srcnames: srcnames,
          names: names,
          values: values
        })
      } else {
        links[linkIndex].value.push(targetValue)
      }

      let findIndex = nodes.findIndex((e) => {
        return e.name === sourceName
      })
      if (findIndex === -1) {
        nodes.push({ name: sourceName, fieldName: subd0.fieldName, label: dimField0 })
      }
      findIndex = nodes.findIndex((e) => {
        return e.name === targetName
      })
      if (findIndex === -1) {
        nodes.push({ name: targetName, fieldName: subd1.fieldName, label: dimField1 })
      }
    })
    links.forEach(e => {
      let value = e.value || []
      e.value = calcPoly(value, polyModel)
      e[scaleField] = e.value
    })

    // var min = d3.min(nodes, function (d) {
    //   return d.value
    // })
    // var max = d3.max(nodes, function (d) {
    //   return d.value
    // })
    // var linear = d3
    //   .scaleLinear()
    //   .domain([min, max])
    //   .range([5, 50])
    let option = {
      color: scaleColor,
      tooltip: {
        formatter: params => {
          let p = params
          let t = numberGolbalFormat(obj.formatterNum, p.value)
          if (t === null) {
            t = ''
          }
          return htmlEncode(p.name) + ' : ' + t
        }
      },
      legend: {
        show: obj.showLegend,
        data: nodes.map(item => {
          return item.name
        })
      },
      series: {
        type: 'sankey',
        label: {
          show: obj.showLabel,
          color: themeFacade[json.themeId].label.color
        },
        // focusNodeAdjacency: 'allEdges',
        data: nodes,
        links: links,
        right: '8%',
        nodeWidth: 20,
        // draggable: false,
        itemStyle: {
          borderWidth: 1,
          borderColor: '#aaa'
        },
        lineStyle: {
          color: 'source',
          curveness: 0.6
        }
      }
    }

    result.config = { option: option }
    result.json = json

    return result
  }
}
