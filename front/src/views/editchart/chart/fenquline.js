import { dataConverter } from '@/utils/commonDataConverter'
import { numberGolbalFormat, htmlEncode, getMarkData, deepMerge } from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'
import * as echarts from 'echarts'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'fenquline'
      }
    }
    // 获取attrs参数
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    if (json.ds.d.length > 1 || (json.ds.d.length === 1 && (json.ds.m.length === 0 || json.ds.m.length === 1))) {
      return {
        type: json.type
      }
    }

    let dataset = result.data
    if (json.ds.d.length < 1) {
      return result
    }

    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)
    let markline = getMarkData(obj, result.data)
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
    var yAxisarr = []
    var xAxisarr = []
    var gridarr = []
    var linearr = []
    var dataZoomIndexs = []
    var height = 0
    if (obj.showDataZoom) {
      height = 85 / scaleFields.length
    } else {
      height = 92 / scaleFields.length
    }
    var label = null
    if (obj.labeldirection === 'heng') {
      label = {
        show: obj.showLabel,
        position: 'top',
        distance: 5,
        formatter: function (item) {
          if (json.algorithmValues != null && json.algorithmValues.timeForcast && json.algorithmValues.timeForcast.enabled) {
            return numberGolbalFormat(obj.formatterNum, item.value) + ''
          } else {
            return numberGolbalFormat(obj.formatterNum, item.value[item.seriesName]) + ''
          }
        }
      }
    } else {
      label = {
        show: obj.showLabel,
        position: 'top',
        distance: -10,
        lineHeight: 12,
        formatter: function (item) {
          let value = null
          if (json.algorithmValues != null && json.algorithmValues.timeForcast && json.algorithmValues.timeForcast.enabled) {
            value = numberGolbalFormat(obj.formatterNum, item.value) + ''
          } else {
            value = numberGolbalFormat(obj.formatterNum, item.value[item.seriesName]) + ''
          }

          var ele = ''
          for (let index = 0; index < value.length; index++) {
            ele += value[index] + '\n'
          }
          return ele
        }
      }
    }
    scaleFields.forEach((item, index) => {
      let ml = {
      }
      if (obj.markmeasure) {
        let markfname = obj.markmeasure.aliasName || obj.markmeasure.fieldName
        if (item === markfname) {
          ml = markline
        }
      }
      dataZoomIndexs.push(index)
      yAxisarr.push({
        type: 'value',
        gridIndex: index,
        name: item,
        nameLocation: 'center',
        nameTextStyle: {
          padding: obj.gridLeft - 30
        },
        axisPointer: {
          type: 'line',
          show: false
        },
        position: 'left',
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
      if (index !== 0) {
        xAxisarr.push({
          show: false,
          type: 'category',
          gridIndex: index,
          axisTick: {
            show: false
          },
          axisPointer: {
            type: 'shadow'
          },
          axisLine: {
            show: true,
            lineStyle: {
              color: '#e0e6f1',
            },
          },
        })
      } else {
        xAxisarr.push({
          type: 'category',
          gridIndex: index,
          axisTick: {
            show: false
          },
          axisPointer: {
            type: 'shadow'
          },
          axisLine: {
            show: true,
            lineStyle: {
              color: '#e0e6f1',
            },
          },
        })
      }

      if (obj.showDataZoom) {
        gridarr.push({ height: height - 5 + '%', bottom: 14 + (height + 2) * index + '%', right: obj.gridRight + 'px', left: obj.gridLeft + 'px' })
      } else {
        gridarr.push({ height: height - 5 + '%', bottom: 8 + (height + 2) * index + '%', right: obj.gridRight + 'px', left: obj.gridLeft + 'px' })
      }

      let xdata = []
      if (json.algorithmValues != null && json.algorithmValues != null && json.algorithmValues.timeForcast != null && json.algorithmValues.timeForcast.enabled) {
        const timeForcast = json.algorithmValues.timeForcast
        const predictDuration = timeForcast.predictDuration
        let data1 = []
        let data2 = []
        for (let curIndex = 0; curIndex < result.data.length; curIndex++) {
          xdata.push(result.data[curIndex][dimField])
          if (curIndex < (result.data.length - predictDuration)) {
            data1.push(result.data[curIndex][item])
            data2.push('-')
          } else {
            if (curIndex === (result.data.length - predictDuration)) {
              data1.push(result.data[curIndex][item])
            } else {
              data1.push('-')
            }
            data2.push(result.data[curIndex][item])
          }
        }
        xAxisarr[index].data = xdata
        if (timeForcast.remarklabel) {
          if (ml && ml.data) {
            const tmp = {
              xAxis: '',
              label: {
                show: true,
                formatter: () => {
                  return timeForcast.remark
                }
              },
              symbol: 'none',
              lineStyle: {
                color: 'gray'
              }
            }
            if (result.data.length < timeForcast.predictDuration) {
              tmp.xAxis = result.data[result.data.length - 1][dimField]
            } else {
              tmp.xAxis = result.data[result.data.length - timeForcast.predictDuration][dimField]
            }
            ml.data.push(tmp)
          } else {
            ml = {
              label: {
                formatter: () => {
                  return timeForcast.remark
                }
              },
              symbol: 'none',
              lineStyle: {
                color: 'gray'
              },
              data: [
                {
                  xAxis: ''
                }
              ]
            }
            if (result.data.length < timeForcast.predictDuration) {
              ml.data[0].xAxis = result.data[result.data.length - 1][dimField]
            } else {
              ml.data[0].xAxis = result.data[result.data.length - timeForcast.predictDuration][dimField]
            }
          }
        }

        linearr.push({
          name: scaleFields[index],
          type: 'line',
          data: data1,
          xAxisIndex: index,
          yAxisIndex: index,
          markLine: ml,
          label: label,
          smooth: obj.curve,
          symbol: 'circle',
          showSymbol: obj.curveBreak,
        })

        linearr.push({
          name: scaleFields[index],
          type: 'line',
          data: data2,
          xAxisIndex: index,
          yAxisIndex: index,
          lineStyle: {
            normal: {
              width: obj.strokeWidth,
              type: 'dotted'
            }
          },
          label: label,
          smooth: obj.curve,
          symbol: 'circle',
          showSymbol: obj.curveBreak,
        })
        dataset = []
        xdata.forEach((e, i) => {
          let datapair = {}
          datapair[dimField] = e
          datapair[item] = data1[i] === '-' ? data2[i] : data1[i]
          dataset.push(datapair)
        })
      } else {
        linearr.push({
          type: 'line',
          xAxisIndex: index,
          yAxisIndex: index,
          markLine: ml,
          label: label,
          smooth: obj.curve,
          symbol: 'circle',
          showSymbol: obj.curveBreak,
        })
      }
    })

    let option = {
      color: scaleColor,
      dataset: {
        source: dataset
      },
      tooltip: {
        show: obj.showTooltip,
        trigger: 'axis',
        axisPointer: {
          type: 'line'
        },
        formatter: function (params) {
          let tooltip = ''
          if (json.algorithmValues != null && json.algorithmValues.timeForcast && json.algorithmValues.timeForcast.enabled) {
            tooltip = htmlEncode(params[0].name)
            let valueMap = {}
            params.forEach((item, index) => {
              if (item.value === '-') {
                return
              }
              if (valueMap[item.seriesName] === item.value) {
                return
              }
              tooltip += '</br>' + item.marker + item.seriesName + ' : ' + (numberGolbalFormat(obj.formatterNum, item.value))
              valueMap[item.seriesName] = item.value
            })
          } else {
            tooltip = htmlEncode(params[0].name)
            params.forEach(item => {
              tooltip += '</br>' + item.marker + item.seriesName + ' : ' + (numberGolbalFormat(obj.formatterNum, item.value[item.seriesName]))
            })
          }
          return tooltip
        }
      },
      dataZoom: {
        type: 'slider',
        show: obj.showDataZoom,
        xAxisIndex: dataZoomIndexs,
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
        }
      },
      series: linearr
    }
    if (obj.tooltipMethod === 'section') {
      option.axisPointer = {
        show: true,
        type: 'line',
        link: [
          {
            xAxisIndex: 'all'
          }
        ]
      }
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
