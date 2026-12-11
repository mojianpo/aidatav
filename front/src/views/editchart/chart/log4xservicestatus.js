import {
  dataConverter
} from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'log4xServiceStatus'
      }
    }
    // 获取attrs参数
    let attrs = json.attrs || []
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type

    let obj = chartSrv.mergeAttrs(json.type, attrs)
    if (obj.stateJs) {
      srcdata.forEach((item, index) => {
        try {
          // eslint-disable-next-line no-new-func
          let func = new Function('data', 'item', 'index', obj.stateJs)
          item.hasError = func(item, item, index)
        } catch (e) { }
      })
    }

    result.obj = obj
    obj.json = json
    result.config = obj
    obj.cfarr = result.cfarr

    return result
  }
}
