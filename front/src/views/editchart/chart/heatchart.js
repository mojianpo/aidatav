import { calcSortField, dataSort, dataGroupByKeys } from '@/utils/commonDataConverter'

import { numberGolbalFormat, calcPoly, htmlEncode } from '@/utils/index.js'

import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'heatchart'
      }
    }
    if (json.ds.d.length !== 2 || json.ds.m.length !== 1) {
      return {
        type: json.type
      }
    }

    // 获取attrs参数
    let _arr = srcdata || []
    let d = json.ds.d || []
    let m = json.ds.m || []
    let c = json.ds.c || []
    let dcarr = []
    let attrs = json.attrs || []
    // tabledataSort(_arr, d, m, c, colors, false, false)
    let sortitem = calcSortField(d, m, c)
    if (sortitem) {
      dataSort(_arr, sortitem.type, sortitem.fieldName, sortitem.sort)
    }
    let dimFields = []
    for (let i = 0; i < json.ds.d.length; i++) {
      let subd = json.ds.d[i]
      let dimField = subd.aliasName || ''
      if (dimField === '') {
        dimField = subd.fieldName
      } else {
        dcarr.push([subd.fieldName, subd.aliasName])
      }
      dimFields.push(dimField)
    }
    let obj = chartSrv.mergeAttrs(json.type, attrs)

    // 获取度量
    let scaleFields = []
    for (let i = 0; i < json.ds.m.length; i++) {
      let subm = json.ds.m[i]
      let scaleField = subm.aliasName || ''
      if (scaleField === '') {
        scaleField = subm.fieldName
      } else {
        dcarr.push([subm.fieldName, subm.aliasName])
      }
      scaleFields.push(scaleField)
    }
    let temarr = JSON.parse(JSON.stringify(_arr))
    temarr.map((e, i) => {
      dcarr.forEach((m, k) => {
        e[m[1]] = e[m[0]]
        delete e[m[0]]
      })
    })
    let dataGroups = dataGroupByKeys(temarr, dimFields)

    let datas = []
    let min = 0
    let max = 0
    for (let r in dataGroups) {
      let group = dataGroups[r]
      let fv = []
      group.data.forEach((item) => {
        fv.push(item[scaleFields])
      })
      let v = calcPoly(fv, m[0].polyModel)
      if (v > max) {
        max = v
      }
      if (min > v) {
        min = v
      }
      let data = { ...group.key, ...{ value: v } }
      datas.push(data)
    }
    let option = {
      dataset: {
        source: datas
      },
      tooltip: {
        show: obj.showTooltip,
        formatter: params => {
          if (params.color === 'rgba(0,0,0,0)') {
            return ''
          } else {
            return htmlEncode(params.value[dimFields[0]]) + ' - ' + htmlEncode(params.value[dimFields[1]]) + '</br>' + numberGolbalFormat(obj.formatterNum, params.value['value'])
          }
        }
      },
      grid: {
        left: '2%',
        right: '5%',
        top: '50px',
        bottom: '2%',
        containLabel: true
      },
      visualMap: {
        type: 'continuous',
        show: obj.showValueRange,
        min: min,
        max: max,
        // backgroundColor: '',
        calculable: true,
        outOfRange: {
          color: 'rgba(0,0,0,0)'
        },
        color: [obj.maxColor, obj.minColor],
        orient: 'horizontal',
        top: '0%',
        left: '5%'
      },
      xAxis: {
        type: 'category',
        splitArea: {
          show: true
        }
      },
      yAxis: {
        type: 'category',
        splitArea: {
          show: true
        }
      },

      legend: {
        show: obj.showLegend,
        orient: 'vertical',
        right: 0,
        formatter: name => {
          name = name + ''
          if (name.length > 10) {
            name = name.slice(0, 10) + '...'
          }
          return name
        },
        textStyle: {
          color: '#fff'
        }
      },
      series: [{
        type: 'heatmap',
        encode: {
          x: dimFields[0],
          y: dimFields[1]

        },
        label: {
          show: obj.showLabel,
          formatter: params => {
            if (params.color === 'rgba(0,0,0,0)') {
              return ''
            } else {
              return numberGolbalFormat(obj.formatterNum, params.value['value'])
            }
          }
        }
      }]

    }
    let result = {}
    result.config = { option: option }
    result.type = json.type
    result.json = json
    result.srcdata = _arr
    return result
  }
}
