
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    // 获取attrs参数
    let result = {}
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    result.dataJson = json
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)

    let totalcount = 0
    if (srcdata && srcdata.length > 0) {
      let row = srcdata[0] || {}
      let v = row[obj.totalcountfield] || 0
      if (v) {
        totalcount = v
      }
    }
    obj.totalcount = totalcount

    result.config = obj
    result.json = json

    return result
  }
}
