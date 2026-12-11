import { dataConverter } from '@/utils/commonDataConverter'
import { RegionalMapUI } from './widget/RegionalMapUI'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'regionalMap'
      }
    }

    // 获取attrs参数
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)

    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    if (json.ds.d.length < 1 || json.ds.m.length < 1) {
      return result
    }

    let labelName = json.ds.d[0].fieldName
    if (json.ds.d[0].aliasName && json.ds.d[0].aliasName !== '') {
      labelName = json.ds.d[0].aliasName
    }

    let valueName = json.ds.m[0].fieldName
    if (json.ds.m[0].aliasName && json.ds.m[0].aliasName !== '') {
      valueName = json.ds.m[0].aliasName
    }

    let tooltipName = ''
    if (json.ds.d.length === 2) {
      tooltipName = json.ds.d[1].fieldName
      if (json.ds.d[1].aliasName && json.ds.d[1].aliasName !== '') {
        tooltipName = json.ds.d[1].aliasName
      }
    }

    obj.labelName = labelName
    obj.valueName = valueName
    obj.tooltipName = tooltipName
    obj.data = result.data || []

    result.init = (el, mode, themeId, instance) => {
      obj.el = el
      obj.mode = mode
      obj.width = el.offsetWidth
      obj.height = el.offsetHeight
      obj.theme = themeId
      el.$map = new RegionalMapUI(obj, instance)
      el.$map.init()
    }
    result.beforerightMenu = (el, item) => {
      var maptree = obj.maptree.split(',')
      let p = ''
      let c = ''
      let d = ''
      if (maptree.length >= 3) {
        p = maptree[0]
        c = maptree[1]
        d = maptree[2]
      } else if (maptree.length >= 2) {
        p = maptree[0]
        c = maptree[1]
        d = ''
      } else if (maptree.length >= 1) {
        p = maptree[0]
        c = ''
        d = ''
      }
      if (item.type && item.type === 'return') {
        let value1 = ''
        if (attrs) {
          if (attrs instanceof Array) {
            attrs.forEach(e => {
              if (e.key === 'maptree') {
                value1 = e.value1
              }
            })
          }
        }
        if (value1 === obj.maptree || (value1 === 'china' && p === 'china' && c === '')) {

        } else {
          if (d !== '') {
            d = ''
          } else if (c !== '') {
            c = ''
          } else if (p !== 'china') {
            p = 'china'
          }
          obj.maptree = p + ',' + c + ',' + d
          if (attrs) {
            if (attrs instanceof Array) {
              attrs.forEach(e => {
                if (e.key === 'maptree') {
                  if (!e.value1) {
                    e.value1 = e.value
                  }
                  e.value = obj.maptree
                }
              })
            }
          }
        }
      } else {
      // let fieldName = item._data.fieldName
        let fieldValue = item._data.fieldValue
        let map = window.g.maps
        if (p === '' || p === 'china') {
          map.forEach(e => {
            if (e.name === fieldValue || e.name.indexOf(fieldValue) >= 0) {
              p = e.code
            }
          })
        } else if (c === '') {
          map.forEach(e => {
            if (e.code === p) {
              let children = e.children || []
              children.forEach(ee => {
                if (ee.name === fieldValue || ee.name.indexOf(fieldValue) >= 0) {
                  c = ee.code
                }
              })
            }
          })
        } else if (d === '') {
          map.forEach(e => {
            if (e.code === p) {
              let children = e.children || []
              children.forEach(ee => {
                if (ee.code === c) {
                  let subchildren = ee.children || []
                  subchildren.forEach(eee => {
                    if (eee.name === fieldValue || eee.name.indexOf(fieldValue) >= 0) {
                      d = eee.code
                    }
                  })
                }
              })
            }
          })
        }

        obj.maptree = p + ',' + c + ',' + d
        if (attrs) {
          if (attrs instanceof Array) {
            attrs.forEach(e => {
              if (e.key === 'maptree') {
                if (!e.value1) {
                  e.value1 = e.value
                }
                e.value = obj.maptree
              }
            })
          }
        }
      }
    }
    result.disposeDom = el => {
      obj.el = el
      el.$map = null
    }
    result.json = json

    return result
  }
}
