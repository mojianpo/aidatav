import { dataConverter, conflictColorArr } from '@/utils/commonDataConverter'
import { numberGolbalFormat, deepMerge, toJsonParse, isStringArray } from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'
import i18n from '@/lang'
import * as api from '@/api/api'
import * as echarts from 'echarts'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'duibitiao'
      }
    }

    // 获取attrs参数
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    if (json.ds.d.length > 1 || (json.ds.d.length === 1 && (json.ds.m.length === 0 || json.ds.m.length === 1))) {
      return {
        type: json.type
      }
    }
    if (json.ds.d.length < 1) {
      return result
    }

    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)

    let colorField = ''
    if (param.colors && param.colors.length > 0) {
      colorField = param.colors[0].aliasName || ''
      if (colorField === '') {
        colorField = param.colors[0].fieldName
      }
    }

    // 获取维度
    let dimField = ''

    let subd = json.ds.d[0]
    dimField = subd.aliasName || ''
    if (dimField === '') {
      dimField = subd.fieldName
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
    let customScaleColor = []
    if (obj.barcolors && isStringArray(obj.barcolors)) {
      customScaleColor = toJsonParse(obj.barcolors)
    } else {
      customScaleColor = scaleColor
    }
    let gradientColor = []
    for (var i = 0; i < customScaleColor.length; i += 2) {
      let coord = []
      if (i === 0) {
        coord = [0, 0, 1, 0]
      } else {
        coord = [1, 0, 0, 0]
      }
      if (i + 1 < customScaleColor.length) {
        gradientColor.push(new echarts.graphic.LinearGradient(coord[0], coord[1], coord[2], coord[3], [
          { offset: 0, color: customScaleColor[i] },    // 渐变开始颜色
          { offset: 1, color: customScaleColor[i+1] }     // 渐变结束颜色
        ]))
      } else {
        gradientColor.push(customScaleColor[i])
      }
    }
    let tem = result.data
    let dataerror0 = false
    let dataerror1 = false
    if (tem.length > 0 && Object.keys(tem[0]).length > 1 && scaleFields.length > 0) {
      tem.forEach(e => {
        if (e[scaleFields[0]] && e[scaleFields[0]] < 0) {
          dataerror0 = true
          e[scaleFields[0]] = null
        } else {
          if (e[scaleFields[0]] === undefined || e[scaleFields[0]] === null) {
            e[scaleFields[0]] = null
          } else {
            e[scaleFields[0]] = Math.abs(e[scaleFields[0]])
          }
        }

        if (scaleFields.length > 1 && e[scaleFields[1]] && e[scaleFields[1]] < 0) {
          dataerror1 = true
          e[scaleFields[1]] = null
        }
      })
    }
    let warnmsg = ''
    if (dataerror0 || dataerror1) {
      let p = ''
      if (dataerror0) {
        p = scaleFields[0]
      }
      if (dataerror1) {
        if (p.length > 0) {
          p = p + ','
        }
        p = p + scaleFields[1]
      }
      warnmsg = api.format(i18n.t('charts.data.hasfushu'), [p])
    }

    let dimList = []
    let scaleList0 = []
    let scaleList1 = []
    tem.forEach(item => {
      dimList.push(item[dimField])
    })
    scaleFields.forEach((scaleItem, index) => {
      tem.forEach((item) => {
        if (index === 0) {
          scaleList0.push(item[scaleItem])
        } else {
          scaleList1.push(item[scaleItem])
        }
      })
    })

    var yAxisarr = [
        {
          type: 'category',
          inverse: true,
          position: 'right',
          axisLine: {
            show: true,
            lineStyle: {
              color: '#e0e6f1',
            },
          },
          axisTick: {
            show: false,
          },
          axisLabel: {
            show: false,
          },
          splitLine: {
            show: true,
          },
          axisPointer: {
            type: 'shadow',
          },
        },
        {
          show: true,
          gridIndex: 1,
          type: 'category',
          inverse: true,
          position: 'left',
          axisLine: {
            show: false,
          },
          axisTick: {
            show: false,
          },
          axisLabel: {
            show: true,
            // color: 'rgba(191,217,255,1)',
            align: 'center',
          },
          data: dimList,
          axisPointer: {
            type: 'none',
          },
        },
        {
          gridIndex: 2,
          type: 'category',
          inverse: true,
          position: 'left',
          axisLine: {
            show: true,
            lineStyle: {
              color: '#e0e6f1',
            },
          },
          splitLine: {
            show: true,
          },
          axisTick: {
            show: false,
          },
          axisLabel: {
            show: false,
          },
          axisPointer: {
            type: 'shadow',
          },
        },
    ]
    var xAxisarr = [
      {
        type: 'value',
        inverse: true,
        axisTick: {
          show: false,
        },
        position: 'bottom',
        splitLine: {
          show: true,
        },
        axisLine: {
          show: true,
          lineStyle: {
            color: '#e0e6f1',
          },
        },
      },
      {
        gridIndex: 1,
        show: false,
      },
      {
        gridIndex: 2,
        show: true,
        axisTick: {
          show: false,
        },
        position: 'bottom',
        splitLine: {
          show: true,
        },
        axisLine: {
          show: true,
          lineStyle: {
            color: '#e0e6f1',
          },
        },
      },
    ]
    var gridarr = [
      {
        show: false,
        left: '3%',
        top: obj.gridTop,
        bottom: obj.gridBottom,
        containLabel: true,
        width: '40%'
      },
      {
        show: false,
        left: '50%',
        top: obj.gridTop,
        bottom: obj.gridBottom,
        width: '20%'
      },
      {
        show: false,
        right: '3%',
        top: obj.gridTop,
        bottom: obj.gridBottom,
        containLabel: true,
        width: '40%'
      }
    ]
    var label = null
    label = {
      show: obj.showLabel,
      distance: 5,
      formatter: function (item) {
        return numberGolbalFormat(obj.formatterNum, Math.abs(item.data)) + ''
      }
    }
    var bararr = [
      {
        name: scaleFields[0],
        data: scaleList0,
        barWidth: obj.barWidth * 100 + '%',
        label: {...label, position: 'left'},
        stack: '1',
        type: 'bar',
        _t: new Date().getTime(),
        itemStyle: {
          color: function (val) {
            let tem = []
            scaleFields.forEach(e => {
              if (val.data[e] === null || val.data[e] === undefined) {
                tem.push(val.data[e])
              } else {
                tem.push(Math.abs(val.data[e]))
              }
            })
            let cf = null
            if (json.extra) {
              cf = json.extra.cf
            }
            let color = conflictColorArr(scaleFields, tem, 0, cf)
            if (color === null && param.colors.length > 0) {
              color = scaleColor[val.dataIndex % scaleColor.length]
            }
            if (!color) {
              color = val.color
            }
            return color
          }
        }
      },
      {
        name: scaleFields[1],
        xAxisIndex: 2,
        yAxisIndex: 2,
        data: scaleList1,
        barWidth: obj.barWidth * 100 + '%',
        label: {...label, position: 'right'},
        stack: '2',
        type: 'bar',
        itemStyle: {
          color: function (val) {
            let tem = []
            scaleFields.forEach(e => {
              if (val.data[e] === null || val.data[e] === undefined) {
                tem.push(val.data[e])
              } else {
                tem.push(Math.abs(val.data[e]))
              }
            })
            let cf = null
            if (json.extra) {
              cf = json.extra.cf
            }
            let color = conflictColorArr(scaleFields, tem, 1, cf)
            if (color === null && param.colors.length > 0) {
              color = scaleColor[val.dataIndex % scaleColor.length]
            }
            if (!color) {
              color = val.color
            }
            return color
          }
        }
      }
    ]

    let option = {
      warnmsg: warnmsg,
      color: gradientColor,
      dataset: {
        source: tem
      },
      tooltip: {
        show: obj.showTooltip,
        trigger: 'axis',
        formatter: function (params) {
          let tooltip = yAxisarr[1].data[params[0].name]
            tooltip += `</br>${params[0].marker}${scaleFields[params[0].seriesIndex]} &nbsp;&nbsp;<strong> ${
              (numberGolbalFormat(obj.formatterNum, Math.abs(params[0].value)))
            } </strong>`
          return tooltip
        },
      },
      dataZoom: {
        type: 'slider',
        show: obj.showDataZoom,
        bottom: '0%'
      },
      grid: gridarr,
      xAxis: xAxisarr,
      yAxis: yAxisarr,
      legend: {
        show: obj.showLegend,
        left: obj.xlegend,
        top: 'top',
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
        },
        data: scaleFields
      },
      series: bararr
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
