import { tabledataSort } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'
import { htmlEncode } from '@/utils/index.js'

export default {
  converter: function (json, srcdata, param) {
    /* eslint-disable */
    if (!json || !srcdata) {
      return {
        type: 'deviceProperty'
      }
    }
    // 获取attrs参数
    let attrs = json.attrs || []
    let _arr = srcdata || []
    let d = json.ds.d || []
    let m = json.ds.m || []
    let c = json.ds.c || []
    let colors = param.colors || []
    let result = {}

    tabledataSort(_arr, d, m, c, colors, false, false)

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    if (json.ds.d.length === 0) {
      return result
    }

    let obj = chartSrv.mergeAttrs(json.type, attrs)

    // 获取维度
    let dimField0 = ''
    let dimField1 = ''
    let fieldName0 = ''
    let fieldName1 = ''
    if (json.ds.d.length > 0) {
      let subd = json.ds.d[0]
      dimField0 = subd.aliasName || ''
      fieldName0 = subd.fieldName || ''
      if (dimField0 === '') {
        dimField0 = subd.fieldName
      }
    }
    if (json.ds.d.length > 1) {
      let subd = json.ds.d[1]
      dimField1 = subd.aliasName || ''
      fieldName1 = subd.fieldName || ''
      if (dimField1 === '') {
        dimField1 = subd.fieldName
      }
    }

    obj.dimFields = [dimField0, dimField1]

    let datas = []
    _arr.forEach((item, i) => {
      let name = item[fieldName0]
      let nametitle = htmlEncode(name)
      let value = ''
      let valuetitle = ''
      if (fieldName1) {
        value = item[fieldName1]
        valuetitle = htmlEncode(value)
      }
      let newitem = { name: name, nametitle: nametitle, value: value, valuetitle: valuetitle, item: item }
      datas.push(newitem)
    })
    obj.datas = datas
    result.config = obj
    result.json = json
    return result
  }
}
