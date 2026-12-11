import { dataConverter } from '@/utils/commonDataConverter'
// conflictColorArr
import {
  // numberGolbalFormat,
  // htmlEncode,
  // getMarkData,
  _parseTime,
  deepMerge
} from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'
import * as echarts from 'echarts'
const colorThreshold = () =>
  echarts.graphic.LinearGradient(0, 0, 0, 1, [
    { offset: 0, color: '#2074f3' },
    { offset: 1, color: 'rgba(32, 116, 243, 0.3)' }
  ])
// 虚线path
const DASHED_PATH =
  'path://M0 0h60v20H0zM90 0h60v20H90zM180 0h60v20H180zM270 0h60v20H270z'
// 异常点path
const CIRCLE_POINT_PATH =
  'path://M512 960.5c-60.5 0-119.3-11.9-174.6-35.3-53.4-22.6-101.4-54.9-142.5-96.1-41.2-41.1-73.5-89.1-96.1-142.5C75.4 631.3 63.5 572.5 63.5 512s11.9-119.3 35.3-174.6c22.6-53.4 54.9-101.4 96.1-142.6s89.1-73.5 142.6-96.1c55.2-23.3 114-35.2 174.5-35.2s119.3 11.9 174.6 35.3c53.4 22.6 101.4 54.9 142.6 96.1 41.2 41.2 73.5 89.1 96.1 142.6 23.4 55.3 35.3 114.1 35.3 174.6s-11.9 119.3-35.3 174.6c-22.7 53.3-55 101.3-96.2 142.4-41.2 41.2-89.1 73.5-142.6 96.1-55.2 23.4-114 35.3-174.5 35.3z m0-832c-211.5 0-383.5 172-383.5 383.5s172 383.5 383.5 383.5 383.5-172 383.5-383.5-172-383.5-383.5-383.5z M512 512m-192 0a192 192 0 1 0 384 0 192 192 0 1 0-384 0Z'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'AIMetricInspect'
      }
    }
    let result = dataConverter.apply(json, [
      srcdata,
      json.ds.d,
      json.ds.m,
      json.ds.c,
      param.colors
    ])
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    // if (json.ds.d.length < 1 || json.ds.m.length < 2) {
    //   return result
    // }
    // let scaleColor = result.scaleColor
    // 获取attrs参数
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)
    result.obj = obj
    // let markline = getMarkData(obj, result.data)
    // let lineColor = obj.lineColor
    // 获取维度
    // let subd = json.ds.d[0]
    // let dimField = subd.aliasName || ''
    // if (dimField === '') {
    //   dimField = subd.fieldName
    // }

    // let xAxisData = []
    // let data0 = []
    // let data1 = []

    // let scaleFields1 = []
    // for (let i = 0; i < json.ds.m.length; i++) {
    //   let subm = json.ds.m[i]
    //   let scaleField = subm.aliasName || ''
    //   if (scaleField === '') {
    //     scaleField = subm.fieldName
    //   }
    //   scaleFields1.push(scaleField)
    // }
    // let submb = json.ds.m[0]
    // let scaleFieldName0 = submb.aliasName || ''
    // if (scaleFieldName0 === '') {
    //   scaleFieldName0 = submb.fieldName
    // }

    // let subml = json.ds.m[1]
    // let scaleFieldName1 = subml.aliasName || ''
    // if (scaleFieldName1 === '') {
    //   scaleFieldName1 = subml.fieldName
    // }
    // result.data.forEach(item => {
    //   xAxisData.push(item[dimField])
    //   data0.push(item[scaleFieldName0])
    //   data1.push(item[scaleFieldName1])
    // })
    // let markname = ''
    // if (obj.markmeasure) {
    //   markname = obj.markmeasure.aliasName || obj.markmeasure.fieldName
    // }
    // let color = []
    // if (obj.showStyle.split('-')[0] === 'bar') {
    //   color = [scaleColor[0], obj.lineColor]
    // } else {
    //   color = [obj.lineColor, scaleColor[0]]
    // }

    // let option1 = {
    //   color: color,
    //   dataset: {
    //     source: result.data
    //   },
    //   tooltip: {
    //     show: obj.showTooltip,
    //     trigger: 'axis',
    //     formatter: function(params) {
    //       let tooltip = htmlEncode(params[0].name)

    //       params.forEach((pe, peinx) => {
    //         tooltip +=
    //           '</br>' +
    //           pe.marker +
    //           pe.seriesName +
    //           ' : ' +
    //           numberGolbalFormat(obj.formatterNum, pe.data)
    //       })
    //       return tooltip
    //     }
    //   },
    //   legend: {
    //     data: [scaleFieldName0, scaleFieldName1],
    //     show: obj.showLegend && (!param.colors || param.colors.length === 0),
    //     x: obj.xlegend,
    //     y: obj.ylegend,
    //     formatter: name => {
    //       name = name + ''
    //       if (name.length > 10) {
    //         name = name.slice(0, 10) + '...'
    //       }
    //       return name
    //     }
    //   },
    //   dataZoom: {
    //     type: 'slider',
    //     show: obj.showDataZoom,
    //     xAxisIndex: [0]
    //   },
    //   xAxis: [
    //     {
    //       type: 'category',
    //       data: xAxisData,
    //       axisLine: {
    //         show: true,
    //         lineStyle: {
    //           color: ''
    //         }
    //       },
    //       axisLabel: {
    //         rotate: -obj.roatateX
    //       },
    //       axisPointer: {
    //         type: 'shadow'
    //       }
    //     }
    //   ],
    //   yAxis: [
    //     {
    //       type: 'value',
    //       name: scaleFieldName0,
    //       axisLine: {
    //         show: false
    //       },
    //       axisLabel: {
    //         show: true
    //       },
    //       splitLine: {
    //         show: true,
    //         lineStyle: {
    //           color: '#ccc'
    //         }
    //       },
    //       axisTick: {
    //         show: false
    //       }
    //     },
    //     {
    //       type: 'value',
    //       name: scaleFieldName1,
    //       splitLine: {
    //         show: false
    //       },
    //       axisLine: {
    //         show: false
    //       },
    //       axisTick: {
    //         show: false
    //       }
    //     }
    //   ],
    //   series: [
    //     {
    //       name: scaleFieldName0,
    //       type: obj.showStyle.split('-')[0],
    //       yAxisIndex: 0,
    //       itemStyle: {
    //         color: function(val) {
    //           let c = null
    //           if (obj.showStyle.split('-')[0] === 'bar') {
    //             let tem = []
    //             scaleFields1.forEach(e => {
    //               if (val.data === undefined || val.data === null) {
    //                 tem.push(null)
    //               } else {
    //                 tem.push(Math.abs(val.data))
    //               }
    //             })
    //             let cf = null
    //             if (json.extra) {
    //               cf = json.extra.cf
    //             }
    //             let color = conflictColorArr(scaleFields1, tem, 0, cf)
    //             if (color === null && param.colors.length > 0) {
    //               color = scaleColor[val.dataIndex % scaleColor.length]
    //             }
    //             c = color
    //           } else {
    //             c = lineColor
    //           }
    //           if (!c) {
    //             c = val.color
    //           }
    //           return c
    //         }
    //       },
    //       markLine: scaleFieldName0 === markname ? markline : {},
    //       lineStyle: {
    //         color: lineColor
    //       },
    //       label: {
    //         show: obj.showLabel,
    //         position: 'top',
    //         distance: 5,
    //         align: 'right',
    //         color: obj.labelcolor,
    //         formatter: function(item) {
    //           return numberGolbalFormat(obj.formatterNum, item.value)
    //         }
    //       },
    //       data: data0
    //     },
    //     {
    //       name: scaleFieldName1,
    //       type: obj.showStyle.split('-')[1],
    //       itemStyle: {
    //         color: function(val) {
    //           if (obj.showStyle.split('-')[1] === 'bar') {
    //             let tem = []
    //             scaleFields1.forEach(e => {
    //               if (val.data === undefined || val.data === null) {
    //                 tem.push(null)
    //               } else {
    //                 tem.push(Math.abs(val.data))
    //               }
    //             })
    //             let cf = null
    //             if (json.extra) {
    //               cf = json.extra.cf
    //             }
    //             let color = conflictColorArr(scaleFields1, tem, 1, cf)
    //             if (color === null && param.colors.length > 0) {
    //               color = scaleColor[val.dataIndex % scaleColor.length]
    //             }
    //             if (!color) {
    //               color = val.color
    //             }
    //             return color
    //           } else {
    //             return lineColor
    //           }
    //         }
    //       },
    //       lineStyle: {
    //         color: lineColor
    //       },
    //       markLine: scaleFieldName1 === markname ? markline : {},
    //       yAxisIndex: 1,
    //       label: {
    //         show: obj.showLabel,
    //         color: obj.labelcolor,
    //         position: 'top',
    //         distance: 5,
    //         align: 'left',
    //         formatter: function(item) {
    //           return numberGolbalFormat(obj.formatterNum, item.value)
    //         }
    //       },
    //       data: data1
    //     }
    //   ]
    // }
    const defaultOptionConfig = () => ({
      dataZoom: {
        show: true
      },
      tooltip: {},
      grid: {
        top: '65px',
        left: 0,
        right: 0,
        bottom: '40px',
        fontSize: 12,
        containLabel: true
      },
      color: [
        colorThreshold(),
        '#16f4ff',
        '#0ba3ff',
        'rgba(251, 31, 82, 0.2)',
        '#ff455c',
        '#ffff00',
        '#33ff00'
      ],
      legend: {
        top: 10,
        itemGap: 40,
        textStyle: {
          color: '#fff'
        },
        data: [
          { name: '动态阈值', icon: 'path://M0 0h270v80H0z' },
          { name: '实际值', icon: 'path://M0 0h270v40H0z' },
          { name: '静态阈值', icon: DASHED_PATH },
          { name: '异常合并', icon: 'path://M0 0h270v80H0z' },
          { name: '异常点', icon: CIRCLE_POINT_PATH },
          { name: '漏报点', icon: CIRCLE_POINT_PATH },
          { name: '误报点', icon: CIRCLE_POINT_PATH }
        ]
      },
      xAxis: {
        name: '',
        data: []
      },
      yAxis: {
        type: 'value'
      },
      series: [
        {
          name: '动态阈值',
          data: [],
          lineStyle: {
            color: 'transparent'
          },
          symbol: 'none',
          type: 'line',
          symbolSize: 0,
          markArea: {
            silent: false,
            data: [
              [
                {
                  name: '',
                  xAxis: '2020-01-21 10:45:00',
                  yAxis: 0
                },
                {
                  name: '',
                  xAxis: '2020-01-21 11:05:00',
                  yAxis: 20
                }
              ]
            ],
            itemStyle: {
              borderWidth: 0.5,
              color: {
                type: 'linear',
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                colorStops: [
                  {
                    offset: 0,
                    color: 'rgba(24,127,194,0.5)'
                  },
                  {
                    offset: 1,
                    color: 'rgba(75,110,239,0.2)'
                  }
                ]
              }
            }
          }
        },
        {
          name: '实际值',
          data: [],
          type: 'line',
          symbolSize: 1,
          smooth: true,
          connectNulls: true,
          emphasis: {
            itemStyle: {
              borderWidth: 2,
              borderColor: '#16f4ff'
            }
          }
        },
        {
          name: '静态阈值',
          data: [],
          lineStyle: {
            color: 'transparent'
          },
          symbol: 'none',
          type: 'line',
          markLine: {
            symbol: 'none',
            label: {
              show: false
            },
            data: [
              // { name: '静态阈值', yAxis: 10 }
            ]
          }
        },
        {
          name: '异常合并',
          data: [],
          lineStyle: {
            color: 'transparent'
          },
          symbol: 'none',
          type: 'line',
          markArea: {
            itemStyle: {
              color: 'rgba(251, 31, 82, 0.2)'
            },
            label: {
              color: '#fff'
            },
            data: []
          }
        },
        {
          name: '异常点',
          type: 'scatter',
          data: [],
          symbol: CIRCLE_POINT_PATH,
          symbolSize: 14
        },
        {
          name: '漏报点',
          type: 'scatter',
          data: [],
          symbol: CIRCLE_POINT_PATH,
          symbolSize: 14
        },
        {
          name: '误报点',
          type: 'scatter',
          data: [],
          symbol: CIRCLE_POINT_PATH,
          symbolSize: 14
        }
      ]
    })

    const {
      detections,
      metrics,
      faultInfoList,
      downStaticValue,
      upStaticValue,
      times,
      markAll,
      unit,
      detectionAnomalies
    } = result.srcdata[0].data
    const dynamicVal = upDynamicValue => {
      return unit === '%'
        ? Math.max(upDynamicValue, 0) && Math.min(upDynamicValue, 100)
        : Math.max(upDynamicValue, 0)
    }
    function createTooltipMarker (color) {
      return `<span style="display:inline-block;vertical-align:middle;margin-right:8px;border-radius:6px;width:6px;height:6px;background-color:${color}"></span>`
    }
    const toFixed2 = num => {
      if (!num || !parseFloat(num)) return 0
      return Math.round(num * 100) / 100
    }
    const mergeData = (time, xData, isStart) => {
      if (xData.indexOf(time) > -1) return time
      let val = ''
      xData.forEach((v, index) => {
        if (
          +new Date(v) < +new Date(time) &&
          +new Date(xData[index + 1]) > +new Date(time)
        ) {
          val = isStart ? v : xData[index + 1]
        }
      })
      return val
    }

    let option = deepMerge(defaultOptionConfig())
    option.yAxis.minInterval = unit === '个' ? 1 : ''
    const markData = []
    const markArea = []
    const xData = times
    const xList = metrics.map(v => v.acceptTime)
    const yList = metrics.map(v => v.avgValue)
    const realData = times.map(v => [
      v,
      xList.indexOf(v) > -1 ? yList[xList.indexOf(v)] : null
    ])
    const leakList = markAll.leakVo.map(v => [
      v.markTime,
      yList[xList.indexOf(v.markTime)]
    ])
    const mistakeList = markAll.mistakeVo.map(v => [
      v.markTime,
      yList[xList.indexOf(v.markTime)]
    ])
    const yData = []
    xData.forEach(v => {
      yData.push(xList.indexOf(v) > -1 ? yList[xList.indexOf(v)] : undefined)
    })
    detections &&
      detections.forEach((item, index, arr) => {
        markData.push(
          Math.max(
            dynamicVal(item.downDynamicValue),
            dynamicVal(item.upDynamicValue, 100),
            0
          )
        )
        const next = {
          recordTime:
            +new Date(item.recordTime) + 60 * 1000 <=
              +new Date(xData[xData.length - 1])
              ? _parseTime(+new Date(item.recordTime) + 60 * 1000)
              : xData[xData.length - 1]
        }
        if (
          xData.indexOf(item.recordTime) > -1 &&
          xData.indexOf(next.recordTime) > -1
        ) {
          markArea.push([
            {
              name: '',
              xAxis: item.recordTime,
              yAxis: dynamicVal(item.upDynamicValue)
            },
            {
              xAxis: next.recordTime,
              yAxis: dynamicVal(item.downDynamicValue)
            }
          ])
        }
      })
    const tooltip = tools => {
      // 实际值
      const opt = tools.find(i => i.seriesName === '实际值')
      const value = opt
        ? opt.seriesName === '实际值' && !Array.isArray(opt.value)
          ? opt.value
          : opt.value[1]
        : ''
      // 异常点
      const abnormal = tools.find(i => i.seriesName === '异常点')
      const abnormalVal = abnormal
        ? abnormal.seriesName === '异常点' && !Array.isArray(abnormal.value)
          ? abnormal.value
          : abnormal.value[1]
        : ''
      // 漏报点
      const leak = tools.find(i => i.seriesName === '漏报点')
      const leakVal = leak
        ? leak.seriesName === '漏报点' && !Array.isArray(leak.value)
          ? leak.value
          : leak.value[1]
        : ''
      // 误报点
      const mistake = tools.find(i => i.seriesName === '误报点')
      const mistakeVal = mistake
        ? mistake.seriesName === '误报点' && !Array.isArray(mistake.value)
          ? mistake.value
          : mistake.value[1]
        : ''
      let dynamicLine = ''
      const realPoint = createTooltipMarker('#16f4ff')
      const abnormalPoint = createTooltipMarker('#FF455C')
      const leakPoint = createTooltipMarker('#ffff00')
      const mistakePoint = createTooltipMarker('#33ff00')
      const dynamicMarker = createTooltipMarker('rgba(24,127,194,0.5)')
      const staticMarker = createTooltipMarker('#0ba3ff')
      detections.forEach((item, index) => {
        if (+new Date(tools[0].axisValue) === +new Date(item.recordTime)) {
          dynamicLine = tools.find(i => i.seriesName === '动态阈值')
            ? `<div>${dynamicMarker}<span>动态阈值上限：${toFixed2(
              dynamicVal(item.upDynamicValue)
            )}</span></div>
                      <div>${dynamicMarker}<span>动态阈值下限：${toFixed2(
              dynamicVal(item.downDynamicValue)
            )}</span></div>`
            : ''
        }
      })
      // 静态阈值
      let staticLine = ''
      if (tools.find(i => i.seriesName === '静态阈值') !== undefined) {
        const upLine =
          upStaticValue !== null
            ? `<div>${staticMarker}<span>静态阈值上限：${toFixed2(
              upStaticValue
            )}</span></div>`
            : ''
        const downLine =
          downStaticValue !== null
            ? `<div>${staticMarker}<span>静态阈值下限：${toFixed2(
              Math.max(downStaticValue, 0)
            )}</span></div>`
            : ''
        staticLine = `${upLine}${downLine}`
      }
      let valueStr = opt
        ? `<div>${realPoint}<span>实际值：${value}</span></div>`
        : ''
      // 当实际值或异常点不存在时不显示
      if (value === undefined || value === '' || value === null) valueStr = ''
      const abnormalStr = abnormal
        ? abnormalVal === undefined
          ? ''
          : `<div>${abnormalPoint}<span>异常点: ${abnormalVal}</span></div>`
        : ''
      const leakStr = leak
        ? leakVal === undefined
          ? ''
          : `<div>${leakPoint}<span>漏报点: ${leakVal}</span></div>`
        : ''
      const mistakeStr = mistake
        ? mistakeVal === undefined
          ? ''
          : `<div>${mistakePoint}<span>误报点: ${mistakeVal}</span></div>`
        : ''
      return valueStr ||
        dynamicLine ||
        staticLine ||
        abnormalStr ||
        leakStr ||
        mistakeStr
        ? `<div style="line-height: 28px"><div>${tools[0].axisValue
        }</div>${valueStr}${abnormalStr}${leakStr}${mistakeStr}${dynamicLine}${staticLine}</div>`
        : ''
    }
    option.tooltip.formatter = tooltip

    option.xAxis.data = xData
    // 动态阈值
    option.series[0].data = xData.map(v => 0)
    option.series[0].markArea.data = markArea
    // 实际值
    option.series[1].data = realData

    // 静态阈值
    option.series[2].data = upStaticValue || downStaticValue ? yData : []
    option.series[2].markLine.data = (upStaticValue
      ? [{ name: '静态阈值上限', yAxis: upStaticValue }]
      : []
    ).concat(
      downStaticValue ? [{ name: '静态阈值下限', yAxis: downStaticValue }] : []
    )
    // 异常点
    option.series[4].data = detectionAnomalies
      .filter(
        v =>
          markAll.mistakeVo.map(v1 => v1.markTime).indexOf(v.alarmTime) === -1
      )
      .map(v => [_parseTime(v.alarmTime), toFixed2(v.alarmValue)])
    // 漏报点
    option.series[5].data = leakList
    // 误报点
    option.series[6].data = mistakeList

    // 最大值
    const newMap = []
    yData.forEach(v => {
      newMap.push(v || 0)
    })
    const maxY = Math.ceil(
      Math.max(...markData, ...newMap, downStaticValue || 0, upStaticValue || 0)
    )
    option.yAxis.max = maxY
    // 异常合并
    const mergeList = []
    faultInfoList.forEach(v => {
      let start = v.mergeStartTime.replace('T', ' ')
      let end = v.mergeEndTime.replace('T', ' ')
      if (
        xData.length < 2 ||
        +new Date(end) < +new Date(xData[0]) ||
        +new Date(start) > +new Date(xData[xData.length - 1])
      ) { return }
      if (+new Date(start) < +new Date(xData[0])) {
        // 掐头
        start = xData[0]
      }
      if (+new Date(end) > +new Date(xData[xData.length - 1])) {
        // 去尾
        end = xData[xData.length - 1]
      }
      start = mergeData(start, xData, true)
      end = mergeData(end, xData, false)
      mergeList.push([{ name: '异常合并', xAxis: start }, { xAxis: end }])
    })
    option.series[3].data = yData
    option.series[3].markArea.data = mergeList
    // let option1 = {
    //   dataZoom: {
    //     id: 'dataZoomX',
    //     show: true,
    //     type: 'slider',
    //     height: 18,
    //     filterMode: 'filter',
    //     bottom: '0px',
    //     moveHandleSize: 0,
    //     backgroundColor: 'rgba(32, 116, 243, 0.2)',
    //     fillerColor: 'rgba(32, 116, 243, 0.4)',
    //     handleStyle: {
    //       color: 'rgba(32, 116, 243, 1)',
    //       borderColor: 'rgba(32, 116, 243, 1)'
    //     },
    //     textStyle: {
    //       color: '#ffffff'
    //     },
    //     borderColor: 'rgba(32, 116, 243, 0.2)',
    //     left: 130,
    //     right: 130,
    //     dataBackground: {
    //       lineStyle: {
    //         color: 'rgba(32, 116, 243, 0.2)'
    //       },
    //       areaStyle: {
    //         color: 'rgba(32, 116, 243, 0.2)'
    //       }
    //     },
    //     selectedDataBackground: {
    //       lineStyle: {
    //         color: 'rgba(32, 116, 243, 0.2)'
    //       },
    //       areaStyle: {
    //         color: 'rgba(32, 116, 243, 0.2)'
    //       }
    //     }
    //   },
    //   tooltip: {
    //     trigger: 'axis',
    //     backgroundColor: 'rgba(16, 23, 57, 0.9)',
    //     borderWidth: 0,
    //     textStyle: {
    //       color: '#fff'
    //     },
    //     padding: [10, 14, 10, 14],
    //     axisPointer: {
    //       type: 'line',
    //       lineStyle: {
    //         type: 'dashed',
    //         color: 'rgba(255, 255, 255, 0.2)'
    //       }
    //     }
    //   },
    //   grid: {
    //     top: '65px',
    //     left: 0,
    //     right: 0,
    //     bottom: '40px',
    //     fontSize: 12,
    //     containLabel: true
    //   },
    //   color: [
    //     {
    //       colorStops: [
    //         {
    //           offset: 0,
    //           color: '#2074f3'
    //         },
    //         {
    //           offset: 1,
    //           color: 'rgba(32, 116, 243, 0.1)'
    //         }
    //       ],
    //       x: 0,
    //       y: 0,
    //       x2: 0,
    //       y2: 1,
    //       type: 'linear',
    //       global: false
    //     },
    //     '#16f4ff',
    //     '#0ba3ff',
    //     'rgba(251, 31, 82, 0.2)',
    //     '#ff455c',
    //     '#ffff00',
    //     '#33ff00'
    //   ],
    //   legend: {
    //     top: 10,
    //     itemGap: 40,
    //     textStyle: {
    //       color: '#fff'
    //     },
    //     data: [
    //       {
    //         name: '动态阈值',
    //         icon: 'path://M0 0h270v80H0z'
    //       },
    //       {
    //         name: '实际值',
    //         icon: 'path://M0 0h270v40H0z'
    //       },
    //       {
    //         name: '静态阈值',
    //         icon:
    //           'path://M0 0h60v20H0zM90 0h60v20H90zM180 0h60v20H180zM270 0h60v20H270z'
    //       },
    //       {
    //         name: '异常合并',
    //         icon: 'path://M0 0h270v80H0z'
    //       },
    //       {
    //         name: '异常点',
    //         icon:
    //           'path://M512 960.5c-60.5 0-119.3-11.9-174.6-35.3-53.4-22.6-101.4-54.9-142.5-96.1-41.2-41.1-73.5-89.1-96.1-142.5C75.4 631.3 63.5 572.5 63.5 512s11.9-119.3 35.3-174.6c22.6-53.4 54.9-101.4 96.1-142.6s89.1-73.5 142.6-96.1c55.2-23.3 114-35.2 174.5-35.2s119.3 11.9 174.6 35.3c53.4 22.6 101.4 54.9 142.6 96.1 41.2 41.2 73.5 89.1 96.1 142.6 23.4 55.3 35.3 114.1 35.3 174.6s-11.9 119.3-35.3 174.6c-22.7 53.3-55 101.3-96.2 142.4-41.2 41.2-89.1 73.5-142.6 96.1-55.2 23.4-114 35.3-174.5 35.3z m0-832c-211.5 0-383.5 172-383.5 383.5s172 383.5 383.5 383.5 383.5-172 383.5-383.5-172-383.5-383.5-383.5z M512 512m-192 0a192 192 0 1 0 384 0 192 192 0 1 0-384 0Z'
    //       },
    //       {
    //         name: '漏报点',
    //         icon:
    //           'path://M512 960.5c-60.5 0-119.3-11.9-174.6-35.3-53.4-22.6-101.4-54.9-142.5-96.1-41.2-41.1-73.5-89.1-96.1-142.5C75.4 631.3 63.5 572.5 63.5 512s11.9-119.3 35.3-174.6c22.6-53.4 54.9-101.4 96.1-142.6s89.1-73.5 142.6-96.1c55.2-23.3 114-35.2 174.5-35.2s119.3 11.9 174.6 35.3c53.4 22.6 101.4 54.9 142.6 96.1 41.2 41.2 73.5 89.1 96.1 142.6 23.4 55.3 35.3 114.1 35.3 174.6s-11.9 119.3-35.3 174.6c-22.7 53.3-55 101.3-96.2 142.4-41.2 41.2-89.1 73.5-142.6 96.1-55.2 23.4-114 35.3-174.5 35.3z m0-832c-211.5 0-383.5 172-383.5 383.5s172 383.5 383.5 383.5 383.5-172 383.5-383.5-172-383.5-383.5-383.5z M512 512m-192 0a192 192 0 1 0 384 0 192 192 0 1 0-384 0Z'
    //       },
    //       {
    //         name: '误报点',
    //         icon:
    //           'path://M512 960.5c-60.5 0-119.3-11.9-174.6-35.3-53.4-22.6-101.4-54.9-142.5-96.1-41.2-41.1-73.5-89.1-96.1-142.5C75.4 631.3 63.5 572.5 63.5 512s11.9-119.3 35.3-174.6c22.6-53.4 54.9-101.4 96.1-142.6s89.1-73.5 142.6-96.1c55.2-23.3 114-35.2 174.5-35.2s119.3 11.9 174.6 35.3c53.4 22.6 101.4 54.9 142.6 96.1 41.2 41.2 73.5 89.1 96.1 142.6 23.4 55.3 35.3 114.1 35.3 174.6s-11.9 119.3-35.3 174.6c-22.7 53.3-55 101.3-96.2 142.4-41.2 41.2-89.1 73.5-142.6 96.1-55.2 23.4-114 35.3-174.5 35.3z m0-832c-211.5 0-383.5 172-383.5 383.5s172 383.5 383.5 383.5 383.5-172 383.5-383.5-172-383.5-383.5-383.5z M512 512m-192 0a192 192 0 1 0 384 0 192 192 0 1 0-384 0Z'
    //       }
    //     ]
    //   },
    //   xAxis: {
    //     axisLine: {
    //       lineStyle: {
    //         color: 'rgba(255, 255, 255, 0.1)'
    //       }
    //     },
    //     axisLabel: {
    //       color: '#909cbd'
    //     },
    //     axisTick: {
    //       show: false
    //     },
    //     name: '',
    //     data: [
    //       '2023-07-04 11:24:00',
    //       '2023-07-04 11:25:00',
    //       '2023-07-04 11:26:00',
    //       '2023-07-04 11:27:00',
    //       '2023-07-04 11:28:00',
    //       '2023-07-04 11:29:00',
    //       '2023-07-04 11:30:00',
    //       '2023-07-04 11:31:00',
    //       '2023-07-04 11:32:00',
    //       '2023-07-04 11:33:00',
    //       '2023-07-04 11:34:00',
    //       '2023-07-04 11:35:00',
    //       '2023-07-04 11:36:00',
    //       '2023-07-04 11:37:00',
    //       '2023-07-04 11:38:00',
    //       '2023-07-04 11:39:00',
    //       '2023-07-04 11:40:00',
    //       '2023-07-04 11:41:00',
    //       '2023-07-04 11:42:00',
    //       '2023-07-04 11:43:00',
    //       '2023-07-04 11:44:00',
    //       '2023-07-04 11:45:00',
    //       '2023-07-04 11:46:00',
    //       '2023-07-04 11:47:00',
    //       '2023-07-04 11:48:00',
    //       '2023-07-04 11:49:00',
    //       '2023-07-04 11:50:00',
    //       '2023-07-04 11:51:00',
    //       '2023-07-04 11:52:00',
    //       '2023-07-04 11:53:00',
    //       '2023-07-04 11:54:00',
    //       '2023-07-04 11:55:00'
    //     ]
    //   },
    //   yAxis: {
    //     type: 'value',
    //     axisLabel: {
    //       color: '#909cbd'
    //     },
    //     splitLine: {
    //       lineStyle: {
    //         color: 'rgba(255, 255, 255, 0.1)'
    //       }
    //     },
    //     axisLine: {
    //       show: false
    //     },
    //     axisTick: {
    //       show: false
    //     },
    //     minInterval: '',
    //     max: 50
    //   },
    //   series: [
    //     {
    //       name: '动态阈值',
    //       data: [
    //         0,
    //         0,
    //         0,
    //         0,
    //         0,
    //         0,
    //         0,
    //         0,
    //         0,
    //         0,
    //         0,
    //         0,
    //         0,
    //         0,
    //         0,
    //         0,
    //         0,
    //         0,
    //         0,
    //         0,
    //         0,
    //         0,
    //         0,
    //         0,
    //         0,
    //         0,
    //         0,
    //         0,
    //         0,
    //         0,
    //         0,
    //         0
    //       ],
    //       lineStyle: {
    //         color: 'transparent'
    //       },
    //       symbol: 'none',
    //       type: 'line',
    //       symbolSize: 0,
    //       markArea: {
    //         silent: false,
    //         data: [
    //           [
    //             {
    //               name: '',
    //               xAxis: '2023-07-04 11:25:00',
    //               yAxis: 4.2
    //             },
    //             {
    //               xAxis: '2023-07-04 11:26:00',
    //               yAxis: 4.2
    //             }
    //           ],
    //           [
    //             {
    //               name: '',
    //               xAxis: '2023-07-04 11:26:00',
    //               yAxis: 13.18
    //             },
    //             {
    //               xAxis: '2023-07-04 11:27:00',
    //               yAxis: 0
    //             }
    //           ],
    //           [
    //             {
    //               name: '',
    //               xAxis: '2023-07-04 11:27:00',
    //               yAxis: 14.93
    //             },
    //             {
    //               xAxis: '2023-07-04 11:28:00',
    //               yAxis: 0.25
    //             }
    //           ],
    //           [
    //             {
    //               name: '',
    //               xAxis: '2023-07-04 11:28:00',
    //               yAxis: 19.89
    //             },
    //             {
    //               xAxis: '2023-07-04 11:29:00',
    //               yAxis: 0
    //             }
    //           ],
    //           [
    //             {
    //               name: '',
    //               xAxis: '2023-07-04 11:29:00',
    //               yAxis: 22.55
    //             },
    //             {
    //               xAxis: '2023-07-04 11:30:00',
    //               yAxis: 0
    //             }
    //           ],
    //           [
    //             {
    //               name: '',
    //               xAxis: '2023-07-04 11:30:00',
    //               yAxis: 27.2
    //             },
    //             {
    //               xAxis: '2023-07-04 11:31:00',
    //               yAxis: 0
    //             }
    //           ],
    //           [
    //             {
    //               name: '',
    //               xAxis: '2023-07-04 11:31:00',
    //               yAxis: 30.33
    //             },
    //             {
    //               xAxis: '2023-07-04 11:32:00',
    //               yAxis: 0
    //             }
    //           ],
    //           [
    //             {
    //               name: '',
    //               xAxis: '2023-07-04 11:32:00',
    //               yAxis: 34.81
    //             },
    //             {
    //               xAxis: '2023-07-04 11:33:00',
    //               yAxis: 0
    //             }
    //           ],
    //           [
    //             {
    //               name: '',
    //               xAxis: '2023-07-04 11:33:00',
    //               yAxis: 36.01
    //             },
    //             {
    //               xAxis: '2023-07-04 11:34:00',
    //               yAxis: 0
    //             }
    //           ],
    //           [
    //             {
    //               name: '',
    //               xAxis: '2023-07-04 11:34:00',
    //               yAxis: 38.77
    //             },
    //             {
    //               xAxis: '2023-07-04 11:35:00',
    //               yAxis: 0
    //             }
    //           ],
    //           [
    //             {
    //               name: '',
    //               xAxis: '2023-07-04 11:35:00',
    //               yAxis: 41.12
    //             },
    //             {
    //               xAxis: '2023-07-04 11:36:00',
    //               yAxis: 0
    //             }
    //           ],
    //           [
    //             {
    //               name: '',
    //               xAxis: '2023-07-04 11:36:00',
    //               yAxis: 44.66
    //             },
    //             {
    //               xAxis: '2023-07-04 11:37:00',
    //               yAxis: 0
    //             }
    //           ],
    //           [
    //             {
    //               name: '',
    //               xAxis: '2023-07-04 11:37:00',
    //               yAxis: 45.34
    //             },
    //             {
    //               xAxis: '2023-07-04 11:38:00',
    //               yAxis: 0
    //             }
    //           ],
    //           [
    //             {
    //               name: '',
    //               xAxis: '2023-07-04 11:38:00',
    //               yAxis: 44.67
    //             },
    //             {
    //               xAxis: '2023-07-04 11:39:00',
    //               yAxis: 0
    //             }
    //           ],
    //           [
    //             {
    //               name: '',
    //               xAxis: '2023-07-04 11:39:00',
    //               yAxis: 43.84
    //             },
    //             {
    //               xAxis: '2023-07-04 11:40:00',
    //               yAxis: 0
    //             }
    //           ],
    //           [
    //             {
    //               name: '',
    //               xAxis: '2023-07-04 11:40:00',
    //               yAxis: 42.89
    //             },
    //             {
    //               xAxis: '2023-07-04 11:41:00',
    //               yAxis: 0
    //             }
    //           ],
    //           [
    //             {
    //               name: '',
    //               xAxis: '2023-07-04 11:41:00',
    //               yAxis: 42.05
    //             },
    //             {
    //               xAxis: '2023-07-04 11:42:00',
    //               yAxis: 0
    //             }
    //           ],
    //           [
    //             {
    //               name: '',
    //               xAxis: '2023-07-04 11:42:00',
    //               yAxis: 41.62
    //             },
    //             {
    //               xAxis: '2023-07-04 11:43:00',
    //               yAxis: 0
    //             }
    //           ],
    //           [
    //             {
    //               name: '',
    //               xAxis: '2023-07-04 11:43:00',
    //               yAxis: 43.42
    //             },
    //             {
    //               xAxis: '2023-07-04 11:44:00',
    //               yAxis: 0
    //             }
    //           ],
    //           [
    //             {
    //               name: '',
    //               xAxis: '2023-07-04 11:44:00',
    //               yAxis: 46.15
    //             },
    //             {
    //               xAxis: '2023-07-04 11:45:00',
    //               yAxis: 0
    //             }
    //           ],
    //           [
    //             {
    //               name: '',
    //               xAxis: '2023-07-04 11:45:00',
    //               yAxis: 48.66
    //             },
    //             {
    //               xAxis: '2023-07-04 11:46:00',
    //               yAxis: 0
    //             }
    //           ],
    //           [
    //             {
    //               name: '',
    //               xAxis: '2023-07-04 11:46:00',
    //               yAxis: 48.72
    //             },
    //             {
    //               xAxis: '2023-07-04 11:47:00',
    //               yAxis: 0
    //             }
    //           ],
    //           [
    //             {
    //               name: '',
    //               xAxis: '2023-07-04 11:47:00',
    //               yAxis: 48.5
    //             },
    //             {
    //               xAxis: '2023-07-04 11:48:00',
    //               yAxis: 0
    //             }
    //           ],
    //           [
    //             {
    //               name: '',
    //               xAxis: '2023-07-04 11:48:00',
    //               yAxis: 47.9
    //             },
    //             {
    //               xAxis: '2023-07-04 11:49:00',
    //               yAxis: 0
    //             }
    //           ],
    //           [
    //             {
    //               name: '',
    //               xAxis: '2023-07-04 11:49:00',
    //               yAxis: 47.26
    //             },
    //             {
    //               xAxis: '2023-07-04 11:50:00',
    //               yAxis: 0
    //             }
    //           ],
    //           [
    //             {
    //               name: '',
    //               xAxis: '2023-07-04 11:50:00',
    //               yAxis: 46.64
    //             },
    //             {
    //               xAxis: '2023-07-04 11:51:00',
    //               yAxis: 0
    //             }
    //           ],
    //           [
    //             {
    //               name: '',
    //               xAxis: '2023-07-04 11:51:00',
    //               yAxis: 46.09
    //             },
    //             {
    //               xAxis: '2023-07-04 11:52:00',
    //               yAxis: 0
    //             }
    //           ],
    //           [
    //             {
    //               name: '',
    //               xAxis: '2023-07-04 11:52:00',
    //               yAxis: 45.83
    //             },
    //             {
    //               xAxis: '2023-07-04 11:53:00',
    //               yAxis: 0
    //             }
    //           ],
    //           [
    //             {
    //               name: '',
    //               xAxis: '2023-07-04 11:53:00',
    //               yAxis: 46.43
    //             },
    //             {
    //               xAxis: '2023-07-04 11:54:00',
    //               yAxis: 0
    //             }
    //           ],
    //           [
    //             {
    //               name: '',
    //               xAxis: '2023-07-04 11:54:00',
    //               yAxis: 47.69
    //             },
    //             {
    //               xAxis: '2023-07-04 11:55:00',
    //               yAxis: 0
    //             }
    //           ],
    //           [
    //             {
    //               name: '',
    //               xAxis: '2023-07-04 11:55:00',
    //               yAxis: 49.02
    //             },
    //             {
    //               xAxis: '2023-07-04 11:55:00',
    //               yAxis: 0
    //             }
    //           ]
    //         ],
    //         itemStyle: {
    //           borderWidth: 0.5,
    //           color: {
    //             type: 'linear',
    //             x: 0,
    //             y: 0,
    //             x2: 0,
    //             y2: 1,
    //             colorStops: [
    //               {
    //                 offset: 0,
    //                 color: 'rgba(24,127,194,0.5)'
    //               },
    //               {
    //                 offset: 1,
    //                 color: 'rgba(75,110,239,0.2)'
    //               }
    //             ]
    //           }
    //         }
    //       }
    //     },
    //     {
    //       name: '实际值',
    //       data: [
    //         ['2023-07-04 11:24:00', 4.2],
    //         ['2023-07-04 11:25:00', 8.69],
    //         ['2023-07-04 11:26:00', 9.88],
    //         ['2023-07-04 11:27:00', 14.17],
    //         ['2023-07-04 11:28:00', 15.42],
    //         ['2023-07-04 11:29:00', 19.8],
    //         ['2023-07-04 11:30:00', 21.15],
    //         ['2023-07-04 11:31:00', 25.49],
    //         ['2023-07-04 11:32:00', 22.84],
    //         ['2023-07-04 11:33:00', 27.31],
    //         ['2023-07-04 11:34:00', 28.59],
    //         ['2023-07-04 11:35:00', 33],
    //         ['2023-07-04 11:36:00', 4.01],
    //         ['2023-07-04 11:37:00', 8.6],
    //         ['2023-07-04 11:38:00', 9.76],
    //         ['2023-07-04 11:39:00', 14.24],
    //         ['2023-07-04 11:40:00', 15.44],
    //         ['2023-07-04 11:41:00', 19.94],
    //         ['2023-07-04 11:42:00', 30.69],
    //         ['2023-07-04 11:43:00', 35.14],
    //         ['2023-07-04 11:44:00', 36.37],
    //         ['2023-07-04 11:45:00', 4.78],
    //         ['2023-07-04 11:46:00', 6.05],
    //         ['2023-07-04 11:47:00', 10.37],
    //         ['2023-07-04 11:48:00', 11.59],
    //         ['2023-07-04 11:49:00', 16.06],
    //         ['2023-07-04 11:50:00', 17.39],
    //         ['2023-07-04 11:51:00', 21.7],
    //         ['2023-07-04 11:52:00', 29.04],
    //         ['2023-07-04 11:53:00', 33.5],
    //         ['2023-07-04 11:54:00', 34.86],
    //         ['2023-07-04 11:55:00', 7.04]
    //       ],
    //       type: 'line',
    //       symbolSize: 1,
    //       smooth: true,
    //       connectNulls: true,
    //       emphasis: {
    //         itemStyle: {
    //           borderWidth: 2,
    //           borderColor: '#16f4ff'
    //         }
    //       }
    //     },
    //     {
    //       name: '静态阈值',
    //       data: [],
    //       lineStyle: {
    //         color: 'transparent'
    //       },
    //       symbol: 'none',
    //       type: 'line',
    //       markLine: {
    //         symbol: 'none',
    //         label: {
    //           show: false
    //         },
    //         data: []
    //       }
    //     },
    //     {
    //       name: '异常合并',
    //       data: [
    //         4.2,
    //         8.69,
    //         9.88,
    //         14.17,
    //         15.42,
    //         19.8,
    //         21.15,
    //         25.49,
    //         22.84,
    //         27.31,
    //         28.59,
    //         33,
    //         4.01,
    //         8.6,
    //         9.76,
    //         14.24,
    //         15.44,
    //         19.94,
    //         30.69,
    //         35.14,
    //         36.37,
    //         4.78,
    //         6.05,
    //         10.37,
    //         11.59,
    //         16.06,
    //         17.39,
    //         21.7,
    //         29.04,
    //         33.5,
    //         34.86,
    //         7.04
    //       ],
    //       lineStyle: {
    //         color: 'transparent'
    //       },
    //       symbol: 'none',
    //       type: 'line',
    //       markArea: {
    //         itemStyle: {
    //           color: 'rgba(251, 31, 82, 0.2)'
    //         },
    //         label: {
    //           color: '#fff'
    //         },
    //         data: []
    //       }
    //     },
    //     {
    //       name: '异常点',
    //       type: 'scatter',
    //       data: [['2023-07-04 11:25:00', 8.69]],
    //       symbol:
    //         'path://M512 960.5c-60.5 0-119.3-11.9-174.6-35.3-53.4-22.6-101.4-54.9-142.5-96.1-41.2-41.1-73.5-89.1-96.1-142.5C75.4 631.3 63.5 572.5 63.5 512s11.9-119.3 35.3-174.6c22.6-53.4 54.9-101.4 96.1-142.6s89.1-73.5 142.6-96.1c55.2-23.3 114-35.2 174.5-35.2s119.3 11.9 174.6 35.3c53.4 22.6 101.4 54.9 142.6 96.1 41.2 41.2 73.5 89.1 96.1 142.6 23.4 55.3 35.3 114.1 35.3 174.6s-11.9 119.3-35.3 174.6c-22.7 53.3-55 101.3-96.2 142.4-41.2 41.2-89.1 73.5-142.6 96.1-55.2 23.4-114 35.3-174.5 35.3z m0-832c-211.5 0-383.5 172-383.5 383.5s172 383.5 383.5 383.5 383.5-172 383.5-383.5-172-383.5-383.5-383.5z M512 512m-192 0a192 192 0 1 0 384 0 192 192 0 1 0-384 0Z',
    //       symbolSize: 14
    //     },
    //     {
    //       name: '漏报点',
    //       type: 'scatter',
    //       data: [],
    //       symbol:
    //         'path://M512 960.5c-60.5 0-119.3-11.9-174.6-35.3-53.4-22.6-101.4-54.9-142.5-96.1-41.2-41.1-73.5-89.1-96.1-142.5C75.4 631.3 63.5 572.5 63.5 512s11.9-119.3 35.3-174.6c22.6-53.4 54.9-101.4 96.1-142.6s89.1-73.5 142.6-96.1c55.2-23.3 114-35.2 174.5-35.2s119.3 11.9 174.6 35.3c53.4 22.6 101.4 54.9 142.6 96.1 41.2 41.2 73.5 89.1 96.1 142.6 23.4 55.3 35.3 114.1 35.3 174.6s-11.9 119.3-35.3 174.6c-22.7 53.3-55 101.3-96.2 142.4-41.2 41.2-89.1 73.5-142.6 96.1-55.2 23.4-114 35.3-174.5 35.3z m0-832c-211.5 0-383.5 172-383.5 383.5s172 383.5 383.5 383.5 383.5-172 383.5-383.5-172-383.5-383.5-383.5z M512 512m-192 0a192 192 0 1 0 384 0 192 192 0 1 0-384 0Z',
    //       symbolSize: 14
    //     },
    //     {
    //       name: '误报点',
    //       type: 'scatter',
    //       data: [],
    //       symbol:
    //         'path://M512 960.5c-60.5 0-119.3-11.9-174.6-35.3-53.4-22.6-101.4-54.9-142.5-96.1-41.2-41.1-73.5-89.1-96.1-142.5C75.4 631.3 63.5 572.5 63.5 512s11.9-119.3 35.3-174.6c22.6-53.4 54.9-101.4 96.1-142.6s89.1-73.5 142.6-96.1c55.2-23.3 114-35.2 174.5-35.2s119.3 11.9 174.6 35.3c53.4 22.6 101.4 54.9 142.6 96.1 41.2 41.2 73.5 89.1 96.1 142.6 23.4 55.3 35.3 114.1 35.3 174.6s-11.9 119.3-35.3 174.6c-22.7 53.3-55 101.3-96.2 142.4-41.2 41.2-89.1 73.5-142.6 96.1-55.2 23.4-114 35.3-174.5 35.3z m0-832c-211.5 0-383.5 172-383.5 383.5s172 383.5 383.5 383.5 383.5-172 383.5-383.5-172-383.5-383.5-383.5z M512 512m-192 0a192 192 0 1 0 384 0 192 192 0 1 0-384 0Z',
    //       symbolSize: 14
    //     }
    //   ]
    // }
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
