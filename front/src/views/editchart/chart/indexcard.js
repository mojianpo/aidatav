import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'
import { IndexcardUI } from './widget/IndexcardUI'
export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'indexcard'
      }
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

    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    result.theme = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    var obj = {}
    let attrs = json.attrs || []
    let config = chartSrv.mergeAttrs(json.type, attrs)

    if (json.ds.d.length === 0 || json.ds.m.length === 0) {
      return {
        type: 'indexcard'
      }
    }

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

    for (let item of result.data) {
      let srcitem = filterItemBy(srcdata, json.ds.d[0].fieldName, item[labelName])
      item.srcitem = srcitem
    }
    obj.datas = result.data
    result.init = function (el, mode, themeId, instance) {
      obj.el = el
      obj.mode = mode
      el.$indexcard = new IndexcardUI(obj, instance)
      el.$indexcard.init()
    }

    result.disposeDom = function (el) {
      obj.el = el
      el.$indexcard = null
    }
    result.json = json

    return result
  }
}
