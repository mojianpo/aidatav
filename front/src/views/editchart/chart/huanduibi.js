import { dataConverter, conflictColor } from '@/utils/commonDataConverter'
import { numberGolbalFormat, htmlEncode, deepMerge , toJsonParse } from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'
import * as echarts from 'echarts'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'huanduibi'
      }
    }

    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    // let scaleColor = result.scaleColor
    if (json.ds.d.length < 1 || json.ds.m.length < 1) {
      return {
        type: json.type
      }
    }

    // 维度
    let subd = json.ds.d[0]
    let dimField = subd.aliasName || ''
    if (dimField === '') {
      dimField = subd.fieldName
    }

    // 度量
    let subm = json.ds.m[0]
    let mField = subm.aliasName || ''
    if (mField === '') {
      mField = subm.fieldName
    }

    var piearr = []
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)

    result.obj = obj
    let label = null
    if (obj.labeldirection === 'heng') {
      label = {
        show: obj.showLabel,
        position: 'top',
        distance: 5,
        formatter: function (params) {
          return params.name + '\n' + numberGolbalFormat(obj.formatterNum, params.value)
        }
      }
    } else {
      label = {
        show: obj.showLabel,
        position: 'top',
        distance: -10,
        lineHeight: 12,
        formatter: function (params) {
          return params.name + '\n' + numberGolbalFormat(obj.formatterNum, params.value)
        }
      }
    }
    let colors = []
    if (obj.colorChange) {
      colors = toJsonParse(obj.colorChange) || []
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
    const newdata = []
    let legendData = []
    let sum = 0
    let count = 0
    for (let i = 0; i < result.data.length; i++) {
      let item = result.data[i]
      sum += (item[mField] || 0)
      if (item[mField]) {
        count++
      }
    }

    for (let i = 0; i < result.data.length; i++) {
      let item = result.data[i]
      if (result.cfarr && result.cfarr.length > 0) {
        let color = conflictColor(mField, item[mField], i, result.cfarr, json)
        if (color === null) {
          color = colors[i % colors.length]
        }
        legendData.push(item[dimField])
        if (item[mField]) {
          if (count > 1) {
            newdata.push({
              value: item[mField],
              name: item[dimField],
              srcitem: item,
              itemStyle: {
                normal: {
                  borderWidth: 5,
                  // shadowBlur: 20,
                  color: color,
                  borderColor: color,
                  shadowColor: color
                }
              }
            }, {
              value: sum / 15 / count,
              name: '',
              label: {
                show: false
              },
              itemStyle: {
                normal: {
                  label: {
                    show: false
                  },
                  labelLine: {
                    show: false
                  },
                  color: 'rgba(0, 0, 0, 0)',
                  borderColor: 'rgba(0, 0, 0, 0)',
                  borderWidth: 0
                }
              }
            })
          } else {
            newdata.push({
              value: item[mField],
              name: item[dimField],
              srcitem: item,
              itemStyle: {
                normal: {
                  borderWidth: 5,
                  // shadowBlur: 20,
                  color: color,
                  borderColor: color,
                  shadowColor: color
                }
              }
            })
          }
        } else {
          newdata.push({
            value: 0,
            name: item[dimField],
            srcitem: item,
            label: {
              show: false
            },
            itemStyle: {
              normal: {
                borderWidth: 5,
                // shadowBlur: 20,
                color: color,
                borderColor: color,
                shadowColor: color
              }
            }
          }, {
            value: 0,
            name: '',
            label: {
              show: false
            },
            itemStyle: {
              normal: {
                label: {
                  show: false
                },
                labelLine: {
                  show: false
                },
                color: 'rgba(0, 0, 0, 0)',
                borderColor: 'rgba(0, 0, 0, 0)',
                borderWidth: 0
              }
            }
          })
        }
      } else {
        legendData.push(item[dimField])
        if (item[mField]) {
          if (count > 1) {
            newdata.push({
              value: item[mField],
              name: item[dimField],
              srcitem: item,
              itemStyle: {
                normal: {
                  borderWidth: 5,
                  // shadowBlur: 20
                }
              }
            }, {
              value: sum / 15 / count,
              name: '',
              label: {
                show: false
              },
              itemStyle: {
                normal: {
                  label: {
                    show: false
                  },
                  labelLine: {
                    show: false
                  },
                  color: 'rgba(0, 0, 0, 0)',
                  borderColor: 'rgba(0, 0, 0, 0)',
                  borderWidth: 0
                }
              }
            })
          } else {
            newdata.push({
              value: item[mField],
              name: item[dimField],
              srcitem: item,
              itemStyle: {
                normal: {
                  borderWidth: 5,
                  // shadowBlur: 20
                }
              }
            })
          }
        } else {
          newdata.push({
            value: 0,
            name: item[dimField],
            srcitem: item,
            label: {
              show: false
            },
            itemStyle: {
              normal: {
                borderWidth: 5,
                // shadowBlur: 20
              }
            }
          }, {
            value: 0,
            name: '',
            label: {
              show: false
            },
            itemStyle: {
              normal: {
                label: {
                  show: false
                },
                labelLine: {
                  show: false
                },
                color: 'rgba(0, 0, 0, 0)',
                borderColor: 'rgba(0, 0, 0, 0)',
                borderWidth: 0
              }
            }
          })
        }
      }
    }

    piearr.push({
      name: dimField,
      type: 'pie',
      clockWise: false,
      radius: [obj.outerRadius + '%', (obj.outerRadius + obj.innerRadius) + '%'],
      hoverAnimation: true,
      center: ['50%', '50%'],
      label: label,
      labelLine: {
        width: 4,
        length: 20,
        length2: 30,
        show: true,
        showAbove: true
      },
      itemStyle: {
        normal: {
          color: function (e, i) {
            let name = e.data.name
            let value = e.data.value
            let formulaset = []
            if (obj.formulaset) {
              try {
                formulaset = JSON.parse(obj.formulaset)
              } catch (e) {
                // console.log(e)
              }
            }
            let color = colors[parseInt(e.dataIndex / 2)]

            for (let f of formulaset) {
              let cc = f.color
              let js = f.value || ''
              if (js.indexOf('return ') === -1) {
                js = 'return ' + js
              }
              let func = null
              try {
                // eslint-disable-next-line no-new-func
                func = new Function('name', 'value', js)
                let v = func(name, value)
                if (v) {
                  color = cc
                }
              } catch (e) {
                //  console.log(e)
              }
            }
            return color
          }
        }
      },
      data: newdata
    })

    let option = {
      color: colors,
      graphic: {
        elements: [
        ]
      },
      legend: {
        type: 'scroll',
        show: obj.showLegend,
        left: obj.xlegend,
        top: 'top',
        data: legendData,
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
          if (!params.name) {
            return
          }
          let tooltip = htmlEncode(params.name)
          let v = 0
          if (sum) {
            v = params.value * 100 / sum
          }
          tooltip += '</br>' + params.marker + mField + ' : ' + (numberGolbalFormat(obj.formatterNum, v)) + '%'
          if (param.colors && param.colors.length > 0 && params.data.srcitem) {
            let cc = param.colors[0]
            let v = params.data.srcitem[cc.fieldName]
            if (subm.fieldName === cc.fieldName && subm.polyModel === cc.numbersetting.polyModel) {

            } else {
              tooltip += '</br>' + params.marker + cc.fieldName + ' : ' + (numberGolbalFormat(obj.formatterNum, v))
            }
          }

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
