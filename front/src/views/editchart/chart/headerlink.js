import chartSrv from '@/components/ChartList/charts.js'
import { dataConverter } from '@/utils/commonDataConverter'

export default {
  converter: function (json, srcdata, param) {
    let attrs = json.attrs || []
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    result.dataJson = json

    let obj = chartSrv.mergeAttrs(json.type, attrs)

    let ld = obj.leftdata.split(',') || []
    let rd = obj.rightdata.split(',') || []

    let lsubd = obj.leftsubdata.split(',') || []
    let rsubd = obj.rightsubdata.split(',') || []

    let leftdatas = []
    let rightdatas = []
    let index = 0
    for (let item of ld) {
      let subvalue = ''
      if (lsubd.length > index) {
        subvalue = lsubd[index]
      }
      leftdatas.push({ value: item, clazz: 'left', subvalue: subvalue })
      index++
    }
    index = 0
    for (let item of rd) {
      let subvalue = ''
      if (rsubd.length > index) {
        subvalue = rsubd[index]
      }
      rightdatas.push({ value: item, clazz: 'right', subvalue: subvalue })
      index++
    }
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.leftdatas = leftdatas
    result.rightdatas = rightdatas
    result.config = obj
    result.json = json

    return result
  }
}
