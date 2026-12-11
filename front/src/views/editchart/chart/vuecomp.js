import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    let attrs = json.attrs || []
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    result.dataJson = json

    let obj = chartSrv.mergeAttrs(json.type, attrs)
    result.obj = obj

    result.init = () => { }
    result.disposeDom = () => { }
    result.json = json
    return result
  }
}
