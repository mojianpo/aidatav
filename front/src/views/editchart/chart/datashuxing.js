import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'
import { htmlEncode } from '@/utils/index.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'jianshuxingtu'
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
    if (json.ds) {
      if (json.ds.d && json.ds.d.length > 0) {
        labelName = json.ds.d[0].aliasName || json.ds.d[0].fieldName
      }
      if (json.ds.m && json.ds.m.length > 0) {
        valueName = json.ds.m[0].aliasName || json.ds.m[0].fieldName
      }
    }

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
      let name = item[labelName]
      let v = item[valueName]
      let srcitem = filterItemBy(srcdata, json.ds.d[0].fieldName, name)

      let title = htmlEncode(name) + '  ' + valueName + ':' + v
      let newitem = { [labelName]: name, [valueName]: v, title: title, srcitem: srcitem }
      if (obj.unitfield && srcitem) {
        let vv = srcitem[obj.unitfield]
        newitem[obj.unitfield] = vv
      }
      if (obj.datafield && srcitem) {
        let vv = srcitem[obj.datafield]
        if (vv && typeof vv === 'string') {
          vv = JSON.parse(vv)
        }
        if (!vv) {
          vv = []
        }
        newitem[obj.datafield] = vv
      }
      datas.push(newitem)
    })
    if (datas.length % 2 !== 0) {
      datas.push({})
    }
    result.data = datas
    obj.labelName = labelName
    obj.valueName = valueName
    result.obj = obj
    obj.json = json
    obj.cfarr = result.cfarr
    result.json = json
    result.init = function (el) { }

    result.disposeDom = function (el) { }

    return result
  }
}
