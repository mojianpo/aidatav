import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    let result = {}
    result.srcdata = srcdata
    result.dataJson = json
    // 获取attrs参数
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)

    result.obj = obj
    result.init = () => {}
    result.disposeDom = () => {}
    result.json = json

    return result
  }
}
