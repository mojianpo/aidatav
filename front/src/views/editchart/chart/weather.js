import { WeatherUI } from './widget/WeatherUI'
import chartSrv from '@/components/ChartList/charts.js'
export default {
  converter: function (json, srcdata, param) {
    let attrs = json.attrs || []

    let obj = chartSrv.mergeAttrs(json.type, attrs)
    let result = { json: json, srcdata: srcdata, obj: obj }
    result.init = (el, mode, themeId) => {
      obj.el = el
      obj.mode = mode
      obj.width = el.offsetWidth
      obj.height = el.offsetHeight
      obj.themeId = themeId
      el.$ui = new WeatherUI(obj)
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
