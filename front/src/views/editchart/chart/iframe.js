import { IframeUI } from './widget/IframeUI'
import chartSrv from '@/components/ChartList/charts.js'
export default {
  converter: function (json, srcdata, param) {
    let result = {}
    result.srcdata = srcdata
    result.dataJson = json
    let paramObj = {}
    if (json && json.attrs) {
      let attrs = json.attrs || []
      paramObj = chartSrv.mergeAttrs(json.type, attrs)
    }
    result.paramObj = paramObj

    result.init = function (el, mode, themeId, context) {
      this.$el = el
      this.$ui = new IframeUI(this)
      if (paramObj && paramObj.functionJs) {
        setTimeout(() => {
          let funcObj = null
          try {
            // eslint-disable-next-line no-new-func
            funcObj = new Function('instance', paramObj.functionJs)
            funcObj(context)
          } catch (ex) {
            console.error('error', paramObj.functionJs, ex)
          }
        }, 500)
      }
      this.$ui.init()
    }

    result.disposeDom = function (el) {
      this.$el = null
      if (this.$ui) {
        this.$ui.clearTime()
      }
      this.$ui = null
    }
    result.json = json

    return result
  }
}
