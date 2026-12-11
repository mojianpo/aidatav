import {
  dataConverter
} from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'
// import { v4 as uuidv4 } from 'uuid'

// import {
//   formatVars
// } from '@/utils/index'

// import themeFacade from '@/utils/themeFacade'
/*eslint-disable*/
export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'dateEvents'
      }
    }
    // console.log('dataEvents', srcdata)
    let attrs = json.attrs || []
    let _srcdata = [...srcdata] || []
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'

    result.type = json.type
    let obj = chartSrv.mergeAttrs(json.type, attrs)

    if (obj) {
      result.mergedConfig = obj
      result.extra = json.extra
    }
    result.srcdata = srcdata
    result.dsData = _srcdata.map((item) => ({

      ...item
    }))
    // console.log('result', result)
    return result
  }

}