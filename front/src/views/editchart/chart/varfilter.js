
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
    result.config = obj
    result.json = json

    return result
  }
}
