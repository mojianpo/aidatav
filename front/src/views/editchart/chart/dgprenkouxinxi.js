import {
  dataConverter
} from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'dgprenkouxinxi'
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
    let scoresField = obj.scoresField || 'lineCount'
    let unitField = obj.unitField || 'lineUnit'
    let dataSourcesField = obj.dataSourcesField || 'dataSources'

    let score = srcdata[0][scoresField] || 0

    let unit = srcdata[0][unitField] || ''
    let dataSources = srcdata[0][dataSourcesField] || []

    obj.score = score
    obj.unit = unit
    obj.dataSources = dataSources
    obj.options = srcdata
    result.obj = obj
    result.json = json

    return result
  }
}
