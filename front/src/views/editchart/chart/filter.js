// import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    // 获取attrs参数
    let result = {}
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    result.id = json.id
    result.srcdata = srcdata
    result.cols = json.ds.c
    result.dataJson = json
    let attrs = json.attrs || []
    attrs.forEach(e => {
      if (e.key === 'filterValue') {
        try {
          if (e.value && e.value !== '' && typeof e.value === 'string') {
            result.filterValue = JSON.parse(e.value) || {}
          } else {
            result.filterValue = e.value || {}
          }
        } catch (e) {
          //  console.log(e)
           }
      }
    })
    let obj = chartSrv.mergeAttrs(json.type, attrs)
    result.config = obj
    result.attrs = attrs
    result.json = json
    return result
  }
}
