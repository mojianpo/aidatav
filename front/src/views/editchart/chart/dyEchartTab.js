import { dataConverter } from '@/utils/commonDataConverter'
import { numberGolbalFormat, rfc7946tod3 } from '@/utils/index.js'
import * as echarts from 'echarts'
import chartSrv from '@/components/ChartList/charts.js'
import * as d3 from 'd3'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'dyEchart'
      }
    }

    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    let attrs = json.attrs || []

    let config = chartSrv.mergeAttrs(json.type, attrs)

    let dataParam = {
      srcdata: srcdata,
      data: result.data,
      theme: json.themeId || 'white',
      themeId: json.themeId || 'white',
      type: json.type,
      _d: json.ds.d,
      _m: json.ds.m,
      _c: json.ds.c
    }

    let funcObj = null
    try {
      // eslint-disable-next-line no-new-func
      funcObj = new Function('dataParam', 'echarts', 'numberGolbalFormat', 'd3', 'rfc7946tod3', config.functionJs)
      let datas = funcObj(dataParam, echarts, numberGolbalFormat, d3, rfc7946tod3)

      config.datas = datas || []
    } catch (ex) {}
    result.config = config
    result.json = json

    return result
  }
}
