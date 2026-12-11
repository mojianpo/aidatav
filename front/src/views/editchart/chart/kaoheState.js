import { dataConverter, tabledataSort } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'kaoheStateChart'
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

    let c = json.ds.c || []
    if (c.length < 2) {
      return result
    }
    let colors = param.colors || []
    tabledataSort(srcdata, [], [], c, colors, false, false)
    let datas = []
    let titleField = obj.titleField || ''
    srcdata.forEach((item, i) => {
      let name = item[c[0].fieldName]
      let v = item[c[1].fieldName]
      let dataList = []
      if (c.length > 2 && c[2]) {
        dataList = item[c[2].fieldName] || []
        if (typeof dataList === 'string') {
          try {
            dataList = JSON.parse(dataList)
          } catch (e) {
            dataList = []
          }
        }
        if (dataList instanceof Array) {
          if (titleField) {
            let tfArr = item[titleField] || ''
            if (tfArr) {
              tfArr = tfArr.split(',')
            }
            if (tfArr && tfArr.length > 0) {
              let tmpLst = []
              if (dataList.length === 0) {
                let newrow = {}
                tfArr.forEach((v, index) => {
                  newrow[v] = ''
                })
                tmpLst.push(newrow)
              }
              dataList.forEach((row) => {
                let newrow = {}
                tfArr.forEach((v, index) => {
                  newrow[v] = row[index] || ''
                })
                tmpLst.push(newrow)
              })
              dataList = tmpLst
            }
          }
        } else {
          if (titleField) {
            let tfArr = item[titleField] || ''
            if (tfArr) {
              tfArr = tfArr.split(',')
            }
            if (tfArr && tfArr.length > 0) {
              let tmpLst = []
              if (dataList.length === 0) {
                let newrow = {}
                tfArr.forEach((v, index) => {
                  newrow[v] = ''
                })
                tmpLst.push(newrow)
              }
              dataList = tmpLst
            }
          }
        }
      }
      let newitem = { name: name, status: v, dataList: dataList }
      datas.push(newitem)
    })

    obj.datas = datas
    obj.cField = c
    result.config = obj
    result.json = json

    return result
  }
}
