import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'
import Decimal from 'decimal.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'barzhanbi'
      }
    }

    if (json.ds.d.length < 1 || json.ds.m.length < 2) {
      return {
        type: json.type
      }
    }
    // 获取attrs参数
    let attrs = json.attrs || []
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type

    let config = chartSrv.mergeAttrs(json.type, attrs)

    let labelName = json.ds.d[0].fieldName
    if (json.ds.d[0].aliasName && json.ds.d[0].aliasName !== '') {
      labelName = json.ds.d[0].aliasName
    }

    let valueName = json.ds.m[0].fieldName
    if (json.ds.m[0].aliasName && json.ds.m[0].aliasName !== '') {
      valueName = json.ds.m[0].aliasName
    }
    let sumName = json.ds.m[1].fieldName
    if (json.ds.m[1].aliasName && json.ds.m[1].aliasName !== '') {
      sumName = json.ds.m[1].aliasName
    }

    config.labelName = labelName
    config.valueName = valueName
    config.sumName = sumName

    let filterItemBy = function (items, field, value) {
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

    let datas = result.data.map((row, i) => ({
      ...row,
      srcitem: filterItemBy(srcdata, json.ds.d[0].fieldName, row[labelName]),
      percent: (row[sumName] && row[sumName] > 0 && row[valueName]) ? (row[valueName] > row[sumName] ? 100 : (Decimal.mul(Decimal.div(row[valueName], row[sumName]).toNumber(), 100) || 0)) : 0
    }))

    result.data = datas
    result.config = config
    result.json = json

    result.init = function (el) { }

    result.disposeDom = function (el) { }

    return result
  }
}
