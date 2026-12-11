import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'numberext'
      }
    }
    // 获取attrs参数
    let attrs = json.attrs || []
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type

    let obj = chartSrv.mergeAttrs(json.type, attrs)

    let labelName = 'name'
    let valueName = 'value'

    let names = []
    if (json && json.ds && json.ds.m) {
      for (let f of json.ds.m) {
        let name = f.aliasName || f.fieldName
        names.push(name)
      }
    }
    let _data = []
    if (names.length > 0 && result.data && result.data.length > 0) {
      for (let index = 0; index < names.length; index++) {
        let row = { 'name': names[index], 'value': result.data[index] }
        _data.push(row)
      }
    }
    result.data = _data

    obj.labelName = labelName
    obj.valueName = valueName
    result.obj = obj
    obj.json = json
    obj.cfarr = result.cfarr

    let formulaset = []
    if (obj.formulaset) {
      try {
        formulaset = JSON.parse(obj.formulaset)
      } catch (e) {
        // console.log(e)
      }
    }

    result.data.forEach((item) => {
      let name = item[labelName] || ''
      let value = item[valueName]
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
          func = new Function('name', 'value', js)
          let v = func(name, value)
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

    result.init = function (el) { }

    result.disposeDom = function (el) { }
    result.json = json

    return result
  }
}
