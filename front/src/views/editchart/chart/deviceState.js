import { dataConverter } from '@/utils/commonDataConverter'
import { numberGolbalFormat } from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'deviceState'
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
    result.data.forEach((item, i) => {
      let name = item[dimField]
      let okcount = 0
      let errorcount = 0
      let totalcount = null
      if (scaleFields && scaleFields.length > 0) {
        if (scaleFields.length > 2) {
          okcount = item[scaleFields[0]]
          errorcount = item[scaleFields[1]]
          totalcount = item[scaleFields[2]]
        } else if (scaleFields.length > 1) {
          okcount = item[scaleFields[0]]
          errorcount = item[scaleFields[1]]
        } else {
          okcount = item[scaleFields[0]]
        }
      }

      if (obj.showTotalCount) {
        let count = totalcount
        if (count === null) {
          count = okcount + errorcount
        }
        if (obj.formatterNum) {
          count = numberGolbalFormat(obj.formatterNum, count)
          if (count === null) {
            count = '0'
          }
        }
        let totalunit = obj.totalunit || ''
        name = name + '\n' + '(' + count + totalunit + ')'
      }
      let newitem = { name: name, okcount: okcount, errorcount: errorcount, totalcount: totalcount }

      datas.push(newitem)
    })
    obj.datas = datas
    result.config = obj
    return result
  }
}
