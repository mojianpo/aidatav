import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'carousel'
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

    // 获取维度
    let dimField = ''
    if (json.ds.d.length > 0) {
      let subd = json.ds.d[0]
      dimField = subd.aliasName || ''
      if (dimField === '') {
        dimField = subd.fieldName
      }
    }

    obj.dimField = dimField

    function filterItemBy(items, field, value) {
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
      let url = item[dimField]
      let srcitem = filterItemBy(srcdata, json.ds.d[0].fieldName, name)
      let newitem = { url: url, srcitem: srcitem }
      datas.push(newitem)
    })

    if (json && json.extra) {
      let extra = json.extra
      if (typeof extra === 'string') {
        if (!extra && extra.length === 0) {
          extra = '{}'
        }
        extra = JSON.parse(extra)
      }
      if (extra && extra.selectedImages) {
        for (let one of extra.selectedImages) {
          let newitem = { url: one, srcitem: {} }
          datas.push(newitem)
        }
      }
    }
    obj.datas = datas
    result.config = obj
    result.json = json
    return result
  }
}
