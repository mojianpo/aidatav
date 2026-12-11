import { dataConverter, dataSort } from '@/utils/commonDataConverter'
import { formatDateStyle } from '@/utils/commonDate'

import {
  numberGolbalFormat,
  htmlEncode,
  getMarkData,
  deepMerge, toJsonParse, isStringArray
} from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'
import * as echarts from 'echarts'
import * as moment from 'moment'
import colorSrc from '@/utils/colorSrc.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'line',
      }
    }
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)

    if (obj.predict && json.ds.d.length > 0) {
      json.ds.d[0].sort = -1
    }
    let result = dataConverter.apply(json, [
      srcdata,
      json.ds.d,
      json.ds.m,
      json.ds.c,
      param.colors,
    ])

    result.obj = obj
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata

    result.type = json.type
    if (
      !json.ds.d ||
      !json.ds.m ||
      json.ds.d.length < 1 ||
      json.ds.m.length < 1
    ) {
      return {
        type: json.type,
      }
    }

    function filterItemBy(items, field, value) {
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

    let markline = getMarkData(obj, result.data)
    if (obj.markshow && obj.marknameshow && obj.marknameGap) {
      markline.label['offset'] = [obj.marknameGap, 0]
    }
    // 获取维度

    let dimField = ''
    let format = ''
    let subd = json.ds.d[0]
    dimField = subd.aliasName || ''
    format = subd.format || ''
    if (dimField === '') {
      dimField = subd.fieldName
    }

    // 获取度量
    let scaleFields = []
    let yAxisScaleFields = []
    for (let i = 0; i < json.ds.m.length; i++) {
      let subm = json.ds.m[i]
      let scaleField = subm.aliasName || ''
      if (scaleField === '') {
        scaleField = subm.fieldName
      }
      scaleFields.push(scaleField)
      yAxisScaleFields.push(subm.fieldName)
    }

    result.data.forEach((item) => {
      let name = item[dimField] || ''
      let srcitem = filterItemBy(srcdata, subd.fieldName, name)
      item['srcitem'] = srcitem
    })

    // let scaleColor = result.scaleColor
    let colors = []
    if (obj.colorChange && isStringArray(obj.colorChange)) {
      colors = toJsonParse(obj.colorChange)
    } else {
      colors = result.scaleColor
    }
    var yAxisarr = []
    if (!obj.yAxisShow){
      yAxisarr.push({
        type: 'value',
        show: true,
        // gridIndex: index,
        axisLine: {
          show: true,
          lineStyle: {
            color: '#e0e6f1',
          },
        },
        axisLabel: {
          show: true,
        },
        axisTick: {
          show: false,
        },
        splitArea: {},
        nameLocation: 'center',
        nameTextStyle: {
          padding: obj.gridLeft - 30,
          color: 'rgba(191,217,255,1)',
        },
        axisPointer: {
          type: 'line',
          show: false,
        },
        position: 'left',
        splitLine: {
          show: false,
        },
      })
    } else {
      yAxisarr.push({
        show: true,
        type: 'value',
        nameLocation: 'center',
        axisPointer: {
          type: 'line',
          show: false,
        },
        position: 'left',
        axisLine: {
          show: true,
          lineStyle: {
            color: '#e0e6f1',
          },
        },
        axisLabel: {
          show: true,
        },
        axisTick: {
          show: false,
        },
        splitLine: {
          show: false,
          lineStyle: {
            color: '#e0e6f1',
          },
        },
        splitArea: {},
        nameTextStyle: {
          padding: obj.gridLeft - 30,
          color: 'rgba(191,217,255,1)',
        },
      })
      yAxisarr.push({
        show: true,
        type: 'value',
        nameLocation: 'center',
        axisPointer: {
          type: 'line',
          show: false,
        },
        position: 'right',
        axisLine: {
          show: true,
          lineStyle: {
            color: '#e0e6f1',
          },
        },
        axisLabel: {
          show: true,
        },
        axisTick: {
          show: false,
        },
        splitLine: {
          show: false,
          lineStyle: {
            color: '#e0e6f1',
          },
        },
        splitArea: {},

        nameTextStyle: {
          padding: obj.gridLeft - 30,
          color: 'rgba(191,217,255,1)',
        },
      })
    }

    var xAxisarr = {}
    var gridarr = {
      bottom: obj.gridBottom + 'px',
      top: obj.gridTop + 'px',
      right: obj.gridRight + 'px',
      left: obj.gridLeft + 'px',
    }
    var linearr = []
    let dataset = result.data
    var label = null
    if (obj.labeldirection === 'heng') {
      label = {
        show: obj.showLabel,
        position: obj.labelPos, // 'top',
        distance: 5,
        formatter: function (item) {
          if (
            obj.predict ||
            (json.algorithmValues != null &&
              json.algorithmValues.timeForcast &&
              json.algorithmValues.timeForcast.enabled)
          ) {
            return numberGolbalFormat(obj.formatterNum, item.value) + ''
          } else {
            return (
              numberGolbalFormat(
                obj.formatterNum,
                item.value[item.seriesName]
              ) + ''
            )
          }
        },
      }
    } else {
      let distance = 0
      if (obj.labelPos === 'top') {
        distance = -10
      } else if (obj.labelPos === 'bottom') {
        distance = 10
      }
      label = {
        show: obj.showLabel,
        position: obj.labelPos,
        distance: distance,
        lineHeight: 12,
        formatter: function (item) {
          let value = null
          if (
            obj.predict ||
            (json.algorithmValues != null &&
              json.algorithmValues.timeForcast &&
              json.algorithmValues.timeForcast.enabled)
          ) {
            value = numberGolbalFormat(obj.formatterNum, item.value) + ''
          } else {
            value =
              numberGolbalFormat(
                obj.formatterNum,
                item.value[item.seriesName]
              ) + ''
          }
          var ele = ''
          for (let index = 0; index < value.length; index++) {
            ele += value[index] + '\n'
          }
          return ele
        },
      }
    }
    if (obj.predict) {
      if (
        obj.predicttime &&
        obj.predicttime !== '' &&
        obj.predictdata &&
        obj.predictdata !== ''
      ) {
        dataSort(result.srcdata, 'string', obj.predicttime, -1)
      }
      scaleFields.forEach((item, index) => {
        let data1 = []
        let data2 = []
        let xdata = []
        if (
          obj.predicttime &&
          obj.predicttime !== '' &&
          obj.predictdata &&
          obj.predictdata !== ''
        ) {
          let arr = obj.predictdata.split(',')

          for (let index in result.data) {
            const date = result.data[index][dimField]
            xdata.push(date)
            if (
              result.data[index][item] === undefined ||
              result.data[index][item] === null
            ) {
              data2.push('')
            } else {
              data2.push(result.data[index][item])
            }

            if (index + '' === result.data.length - 1 + '') {
              data1.push(result.data[index][item])
            } else {
              data1.push('-')
            }
          }
          let pv = arr[index]
          for (let index in result.srcdata) {
            if (
              result.srcdata[index][pv] !== undefined &&
              result.srcdata[index][pv] !== null
            ) {
              data1.push(result.srcdata[index][pv])
              data2.push('-')
            } else {
              data1.push('')
              data2.push('-')
            }
            if (
              result.srcdata[index][obj.predicttime] !== undefined &&
              result.srcdata[index][obj.predicttime] !== null
            ) {
              const predictdate = result.srcdata[index][obj.predicttime]
              xdata.push(moment(predictdate).format(formatDateStyle(format)))
            }
          }
        } else {
          for (let index in result.data) {
            const date = result.data[index][dimField]
            xdata.push(date)
            if (
              moment(date, formatDateStyle(format)).valueOf() >
              moment().valueOf()
            ) {
              data1.push(result.data[index][item])
              data2.push('-')
            } else {
              data1.push('-')
              data2.push(result.data[index][item])
            }
          }
          let splitindex = data2.indexOf('-')
          data1.splice(splitindex - 1, 1, data2[splitindex - 1])
        }
        xAxisarr = {
          type: 'category',
          data: xdata,
          // gridIndex: index,
          boundaryGap: true,
          show: true,
          nameTextStyle: {
            color: 'rgba(191,217,255,1)',
          },
          axisLine: {
            lineStyle: {
              color: 'rgba(255,255,255,0.15)',
            },
          },
          axisLabel: {
            show: true,
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            show: false,
            lineStyle: {
              color: 'rgba(255,255,255,0.15)',
            },
          },
          splitArea: {},
        }
        let ml = {}
        if (obj.markmeasure) {
          let markfname = obj.markmeasure.aliasName || obj.markmeasure.fieldName
          if (item === markfname) {
            ml = markline
          }
        }
        // let areacolor = colors[index] + '00'

        linearr.push({
          name: scaleFields[index],
          type: 'line',
          symbol: 'circle',
          data: data1,
          lineStyle: {
            normal: {
              width: obj.strokeWidth,
              type: 'dotted',
            },
          },
          itemStyle: {
            // eslint-disable-next-line no-undef
            color: new echarts.graphic.LinearGradient(
              0,
              0,
              0,
              1,
              [
                {
                  offset: 0,
                  color: colorSrc.torgba(colors[index * 2]),
                },
                {
                  offset: 1,
                  color: colorSrc.torgba(colors[index * 2 + 1]),
                },
              ],
              false
            ),
      },
          markLine: ml,
          animationEasing: 'quarticInOut',
          animationDuration: 1000,
          label: label,
          smooth: obj.curve,
          showSymbol: obj.curveBreak,
        })

        linearr.push({
          type: 'line',
          name: scaleFields[index],
          symbol: 'circle',
          data: data2,
          lineStyle: {
            normal: {
              width: obj.strokeWidth,
            },
          },
          itemStyle: {
            // eslint-disable-next-line no-undef
            color: new echarts.graphic.LinearGradient(
              0,
              0,
              0,
              1,
              [
                {
                  offset: 0,
                  color: colorSrc.torgba(colors[index * 2]),
                },
                {
                  offset: 1,
                  color: colorSrc.torgba(colors[index * 2 + 1]),
                },
              ],
              false
            ),
      },
          markLine: ml,
          animationEasing: 'quarticInOut',
          animationDuration: 1000,
          label: label,
          smooth: obj.curve,
          showSymbol: obj.curveBreak,
        })
        dataset = []
        xdata.forEach((e, i) => {
          let datapair = {}
          datapair[dimField] = e
          datapair[item] = data1[i] === '-' ? data2[i] : data1[i]
          dataset.push(datapair)
        })
      })
    } else {
      xAxisarr = {
        type: 'category',
        // gridIndex: index,
        show: true,
        boundaryGap: true,
        axisTick: {
          show:false,
          alignWithLabel: false,
        },
        axisPointer: {
          type: 'shadow',
        },
        nameTextStyle: {
          color: 'rgba(191,217,255,1)',
        },
        axisLine: {
          show: true,
          lineStyle: {
            color: 'rgba(224,230,241,1)',
          },
        },
        axisLabel: {
          show: true,
        },
        splitLine: {
          show: false,
          lineStyle: {
            color: 'rgba(255,255,255,0.15)',
          },
        },
        splitArea: {},
      }
      scaleFields.forEach((item, index) => {
        let ml = {}
        if (obj.markmeasure) {
          let markfname = obj.markmeasure.aliasName || obj.markmeasure.fieldName
          if (item === markfname) {
            ml = markline
          }
        }
        // let areacolor = colors[index] + '00'
        // if (obj.areaOpacity) {
        //   areacolor = colors[index] + 'f2'
        // }
        let xdata = []
        if (
          json.algorithmValues != null &&
          json.algorithmValues.timeForcast != null &&
          json.algorithmValues.timeForcast.enabled
        ) {
          const timeForcast = json.algorithmValues.timeForcast
          const predictDuration = timeForcast.predictDuration
          let data1 = []
          let data2 = []
          for (let curIndex = 0; curIndex < result.data.length; curIndex++) {
            xdata.push(result.data[curIndex][dimField])
            if (curIndex < result.data.length - predictDuration) {
              data1.push(result.data[curIndex][item])
              data2.push('-')
            } else {
              if (curIndex === result.data.length - predictDuration) {
                data1.push(result.data[curIndex][item])
              } else {
                data1.push('-')
              }
              data2.push(result.data[curIndex][item])
            }
          }
          xAxisarr.data = xdata
          linearr.push({
            name: scaleFields[index],
            type: 'line',
            symbol: 'circle',
            data: data1,
            lineStyle: {
              normal: {
                width: obj.strokeWidth,
              },
            },
            itemStyle: {
              // eslint-disable-next-line no-undef
              color: new echarts.graphic.LinearGradient(
                0,
                0,
                0,
                1,
                [
                  {
                    offset: 0,
                    color: colorSrc.torgba(colors[index * 2]),
                  },
                  {
                    offset: 1,
                    color: colorSrc.torgba(colors[index * 2 + 1]),
                  },
                ],
                false
              ),
        },
            markLine: ml,
            animationEasing: 'quarticInOut',
            animationDuration: 1000,
            label: label,
            smooth: obj.curve,
            showSymbol: obj.curveBreak,
          })
          var timeForcastMl = {}
          if (
            timeForcast.remarklabel &&
            result.data &&
            result.data.length > 0
          ) {
            timeForcastMl = {
              label: {
                formatter: () => {
                  return timeForcast.remark
                },
              },
              symbol: 'none',
              lineStyle: {
                color: 'gray',
              },
              data: [
                {
                  xAxis: '',
                },
              ],
            }

            if (result.data.length < timeForcast.predictDuration) {
              timeForcastMl.data[0].xAxis =
                result.data[result.data.length - 1][dimField]
            } else {
              timeForcastMl.data[0].xAxis =
                result.data[result.data.length - timeForcast.predictDuration][
                  dimField
                ]
            }
          }
          linearr.push({
            name: scaleFields[index],
            type: 'line',
            symbol: 'circle',
            data: data2,
            lineStyle: {
              normal: {
                width: obj.strokeWidth,
                type: 'dotted',
              },
            },
            itemStyle: {
              // eslint-disable-next-line no-undef
              color: new echarts.graphic.LinearGradient(
                0,
                0,
                0,
                1,
                [
                  {
                    offset: 0,
                    color: colorSrc.torgba(colors[index * 2]),
                  },
                  {
                    offset: 1,
                    color: colorSrc.torgba(colors[index * 2 + 1]),
                  },
                ],
                false
              ),
        },
            markLine: timeForcastMl,
            animationEasing: 'quarticInOut',
            animationDuration: 1000,
            label: label,
            smooth: obj.curve,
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
          try {
            linearr.push({
              type: 'line',
              filterName: yAxisScaleFields[index],
              symbol: 'circle',
              lineStyle: {
                normal: {
                  width: obj.strokeWidth,
                },
              },
              itemStyle: {
                // eslint-disable-next-line no-undef
                color: new echarts.graphic.LinearGradient(
                    0,
                    0,
                    0,
                    1,
                    [
                      {
                        offset: 0,
                        color: colorSrc.torgba(colors[index * 2]),
                      },
                      {
                        offset: 1,
                        color: colorSrc.torgba(colors[index * 2 + 1]),
                      },
                    ],
                    false
                ),
              },
              markLine: ml,
              animationEasing: 'quarticInOut',
              animationDuration: 1000,
              label: label,
              smooth: obj.curve,
              showSymbol: obj.curveBreak,
            })
          } catch (e) {
            console.log(e, '22222')
          }
        }
      })
    }
    let option = {
      color: colors,
      dataset: {
        source: dataset,
      },
      tooltip: {
        show: obj.showTooltip,
        trigger: 'axis',
        formatter: function (params) {
          let tooltip = ''
          if (
            obj.predict ||
            (json.algorithmValues != null &&
              json.algorithmValues.timeForcast &&
              json.algorithmValues.timeForcast.enabled)
          ) {
            tooltip = htmlEncode(params[0].name)
            let valueMap = {}
            params.forEach((item, index) => {
              if (item.value === '-') {
                return
              }
              if (valueMap[item.seriesName] === item.value) {
                return
              }
              tooltip +=
                '</br>' +
                item.marker +
                item.seriesName +
                ' : ' +
                numberGolbalFormat(obj.formatterNum, item.value)
              valueMap[item.seriesName] = item.value
            })
          } else {
            tooltip = htmlEncode(params[0].name)
            params.forEach((item) => {
              tooltip +=
                '</br>' +
                item.marker +
                item.seriesName +
                ' : ' +
                numberGolbalFormat(
                  obj.formatterNum,
                  item.value[item.seriesName]
                )
            })
          }

          return tooltip
        },
      },
      grid: gridarr,
      xAxis: xAxisarr,
      yAxis: yAxisarr,
      legend: {
        show: obj.showLegend,
        left: obj.xlegend,
        top: 'top',
        type: 'plain',
        orient: 'horizontal',
        itemWidth: 10,
        itemHeight: 3,
          itemStyle: {
            opacity: 0,
          },
          pageIconColor: '#aaa',
          pageIconInactiveColor: '#2f4554',
        formatter: (name) => {
          name = name + ''
          if (name.length > 10) {
            name = name.slice(0, 10) + '...'
          }
          return name
        },
        tooltip: {
          show: false,
        },
        textStyle: {
          color: '#fff',
        },
      },
      series: linearr,
    }
    if (obj.areaOpacity) {
      option.series.forEach((item) => {
        item.areaStyle = {
          opacity: 0.6
        }
      })
    }
    if (obj.yAxisShow){
      let yAxis1Unit = obj.yAxis1Unit.split(',')
      let yAxis2Unit = obj.yAxis2Unit.split(',')
      yAxis1Unit.forEach(unit => {
        option.series.forEach((item, index) => {
          let name = item.filterName
          if(name.indexOf(unit) !== -1 && unit !== ''){
            item.yAxisIndex = 0
          }
        })
      })
      yAxis2Unit.forEach(unit => {
        option.series.forEach((item, index) => {
          let name = item.filterName
          if(name.indexOf(unit) !== -1 && unit !== ''){
            item.yAxisIndex = 1
          }
        })
      })
    }
    if (obj.showDataZoom) {
      option.dataZoom = {
        type: 'slider',
        show: obj.showDataZoom,
        // xAxisIndex: dataZoomIndexs,
        bottom: '0%',
        start: obj.dataZoomStart,
        end: obj.dataZoomEnd,
      }
    }
    let dataParam = {}
    dataParam.srcdata = srcdata
    dataParam.data = result.data
    dataParam.themeId = json.themeId || 'white'
    dataParam.type = json.type

    if (obj.customOption) {
      let customOption = null
      try {
        // eslint-disable-next-line no-new-func
        let func = new Function('echarts', 'dataParam', obj.customOption)
        customOption = func(echarts, dataParam)
      } catch (e) {}
      dataParam = null
      if (customOption) {
        if (customOption.yAxis && !Array.isArray(customOption.yAxis)) {
          customOption.yAxis = [customOption.yAxis]
        }
        option = deepMerge(option, customOption || {})
      }
    }

    result.config = { option: option, customdataEevent: obj.customdataEevent }
    result.json = json
    return result
  },
}
