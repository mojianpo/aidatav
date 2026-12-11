import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'
import { htmlEncode } from '@/utils/index.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'shuxing'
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
    let scaleField = []
    if (json.ds.m.length > 0) {
      json.ds.m.forEach((e) => {
        let field = e.aliasName || ''
        if (field === '') {
          field = e.fieldName
        }
        scaleField.push(field)
      })
    }
    obj.dimField = dimField
    obj.scaleField = scaleField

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
    result.data.forEach((item, i) => {
      let name = item[dimField]
      let v = []
      var text = ''
      scaleField.forEach((e) => {
        v.push(item[e])
        text += '  ' + e + ':' + item[e]
      })
      let srcitem = filterItemBy(srcdata, json.ds.d[0].fieldName, name)
      let icon = ''
      if (srcitem && obj.icon) {
        icon = srcitem[obj.icon]
      }

      let title = htmlEncode(name) + text
      let newitem = { name: name, value: v, title: title, icon: icon, srcitem: srcitem }
      datas.push(newitem)
    })
    obj.datas = datas
    result.config = obj
    result.json = json

    return result
  }
}
