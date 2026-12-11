import { dataConverter, conflictColorNormalArr } from '@/utils/commonDataConverter'

import { numberGolbalFormat } from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'
import { CakeBarUI } from './widget/aiopsSystemUI.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'aiopsSysBar'
      }
    }

    // 获取attrs参数
    let attrs = json.attrs || []
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    if (json.ds.d.length === 0) {
      return {
        type: json.type
      }
    }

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

    let datas = { data: {}, datanum: {}, rates: [] }
    let sumtemp = result.data.map(e => e[scaleField]).reduce(function (prev, curr, idx, arr) {
      return prev + curr
    })
    let scaleColor = result.scaleColor
    let conflictcolors = []
    result.data.forEach((item, i) => {
      let name = item[dimField]
      let value = item[scaleField]
      let rate = null
      if (sumtemp !== 0) {
        rate = numberGolbalFormat(obj.formatterNum, (parseFloat(value) / sumtemp) * 100) ? numberGolbalFormat(obj.formatterNum, (parseFloat(value) / sumtemp) * 100) + '%' : ''
      }
      datas.data[name] = numberGolbalFormat(obj.formatterNum, value)

      datas.datanum[name] = value
      datas.rates.push(rate)

      let color = scaleColor[i % scaleColor.length]
      let tem = []
      let scaleFields = []
      scaleFields.push(scaleField)
      tem.push(value)
      if (json.ds.c && json.ds.c.length > 0) {
        scaleFields.push(json.ds.c[0].fieldName)
        tem.push(item[json.ds.c[0].fieldName])
      }

      if (json.extra.cf && json.extra.cf.length > 0) {
        let cc = conflictColorNormalArr(scaleFields, tem, json.extra.cf)
        if (cc) {
          color = cc
        }
      }

      conflictcolors.push(color)
    })
    if (obj.colorJs) {
      try {
        // eslint-disable-next-line no-new-func
        let func = new Function('value', obj.colorJs)
        obj.scaleColor = func(obj.value)
      } catch (e) { }
    } else {
      obj.scaleColor = conflictcolors
    }
    let objs = {}
    objs.config = obj
    objs.config.data = datas

    result.init = (el, mode, themeId, instance) => {
      objs.el = el
      el.$cakebar = new CakeBarUI(JSON.stringify(objs.config), objs.el, objs.config.formatterNum, instance, themeId)
      el.$cakebar.init()
    }

    result.disposeDom = function (el) {
      objs.el = el
      if (el.$cakebar) {
        el.$cakebar.clearTime()
      }
      el.$cakebar = null
    }
    result.json = json

    return result
  }
}
