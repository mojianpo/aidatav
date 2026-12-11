import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'yiqingxinxi'
      }
    }

    if (json.ds.d.length < 1 || json.ds.m.length < 2) {
      return {
        type: json.type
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
    let addValueName = json.ds.m[1].fieldName
    if (json.ds.m[1].aliasName && json.ds.m[1].aliasName !== '') {
      addValueName = json.ds.m[1].aliasName
    }

    config.labelName = labelName
    config.valueName = valueName
    config.addValueName = addValueName
    let formulaset = []
    if (config.formulaset) {
      try {
        formulaset = JSON.parse(config.formulaset)
      } catch (e) {
        // console.log(e)
      }
    }

    result.data.forEach((item, i) => {
      let name = item[labelName]
      let value = item[valueName]
      let addValue = item[addValueName]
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
          let v = func(name, value, addValue)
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
    result.config = config
    result.json = json

    result.init = function (el) { }

    result.disposeDom = function (el) { }

    return result
  }
}
