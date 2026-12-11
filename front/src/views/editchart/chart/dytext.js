import { dataConverter, srcdated2m1 } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'
import { DyTextUI } from './widget/DyTextUI'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'dytext'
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

    let dataParam = {}
    result.obj = obj
    dataParam.srcdata = srcdata
    dataParam.data = result.data
    dataParam.groupdata = function () {
      return srcdated2m1(srcdata, json.ds.d, json.ds.m, json.ds.c)
    }
    dataParam.themeId = json.themeId || 'white'
    dataParam.type = json.type

    result.init = (el, mode, themeId, context) => {
      obj.el = el
      obj.mode = mode
      obj.width = el.offsetWidth
      obj.height = el.offsetHeight
      obj.themeId = themeId
      dataParam.mode = mode
      dataParam.width = el.offsetWidth
      dataParam.height = el.offsetHeight
      dataParam.themeId = themeId

      el.$ui = new DyTextUI(obj, dataParam, context)
      el.$ui.init()
    }

    result.disposeDom = el => {
      if (el && el.$ui && el.$ui.dispose) {
        el.$ui.dispose()
      }
      obj.el = null
      el.$ui = null
    }
    result.json = json

    return result
  }
}
