import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'
import * as d3 from 'd3'
import $ from 'jquery'
import * as echarts from 'echarts'

export default {
  converter: function (json, srcdata, param) {
    // 获取attrs参数
    let attrs = json.attrs || []
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    result.dataJson = json

    let obj = chartSrv.mergeAttrs(json.type, attrs)
    result.obj = obj

    result.init = (el, mode, themeId, instance) => {
      result.mode = mode
      result.width = el.offsetWidth
      result.height = el.offsetHeight
      result.themeId = themeId
      result.dataJson = json
      if (obj && obj.functionJs) {
        setTimeout(() => {
          let funcObj = null
          try {
            // eslint-disable-next-line no-new-func
            funcObj = new Function('dataParam', 'd3', '$', 'echarts', 'el', 'instance', obj.functionJs)
            funcObj(result, d3, $, echarts, el, instance)
          } catch (ex) {
            console.error('error', obj.functionJs, ex)
          }
        }, 500)
      } else {
        if (instance) {
          instance.functionJsisnull === '0' ? instance.functionJsisnull = '1' : instance.functionJsisnull = '0'
        }
      }
    }

    result.disposeDom = function (el) { }
    result.json = json

    return result
  }
}
