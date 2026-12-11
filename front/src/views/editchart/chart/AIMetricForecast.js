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

const DEFAULT_OPTION = vm => ({
  dataZoom: {
    show: true,
    textStyle: {
      color: '#ffffff'
    },
    xAxisIndex: [0]
  },
  tooltip: {
    show: true
  },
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
    '#935FF6',
    '#0ba3ff',
    '#ff455c',
    '#336E99',
    '#0ec387'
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
      { name: '预测值', icon: 'path://M0 0h270v40H0z' },
      { name: '静态阈值', icon: DASHED_PATH },
      { name: '异常点', icon: CIRCLE_POINT_PATH },
      { name: 'tps实际值', icon: 'path://M0 0h270v40H0z' },
      { name: 'tps预测值', icon: 'path://M0 0h270v40H0z' }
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
      showSymbol: false,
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
      showSymbol: true,
      symbolSize: 1,
      smooth: true,
      emphasis: {
        itemStyle: {
          borderWidth: 2,
          borderColor: '#16f4ff'
        }
      }
    },
    {
      name: '预测值',
      data: [],
      type: 'line',
      showSymbol: true,
      symbolSize: 0,
      smooth: true,
      emphasis: {
        scale: false,
        itemStyle: {
          borderWidth: 2,
          borderColor: '#935FF6'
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
      name: '异常点',
      type: 'scatter',
      data: [],
      symbol: CIRCLE_POINT_PATH,
      symbolSize: 14
    }
  ]
})
const TPS_FORECAST_SERIES = {
  name: 'tps预测值',
  data: [],
  type: 'line',
  showSymbol: false,
  symbolSize: 0.5,
  smooth: true,
  emphasis: {
    scale: false,
    itemStyle: {
      borderWidth: 2,
      borderColor: '#0ec387'
    }
  }
}
const TPS_VALUE_SERIES = {
  name: 'tps实际值',
  data: [],
  type: 'line',
  showSymbol: false,
  symbolSize: 0.5,
  smooth: true,
  emphasis: {
    itemStyle: {
      borderWidth: 2,
      borderColor: '#336E99'
    }
  }
}
export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'AIMetricForecast'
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

    // let option = {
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
    // console.log('拿到src数据', result.srcdata)
    // console.log(result.srcdata[0].data.insightImgVo)
    const { insightImgVo } = result.srcdata[0].data
    const {
      times,
      metricsDynamicVos,
      forecastMetrics,
      insightFcMetrics,
      insightTpsMetrics,
      upStaticValue,
      downStaticValue,
      forecastRsts
    } = insightImgVo
    let option = DEFAULT_OPTION()
    const isShowTps = false
    const unit = ''
    const markData = []
    const markArea = []
    const xData = times
    const yData = []
    const forecastYData = []
    const tpsYData = []
    const tpsValData = []
    const forecastX = forecastMetrics.map(v => v.acceptTime)
    const yDataX = insightFcMetrics.map(v => v.acceptTime)
    const tpsVDataX = insightTpsMetrics.map(v => v.acceptTime)
    const createTooltipMarker = color => {
      return `<span style="display:inline-block;vertical-align:middle;margin-right:8px;border-radius:6px;width:6px;height:6px;background-color:${color}"></span>`
    }
    const toFixed2 = num => {
      if (!num || !parseFloat(num)) return 0
      return Math.round(num * 100) / 100
    }
    if (isShowTps) {
      option.series.push(TPS_VALUE_SERIES)
      option.series.push(TPS_FORECAST_SERIES)
    }
    // console.log(1)
    option.yAxis.minInterval = unit === '个' ? 1 : ''
    metricsDynamicVos &&
      metricsDynamicVos.forEach((item, index, arr) => {
        markData.push(Math.max(item.downDynamicValue, item.upDynamicValue, 0))
        const range = +new Date(times[1]) - +new Date(times[0])
        const next = {
          acceptTime:
            +new Date(item.acceptTime) + range <=
            +new Date(xData[xData.length - 1])
              ? _parseTime(+new Date(item.acceptTime) + range)
              : xData[xData.length - 1]
        }
        if (
          xData.indexOf(item.acceptTime) > -1 &&
          xData.indexOf(next.acceptTime) > -1
        ) {
          markArea.push([
            {
              name: '',
              xAxis: item.acceptTime,
              yAxis: Math.max(item.upDynamicValue, 0)
            },
            {
              xAxis: next.acceptTime,
              yAxis: Math.max(item.downDynamicValue, 0)
            }
          ])
        }
      })
    // console.log(2)
    times.forEach((v, i) => {
      // 预测值， 可能有多段
      if (forecastX.indexOf(v) > -1) {
        forecastMetrics.forEach(v1 => {
          if (v1.acceptTime === v) {
            let val = v1.forecastValue
            if (
              times.length === 1 ||
              (i === 0 && forecastX.indexOf(times[i + 1]) === -1) ||
              (i === times.length - 1 &&
                forecastX.indexOf(times[i - 1]) === -1) ||
              (forecastX.indexOf(times[i + 1]) === -1 &&
                forecastX.indexOf(times[i - 1]) === -1)
            ) {
              val = {
                value: v1.forecastValue,
                showSymbol: true,
                symbol: 'circle',
                symbolSize: 2,
                itemStyle: {
                  normal: {
                    color: '#935FF6',
                    borderColor: '#935FF6',
                    borderWidth: 4
                  }
                },
                emphasis: {
                  scale: false,
                  itemStyle: {
                    color: '#fff',
                    borderColor: '#935FF6',
                    borderWidth: 2
                  }
                }
              }
            }
            forecastYData.push(val)
            tpsYData.push(v1.tpsForecastValue)
          }
        })
      } else {
        forecastYData.push(undefined)
        tpsYData.push(undefined)
      }
      // 实际值
      if (yDataX.indexOf(v) > -1) {
        insightFcMetrics.forEach(v1 => {
          if (v1.acceptTime === v) {
            yData.push([v1.acceptTime, v1.value])
          }
        })
      } else {
        yData.push([v.acceptTime, undefined])
      }
      // tps实际值
      if (tpsVDataX.indexOf(v) > -1) {
        this.insightTpsMetrics.forEach(v1 => {
          if (v1.acceptTime === v) {
            tpsValData.push([v1.acceptTime, v1.value])
          }
        })
      } else {
        tpsValData.push([v.acceptTime, undefined])
      }
    })
    // console.log(3)
    const tooltip = tools => {
      // 实际值
      const opt = tools.find(i => i.seriesName === '实际值')
      const value = opt
        ? opt.seriesName === '实际值' && !Array.isArray(opt.value)
          ? opt.value
          : opt.value[1]
        : ''
      // 预测值
      const forecast = tools.find(i => i.seriesName === '预测值')
      const forecastVal = forecast
        ? forecast.seriesName === '预测值' && !Array.isArray(forecast.value)
          ? forecast.value
          : forecast.value[1]
        : ''
      // tps实际值
      const tpsV = tools.find(i => i.seriesName === 'tps实际值')
      const tpsValue = tpsV
        ? tpsV.seriesName === 'tps实际值' && !Array.isArray(tpsV.value)
          ? tpsV.value
          : tpsV.value[1]
        : ''
      // tps预测值
      const tpsF = tools.find(i => i.seriesName === 'tps预测值')
      const tpsForecast = tpsF
        ? tpsF.seriesName === 'tps预测值' && !Array.isArray(tpsF.value)
          ? tpsF.value
          : tpsF.value[1]
        : ''
      // 异常点
      const abnormal = tools.find(i => i.seriesName === '异常点')
      const abnormalVal = abnormal
        ? abnormal.seriesName === '异常点' && !Array.isArray(abnormal.value)
          ? abnormal.value
          : abnormal.value[1]
        : ''
      // 基线
      let dynamicLine = ''
      // 标记点的样式
      const realPoint = createTooltipMarker('#16f4ff')
      const forecastPoint = createTooltipMarker('#935FF6')
      const tpsForecastPoint = createTooltipMarker('#0ec387')
      const tpsValPoint = createTooltipMarker('#336E99')
      const abnormalPoint = createTooltipMarker('#FF455C')
      const dynamicMarker = createTooltipMarker('rgba(24,127,194,0.5)')
      const staticMarker = createTooltipMarker('#0ba3ff')
      // 阈值
      metricsDynamicVos &&
        metricsDynamicVos.forEach((item, index) => {
          if (+new Date(tools[0].axisValue) === +new Date(item.acceptTime)) {
            dynamicLine = tools.find(i => i.seriesName === '动态阈值')
              ? `<div>${dynamicMarker}<span>动态阈值上限：${toFixed2(
                  item.upDynamicValue
                )}</span></div>
                      <div>${dynamicMarker}<span>动态阈值下限：${toFixed2(
                  Math.max(item.downDynamicValue, 0)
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
      const forecastStr = forecast
        ? forecastVal === undefined
          ? ''
          : `<div>${forecastPoint}<span>预测值: ${forecastVal}</span></div>`
        : ''
      const tpsValueStr = tpsV
        ? tpsValue === undefined
          ? ''
          : `<div>${tpsValPoint}<span>tps实际值: ${tpsValue}</span></div>`
        : ''
      const tpsForecastStr = tpsF
        ? tpsForecast === undefined
          ? ''
          : `<div>${tpsForecastPoint}<span>tps预测值: ${tpsForecast}</span></div>`
        : ''
      const abnormalStr = abnormal
        ? abnormalVal === undefined
          ? ''
          : `<div>${abnormalPoint}<span>异常点: ${abnormalVal}</span></div>`
        : ''
      return valueStr || dynamicLine || staticLine || forecastStr || abnormalStr
        ? `<div style="line-height: 28px"><div>${
            tools[0].axisValue
          }</div>${valueStr}${abnormalStr}${forecastStr}${
            this.isShowTps ? tpsValueStr : ''
          }${
            this.isShowTps ? tpsForecastStr : ''
          }${dynamicLine}${staticLine}</div>`
        : ''
    }
    option.tooltip.formatter = tooltip
    option.xAxis.data = xData
    // 动态阈值
    option.series[0].data = forecastYData
    option.series[0].markArea.data = markArea
    // 实际值
    option.series[1].data = yData
    // 预测值
    option.series[2].data = forecastYData
    if (isShowTps) {
      option.series[5].data = tpsValData
      option.series[6].data = tpsYData
    }
    // 静态阈值
    option.series[3].data =
      upStaticValue || downStaticValue ? times.map(v => 1) : []
    option.series[3].markLine.data = (upStaticValue
      ? [{ name: '静态阈值上限', yAxis: upStaticValue }]
      : []
    ).concat(
      downStaticValue ? [{ name: '静态阈值下限', yAxis: downStaticValue }] : []
    )
    // 异常点
    option.series[4].data = forecastRsts.map(v => [
      _parseTime(v.acceptTime),
      toFixed2(v.value)
    ])
    // console.log(
    //   6,
    //   upStaticValue,
    //   downStaticValue,
    //   option.series[3].markLine.data
    // )
    // 最大值
    const forecastYDataV = forecastYData.map(v =>
      v ? (v.value !== undefined ? v.value : v || 0) : 0
    )
    const tpsYDataM = tpsYData.map(v =>
      v ? (v.value !== undefined ? v.value : v || 0) : 0
    )
    const yDataV = yData.map(v => v[1] || 0)
    const tpsVM = isShowTps ? tpsValData.map(v => v[1] || 0) : [0]
    const maxY = Math.ceil(
      Math.max(
        ...markData,
        ...forecastYDataV,
        ...tpsYDataM,
        ...yDataV,
        ...tpsVM,
        upStaticValue || 0,
        downStaticValue || 0
      )
    )
    // console.log(7)
    option.yAxis.max = maxY
    // console.log(8)
    // let option = {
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
    //     },
    //     show: true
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
    //           color: 'rgba(32, 116, 243, 0.3)'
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
    //     '#935FF6',
    //     '#0ba3ff',
    //     '#ff455c',
    //     '#336E99',
    //     '#0ec387'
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
    //         name: '预测值',
    //         icon: 'path://M0 0h270v40H0z'
    //       },
    //       {
    //         name: '静态阈值',
    //         icon:
    //           'path://M0 0h60v20H0zM90 0h60v20H90zM180 0h60v20H180zM270 0h60v20H270z'
    //       },
    //       {
    //         name: '异常点',
    //         icon:
    //           'path://M512 960.5c-60.5 0-119.3-11.9-174.6-35.3-53.4-22.6-101.4-54.9-142.5-96.1-41.2-41.1-73.5-89.1-96.1-142.5C75.4 631.3 63.5 572.5 63.5 512s11.9-119.3 35.3-174.6c22.6-53.4 54.9-101.4 96.1-142.6s89.1-73.5 142.6-96.1c55.2-23.3 114-35.2 174.5-35.2s119.3 11.9 174.6 35.3c53.4 22.6 101.4 54.9 142.6 96.1 41.2 41.2 73.5 89.1 96.1 142.6 23.4 55.3 35.3 114.1 35.3 174.6s-11.9 119.3-35.3 174.6c-22.7 53.3-55 101.3-96.2 142.4-41.2 41.2-89.1 73.5-142.6 96.1-55.2 23.4-114 35.3-174.5 35.3z m0-832c-211.5 0-383.5 172-383.5 383.5s172 383.5 383.5 383.5 383.5-172 383.5-383.5-172-383.5-383.5-383.5z M512 512m-192 0a192 192 0 1 0 384 0 192 192 0 1 0-384 0Z'
    //       },
    //       {
    //         name: 'tps实际值',
    //         icon: 'path://M0 0h270v40H0z'
    //       },
    //       {
    //         name: 'tps预测值',
    //         icon: 'path://M0 0h270v40H0z'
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
    //     data: times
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
    //     max: 97
    //   },
    //   series: [
    //     {
    //       name: '动态阈值',
    //       data: [
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         {
    //           value: 4.85,
    //           showSymbol: true,
    //           symbol: 'circle',
    //           symbolSize: 2,
    //           itemStyle: {
    //             normal: {
    //               color: '#935FF6',
    //               borderColor: '#935FF6',
    //               borderWidth: 4
    //             }
    //           },
    //           emphasis: {
    //             scale: false,
    //             itemStyle: {
    //               color: '#fff',
    //               borderColor: '#935FF6',
    //               borderWidth: 2
    //             }
    //           }
    //         },
    //         null,
    //         null,
    //         null,
    //         {
    //           value: 7.54,
    //           showSymbol: true,
    //           symbol: 'circle',
    //           symbolSize: 2,
    //           itemStyle: {
    //             normal: {
    //               color: '#935FF6',
    //               borderColor: '#935FF6',
    //               borderWidth: 4
    //             }
    //           },
    //           emphasis: {
    //             scale: false,
    //             itemStyle: {
    //               color: '#fff',
    //               borderColor: '#935FF6',
    //               borderWidth: 2
    //             }
    //           }
    //         },
    //         null,
    //         null,
    //         {
    //           value: 93.99,
    //           showSymbol: true,
    //           symbol: 'circle',
    //           symbolSize: 2,
    //           itemStyle: {
    //             normal: {
    //               color: '#935FF6',
    //               borderColor: '#935FF6',
    //               borderWidth: 4
    //             }
    //           },
    //           emphasis: {
    //             scale: false,
    //             itemStyle: {
    //               color: '#fff',
    //               borderColor: '#935FF6',
    //               borderWidth: 2
    //             }
    //           }
    //         }
    //       ],
    //       lineStyle: {
    //         color: 'transparent'
    //       },
    //       symbol: 'none',
    //       type: 'line',
    //       showSymbol: false,
    //       symbolSize: 0,
    //       markArea: {
    //         silent: false,
    //         data: [],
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
    //         ['2023-05-12 00:00:00', 5],
    //         ['2023-05-13 00:00:00', 5],
    //         ['2023-05-14 00:00:00', 5],
    //         ['2023-05-15 00:00:00', 5],
    //         ['2023-05-16 00:00:00', 5],
    //         ['2023-05-17 00:00:00', 5],
    //         ['2023-05-18 00:00:00', 5],
    //         ['2023-05-19 00:00:00', 5],
    //         ['2023-05-20 00:00:00', 5],
    //         ['2023-05-21 00:00:00', 5],
    //         ['2023-05-22 00:00:00', 5],
    //         ['2023-05-23 00:00:00', 5],
    //         ['2023-05-24 00:00:00', 5],
    //         ['2023-05-25 00:00:00', 5],
    //         ['2023-05-26 00:00:00', 5],
    //         ['2023-05-27 00:00:00', 5],
    //         ['2023-05-28 00:00:00', 5],
    //         ['2023-05-29 00:00:00', 5],
    //         ['2023-05-30 00:00:00', 5],
    //         ['2023-05-31 00:00:00', 5],
    //         ['2023-06-01 00:00:00', 5],
    //         ['2023-06-02 00:00:00', 5],
    //         ['2023-06-03 00:00:00', 5],
    //         ['2023-06-04 00:00:00', 5],
    //         ['2023-06-05 00:00:00', 5],
    //         ['2023-06-06 00:00:00', 5],
    //         ['2023-06-07 00:00:00', 5],
    //         ['2023-06-08 00:00:00', 5],
    //         ['2023-06-09 00:00:00', 5],
    //         ['2023-06-10 00:00:00', 5],
    //         ['2023-06-11 00:00:00', 5],
    //         ['2023-06-12 00:00:00', 5],
    //         ['2023-06-13 00:00:00', 5],
    //         ['2023-06-14 00:00:00', 5],
    //         ['2023-06-15 00:00:00', 5],
    //         ['2023-06-16 00:00:00', 5],
    //         ['2023-06-17 00:00:00', 5],
    //         ['2023-06-18 00:00:00', 5],
    //         ['2023-06-19 00:00:00', 5],
    //         ['2023-06-20 00:00:00', 5],
    //         ['2023-06-21 00:00:00', 5],
    //         ['2023-06-22 00:00:00', 5],
    //         ['2023-06-23 00:00:00', 5],
    //         ['2023-06-24 00:00:00', 5],
    //         ['2023-06-25 00:00:00', 28.08],
    //         ['2023-06-26 00:00:00', 5],
    //         ['2023-06-27 00:00:00', 5],
    //         ['2023-06-28 00:00:00', 5],
    //         ['2023-06-29 00:00:00', 96.84],
    //         ['2023-06-30 00:00:00', 5],
    //         ['2023-07-03 00:00:00', 5],
    //         ['2023-07-10 00:00:00', 5],
    //         [null, null]
    //       ],
    //       type: 'line',
    //       showSymbol: true,
    //       symbolSize: 1,
    //       smooth: true,
    //       emphasis: {
    //         itemStyle: {
    //           borderWidth: 2,
    //           borderColor: '#16f4ff'
    //         }
    //       }
    //     },
    //     {
    //       name: '预测值',
    //       data: [
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         null,
    //         {
    //           value: 4.85,
    //           showSymbol: true,
    //           symbol: 'circle',
    //           symbolSize: 2,
    //           itemStyle: {
    //             normal: {
    //               color: '#935FF6',
    //               borderColor: '#935FF6',
    //               borderWidth: 4
    //             }
    //           },
    //           emphasis: {
    //             scale: false,
    //             itemStyle: {
    //               color: '#fff',
    //               borderColor: '#935FF6',
    //               borderWidth: 2
    //             }
    //           }
    //         },
    //         null,
    //         null,
    //         null,
    //         {
    //           value: 7.54,
    //           showSymbol: true,
    //           symbol: 'circle',
    //           symbolSize: 2,
    //           itemStyle: {
    //             normal: {
    //               color: '#935FF6',
    //               borderColor: '#935FF6',
    //               borderWidth: 4
    //             }
    //           },
    //           emphasis: {
    //             scale: false,
    //             itemStyle: {
    //               color: '#fff',
    //               borderColor: '#935FF6',
    //               borderWidth: 2
    //             }
    //           }
    //         },
    //         null,
    //         null,
    //         {
    //           value: 93.99,
    //           showSymbol: true,
    //           symbol: 'circle',
    //           symbolSize: 2,
    //           itemStyle: {
    //             normal: {
    //               color: '#935FF6',
    //               borderColor: '#935FF6',
    //               borderWidth: 4
    //             }
    //           },
    //           emphasis: {
    //             scale: false,
    //             itemStyle: {
    //               color: '#fff',
    //               borderColor: '#935FF6',
    //               borderWidth: 2
    //             }
    //           }
    //         }
    //       ],
    //       type: 'line',
    //       showSymbol: true,
    //       symbolSize: 0,
    //       smooth: true,
    //       emphasis: {
    //         scale: false,
    //         itemStyle: {
    //           borderWidth: 2,
    //           borderColor: '#935FF6'
    //         }
    //       }
    //     },
    //     {
    //       name: '静态阈值',
    //       data: [
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1,
    //         1
    //       ],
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
    //         data: [
    //           {
    //             name: '静态阈值上限',
    //             yAxis: 60
    //           },
    //           {
    //             name: '静态阈值下限',
    //             yAxis: 30
    //           }
    //         ]
    //       }
    //     },
    //     {
    //       name: '异常点',
    //       type: 'scatter',
    //       data: [['2023-07-11 00:00:00', 93.99]],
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
      } catch (e) {}
      if (customOption) {
        option = deepMerge(option, customOption || {})
      }
    }
    result.config = { option: option }
    result.json = json
    return result
  }
}
