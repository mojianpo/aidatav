import { dataConverter, conflictColorNormalArr } from '@/utils/commonDataConverter'
import { deepMerge, numberGolbalFormat, htmlEncode } from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'
import * as echarts from 'echarts'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'duohuan'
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
    let scaleColor = result.scaleColor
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
    let data = []
    result.data.forEach((item) => {
      let name = item[dimField] || ''
      let value = 0
      let sum = 0
      scaleFields.forEach((e, i) => {
        if (i === 0) {
          value = item[e]
        } else if (i === 1) {
          sum = item[e]
        }
      })
      let tem = { name: name, value: value, sum: sum, srcitem: item }
      data.push(tem)
    })

    let series = []
    let yAxis = []
    for (let i = 0; i < data.length; i++) {
      let sumru = data.length * 10
      let vv = 0
      let value = data[i].value
      if (value === null || value === undefined) {
        value = 0
      }
      if (data[i].sum) {
        vv = data[i].sum - data[i].value
      }
      let sumv = data[i].sum
      if (!sumv || isNaN(sumv)) {
        sumv = 0
      }
      if (!vv || isNaN(vv)) {
        vv = 0
      }
      let vs = [value, sumv]
      let cf = null
      if (json.extra) {
        cf = json.extra.cf
      }

      let color = conflictColorNormalArr(scaleFields, vs, cf)
      if (color === null) {
        color = scaleColor[i % scaleColor.length]
      }
      if (sumv < value) {
        value = 0
      }
      series.push({
        name: dimField,
        type: 'pie',
        clockWise: false,
        hoverAnimation: false,
        radius: [sumru + 5 - i * 10 + '%', sumru - i * 10 + '%'],
        center: ['40%', '50%'],
        label: {
          show: false
        },
        itemStyle: {
          normal: {
            color: color
          },
          label: {
            show: false
          },
          labelLine: {
            show: false
          },
          borderWidth: 2
        },
        data: [{
          value: value,
          name: data[i].name,
          srcitem: data[i].srcitem
        },
        {
          value: value === 0 && vv === 0 ? 1 : vv,
          name: '',
          itemStyle: {
            color: 'transparent'
          },
          tooltip: {
            show: false
          },
          hoverAnimation: false
        }
        ]
      })
      series.push({
        name: dimField,
        type: 'pie',
        silent: true,
        z: 1,
        clockWise: false,
        hoverAnimation: false,
        radius: [sumru + 5 - i * 10 + '%', sumru - i * 10 + '%'],
        center: ['40%', '50%'],
        label: {
          show: false
        },
        itemStyle: {
          label: {
            show: false
          },
          labelLine: {
            show: false
          },
          borderWidth: 2
        },
        data: [{
          value: 7.5,
          itemStyle: {
            color: '#ccc'
          },
          tooltip: {
            show: false
          },
          hoverAnimation: false
        },
        {
          value: 2.5,
          itemStyle: {
            color: 'rgba(0,0,0,0)',
            borderWidth: 0
          },
          tooltip: {
            show: false
          },
          hoverAnimation: false
        }
        ]
      })
      let v = 0
      if (sumv) {
        v = value * 100 / sumv
      }

      yAxis.push(numberGolbalFormat(obj.formatterNum, v) + '%')
    }

    let option = {
      color: scaleColor,
      legend: {
        show: obj.showLegend,
        icon: 'circle',
        top: 'center',
        left: '65%',
        data: name,
        itemGap: obj.legendGap,
        orient: 'horizontal',
        formatter: (name) => {
          return (
            '{title|' + name + '}\n{value|' + scaleFields[1] + ': }{value|' + ((data.find((item) => { return item.name === name }).sum >= 0 && data.find((item) => { return item.name === name }).sum !== undefined && data.find((item) => { return item.name === name }).sum !== null) ? numberGolbalFormat(obj.formatterNum, data.find((item) => { return item.name === name }).sum) : '') + '}'
          )
        },
        textStyle: {
          rich: {
            title: {
              fontSize: obj.legendFont,
              lineHeight: obj.legendPadding,
              color: obj.legendcolor
            },
            value: {
              fontSize: obj.legendFont,
              lineHeight: obj.legendPadding,
              color: obj.legendcolor
            }
          }
        }
      },
      tooltip: {
        show: obj.showTooltip,
        trigger: 'item',
        formatter: function (params) {
          let tooltip = htmlEncode(params.name)
          tooltip += '</br>' + params.marker + scaleFields[0] + ' : ' + (numberGolbalFormat(obj.formatterNum, params.value))
          if (param.colors && param.colors.length > 0 && params.data.srcitem) {
            let cc = param.colors[0]
            let v = params.data.srcitem[cc.fieldName]
            if (json.ds.m.find(e => e.fieldName === cc.fieldName) && json.ds.m.find(e => e.polyModel === cc.numbersetting.polyModel)) {

            } else {
              tooltip += '</br>' + params.marker + cc.fieldName + ' : ' + (numberGolbalFormat(obj.formatterNum, v))
            }
          }
          return tooltip
        }
      },
      grid: {
        top: obj.gridTop + '%',
        left: obj.gridLeft + '%',
        width: '40%',
        height: obj.gridHeight + '%',
        containLabel: false
      },
      yAxis: [{
        z: 11,
        type: 'category',
        inverse: true,
        axisLine: {
          show: false
        },
        axisTick: {
          show: false
        },
        axisLabel: {
          interval: 0,
          inside: true,
          textStyle: {
            color: obj.legendcolor,
            fontSize: 14
          },
          show: true
        },
        data: yAxis
      }],
      xAxis: [{
        show: false
      }],
      series: series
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
