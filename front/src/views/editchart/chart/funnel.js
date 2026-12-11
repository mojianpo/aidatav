import { dataConverter,conflictColor } from '@/utils/commonDataConverter'
import { numberGolbalFormat, htmlEncode, isStringArray, toJsonParse } from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'
import * as echarts from 'echarts'
export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'funnel'
      }
    }
    if (json.ds.d.length > 1 || json.ds.m.length === 0) {
      return {
        type: json.type
      }
    }
    // 获取attrs参数
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type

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
    let sfs = []

    let colorf = null
    let colorfindex = -1
    if (param.colors.length > 0) {
      colorf = param.colors[0]
    }
    for (let i = 0; i < json.ds.m.length; i++) {
      let subm = json.ds.m[i]
      let scaleField = subm.aliasName || ''
      if (scaleField === '') {
        scaleField = subm.fieldName
      } 
      scaleFields.push(scaleField)
      sfs.push(scaleField)
      if (colorf && subm.fieldName === colorf.fieldName && (subm.polyModel === colorf.polyModel || subm.polyModel === colorf.numbersetting.polyModel)) {
        colorfindex = i
      }
    }
    let data = []

    result.data.forEach((item, i) => {
      if (json.ds.d.length === 1) {
        dimValues.push(item[dimField])
        if (item[scaleFields[0]] === null) {
          return
        }
        if (!colorf) {
          data.push({ name: item[dimField], value: item[scaleFields[0]], label: dimField, scaleFields: scaleFields })
        } else {
          let cfn = colorf.fieldName
          if (colorfindex >= 0) {
            cfn = scaleFields[colorfindex].aliasName || scaleFields[colorfindex].fieldName
          }

          data.push({ name: item[dimField], value: item[scaleFields[0]], colorname: colorf.fieldName, colorvalue: item[cfn], label: dimField, scaleFields: scaleFields })
        }
      } else {
        if (item === null) {
          return
        }
        if (!colorf) {
          data.push({ name: scaleFields[i], value: item, label: '', scaleFields: scaleFields })
        } else {
          if (i === result.data.length - 1 && colorfindex === -1) {
            return
          }
          let pos = result.data.length - 1
          if (colorfindex >= 0) {
            pos = colorfindex
          }
          data.push({ name: scaleFields[i], value: item, colorname: colorf.fieldName, colorvalue: result.data[ pos ], label: '', scaleFields: scaleFields })
        }
      }
    })
    if (json.ds.d.length === 0 && data.length > 0) {
      // 对数据进行排序
      data.sort(function (a, b) {
        return b.value - a.value
      })
    }
    if (json.ds.d.length === 1) {
      scaleFields = dimValues
    }
    let scaleColor = result.scaleColor
    let customScaleColor = []
    if (obj.funnelColors && isStringArray(obj.funnelColors)) {
      customScaleColor = toJsonParse(obj.funnelColors)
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

    let option = {
      color: gradientColor,
      tooltip: {
        show: obj.showTooltip,
        trigger: 'item',
        formatter: function (params) {
          let tem = ''
          if (json.ds.d.length >= 1) {
            if (json.ds.m.length > 0) {
              tem = json.ds.m[0].aliasName || json.ds.m[0].fieldName
            }
          } else {
            tem = params.data.name
          }
          let tooltip = ''
          if (json.ds.d.length === 1) {
            tooltip = htmlEncode(params.name) + '</br>' + params.marker + tem + ' : ' + (numberGolbalFormat(obj.formatterNum, params.data.value))
          } else {
            tooltip = params.marker + tem + ' : ' + (numberGolbalFormat(obj.formatterNum, params.data.value))
          }
          let colorstr = ''
          if (params.data.colorname && params.data.colorvalue) {
            colorstr = '</br>' + params.marker + params.data.colorname + ' : ' + (numberGolbalFormat(obj.formatterNum, params.data.colorvalue))
            tooltip += colorstr
          }
          return tooltip
        }
      },
      legend: {
        type: 'scroll',
        show: obj.showLegend,
        orient: 'horizontal',
        // right: 0,
        data: scaleFields,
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
          color: '#666'
        }
      },
      series: [
        {
          type: 'funnel',
          minSize: '0.2%',
          label: {
            show: obj.showTag,
            // position: 'inside',
            fontSize: obj.fontsize
          },
          itemStyle: {
            color: function (val) {
              let name = sfs[sfs.length - 1]
              if (json.ds.d.length === 0) {
                name = val.data.name
              }
              let color = conflictColor(name, val.data.value, val.dataIndex, result.cfarr, json)
              if (color === null) {
                color = gradientColor[val.dataIndex % gradientColor.length]
              }
              if (!color) {
                color = val.color
              }
              return color
            }
          },
          data: data
        }
      ]
    }

    result.config = { option: option }
    result.json = json

    return result
  }
}
