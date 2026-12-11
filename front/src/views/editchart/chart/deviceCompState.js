import { dataConverter } from '@/utils/commonDataConverter'
import { numberGolbalFormat } from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'deviceCompState'
      }
    }

    if (json.ds.d.length < 2) {
      return {
        type: json.type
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

    // 获取维度
    let dimField = ''
    let dimCompField = ''

    let subd0 = json.ds.d[0]
    dimField = subd0.aliasName || ''
    if (dimField === '') {
      dimField = subd0.fieldName
    }

    let subd1 = json.ds.d[1]
    dimCompField = subd1.aliasName || ''
    if (dimCompField === '') {
      dimCompField = subd1.fieldName
    }

    let scaleFields = []
    if (json.ds.m.length > 0) {
      json.ds.m.forEach(subd => {
        let field = subd.aliasName || ''
        if (field === '') {
          field = subd.fieldName
        }
        scaleFields.push(field)
      })
    }
    obj.dimField = dimField
    obj.scaleFields = scaleFields

    let datas = []
    result.data.forEach((item, i) => {
      let name = item[dimField]
      let okcount = 0
      let errorcount = 0
      if (scaleFields && scaleFields.length > 0) {
        if (scaleFields.length > 1) {
          okcount = item[scaleFields[0]]
          errorcount = item[scaleFields[1]]
        } else {
          okcount = item[scaleFields[0]]
        }
      }

      if (obj.showTotalCount) {
        let count = '成功 :  ' + okcount + '，  失败 :  ' + errorcount
        if (obj.formatterNum) {
          // count = numberGolbalFormat(obj.formatterNum, count)
          count = '成功 :  ' + numberGolbalFormat(obj.formatterNum, okcount) + '，  失败 :  ' + numberGolbalFormat(obj.formatterNum, errorcount)
          if (count === null) {
            count = '0'
          }
        }
        name = name + '(' + count + ')'
      }
      let srccomps = item[dimCompField]
      let comps = []
      if (srccomps) {
        if (typeof srccomps === 'string') {
          try {
            srccomps = JSON.parse(srccomps) || []
          } catch (e) {
            // console.log(e)
          }
        }
        if (srccomps instanceof Array) {
        } else {
          srccomps = [srccomps]
        }
        srccomps.forEach(e => {
          if (typeof e === 'string') {
            try {
              e = JSON.parse(e)
            } catch (ex) {
            }
          }
          if (typeof e === 'string') {
            return
          }
          if (e instanceof Array) {
          } else {
            e = [e]
          }
          e.forEach(sube => {
            let compNames = (obj.compName || '').split(',')
            let name = ''
            if (compNames && compNames.length > 0) {
              compNames.forEach(ee => {
                let mm = sube[ee]
                if (mm) {
                  if (name.length > 0) {
                    name = name + ','
                  }
                  name = name + mm
                }
              })
            }

            let okcount = sube[obj.compOkCount] || 0

            let errorcount = sube[obj.compErrorCount] || 0

            let cc = { name: name, okcount: okcount, errorcount: errorcount }
            comps.push(cc)
          })
        })
      }
      let newitem = { name: name, okcount: okcount, errorcount: errorcount, comps: comps }
      datas.push(newitem)
    })

    obj.datas = datas
    result.config = obj
    result.json = json
    return result
  }
}
