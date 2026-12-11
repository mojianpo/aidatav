import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'rcduozhibiao'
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

    let labelName = ''
    let valueName = ''
    let value2Name = ''
    if (json.ds) {
      if (json.ds.d && json.ds.d.length > 0) {
        labelName = json.ds.d[0].aliasName || json.ds.d[0].fieldName
      }
      if (json.ds.m && json.ds.m.length > 0) {
        valueName = json.ds.m[0].aliasName || json.ds.m[0].fieldName
        if (json.ds.m.length > 1) {
          value2Name = json.ds.m[1].aliasName || json.ds.m[1].fieldName
        }
      }
    }

    obj.labelName = labelName
    obj.valueName = valueName
    obj.value2Name = value2Name
    result.obj = obj
    obj.json = json
    obj.cfarr = result.cfarr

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
    result.data.forEach((item) => {
      let name = item[labelName] || ''
      let srcitem = filterItemBy(srcdata, json.ds.d[0].fieldName, name)
      item['srcitem'] = srcitem
    })
    result.json = json

    return result
  }
}
