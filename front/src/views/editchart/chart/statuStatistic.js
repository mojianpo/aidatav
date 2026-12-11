import { dataConverter, tabledataSort } from '@/utils/commonDataConverter'

import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    // 获取attrs参数
    let attrs = json.attrs || []
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type

    let obj = chartSrv.mergeAttrs(json.type, attrs)
    let _arr = srcdata || []
    let d = json.ds.d || []
    let m = json.ds.m || []
    let c = json.ds.c || []
    let colors = param.colors || []
    if (c.length < 3) {
      return result
    }

    tabledataSort(_arr, d, m, c, colors, false, false)

    let datas = []
    _arr.forEach((item, i) => {
      let name = item[c[0].fieldName]
      let statisticount = item[c[1].fieldName]
      let comps = item[c[2].fieldName]
      let newitem = { name: name, statisticount: statisticount, comps: comps, srcitem: item }
      datas.push(newitem)
    })
    obj.datas = datas
    result.config = obj
    result.json = json
    return result
  }
}
