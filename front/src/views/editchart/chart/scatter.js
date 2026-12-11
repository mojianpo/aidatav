import { dataConverter, dataGroupByKeysTree } from '@/utils/commonDataConverter'
import { numberGolbalFormat, calcPoly, deepMerge } from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'
import * as echarts from 'echarts'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'scatter'
      }
    }

    // 获取attrs参数
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    let scaleColor = result.scaleColor
    if (!json.ds.d || !json.ds.m || json.ds.d.length < 1 || json.ds.m.length < 1) {
      return {
        type: json.type
      }
    }
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)
    // 获取维度

    let dimFields = []
    let dims = []
    let keys = []
    let subds = json.ds.d
    subds.forEach(e => {
      let tem = e.aliasName || ''
      if (tem === '') {
        tem = e.fieldName
      }
      dimFields.push(tem)
      keys.push(e.fieldName)
      dims.push(e.fieldName)
    })
    // 获取度量
    let scaleFields = []
    let scales = []
    let polyModel = []
    for (let i = 0; i < json.ds.m.length; i++) {
      let subm = json.ds.m[i]

      let scaleField = subm.aliasName || ''
      if (scaleField === '') {
        scaleField = subm.fieldName
      }
      scaleFields.push(scaleField)
      scales.push(subm.fieldName)
      polyModel.push(subm.polyModel)
    }
    let treedatas = dataGroupByKeysTree(srcdata, keys)
    let datas = []

    let fillChidren = function (items, root, array) {
      let children = []
      let value0 = 0
      let value1 = 0

      if (items) {
        if (Array.isArray(items)) {
          let fv0 = []
          let fv1 = []
          for (let item of items) {
            let v = item[scales[0]]
            let v1 = item[scales[1]]
            fv0.push(v)
            fv1.push(v1)
          }
          value0 = calcPoly(fv0, polyModel[0])
          value1 = calcPoly(fv1, polyModel[1])
          array.push(root)
        } else {
          // 还有层次
          for (let k in items) {
            let newpath = [...root.path]
            newpath.push(k)
            let subitem = { name: k, level: root.level + 1, children: [], value0: 0, value1: 0, path: newpath }

            let subvalue = fillChidren(items[k], subitem, array)
            value0 += subvalue[0]
            value1 += subvalue[1]
            children.push(subitem)
          }
        }
        root.children = children
        // 计算value
        root.value0 = value0
        root.value1 = value1
        return [value0, value1]
      }
    }
    let newdatas = []
    for (let name in treedatas) {
      let items = treedatas[name]
      if (name === 'undefined') {
        name = ''
      }
      let item = { name: name, level: 0, children: [], value0: 0, value1: 0, path: [name] }
      fillChidren(items, item, newdatas)

      datas.push(item)
    }

    var yAxisarr = []
    var xAxisarr = []
    var gridarr = []
    var bararr = []

    scaleFields.forEach((item, index) => {
      if (obj.showDataZoom) {
        gridarr.push({ bottom: obj.gridBottom + 'px', top: obj.gridTop + 'px', right: obj.gridRight + 'px', left: obj.gridLeft + 'px' })
      } else {
        gridarr.push({ bottom: obj.gridBottom + 'px', top: obj.gridTop + 'px', right: obj.gridRight + 'px', left: obj.gridLeft + 'px' })
      }
    })

    let scatarr = newdatas
    let realarr = [...scaleFields]
    let temscatterdata = []
    let xarr = []
    let yarr = []
    let zarr = []
    let legend = {}
    let tooltip = {}
    if (scatarr.length > 0) {
      scatarr.forEach(e => {
        if (json.ds.d.length > 0 && json.ds.m.length > 1) {
          temscatterdata.push([e['value0'], e['value1'], e['path'], scales, scaleFields, dimFields, dims])
          xarr.push(e['value0'])
          yarr.push(e['value1'])
          zarr.push(e['path'])
        }
      })
      realarr.push(temscatterdata)
      temscatterdata = []
      bararr = []
      realarr[2].forEach(e => {
        bararr.push({
          // 图例
          name: e[1],
          symbolSize: function (data) {
            return 20
          },
          data: [e],
          symbol: obj.shape,
          label: {
            show: obj.showLabel,
            position: 'top',
            distance: 5,
            formatter: function (item) {
              return item.value[2]
            }
          },
          type: 'scatter'
        })
      })
      xAxisarr = []
      xAxisarr.push({
        splitLine: {
          show: true
        },
        min: 0,
        max: Math.round(Math.max(...xarr) * 1.1),
        scale: true,
        type: 'value',
        name: scaleFields[0],
        nameTextStyle: {
            color: '#666'
        },
        nameGap: 25,
        nameLocation: 'middle',
        axisTick: {
          show: false,
        },
        axisLine: {
          show: true,
          lineStyle: {
            color: '#e0e6f1',
          },
        },
      })
      yAxisarr = []
      yAxisarr.push({
        splitLine: {
          show: true
        },
        min: 0,
        max: Math.round(Math.max(...yarr) * 1.1),
        scale: true,
        type: 'value',
        name: scaleFields[1],
        nameGap: 35,
        nameLocation: 'middle',
        axisTick: {
          show: false,
        },
        axisLine: {
          show: true,
          lineStyle: {
            color: '#e0e6f1',
          },
        },
      })
      legend = {
        show: obj.showLegend,
        type: 'scroll',
        top: 'top',
        left: obj.xlegend,
        textStyle: {
          color: '#fff'
        }
      }
      tooltip = {
        show: obj.showTooltip,
        padding: 10,
        borderWidth: 1,
        formatter: function (val) {
          var value = val.value
          return '<div >' +
                value[2] +
                '</div>' +
                scaleFields[0] + '：' + numberGolbalFormat(obj.formatterNum, value[0]) + '<br>' +
                scaleFields[1] + '：' + numberGolbalFormat(obj.formatterNum, value[1]) + '<br>'
        }
      }
    }

    let option = {
      color: scaleColor,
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
        show: obj.showDataZoom
      }
    }
    if (obj.customOption) {
      let customOption = null
      try {
        // eslint-disable-next-line no-new-func
        let func = new Function('echarts', 'datalen', obj.customOption)
        customOption = func(echarts, bararr.length)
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
