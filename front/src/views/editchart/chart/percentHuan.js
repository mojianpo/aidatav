import { dataConverter } from '@/utils/commonDataConverter'
import { numberGolbalFormat } from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'
import themeFacade from '@/utils/themeFacade'

export default {
  converter: function (json, srcdata, param) {
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type

    let attrs = json.attrs || []
    let config = chartSrv.mergeAttrs(json.type, attrs)

    config.textColor = themeFacade[result.theme].label.color
    config.bgcolor = themeFacade[result.theme].widget.bgcolor
    let gradientColors = [...(themeFacade[result.theme].widget.gradientColors)]
    if (config.fromColor) {
      gradientColors[0] = config.fromColor
    }
    if (config.toColor) {
      gradientColors[1] = config.toColor
    }

    let w = (1 - config.huanwidth) * 100

    let ds = result.data || []
    let v = null
    if (ds.length > 0 && json.ds.m.length > 0) {
      let subd = json.ds.m[0]
      let scaleField = ''
      scaleField = subd.aliasName || ''
      if (scaleField === '') {
        scaleField = subd.fieldName
      }
      v = ds[0] || 0
      config.name = scaleField
    }

    config.srcvalue = numberGolbalFormat(config.formatterNum, v)
    if (v === null || v === undefined) {
      config.value = 0
    } else {
      let sumvalue = parseFloat(config.sumvalue)
      if (isNaN(sumvalue) || sumvalue === 0) {
        sumvalue = 1
      }
      v = (v * 100) / sumvalue
      let percentValue = numberGolbalFormat(config.formatterNum, v)
      if (percentValue === null) {
        percentValue = 0
      }
      config.value = percentValue
    }
    let title = ''

    if (config.displayPercent) {
      title = config.value + '%'
    } else {
      title = config.srcvalue + ''
    }

    let option = {
      color: [config.bgcolor],
      title: {
        show: config.showPercent,
        position: 'center',
        left: 'center',
        top: 'center',
        text: title,
        textStyle: {
          color: config.textColor,
          fontSize: config.fontSize,
          fontWeight: 'bold'
        }
      },
      series: [
        {
          name: 'Line 1',
          type: 'pie',
          radius: [w + '%', '66%'],
          itemStyle: {
            normal: {
              label: {
                show: false
              },
              labelLine: {
                show: false
              }
            }
          },
          data: [
            {
              value: v,
              name: '01',
              itemStyle: {
                normal: {
                  color: {
                    // 完成的圆环的颜色
                    colorStops: [
                      {
                        offset: 0,
                        color: gradientColors[0] // 0% 处的颜色
                      },
                      {
                        offset: 1,
                        color: gradientColors[1] // 100% 处的颜色
                      }
                    ]
                  },
                  label: {
                    show: false
                  },
                  labelLine: {
                    show: false
                  }
                }
              }
            },
            {
              name: '02',
              value: 100 - v
            }
          ]
        }
      ]
    }

    config.option = option
    result.config = config
    result.json = json

    return result
  }
}
