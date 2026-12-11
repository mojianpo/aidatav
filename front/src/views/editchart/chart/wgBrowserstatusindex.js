import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata || srcdata.length === 0) {
      return {
        type: 'wgBrowserstatusindex',
      }
    }
    let result = dataConverter.apply(json, [
      srcdata,
      json.ds.d,
      json.ds.m,
      json.ds.c,
      param.colors,
    ])
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    // 获取attrs参数
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)

    // let labelName = json.ds.d[0].fieldName
    // if (json.ds.d[0].aliasName && json.ds.d[0].aliasName !== '') {
    //   labelName = json.ds.d[0].aliasName
    // }

    // let valueName = json.ds.m[0].fieldName
    // if (json.ds.m[0].aliasName && json.ds.m[0].aliasName !== '') {
    //   valueName = json.ds.m[0].aliasName
    // }
    // obj.labelName = labelName
    // obj.valueName = valueName

    // srcdata.forEach((item, i) => {
    //     let name = item[labelName]
    //     let value = item[valueName]

    // })

    result.srcdata = srcdata
    result.type = json.type
    //     subSysHealth: 10
    // systemHealth: 73
    // systemId: "ce6bc6f8-eb40-432a-9815-02f8ff9c138b"
    // systemName: "顶级系统1"

    let parentarr = []
    let countsumarr = []
    let items = srcdata[0].items || []
    // let hasNext = srcdata[0].hasNext || false
    let totalCount = srcdata[0].totalCount || 0
    if (items.length > 0) {
      items.forEach((e, i) => {
        let alarm = obj.alarmField || 'alarm'
        let tem = e[alarm] || 0
        countsumarr.push({ value: tem, key: i })
      })
    }

    countsumarr.sort((a, b) => {
      return a.value - b.value
    })
    let len = countsumarr.length
    let i = 0
    // let tem = [1, 2, 5, 6, 7, 9, 3, 8, 4]
    while (len - i - 1 >= 0) {
      parentarr.push(countsumarr[i].key)
      i++
    }

    for (let i = 0; i < len; i++) {
      parentarr[i] = items[parentarr[i]]
    }
    result.parentarr = parentarr
    // result.hasNext = hasNext
    result.totalCount = totalCount

    result.obj = obj
    obj.options = srcdata
    result.config = obj
    result.json = json

    return result
  },
}
