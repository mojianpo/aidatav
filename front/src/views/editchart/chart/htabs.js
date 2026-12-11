import { tabledataSort } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'
import { htmlEncode } from '@/utils/index.js'

export default {
  converter: function (json, srcdata, param) {
    /* eslint-disable */
    if (!json || !srcdata) {
      return {
        type: 'htabs'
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
    let dimField = ''
    let df = ''
    if (json.ds.d.length > 0) {
      let subd = json.ds.d[0]
      df = subd.fieldName
      dimField = subd.aliasName || ''
      if (dimField === '') {
        dimField = subd.fieldName
      }
    }

    obj.dimField = dimField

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

    let datas = []
    _arr.forEach((item, i) => {
      let name = item[df]
      let title = htmlEncode(name)
      let srcitem = filterItemBy(srcdata, json.ds.d[0].fieldName, name)
      let newitem = { name: name, title: title,label: dimField, item: item, srcitem: srcitem }
      if(obj.subtitlefield){
        newitem['subname'] = item[obj.subtitlefield] || ''
      }
      datas.push(newitem)
    })
    obj.datas = datas
    result.config = obj
    result.json = json
    return result
  }
}
