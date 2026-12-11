import {
  dataConverter
} from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'
// import {
//   formatVars
// } from '@/utils/index'

// import themeFacade from '@/utils/themeFacade'
/*eslint-disable*/
export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'timelineMeet'
      }
    }
    let attrs = json.attrs || []
    let _srcdata = [...srcdata] || []
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    let obj = chartSrv.mergeAttrs(json.type, attrs)

    if (obj) {
      result.mergedConfig = obj
      if (obj.meetField !== '' && obj.weekField !== '' && obj.timeDisField !== '') {
        // 整合会议室名称数组
        let meetArr = _srcdata.map(i => i[obj.meetField]).filter(k => k !== undefined && k !== '')
        // 去重
        result.meetHeaders = Array.from(new Set(meetArr))
        if (result.meetHeaders && result.meetHeaders.length > 0) {
          let timeDis = _srcdata.map(t => {
            if (t[obj.timeDisField] && typeof t[obj.timeDisField] === 'string' && t[obj.timeDisField] !== '') {
              let tt = t[obj.timeDisField].split(',')
              tt = tt.map(i => {
                if (typeof i === 'string' && i.indexOf('-') !== -1) {
                  let ss = i.split('-')
                  return {
                    startTime: ss[0],
                    endTime: ss[1]
                  }
                }
              })
              return {
                _timeDis: tt,
                _mName: t[obj.meetField],
                _wk: t[obj.weekField],
                ...t
              }
            }

          })
          result.datass = timeDis
        }

      }
    }

    return result
  }
}