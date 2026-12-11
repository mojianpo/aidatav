import { dataConverter } from '@/utils/commonDataConverter'
import { numberGolbalFormat } from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'statusLineChart'
      }
    }
    // 获取attrs参数
    let attrs = json.attrs || []
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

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
    let scaleFields = []
    if (json.ds.m.length > 0) {
      json.ds.m.forEach(subd => {
        let field = subd.aliasName || ''
        if (field === '') {
          field = subd.fieldName
        }
        scaleFields.push(field)
      })
    }
    obj.dimField = dimField
    obj.scaleFields = scaleFields

    let datas = []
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
      let name = item[dimField]
      let okcount = 0
      let errorcount = 0
      let srcitem = filterItemBy(srcdata, json.ds.d[0].fieldName, name)
      let hisdata = ''
      let totalcount = srcitem.totalcount
      if (srcitem && obj.hisdata) {
        hisdata = srcitem[obj.hisdata]
      }
      let newitem = { name: name, hisdata: hisdata }
      if (scaleFields && scaleFields.length > 0) {
        if (scaleFields.length > 1) {
          okcount = numberGolbalFormat(obj.formatterNum, item[scaleFields[0]])
          errorcount = numberGolbalFormat(obj.formatterNum, item[scaleFields[1]])
        } else {
          okcount = numberGolbalFormat(obj.formatterNum, item[scaleFields[0]])
        }
        newitem[scaleFields[0]] = okcount
        newitem[scaleFields[1]] = errorcount
        newitem['totalcount'] = totalcount
      }
      datas.push(newitem)
    })
    obj.datas = datas
    obj.scaleColor = result.scaleColor
    result.config = obj
    result.json = json

    return result
  }
}
