import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    // 获取attrs参数
    let attrs = json.attrs || []
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type

    let obj = chartSrv.mergeAttrs(json.type, attrs)

    let valueNames = []
    for (let subd of json.ds.m) {
      let field = subd.aliasName || ''
      if (field === '') {
        field = subd.fieldName
      }
      valueNames.push(field)
    }
    let datas = []
    result.data.forEach((item, i) => {
      let newitem = { name: valueNames[i], value: item }
      datas.push(newitem)
    })
    result.data = datas
    obj.valueNames = valueNames
    obj.labelName = 'name'
    obj.valueName = 'value'

    result.obj = obj
    obj.json = json
    obj.cfarr = result.cfarr
    result.json = json
    result.init = function (el) {}

    result.disposeDom = function (el) {}

    return result
  }
}
