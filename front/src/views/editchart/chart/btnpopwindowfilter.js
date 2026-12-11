import { tabledataSort } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'
import { htmlEncode } from '@/utils/index.js'
import storage from '@/utils/storage.js'

export default {
  converter: function (json, srcdata, param) {
    /* eslint-disable */
    if (!json) {
      return {
        type: 'btnpopwindowfilter'
      }
    }
    // 获取attrs参数
    let attrs = json.attrs || []
    let _arr = srcdata || []
    let d = json.ds.d || []
    let m = json.ds.m || []
    let c = json.ds.c || []
    let colors = param.colors || []
    let result = {}

    tabledataSort(_arr, d, m, c, colors, false, false)

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type

    let obj = chartSrv.mergeAttrs(json.type, attrs)

    // 获取维度
    let dimField = ''
    let df = ''
    let datas = []
    if (json.ds.d.length > 0) {
      let subd = json.ds.d[0]
      df = subd.fieldName
      dimField = subd.aliasName || ''
      if (dimField === '') {
        dimField = subd.fieldName
      }

    function filterItemBy (items, field, value) {
      if (items) {
        for (let item of items) {
          let name = item[field] || ''
          if (name === value) {
            return item
          }
        }
      }
      return null
    }

    _arr.forEach((item, i) => {
      let name = item[df]
      let title = htmlEncode(name)
      let srcitem = filterItemBy(srcdata, json.ds.d[0].fieldName, name)
      let newitem = { name: name, title: title,label: dimField, item: item, srcitem: srcitem }
      datas.push(newitem)
    })
  }
  obj.dimField = dimField
  result.data = datas
  result.config = obj
  result.json = json

  if(obj.dataJs){
    let js = obj.dataJs
    let getVGFSData = function (id, key) {
      let vgfs = storage.getItemObj(storage.VGFS) || []
      if (vgfs.length > 0) {
        for (let i = vgfs.length - 1; i >= 0; i--) {
          let g = vgfs[i]
          if (g.id === id || g.key === key) {
            return g.value
          }
        }
      }
      return ''
    }
    if (js.indexOf('return ') === -1) {
      js = 'return ' + js
    }
    let func = null
    try {
      // eslint-disable-next-line no-new-func
      func = new Function('srcdata', 'getVGFSData','storage', js)
      let v = func(_arr, getVGFSData,storage)
      if (v && v.length > 0) {
        for(let item of v){
           datas.push(item)
        }
        result.data = datas
      }
    } catch (e) { 
      // console.log(e) 
    }

  }

  
  return result
  }
}
