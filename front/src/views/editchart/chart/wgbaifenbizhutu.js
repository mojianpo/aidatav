import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'
import Decimal from 'decimal.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'wgbaifenbizhutu'
      }
    }

    if (json.ds.d.length < 1 || json.ds.m.length < 2) {
      return {
        type: json.type
      }
    }
    let requestParam
    if (json.ds.requestParam) {
      try {
        requestParam = JSON.parse(json.ds.requestParam)
      } catch (error) {
        // console.log(error)
      }
    }
    // 获取attrs参数
    let attrs = json.attrs || []
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type

    let config = chartSrv.mergeAttrs(json.type, attrs)

    let labelName = json.ds.d[0].fieldName
    if (json.ds.d[0].aliasName && json.ds.d[0].aliasName !== '') {
      labelName = json.ds.d[0].aliasName
    }

    let valueName = json.ds.m[0].fieldName
    if (json.ds.m[0].aliasName && json.ds.m[0].aliasName !== '') {
      valueName = json.ds.m[0].aliasName
    }
    let sumName = json.ds.m[1].fieldName
    if (json.ds.m[1].aliasName && json.ds.m[1].aliasName !== '') {
      sumName = json.ds.m[1].aliasName
    }

    let rateName = ''
    if (json.ds.m.length > 2) {
      rateName = json.ds.m[2].fieldName
      if (json.ds.m[2].aliasName && json.ds.m[2].aliasName !== '') {
        rateName = json.ds.m[2].aliasName
      }
    }

    config.labelName = labelName
    config.valueName = valueName
    config.sumName = sumName
    config.rateName = rateName

    let formulaset = []
    if (config.formulaset) {
      try {
        formulaset = JSON.parse(config.formulaset)
      } catch (e) {
        // console.log(e)
      }
    }
    let isTotalZero = 0
    if (requestParam && requestParam.isTotalZero) {
      isTotalZero = requestParam.isTotalZero
    }
    let datas = result.data.map((row, i) => ({
      ...row,
      percent: row[sumName] > 0 ? (row[valueName] > row[sumName] ? 100 : (Decimal.mul(Decimal.div(row[valueName] || 0, row[sumName]).toNumber(), 100) || 0)) : isTotalZero
    }))

    datas.forEach((item, i) => {
      let name = item[labelName]
      let value = item[valueName]
      let sum = item[sumName]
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
          func = new Function('name', 'value', 'sum', 'percent', js)
          let v = func(name, value, sum, percent)
          if (v) {
            _color = color
            _shineAble = shineAble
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

    result.init = function (el) { }

    result.disposeDom = function (el) { }

    return result
  }
}
