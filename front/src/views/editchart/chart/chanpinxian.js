import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'chanpinxian'
      }
    }

    // 获取attrs参数

    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    if (!json.ds.d || json.ds.d.length < 2) {
      return {
        type: json.type
      }
    }
    let attrs = json.attrs || []
    let config = chartSrv.mergeAttrs(json.type, attrs)
    // 获取维度
    let dimFields = []
    for (let i = 0; i < json.ds.d.length; i++) {
      let subm = json.ds.d[i]
      let dimField = subm.aliasName || ''
      if (dimField === '') {
        dimField = subm.fieldName
      }
      dimFields.push(dimField)
    }
    config.labelGroup = dimFields[0]
    config.label = dimFields[1]
    result.json = json
    result.config = config

    function filterItemBy (items, field, value) {
      if (items) {
        for (let item of items) {
          let name = item[field] || ''
          if (name === value) {
            return item
          }
        }
      }
      return null
    }
    result.data.forEach((item, i) => {
      let name = item[config.labelGroup]
      let srcitem = filterItemBy(srcdata, json.ds.d[0].fieldName, name)
      item.srcitem = srcitem
    })

    return result
  }
}
