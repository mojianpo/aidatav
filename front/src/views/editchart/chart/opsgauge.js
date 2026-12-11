import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'

import { OpsGaugeUI } from './widget/OpsGaugeUI.js'
export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'opsgauge'
      }
    }
    // 获取attrs参数
    let attrs = json.attrs || []
    let config = chartSrv.mergeAttrs(json.type, attrs)
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    var obj = {}
    obj.config = config
    obj.config.data = result.data

    result.init = (el, mode, themeId, instance) => {
      obj.el = el
      el.$gauge = new OpsGaugeUI(JSON.stringify(obj.config), obj.el, config.formatterNum, instance, themeId)
      el.$gauge.init()
    }

    result.disposeDom = function (el) {
      obj.el = el
      el.$gauge = null
    }
    result.json = json
    return result
  }
}
