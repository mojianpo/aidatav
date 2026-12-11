import chartSrv from '@/components/ChartList/charts.js'
// import { dataConverter } from '@/utils/commonDataConverter'
import * as _ from 'lodash'
export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'unifyKVChart'
      }
    }
    let result
    let _arr = srcdata
    // let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    // 提取排序、聚合逻辑 然后分组构造树形数据
    // -1 上升  1 下降  0 默认
    let sortarr = []
    let fieldarr = []
    let dcarr = []
    let mfield = ''
    let allfieldarr = []
    if (json.ds.d) {
      let d = json.ds.d
      d.forEach(item => {
        let type = ''
        let fieldName = item.fieldName
        if (item.aliasName && item.aliasName.length > 0) {
          fieldName = item.aliasName
          dcarr.push([item.fieldName, item.aliasName])
        }
        allfieldarr.push(fieldName)
        if (item.sort === 0) {
          type = ''
        } else {
          if (item.sort === -1) {
            type = 'asc'
          } else if (item.sort === 1) {
            type = 'desc'
          } else if (item.sort === 2) {
            type = 'custom'
          }
          sortarr.push(type) // fieldName aliasName
          fieldarr.push(fieldName)
        }
      })
    }
    if (json.ds.m) {
      let m = json.ds.m
      m.forEach(item => {
        let type = ''
        let fieldName = item.fieldName
        if (item.aliasName && item.aliasName.length > 0) {
          fieldName = item.aliasName
          dcarr.push([item.fieldName, item.aliasName])
        }
        mfield = fieldName
        if (item.sort === 0) {
          type = ''
        } else {
          if (item.sort === -1) {
            type = 'asc'
          } else if (item.sort === 1) {
            type = 'desc'
          }
          sortarr.push(type) // fieldName aliasName
          fieldarr.push(fieldName)
        }
      })
    }
    let temarr = JSON.parse(JSON.stringify(_arr))
    temarr.map((e, i) => {
      dcarr.forEach((m, k) => {
        e[m[1]] = e[m[0]]
        delete e[m[0]]
      })
    })
    temarr = _.orderBy(temarr, fieldarr, sortarr)
    if (sortarr.indexOf('custom') >= 0) {
      let tem = ''
      sortarr.forEach((e, i) => {
        if (e === 'custom' && i === 0) {
          tem = e
        }
      })
      if (tem) {
        const fv = json.ds.d[0].customSortValues || []
        temarr.sort(function (a, b) {
          return fv.indexOf(a[fieldarr[0]]) - fv.indexOf(b[fieldarr[0]])
        })
      }
    }

    let conse = temarr.reduce((items, item, iix) => {
      let findData = items.find(arritem => {
        return allfieldarr.every(e => item[e] === arritem[e])
      })
      if (findData && item[mfield]) {
        findData[mfield] += item[mfield]
      } else {
        let initObj = { [mfield]: item[mfield] }
        for (let m = 0; m < allfieldarr.length; m++) {
          initObj[allfieldarr[m]] = item[allfieldarr[m]]
        }
        items.push(initObj)
      }
      return items
    }, [])

    result = { data: conse }

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata

    result.type = json.type
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)
    let chunkname = ''
    let itemname = ''
    let keyname = ''

    if (json.ds.d && json.ds.d.length === 1) {
      keyname = json.ds.d[0].aliasName || json.ds.d[0].fieldName
      obj.dimlen = 1
    }
    if (json.ds.d && json.ds.d.length === 2) {
      itemname = json.ds.d[0].aliasName || json.ds.d[0].fieldName
      keyname = json.ds.d[1].aliasName || json.ds.d[1].fieldName
      obj.dimlen = 2
    }
    if (json.ds.d && json.ds.d.length === 3) {
      chunkname = json.ds.d[0].aliasName || json.ds.d[0].fieldName
      itemname = json.ds.d[1].aliasName || json.ds.d[1].fieldName
      keyname = json.ds.d[2].aliasName || json.ds.d[2].fieldName
      obj.dimlen = 3
    }

    obj.chunkname = chunkname
    obj.itemname = itemname
    obj.keyname = keyname

    let res = []
    if (result.data.length > 0) {
      if (obj.chunkname) {
        res = _.chain(result.data)
          .groupBy(obj.chunkname)
          .map((value, key) => ({ name: key, value: value }))
          .value()
        res.forEach(e => {
          let res2 = _.chain(e.value)
            .groupBy(obj.itemname)
            .map((value, key) => ({ name: key, value: value }))
            .value()
          e.value = res2
        })
      } else if (!obj.chunkname && obj.itemname) {
        res = _.chain(result.data)
          .groupBy(obj.itemname)
          .map((value, key) => ({ name: key, value: value }))
          .value()
        res = [{
          name: '', value: res
        }]
      } else if (!obj.chunkname && !obj.itemname && obj.keyname) {
        res = [{
          name: '', value: []
        }]
        result.data.forEach(e => {
          let tem = {
            name: '', value: [e]
          }
          res[0].value.push(tem)
        })
      }
    }
    result.data = res

    let valueName = ''
    if (json.ds) {
      if (json.ds.m && json.ds.m.length > 0) {
        valueName = json.ds.m[0].aliasName || json.ds.m[0].fieldName
      }
    }

    obj.valueName = valueName
    result.config = obj
    result.json = json
    return result
  }
}
