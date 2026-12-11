import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'flyLineMap2'
      }
    }

    // 获取attrs参数
    let attrs = json.attrs || []
    let objattr = chartSrv.mergeAttrs(json.type, attrs)
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata

    result.type = json.type
    result.json = json
    result.config = objattr
    return result
  }
}
