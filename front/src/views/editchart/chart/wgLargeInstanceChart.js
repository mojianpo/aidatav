import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata || srcdata.length === 0) {
      return {
        type: 'wgLargeInstanceChart'
      }
    }
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'

    result.srcdata = srcdata
    result.type = json.type
    // 获取attrs参数
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)
    result.obj = obj
    obj.options = srcdata
    result.config = obj
    result.json = json

    return result
  }
}
