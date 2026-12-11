import { dataConverter } from '@/utils/commonDataConverter'
import { numberGolbalFormat, deepMerge } from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'
import * as echarts from 'echarts'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'baifenbiyibiaopan'
      }
    }

    // 获取attrs参数
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    if (!json.ds.d || !json.ds.m || json.ds.d.length < 1 || json.ds.m.length < 1) {
      return {
        type: json.type
      }
    }
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)
    result.obj = obj
    // 获取维度
    let dimField = ''

    let subd = json.ds.d[0]
    dimField = subd.aliasName || ''
    if (dimField === '') {
      dimField = subd.fieldName
    }

    // 获取度量
    let scaleField = ''
    let subm = json.ds.m[0]
    scaleField = subm.aliasName || ''
    if (scaleField === '') {
      scaleField = subm.fieldName
    }

    // function filterItemBy (items, field, value) {
    //   if (items) {
    //     for (let item of items) {
    //       let name = item[field] || ''
    //       if (name === value) {
    //         return item
    //       }
    //     }
    //   }
    //   return null
    // }
    let dimarr = []
    let scalearr = []
    result.data.forEach((item) => {
      let name = item[dimField] || ''
      let value = item[scaleField] || ''
      dimarr.push(name)
      scalearr.push(value)
    })

    let scaleColor = result.scaleColor

    let bigPosX = obj.bigPosX
    let bigPosY = obj.bigPosY
    let spaceCenterX = obj.spaceCenterX || 33
    let spaceCenterY = obj.spaceCenterY || 10
    let centers = [[bigPosX + '%', bigPosY + '%'], [50 - spaceCenterX + '%', 50 + spaceCenterY + '%'], [50 + spaceCenterX + '%', 50 + spaceCenterY + '%']]
    let big = obj.bigRadius || 30
    let small = obj.smallRadius || 15
    let radiusLists = [[big + 12 + '%', big + 10 + '%', big + '%', big + 10 + '%', big + 7 + '%'], [small + 12 + '%', small + 10 + '%', small + '%', small + 10 + '%', small + 7 + '%'], [small + 12 + '%', small + 10 + '%', small + '%', small + 10 + '%', small + 7 + '%']]
    let bigFont = obj.bigFont || 40
    let smallFont = obj.smallFont || 25
    let fontSizes = [bigFont, smallFont, smallFont]
    let bigSplitLinelen = obj.bigSplitLinelen || 25
    let smallSplitLinelen = obj.smallSplitLinelen || 20
    let splitLinelens = [bigSplitLinelen, smallSplitLinelen, smallSplitLinelen]
    let bigTitleFontSize = obj.bigTitleFontSize || 20
    let smallTitleFontSize = obj.smallTitleFontSize || 15
    let titleFontSizes = [bigTitleFontSize, smallTitleFontSize, smallTitleFontSize]
    let bigTitleFontPos = obj.bigTitleFontPos || 60
    let smallTitleFontPos = obj.smallTitleFontPos || 70
    let titleFontPoss = [bigTitleFontPos, smallTitleFontPos, smallTitleFontPos]
    let bigTitleFontColor = obj.bigTitleFontColor || '#fff'
    let smallTitleFontColor = obj.smallTitleFontColor || 'red'
    let titleFontColors = [bigTitleFontColor, smallTitleFontColor, smallTitleFontColor]

    let titles = dimarr || ['', '', '']
    let datas = scalearr || [0, 0, 0]
    while (titles.length < 3) {
      titles.push('')
    }
    while (datas.length < 3) {
      datas.push(0)
    }

    let formatterStr = obj.formatterStr || ''
    let formatterStrs = [formatterStr, formatterStr, formatterStr]

    let formulasimpleset = []
    if (obj.formulasimpleset) {
      try {
        formulasimpleset = JSON.parse(obj.formulasimpleset)
      } catch (e) {
        // console.log(e)
      }
    }
    let ringColors = obj.ringColor.split(',')
    datas = datas.map(data => {
      if (typeof (data) === 'string') {
        data = data.trim()
      }
      if (isNaN(data) || data === false || data === '' || data === undefined || data === null) {
        data = ' '
      } else {
        data = parseFloat(data)
      }
      if (!obj.floatIntType) {
        data = data * 100
      }
      return data
    })

    datas.forEach((item, i) => {
      let cc = ''
      let value = item
      let name = titles[i]
      for (let f of formulasimpleset) {
        let color = f.color
        let js = f.value || ''
        if (js.indexOf('return ') === -1) {
          js = 'return ' + js
        }
        let func = null
        try {
          // eslint-disable-next-line no-new-func
          func = new Function('value', 'name', js)
          let v = func(value, name)
          if (v) {
            cc = color
          }
        } catch (e) {
          //  console.log(e) 
          }
      }
      if (cc) {
        ringColors[i] = cc
      }
    })
    let finallys = []
    function goMany () {
      let len = centers.length
      for (let i = 0; i < len; i++) {
        finallys = finallys.concat(getSeriesDatas(centers[i], radiusLists[i], fontSizes[i], splitLinelens[i], titleFontSizes[i], titleFontPoss[i], titleFontColors[i], titles[i], formatterStrs[i], datas[i], ringColors[i]))
      }
      return finallys
    }
    function getSeriesDatas (center, radiusListarr, fontSizepx, splitLinelen, titleFontSize, titleFontPos, titleFontColor, title, formatterStr, data, ringColor) {
      let series = [
        {
          axisLine: {
            lineStyle: {
              color: [
                [1, '#3E789F99']
              ],
              width: 2
            }
          }
        },
        {
          axisLine: {
            lineStyle: {
              color: [
                [1, '#3E789F']
              ],
              width: 2
            }
          }
        },

        {
          axisLine: {
            lineStyle: {
              color: [
                [1, '#045d97']
              ],
              width: 2
            }
          }
        },

        {
          clockwise: false,
          startAngle: 25,
          endAngle: 155,
          axisLine: {
            lineStyle: {
              color: [
                [0, new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                  offset: 0,
                  color: 'rgba(5,251,251,1)'
                }, {
                  offset: 1,
                  color: 'rgba(38,197,254,0.00)'
                }])],
                [1, new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                  offset: 0,
                  color: 'rgba(5,251,251,1)'
                }, {
                  offset: 1,
                  color: 'rgba(38,197,254,0.00)'
                }])]
              ],
              shadowColor: '#05fbfb',
              shadowBlur: 0,
              width: 0
            }
          }
        }
      ]
      const radiusList = radiusListarr
      series = series.map((item, index, array) => {
        const publicSection = {
          type: 'gauge',
          radius: radiusList[index],
          detail: {
            show: false
          },
          axisTick: {
            show: false
          },
          splitLine: {
            show: false
          },
          axisLabel: {
            show: false
          },
          pointer: {
            show: false
          }
        }
        if (array.length !== (index + 1)) {
          Object.assign(publicSection, {
            startAngle: 359.99,
            endAngle: 0
          })
        }
        return Object.assign(item, publicSection)
      })
      series.push({
        startAngle: 225,
        endAngle: -45,
        type: 'gauge',
        radius: radiusList[4],
        data: [0.000],
        splitNumber: 50,
        axisLine: {
          show: false,
          lineStyle: {
            color: [
              [data / 100, ringColor],
              [1, 'rgba(67, 151, 244, 0.4)']
            ]
          }
        },
        axisTick: {
          distance: -(splitLinelen),
          length: splitLinelen / 1.5,
          splitNumber: 1,
          lineStyle: {
            color: 'auto'
          }
        },
        detail: {
          show: false
        },
        splitLine: {
          show: false
        },
        axisLabel: {
          show: false
        },
        pointer: {
          show: false
        }
      })
      series.push({
        name: name,
        title: {
          color: titleFontColor,
          fontSize: titleFontSize,
          offsetCenter: [0, titleFontPos + '%']
        },
        type: 'gauge',
        data: [{ name: title, value: data }],
        axisLine: {
          show: false
        },
        axisTick: {
          show: false
        },
        splitLine: {
          show: false
        },
        detail: {
          offsetCenter: [0, '6%'],
          textStyle: {
            fontWeight: 'bolder',
            color: obj.centerColorTop || '#00f0ff',
            fontSize: fontSizepx
          },
          rich: {
            b: {
              color: obj.centerColorBottom || '#00f0ff',
              lineHeight: 30,
              fontSize: fontSizepx - 3
            }
          },
          formatter (value) {
            return numberGolbalFormat(obj.formatterNum, value) + obj.unit + '\n' + '{b|' + formatterStr + '}'
          },
          padding: [10, 10, 15, 10]
        },
        axisLabel: {
          show: false,
          color: '#fff',
          fontSize: 20,
          distance: -27
        },
        pointer: {
          show: false,
          length: '92%'
        }
      })
      series = series.map(item => Object.assign(item, {
        center: center
      }))

      return series
    }

    let option = {
      color: scaleColor,
      dataset: {
        source: result.data
      },
      series: goMany()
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
