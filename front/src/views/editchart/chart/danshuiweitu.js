import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)
    if (json.ds.m.length === 0) {
      return {
        type: json.type
      }
    }

    let scaleField = ''
    if (json.ds.m.length > 0) {
      let field = json.ds.m[0].aliasName || ''
      if (field === '') {
        field = json.ds.m[0].fieldName
      }
      scaleField = field
    }

    result.obj = obj
    obj.json = json
    obj.name = scaleField
    obj.value = result.data[0]
    obj.cc = [obj.startcolor, obj.endcolor]
    result.config = obj
    result.json = json
    return result
  }
}
