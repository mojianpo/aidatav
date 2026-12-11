import {
  dataConverter,
  tabledataSort
} from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'gaojingTable'
      }
    }
    // 获取attrs参数
    let attrs = json.attrs || []
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    tabledataSort(srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors, true, true)
    result.srcdata = srcdata
    result.type = json.type

    let obj = chartSrv.mergeAttrs(json.type, attrs)

    if (obj.curpagevar !== '' && obj.pagesizevar !== '' && obj.pagetotalvar !== '') {
      if (srcdata && srcdata.length > 0) {
        result.pageInfo = {
          curPage: srcdata[0][obj.curpagevar],
          pageSize: srcdata[0][obj.pagesizevar],
          pageTotal: srcdata[0][obj.pagetotalvar]
        }
      } else {
        result.pageInfo = {
          curPage: 1,
          pageSize: 10,
          pageTotal: 0
        }
      }
    }
    // 获取列
    let colField = []
    if (json.ds.c.length > 0) {
      json.ds.c.forEach(e => {
        let subc = e
        if (!subc.aliasName || subc.aliasName === '') {
          colField.push(subc.fieldName)
        } else {
          colField.push(subc.aliasName || '')
        }
      })
    }
    obj.colField = colField

    result.config = obj
    result.json = json
    return result
  }
}
