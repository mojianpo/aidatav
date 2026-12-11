import chartSrv from '@/components/ChartList/charts.js'
export default {
  converter: function (json, srcdata, param) {
    let result = {}
    result.json = json
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)
    result.config = obj
    return result
  }
}
