import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    // 获取attrs参数
    let attrs = json.attrs || []

    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    if (!result.data) {
      result.data = []
    }

    if (json.ds.d.length < 1 || json.ds.m.length < 1) {
      return result
    }

    let config = chartSrv.mergeAttrs(json.type, attrs)

    let labelName = json.ds.d[0].fieldName
    if (json.ds.d[0].aliasName && json.ds.d[0].aliasName !== '') {
      labelName = json.ds.d[0].aliasName
    }

    let valueName = json.ds.m[0].fieldName
    if (json.ds.m[0].aliasName && json.ds.m[0].aliasName !== '') {
      valueName = json.ds.m[0].aliasName
    }
    if (config.nogroup) {
      result.data = srcdata
      labelName = json.ds.d[0].fieldName
      valueName = json.ds.m[0].fieldName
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

    result.data.forEach((item, index) => {
      let name = item[labelName] || ''
      if (!config.nogroup) {
        let srcitem = filterItemBy(srcdata, json.ds.d[0].fieldName, name)
        item['srcitem'] = srcitem
      }
      let value = item[valueName]
      let _shineAble = false
      let _color = ''
      let cardset = config.cardset || ''
      let dd = []
      try {
        if (cardset) {
          dd = JSON.parse(cardset)
        }
      } catch (e) { }
      if (dd) {
        for (let d of dd) {
          let dv = d.value
          let bgcolor = d.bgcolor
          let dshineAble = d.shineAble
          try {
            if (name === dv || dv === value || parseInt(dv) === value) {
              _color = bgcolor
              _shineAble = dshineAble
              break
            } else {
              if (dv.indexOf('return') === -1 && dv.indexOf('if') === -1 && dv.indexOf('&') === -1 && dv.indexOf('<') === -1 && dv.indexOf('>') === -1 && dv.indexOf('=') === -1 && dv.indexOf('|') === -1) {
                continue
              }
              if (dv.indexOf('return') === -1) {
                dv = 'return ' + dv
              }
              // eslint-disable-next-line no-new-func
              let func = new Function('name', 'value', 'index', dv)
              let v = func(name, value, index)
              if (v) {
                _color = bgcolor
                _shineAble = dshineAble
                break
              }
            }
          } catch (ee) { }
        }
      }
      item._color = _color
      item._shineAble = _shineAble
    })

    config.labelName = labelName
    config.valueName = valueName
    config.data = result.data
    result.config = config
    result.json = json

    result.init = function (el) { }

    result.disposeDom = function (el) { }

    return result
  }
}
