import {
  dataConverter
} from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'dgpshujuku'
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
    let scoresField = obj.totalScoreField || 'lineCount'
    let unitField = obj.unitField || 'lineUnit'
    let dataSourcesField = obj.dataSourcesField || 'dataSources'

    let score = 0
    if (scoresField.split('.').length > 1) {
      score = srcdata[0][scoresField.split('.')[0]][scoresField.split('.')[1]] || 0
    } else {
      score = srcdata[0][scoresField] || 0
    }
    let unit = ''
    if (unitField.split('.').length > 1) {
      unit = srcdata[0][unitField.split('.')[0]][unitField.split('.')[1]] || 0
    } else {
      unit = srcdata[0][unitField] || 0
    }
    let dataSources = srcdata[0][dataSourcesField] || []

    obj.score = score
    obj.unit = unit
    obj.dataSources = dataSources
    result.config = obj
    obj.json = json
    obj.cfarr = result.cfarr

    return result
  }
}
