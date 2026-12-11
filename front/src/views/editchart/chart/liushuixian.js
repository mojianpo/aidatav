import { tabledataSort, dataGroupByKeys } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'liushuixian'
      }
    }

    let _arr = srcdata || []
    let d = json.ds.d || []
    let colors = param.colors || []
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)
    let result = {
      config: obj
    }
    tabledataSort(_arr, d, [], [], colors, true, false)
    let datas = []
    if (d.length > 0) {
      let keys = [d[0].fieldName]
      result.groupName = d[0].fieldName
      datas = dataGroupByKeys(_arr, keys)
    }
    result.themeId = json.themeId || 'white'
    result.type = json.type
    result.datas = datas
    result.names = d.slice(1, d.length)
    result.json = json

    return result
  }
}
