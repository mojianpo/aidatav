import { dataConverter } from '@/utils/commonDataConverter'
import * as d3 from 'd3'
import chartSrv from '@/components/ChartList/charts.js'
import { numberGolbalFormat, htmlEncode, deepMerge } from '@/utils/index.js'
import * as echarts from 'echarts'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'radar'
      }
    }
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    if (json.ds.d.length > 1 || (json.ds.d.length === 1 && json.ds.m.length === 2) || (json.ds.d.length === 0 && json.ds.m.length < 3)) {
      return {
        type: json.type
      }
    }
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)
    if (obj.formatterNum === undefined) {
      obj.formatterNum = false
    }

    // 获取维度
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
    for (let i = 0; i < json.ds.m.length; i++) {
      let subm = json.ds.m[i]
      let scaleField = subm.aliasName || ''
      if (scaleField === '') {
        scaleField = subm.fieldName
      }
      scaleFields.push(scaleField)
    }
    let data = []
    var indicator = []
    if (json.ds.d.length === 1 && json.ds.m.length >= 3) {
      let max = 0
      result.data.forEach((item, i) => {
        scaleFields.forEach((field, index) => {
          var t = d3.max(result.data, function (d) {
            return d[field]
          })
          if (t > max) {
            max = t
          }
        })
      })
      result.data.forEach((item, i) => {
        let value = []
        scaleFields.forEach((field, index) => {
          if (i === 0) {
            indicator.push({ name: field, max: max, scaleFields: scaleFields })
          }
          value.push(item[field])
        })
        data.push({ [dimField]: item[dimField], value: value })
      })
    } else if (json.ds.d.length === 1) {
      let max = d3.max(result.data, function (d) {
        return d[scaleFields[0]]
      })
      if (max === 0) {
        max = 10
      }
      result.data.forEach((item, i) => {
        data.push(item[scaleFields[0]])
        indicator.push({ name: item[dimField], max: max, scaleFields: scaleFields })
      })
    } else {
      let max = d3.max(result.data, function (d) {
        return d
      })
      if (max === 0) {
        max = 10
      }
      result.data.forEach((item, i) => {
        data.push(item)
        indicator.push({ name: scaleFields[i], max: max, scaleFields: scaleFields })
      })
    }
    // indicator[0].axisLabel = { show: true }
    indicator[0].axisLabel = { show: false }
    let option = {
      tooltip: {
        trigger: 'item',
        enterable: true,
        position: function (point, params, dom, rect, size) {
          if (point[0] + size.contentSize[0] + 15 > size.viewSize[0] && point[1] + size.contentSize[1] + 10 > size.viewSize[1]) {
            if (point[0] - size.contentSize[0] < 0 && point[1] - size.contentSize[1] + 10 < 0) {
              return { left: 0, top: 0 }
            } else if (point[0] - size.contentSize[0] < 0) {
              return { left: 0, top: point[1] - size.contentSize[1] - 10 }
            } else if (point[1] - size.contentSize[1] + 10 < 0) {
              return { left: point[0] - size.contentSize[0] + 15, top: 0 }
            } else {
              return { left: point[0] - size.contentSize[0] + 15, top: point[1] - size.contentSize[1] - 10 }
            }
          } else if (point[0] + size.contentSize[0] + 15 > size.viewSize[0]) {
            if (point[0] - size.contentSize[0] < 0) {
              return { left: 0, top: point[1] + 10 }
            } else {
              return { left: point[0] - size.contentSize[0] + 15, top: point[1] + 10 }
            }
          } else if (point[1] + size.contentSize[1] > size.viewSize[1]) {
            if (point[1] - size.contentSize[1] + 10 < 0) {
              return { left: point[0] + 15, top: 0 }
            } else {
              return { left: point[0] + 15, top: point[1] - size.contentSize[1] + 10 }
            }
          } else {
            return { left: point[0] + 15, top: point[1] + 10 }
          }
        },
        formatter: params => {
          let html = '<div style="height: auto;max-height: 240px;overflow-y: auto;">'
          if (params.name !== ' ') {
            html += htmlEncode(params.name) + '<br/>'
          }
          let t = params.value

          t.forEach((item, index) => {
            if (item === null) {
              item = ''
            }
            html +=
              '<span style="display: inline-block;width: 100px;white-space: nowrap;text-overflow: ellipsis;overflow: hidden;vertical-align: bottom;">' +
              indicator[index].name +
            '</span>' +
              ' <span style="display: inline-block;overflow: hidden;vertical-align: bottom;">: ' +
              numberGolbalFormat(obj.formatterNum, item) +
              '</span>'
            if (index !== t.length - 1) {
              html += '<br/>'
            }
          })
          html += '</div>'
          return html
        }
      },
      radar: {
        name: {
          textStyle: {
            color: '#fff',
            backgroundColor: '#999',
            borderRadius: 3,
            padding: [3, 5]
          }
        },
        indicator: indicator,
        radius: '60%'
      },
      series: [
        {
          type: 'radar',
          name: dimField,
          areaStyle: {
            opacity: 0.3
          },
          data: [
            {
              value: data,
              name: dimField,
              scaleFields: scaleFields,
              indicator: indicator
            }
          ]
        }
      ]
    }
    if (json.ds.d.length === 1 && json.ds.m.length >= 3) {
      option.series[0].data = data
    }
    if (data.length === 0) {
      result.config = { option: { } }
      return result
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
