import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    /* eslint-disable */
        if (!json) {
            return {
                type: 'layout3'
            }
        }
        // 获取attrs参数
        let attrs = json.attrs || []
        let result = {}
        result.theme = json.themeId || 'white'
        result.themeId = json.themeId || 'white'
        result.srcdata = srcdata
        result.srcparam = json.srcparam
        result.type = json.type
        let obj = chartSrv.mergeAttrs(json.type, attrs)
        result.config = obj
        result.json = json
        return result
    }
}
