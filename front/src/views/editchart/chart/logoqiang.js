import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'logoqiang'
      }
    }
    // 获取attrs参数
    let attrs = json.attrs || []
    let result = {}
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    if (json.ds.d.length === 0) {
      return {
        type: json.type
      }
    }

    let obj = chartSrv.mergeAttrs(json.type, attrs)

    // 获取维度
    let dimField = ''
    if (json.ds.d.length > 0) {
      let subd = json.ds.d[0]
      dimField = subd.aliasName || ''
      if (dimField === '') {
        dimField = subd.fieldName
      }
    }

    obj.dimField = dimField

    let datas = []
    srcdata.forEach((item, i) => {
      let logo = item[dimField]
      let newitem = { logo: logo }
      datas.push(newitem)
    })
    obj.datas = datas
    result.config = obj
    result.json = json

    return result
  }
}
