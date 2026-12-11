import { tabledataSort } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'versionlist'
      }
    }
    let _arr = srcdata || []
    let d = json.ds.d || []
    let m = json.ds.m || []
    let c = json.ds.c || []
    let colors = param.colors || []
    let attrs = json.attrs || []

    if (c.length < 3) {
      return {
        type: 'versionlist'
      }
    }

    tabledataSort(_arr, d, m, c, colors, false, false)

    let obj = chartSrv.mergeAttrs(json.type, attrs)

    let fieldNames = []
    let names = []
    c.forEach((e) => {
      fieldNames.push(e.fieldName)
      names.push(e.aliasName || e.fieldName)
    })
    obj.fieldNames = fieldNames
    obj.names = names

    let result = {
      config: obj
    }
    result.theme = json.themeId || 'white'
    result.srcdata = srcdata
    result.data = _arr
    result.type = json.type
    result.json = json

    return result
  }
}
