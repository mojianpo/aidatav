import { dataConverter, conflictColor } from '@/utils/commonDataConverter'
import { numberGolbalFormat, htmlEncode, deepMerge , toJsonParse, isStringArray } from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'
import * as echarts from 'echarts'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'pie'
      }
    }

    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    // result.srcdata = srcdata
    result.type = json.type
    let scaleColor = result.scaleColor

    if (!json.ds.d || !json.ds.m || json.ds.d.length < 1 || json.ds.m.length < 1) {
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

    var piearr = []
    // let min = 10000000000
    // let max = 0
    // 获取attrs参数
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)
    result.obj = obj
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
    let customScaleColor = []
    if (obj.piecolors && isStringArray(obj.piecolors)) {
      customScaleColor = toJsonParse(obj.piecolors)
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
    scaleFields.forEach((item, index) => {
      piearr.push({
        type: 'pie',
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
            if (color === null && param.colors.length > 0) {
              color = scaleColor[val.dataIndex % scaleColor.length]
            }else{
              color = gradientColor[val.dataIndex % gradientColor.length]
            }
            return color
          }
        }
      })
    })
    let option = {
      color: gradientColor,
      dataset: {
        source: result.data
      },
      legend: {
        type: 'scroll',
        show: obj.showLegend,
        left: obj.xlegend,
        // top: 'top',
        itemWidth: 10,
        itemHeight: 8,
        orient: 'vertical',
          // type: 'plain',
          pageIconColor: '#aaa',
          pageIconInactiveColor: '#2f4554',
          right: '50',
          top: '28%',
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
      series: piearr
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
