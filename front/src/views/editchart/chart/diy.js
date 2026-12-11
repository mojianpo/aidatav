import { DiyUI } from './widget/DiyUI'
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

    let result = {}
    result.obj = obj
    result.dataJson = json
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type

    result.init = (el, mode, themeId, instance, extra) => {
      obj.el = el
      obj.mode = mode
      obj.extra = extra
      obj.width = el.offsetWidth - 30
      obj.height = el.offsetHeight - 30
      if (obj.width <= 0) {
        obj.width = 0
      }
      if (obj.height <= 0) {
        obj.height = 0
      }
      el.$diy = new DiyUI(obj, instance)
      el.$diy.init()
    }

    result.beforerightMenu = (el, item) => {

    }

    result.reset = el => {
      if (el.$diy) {
        el.$diy.reset()
      }
    }

    result.redo = el => {
      if (el.$diy) {
        el.$diy.redo()
      }
    }

    result.disposeDom = el => {
      obj.el = el
      el.$diy = null
    }
    result.json = json

    return result
  }
}
