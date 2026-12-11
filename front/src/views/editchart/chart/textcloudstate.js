import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'textcloudstate'
      }
    }

    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type

    let attrs = json.attrs || []
    let config = chartSrv.mergeAttrs(json.type, attrs)
    let formulaset = []
    if (config.formulaset) {
      try {
        formulaset = JSON.parse(config.formulaset)
      } catch (e) {
        // console.log(e)
      }
    }

    let labelName = ''
    if (json.ds && json.ds.d && json.ds.d.length > 0) {
      labelName = json.ds.d[0].fieldName
      if (json.ds.d[0].aliasName && json.ds.d[0].aliasName !== '') {
        labelName = json.ds.d[0].aliasName
      }
    }
    let valueName = ''
    if (json.ds && json.ds.m && json.ds.m.length > 0) {
      valueName = json.ds.m[0].fieldName
      if (json.ds.m[0].aliasName && json.ds.m[0].aliasName !== '') {
        valueName = json.ds.m[0].aliasName
      }
    }
    result.config = config
    result.data.forEach((item, i) => {
      let name = item[labelName]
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
            break
          }
        } catch (e) { 
          // console.log(e) 
        }
      }
      item['_color'] = _color
      item['_shineAble'] = _shineAble
    })

    config.labelName = labelName
    config.valueName = valueName
    config.datas = result.data
    result.json = json

    return result
  }
}
