import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'
import { CloudUI } from './widget/CloudUI'
export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'textcloud'
      }
    }

    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    let scaleColor = result.scaleColor
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type

    if (json.ds.d.length < 1 || json.ds.m.length < 1) {
      return result
    }
    var obj = {}
    let attrs = json.attrs || []
    let config = chartSrv.mergeAttrs(json.type, attrs)

    let labelName = json.ds.d[0].fieldName
    if (json.ds.d[0].aliasName && json.ds.d[0].aliasName !== '') {
      labelName = json.ds.d[0].aliasName
    }

    let valueName = json.ds.m[0].fieldName
    if (json.ds.m[0].aliasName && json.ds.m[0].aliasName !== '') {
      valueName = json.ds.m[0].aliasName
    }
    obj.config = config
    obj.labelName = labelName
    obj.valueName = valueName
    obj.data = result.data
    obj.color = scaleColor
    result.init = function (el, mode, themeId, instance) {
      obj.el = el
      obj.mode = mode
      el.$textcloud = new CloudUI(obj, instance)
      el.$textcloud.init()
    }

    result.disposeDom = function (el) {
      obj.el = el
      el.$textcloud = null
    }

    result.json = json

    return result
  }
}
