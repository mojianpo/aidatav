import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'
import * as d3 from 'd3'

export default {
  converter: function (json, srcdata, param) {
    // 获取attrs参数
    let attrs = json.attrs || []
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type

    let config = chartSrv.mergeAttrs(json.type, attrs)

    let labelName = ''
    let valueName = ''
    if (json.ds && json.ds.d && json.ds.d.length > 0) {
      labelName = json.ds.d[0].fieldName
      if (json.ds.d[0].aliasName && json.ds.d[0].aliasName !== '') {
        labelName = json.ds.d[0].aliasName
      }
    }

    if (json.ds && json.ds.m && json.ds.m.length > 0) {
      valueName = json.ds.m[0].fieldName
      if (json.ds.m[0].aliasName && json.ds.m[0].aliasName !== '') {
        valueName = json.ds.m[0].aliasName
      }
    }

    config.labelName = labelName
    config.valueName = valueName

    let formulaset = []
    if (config.formulaset) {
      try {
        formulaset = JSON.parse(config.formulaset)
      } catch (e) {
        // console.log(e)
      }
    }

    const value = result.data.map(e => e[valueName])
    let sum = 0
    if (value && value.length > 0) {
      sum = value.reduce((total, n) => {
        return total + n
      })
    }
    let datas = result.data.map((row, i) => ({
      ...row,
      percent: sum > 0 ? (row[valueName] / sum) * 100 : 0
    }))

    let max = d3.max(datas, function (d) {
      return d.percent
    })
    if (max > 0) {
      let v = 75 / max
      if (v > 1) {
        datas = datas.map((row, i) => ({
          ...row,
          _percent: row.percent * v
        }))
      } else {
        datas = datas.map((row, i) => ({
          ...row,
          _percent: row.percent * 0.75
        }))
      }
    }

    datas.forEach((item, i) => {
      let name = item[labelName]
      let value = item[valueName]
      let percent = item['percent']
      let _color = ''
      let _shineAble = false
      for (let f of formulaset) {
        let color = f.color
        let js = f.value || ''
        let shineAble = f.shineAble
        if (js.indexOf('return ') === -1) {
          js = 'return ' + js
        }
        let func = null
        try {
          // eslint-disable-next-line no-new-func
          func = new Function('name', 'value', 'percent', js)
          let v = func(name, value, percent)
          if (v) {
            _color = color
            _shineAble = shineAble
            break
          }
        } catch (e) { 
          // console.log(e) 
        }
      }
      item['_color'] = _color
      item['_shineAble'] = _shineAble
    })
    result.data = datas
    result.config = config
    result.json = json

    result.init = function (el) {}

    result.disposeDom = function (el) {}

    return result
  }
}
