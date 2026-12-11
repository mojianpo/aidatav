import { dataConverter, conflictColor } from '@/utils/commonDataConverter'
import { numberGolbalFormat, htmlEncode ,toJsonParse } from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'rose'
      }
    }

    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    // let scaleColor = result.scaleColor
    if (json.ds.d.length < 1 || json.ds.m.length < 1) {
      return {
        type: json.type
      }
    }

    // 度量
    let scaleFields = []
    for (let i = 0; i < json.ds.m.length; i++) {
      let subm = json.ds.m[i]
      let scaleField = subm.aliasName || ''
      if (scaleField === '') {
        scaleField = subm.fieldName
      }
      scaleFields.push(scaleField)
    }
    // 维度
    let subd = json.ds.d[0]
    let dimField = subd.aliasName || ''
    if (dimField === '') {
      dimField = subd.fieldName
    }

    var rosearr = []
    // 获取attrs参数
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)
    var label = null
    if (obj.labeldirection === 'heng') {
      label = {
        show: obj.showLabel,
        position: 'top',
        distance: 5,
        formatter: function (item) {
          return item.value[item.seriesName] + ''
        }
      }
    } else {
      label = {
        show: obj.showLabel,
        position: 'top',
        distance: -10,
        lineHeight: 12,
        formatter: function (item) {
          var value = item.value[item.seriesName] + ''
          var ele = ''
          for (let index = 0; index < value.length; index++) {
            ele += value[index] + '\n'
          }
          return ele
        }
      }
    }
    let colors = []
    if (obj.colorChange) {
      colors = toJsonParse(obj.colorChange) || []
    }
    scaleFields.forEach((item, index) => {
      rosearr.push({
        type: 'pie',
        roseType: 'radius',
        radius: [obj.innerRadius + '%', obj.outerRadius + '%'],
        center: ['50%', '50%'],
        label: label,
        labelLine: {
          length: 1,
          length2: 20,
          smooth: true
        },
        itemStyle: {
          color: function (val) {
            let color = conflictColor(item, val.data[item], val.dataIndex, result.cfarr, json)
            if (color === null) {
              color = colors[val.dataIndex % colors.length]
            }
            return color
          }
        }
      })
    })

    let option = {
      color: colors,
      dataset: {
        source: result.data
      },
      legend: {
        show: obj.showLegend,
        left: obj.xlegend,
        top: 'top',
        type: 'scroll',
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
      tooltip: {
        show: obj.showTooltip,
        trigger: 'item',
        formatter: function (params) {
          let tooltip = htmlEncode(params.name)
          scaleFields.forEach((e, i) => {
            tooltip += '</br>' + params.marker + e + ' : ' + (numberGolbalFormat(obj.formatterNum, params.value[e]))
          })
          return tooltip
        }
      },
      series: rosearr
    }

    result.config = { option: option }
    result.json = json

    return result
  }
}
