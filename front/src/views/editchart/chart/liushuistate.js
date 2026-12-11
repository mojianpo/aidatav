import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'
import { htmlEncode } from '@/utils/index.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'liushuistate'
      }
    }
    // 获取attrs参数
    let attrs = json.attrs || []
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    if (json.ds.d.length < 2) {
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
    let scaleField = ''
    if (json.ds.d.length > 1) {
      let field = json.ds.d[1].aliasName || ''
      if (field === '') {
        field = json.ds.d[1].fieldName
      }
      scaleField = field
    }
    obj.dimField = dimField
    obj.scaleField = scaleField

    let datas = []
    let data = result.data
    let tem = []

    data.forEach((e, i) => {
      if (e[json.ds.d[1].fieldName].length > 0) {
        e[json.ds.d[1].fieldName].forEach((m, k) => {
          tem.push({ [json.ds.d[0].fieldName]: e[json.ds.d[0].fieldName], [json.ds.d[1].fieldName]: m })
        })
      }
    })
    if (json.ds.d[0].sort === 2) {
      let customSortValues = json.ds.d[0].customSortValues || []
      tem.sort((a, b) => {
        let aa = a[json.ds.d[0].fieldName]
        let bb = b[json.ds.d[0].fieldName]
        return customSortValues.indexOf(aa) - customSortValues.indexOf(bb)
      })
    }
    if (json.ds.d[1].sort === 2) {
      let customSortValues = json.ds.d[1].customSortValues || []
      customSortValues = customSortValues.map(e => {
        return e + ''
      })
      tem.sort((a, b) => {
        let aa = a[json.ds.d[1].fieldName]
        let bb = b[json.ds.d[1].fieldName]
        return customSortValues.indexOf(aa) - customSortValues.indexOf(bb)
      })
    }
    tem.forEach((item, i) => {
      let name = item[json.ds.d[0].fieldName]
      let v = item[json.ds.d[1].fieldName]
      let title = htmlEncode(name) + '  ' + scaleField + ':' + v
      let newitem = { name: name, value: v, title: title, srcitem: item }
      datas.push(newitem)
    })
    obj.datas = datas
    result.config = obj
    result.json = json
    return result
  }
}
