import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'
import themeFacade from '@/utils/themeFacade'

export default {
  converter: function (json, srcdata, param) {
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type

    let attrs = json.attrs || []
    let config = chartSrv.mergeAttrs(json.type, attrs)

    config.textColor = themeFacade[result.theme].label.color
    config.gradientColors = themeFacade[result.theme].widget.gradientColors
    config.shadowColor = themeFacade[result.theme].label.shadowColor

    let datas = result.data || []
    let dimField = ''
    if (json.ds.d.length > 0) {
      let subd = json.ds.d[0]
      dimField = subd.aliasName || ''
      if (dimField === '') {
        dimField = subd.fieldName
      }
    }

    config.dimField = dimField
    config.datas = datas

    result.config = config
    result.json = json

    return result
  }
}
