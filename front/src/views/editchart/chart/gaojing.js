import { tabledataSort } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'gaojing'
      }
    }
    let _arr = srcdata || []
    let d = json.ds.d || []
    let m = json.ds.m || []
    let c = json.ds.c || []
    let colors = param.colors || []
    // 获取attrs参数
    // let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    tabledataSort(_arr, d, m, c, colors, false, false)

    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)
    // 获取维度
    let result = {
      config: obj
    }
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    let dimField = []

    let subds = json.ds.c

    let levelcolor = JSON.parse(obj['levelcolor'] || '{}')

    subds.forEach(e => {
      dimField.push(e.fieldName)
    })
    if (dimField.length < 2) {

    } else {
      _arr.forEach(e => {
        // tem = 'color: red;'
        e['level'] = e[dimField[0]]
        e['levelcolor'] = JSON.stringify(levelcolor) === '{}' ? '#00ffea' : levelcolor[e[dimField[0]]]
        e['level-aliasname'] = c[0].aliasName
        e['message'] = e[dimField[1]]
        e['message-aliasname'] = c[1].aliasName
      })
    }

    obj.labelName = dimField
    result.data = _arr
    result.json = json

    return result
  }
}
