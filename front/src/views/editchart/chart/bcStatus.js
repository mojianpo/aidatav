import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'bcStatus'
      }
    }
    // 获取attrs参数
    let attrs = json.attrs || []
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    // result.srcdata = srcdata
    result.type = json.type

    let obj = chartSrv.mergeAttrs(json.type, attrs)

    let labelName = ''
    let valueName = ''
    if (json.ds) {
      if (json.ds.d && json.ds.d.length > 0) {
        labelName = json.ds.d[0].aliasName || json.ds.d[0].fieldName
      }
      if (json.ds.m && json.ds.m.length > 0) {
        valueName = json.ds.m[0].aliasName || json.ds.m[0].fieldName
      }
    }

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
    result.data.forEach((item) => {
      let name = item[labelName] || ''
      let value = item[valueName]
      let srcitem = filterItemBy(srcdata, json.ds.d[0].fieldName, name)
      item['srcitem'] = srcitem

      let _color = ''
      let _shineAble = false
      if (formulaset) {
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
      }
      item['_color'] = _color
      item['_shineAble'] = _shineAble
    })

    result.data = srcdata

    result.init = function (el) { }

    result.disposeDom = function (el) { }
    result.json = json

    return result
  }
}
