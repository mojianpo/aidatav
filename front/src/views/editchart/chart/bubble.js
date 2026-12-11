import { dataConverter } from '@/utils/commonDataConverter'
import { BubbleUI } from './widget/BubbleUI'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'bubble'
      }
    }

    // 获取attrs参数
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)

    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    if (json.ds.d.length < 1 || json.ds.m.length < 1) {
      return result
    }
    if (obj.colorJs) {
      try {
        // eslint-disable-next-line no-new-func
        let func = new Function('value', obj.colorJs)
        obj.scaleColor = func(obj.value)
      } catch (e) { }
    } else {
      obj.scaleColor = result.scaleColor
    }

    obj.data = {
      children: result.data
    }
    obj.labelName = ''
    obj.valueName = ''
    obj.colorName = ''

    let labelName = json.ds.d[0].fieldName
    if (json.ds.d[0].aliasName && json.ds.d[0].aliasName !== '') {
      labelName = json.ds.d[0].aliasName
    }

    let valueName = json.ds.m[0].fieldName
    if (json.ds.m[0].aliasName && json.ds.m[0].aliasName !== '') {
      valueName = json.ds.m[0].aliasName
    }
    if (param.colors.length > 0) {
      let colorName = param.colors[0].fieldName
      if (param.colors[0].aliasName && param.colors[0].aliasName !== '') {
        colorName = param.colors[0].aliasName
      }
      obj.colorName = colorName
    }

    obj.labelName = labelName
    obj.valueName = valueName
    if (json.extra) {
      obj.cf = json.extra.cf
    }

    result.init = (el, mode, themeId, instance) => {
      obj.el = el
      obj.mode = mode
      obj.width = el.offsetWidth
      obj.height = el.offsetHeight - 40
      if (obj.width < 0) {
        obj.width = 0
      }
      if (obj.height < 0) {
        obj.height = 0
      }
      el.$bubble = new BubbleUI(obj, instance)
      el.$bubble.init()
    }
    result.beforerightMenu = (el, item) => {

    }

    result.disposeDom = el => {
      obj.el = el
      el.$bubble = null
    }
    result.json = json

    return result
  }
}
