import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'fivekv'
      }
    }
    // 获取attrs参数
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type

    let ball = ['', null]
    let centertower = ['', null]
    let lefttower = ['', null]
    let righttower = ['', null]
    let app = [
      { name: '', value: null },
      { name: '', value: null },
      { name: '', value: null },
      { name: '', value: null },
      { name: '', value: null }
    ]

    if (json.ds.d.length < 1 || json.ds.m.length < 1) {
      result.data = [ball, centertower, lefttower, righttower, app]
      return result
    }

    function filterItemBy (items, field, value) {
      if (items) {
        for (let item of items) {
          let name = item[field] || ''
          if (name === value || item === 'hide') {
            return item
          }
        }
      }
      return null
    }

    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)
    // 获取维度

    let dimField = ''

    let subd = json.ds.d[0]
    dimField = subd.aliasName || ''
    if (dimField === '') {
      dimField = subd.fieldName
    }

    // 获取度量
    let scaleField = ''
    let subm = json.ds.m[0]
    scaleField = subm.aliasName || ''
    if (scaleField === '') {
      scaleField = subm.fieldName
    }

    obj.labelName = dimField
    obj.valueName = scaleField

    let data = result.data || []
    if (data.length > 0) {
      let color = json.themeId === 'white' ? '#4B6EEF' : '#74F4F8'
      if (obj.colorJs) {
        let colorJs = obj.colorJs
        try {
          // eslint-disable-next-line no-new-func
          let func = new Function('self', 'data', colorJs)
          let c = func(this, data[0][scaleField])
          if (c) {
            color = c
          }
        } catch (e) {
        }
      }
      obj.valueColor = color
      ball = [data[0][dimField], data[0][scaleField], filterItemBy(srcdata, subd.fieldName, data[0][dimField])]
    }
    if (data.length > 3) {
      centertower = [data[1][dimField], data[1][scaleField], filterItemBy(srcdata, subm.fieldName, data[1][dimField])]
      lefttower = [data[2][dimField], data[2][scaleField], filterItemBy(srcdata, subm.fieldName, data[2][dimField])]
      righttower = [data[3][dimField], data[3][scaleField], filterItemBy(srcdata, subm.fieldName, data[3][dimField])]
    }
    app = []
    srcdata.forEach((e, i) => {
      if (i > 3 && i <= 8) {
        app.push({ name: e[dimField], value: e[scaleField], hide: e.hide || false, srcitem: filterItemBy(srcdata, subm.fieldName, e[dimField]) })
      }
    })
    while (app.length < 8) {
      app.push({ name: '', value: null })
    }
    result.data = [ball, centertower, lefttower, righttower, app]
    result.config = obj// { option: option }
    result.json = json
    return result
  }
}
