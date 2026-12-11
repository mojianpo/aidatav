import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'splitTable'
      }
    }
    let _arr = srcdata || []
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)
    // eslint-disable-next-line no-new-func
    let func = new Function('srcdata', 'self', obj.codeCalc)

    let splitData = func(_arr, this)
    let result = {
      config: obj
    }
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.data = splitData
    result.srcdata = srcdata
    result.type = json.type
    result.json = json

    return result
  }
}
