import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'paomapaiming'
      }
    }
    // 获取attrs参数
    let attrs = json.attrs || []
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    let config = chartSrv.mergeAttrs(json.type, attrs)
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    result.config = config

    let obj = chartSrv.mergeAttrs(json.type, attrs)

    obj.borderColor = [
      json.titleBorderStartColor,
      json.titleBorderEndColor
    ]

    let labelName = ''

    if (json.ds) {
      if (json.ds.d && json.ds.d.length > 0) {
        labelName = json.ds.d[0].aliasName || json.ds.d[0].fieldName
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
      let srcitem = filterItemBy(srcdata, json.ds.d[0].fieldName, name)
      let newitem = { [labelName]: name, srcitem: srcitem }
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
    result.data = datas
    obj.labelName = labelName
    result.obj = obj
    obj.json = json
    obj.cfarr = result.cfarr
    result.json = json

    return result
  }
}
