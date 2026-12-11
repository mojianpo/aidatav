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
    let middleName = ''
    if (json.ds.m.length > 1) {
      middleName = json.ds.m[1].fieldName
      if (json.ds.m[1].aliasName && json.ds.m[1].aliasName !== '') {
        middleName = json.ds.m[1].aliasName
      }
    }
    let maxvalue = 0
    if (result.data) {
      for (let v of result.data) {
        if (v[valueName] > maxvalue) {
          maxvalue = v[valueName]
        }
      }
    }

    config.labelName = labelName
    config.valueName = valueName
    config.middleName = middleName
    config.maxvalue = maxvalue
    result.config = config
    result.json = json

    result.init = function (el) {}

    result.disposeDom = function (el) {}

    return result
  }
}
