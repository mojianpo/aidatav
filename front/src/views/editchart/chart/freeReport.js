// import { tabledataSort } from '@/utils/commonDataConverter'
import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'freeReport',
      }
    }
    // 获取attrs参数
    // let result = {}
    let result = dataConverter.apply(json, [
      srcdata,
      json.ds.d,
      json.ds.m,
      json.ds.c,
      param.colors,
    ])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.type = json.type
    result.rows = json.ds.d
    result.vals = json.ds.m
    result.cols = json.ds.c
    // let colors = param.colors || []

    // tabledataSort(srcdata, json.ds.d, json.ds.m, json.ds.c, colors, true, false)
    result.srcdata = srcdata

    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)
    result.config = obj
    result.json = json

    return result
  },
}
