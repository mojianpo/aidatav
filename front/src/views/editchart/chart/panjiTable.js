import {
  dataConverter,
  tabledataSort
} from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'panjiTable'
      }
    }
    // 获取attrs参数
    let attrs = json.attrs || []
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    tabledataSort(srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors, true, true)
    result.srcdata = srcdata
    result.type = json.type

    let obj = chartSrv.mergeAttrs(json.type, attrs)

    // 获取列
    let colField = []
    let fieldMap = {}
    if (json.ds.c.length > 0) {
      json.ds.c.forEach(e => {
        fieldMap[e.fieldName] = e.aliasName || e.fieldName
        colField.push(e.fieldName)
      })
    }
    obj.colField = colField
    obj.fieldMap = fieldMap

    result.config = obj
    result.json = json
    return result
  }
}
