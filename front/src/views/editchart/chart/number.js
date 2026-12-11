import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)

    let names = []
    if (json && json.ds && json.ds.m) {
      for (let f of json.ds.m) {
        let name = f.aliasName || f.fieldName
        names.push(name)
      }
    }
    let _data = []
    if (names.length > 0 && result.data && result.data.length > 0) {
      let row = {}
      for (let index = 0; index < names.length; index++) {
        row[names[index]] = result.data[index]
      }
      _data.push(row)
    }
    result._data = _data
    result.obj = obj
    obj.json = json
    obj.cfarr = result.cfarr
    result.json = json
    result.srcdata = srcdata
    return result
  }
}
