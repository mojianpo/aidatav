import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'zhibiaonumber'
      }
    }
    // 获取attrs参数
    let attrs = json.attrs || []
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type

    let obj = chartSrv.mergeAttrs(json.type, attrs)

    let labelNames = []
    if (json.ds && json.ds.m) {
      json.ds.m.forEach((e) => {
        labelNames.push(e.aliasName || e.fieldName)
      })
    }

    obj.labelNames = labelNames
    result.obj = obj
    obj.json = json
    obj.cfarr = result.cfarr

    result.json = json

    return result
  }
}
