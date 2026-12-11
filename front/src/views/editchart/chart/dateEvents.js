import {
  dataConverter
} from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'
import {
  formatVars
} from '@/utils/index'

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
    result.srcdata = srcdata
    result.type = json.type
    let obj = chartSrv.mergeAttrs(json.type, attrs)

    // 补齐字段
    // let objs = Object.assign(..._srcdata)
    // for (let c = 0; c < _srcdata.length; c++) {
    //   for (let i in objs) {
    //     if (!_srcdata[c][i]) {
    //       _srcdata[c][i] = ''
    //     }
    //   }
    // }

    if (obj) {
      result.mergedConfig = obj
      if (obj.dateField !== '' && obj.eventsField !== '') {
        let events = _srcdata.map(item => {
          return {
            event: item[obj.eventsField],
            t_t: item[obj.dateField],
            ...item
          }
        })
        // if (obj.keyset && obj.keyset !== '') {
        //   let cond = JSON.parse(obj.keyset)
        //   // console.log(formatVars(cond[0].value));
        //   console.log(cond);
        //   if (cond && cond.length > 0) {
        //     for (let i = 0; i < events.length; i++) {
        //       let jss = ''
        //       cond.forEach(c => {
        //         jss = `if(events.${c.value}){return {borderColor:'${c.borderColor}',bgColor:'${c.bgColor}'}}else{return ''}`
        //         let fun = new Function('events', jss)
        //         if (fun(events[i]) !== '') {
        //           events[i].color = fun(events[i])
        //         }
        //       })

        //     }
        //   }

        // }
        if (obj.keyset && obj.keyset !== '') {
          let cond = JSON.parse(obj.keyset)
          if (cond && cond.length > 0) {
            for (let i = 0; i < events.length; i++) {
              let jss = ''
              let keys = []
              let values = []
              let fun = null
              for (let k in events[i]) {
                keys.push(k)
                values.push(events[i][k])
              }
              let formatkeys = formatVars(keys)
              cond.forEach(c => {
                // jss = `if(${c.value}){return {borderColor:'${c.borderColor}',bgColor:'${c.bgColor}'}}else{return ''}`
                jss = `return ${c.value}`
                try {
                  fun = new Function(...formatkeys, jss)
                } catch (e) {
                  // console.log(e);
                }
                if (fun !== null) {
                  try {
                    let checked = fun(...values)
                    if (checked) {
                      events[i].color = {
                        borderColor: c.borderColor,
                        bgColor: c.bgColor
                      }
                    }
                  } catch (e) {
                    // console.log(e)
                  }
                }
                fun = null
              })
            }
          }

        }
        result.events = events
        result.events = events.sort(function (a, b) {
          if (a.t_t < b.t_t) {
            return -1
          } else if (a.t_t > b.t_t) {
            return 1
          } else {
            return 0
          }
        })
      }
    }
    return result
  }
}