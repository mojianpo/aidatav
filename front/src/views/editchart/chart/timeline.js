import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'
import { TimelineUI } from './widget/TimelineUI'
import themeFacade from '@/utils/themeFacade'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'timeline'
      }
    }
    // 获取attrs参数

    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    let scaleColor = result.scaleColor
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)

    obj.color = themeFacade[result.theme].label.color
    obj.linecolor = obj.linecolor || themeFacade[result.theme].widget.bgcolor
    obj.gradientColors = themeFacade[result.theme].widget.gradientColors

    obj.strokeColor = themeFacade[result.theme].widget.strokeColor
    obj.fillColor = themeFacade[result.theme].widget.fillColor
    obj.selectStrokeColor = obj.selectStrokeColor || themeFacade[result.theme].widget.selectStrokeColor
    obj.selectFillColor = themeFacade[result.theme].widget.selectFillColor
    obj.upshifting = obj.upshifting || themeFacade[result.theme].widget.shifting
    obj.downshifting = obj.downshifting || themeFacade[result.theme].widget.shifting
    obj.interval = obj.interval * 1000

    let labels0 = ''
    let labels1 = ''

    if (json.ds.d.length > 0) {
      labels0 = json.ds.d[0].fieldName
      if (json.ds.d[0].aliasName && json.ds.d[0].aliasName !== '') {
        labels0 = json.ds.d[0].aliasName
      }
    }
    if (json.ds.d.length > 1) {
      labels1 = json.ds.d[1].fieldName
      if (json.ds.d[1].aliasName && json.ds.d[1].aliasName !== '') {
        labels1 = json.ds.d[1].aliasName
      }
    }

    obj.labels0 = labels0
    obj.labels1 = labels1
    obj.datas = result.data || []
    obj.scaleColor = scaleColor

    result.init = function (el, mode, themeId, instance) {
      obj.el = el
      obj.width = el.offsetWidth
      obj.height = el.offsetHeight
      obj.mode = mode
      obj.theme = themeId
      el.$ui = new TimelineUI(obj, instance)
      el.$ui.init()
    }

    result.disposeDom = function (el) {
      if (el.$ui && el.$ui.disposeDom) {
        el.$ui.disposeDom()
      }
      el.$ui = null
    }
    result.json = json

    return result
  }
}
