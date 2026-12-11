import { dataConverter } from '@/utils/commonDataConverter'
import { numberGolbalFormat } from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'
import * as d3 from 'd3'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'freemap'
      }
    }
    // 获取attrs参数
    let attrs = json.attrs || []
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    // if (json.ds.d.length === 0) {
    //   return {
    //     type: json.type
    //   }
    // }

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
    let scaleField = ''
    if (json.ds.m.length > 0) {
      json.ds.m.forEach(subd => {
        let field = subd.aliasName || ''
        if (field === '') {
          field = subd.fieldName
        }
        scaleField = field
      })
    }
    obj.dimField = dimField
    obj.scaleField = scaleField

    let datas = []
    result.data.forEach((item, i) => {
      let name = item[dimField]
      let value = item[scaleField]
      let newitem = { name: name, value: value, fvalue: numberGolbalFormat(obj.formatterNum, value), dimField: dimField, scaleField: scaleField }
      datas.push(newitem)
    })
    let maxdata = d3.max(datas, function (d) {
      return d.value
    })
    obj.datas = datas

    result.config = obj
    let functionJs = obj.customOption || ''
    if (functionJs) {
      let func = null
      try {
        // eslint-disable-next-line no-new-func
        func = new Function('datas', 'context', 'windowg', functionJs)
        result.config.option = func(datas, this, window.g)
      } catch (e) {
        // console.log(e)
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
    if (result.config.option && result.config.option.points) {
      result.config.option.points.forEach(e => {
        let name = e.name || ''
        let arr = datas.filter(ee => {
          if (!ee.name) {
            return false
          }
          return (ee.name === name) || name.indexOf(ee.name) >= 0
        })
        if (arr && arr.length > 0) {
          e.item = arr[0]
          let v = arr[0][scaleField]
          if (v !== undefined && v !== null) {
            e.value = v
          }
        }
        if (json.ds && json.ds.d && json.ds.d.length > 0) {
          let srcitem = filterItemBy(srcdata, json.ds.d[0].fieldName, name)
          e.srcitem = srcitem
        }
        if (e.value && e.value > maxdata) {
          maxdata = e.value
        }
      })
    }
    if (result.config.option && result.config.option.bar) {
      result.config.option.bar.domain = [0, maxdata]
    }
    let optionJs = obj.optionJs || ''
    if (optionJs !== '' && result.config.option) {
      let func = null
      try {
        // eslint-disable-next-line no-new-func
        func = new Function('option', 'context', 'windowg', optionJs)
        func(result.config.option, this, window.g)
      } catch (e) {
        // console.log(e)
      }
    }
    result.json = json

    return result
  }
}
