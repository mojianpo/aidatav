import chartSrv from '@/components/ChartList/charts.js'
import { dataConverter } from '@/utils/commonDataConverter'
import Decimal from 'decimal.js'
export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'treemenu'
      }
    }
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    result.theme = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type

    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)
    let colormap = {}
    let keyset = obj.keyset
    try {
      if (keyset) {
        keyset = JSON.parse(keyset)
        if (keyset) {
          for (let d of keyset) {
            let k = d.value
            let v = d.color
            colormap[k + ''] = v
          }
        }
      }
    } catch (e) { }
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
    // 解析树形结构
    let treeLst = []

    let toTreeData = function (srcdata) {
      let rootid = obj.rootid
      if (rootid === undefined || rootid === null) {
        rootid = ''
      }
      let pid = obj.pid
      let id = obj.id
      let name = obj.name
      let value = obj.value
      let sum = obj.sum
      let starNumber = obj.starNumber
      let arrdata = []
      srcdata.forEach(function (item) {
        let v = item[pid]
        if (v === undefined || v === null) {
          v = ''
        }
        if (v === rootid || v === parseInt(rootid)) {
          let root = {
            srcitem: filterItemBy(srcdata, id, item[id]),
            id: item[id],
            lev: 1,
            pid: item[pid],
            label: item[name] || '',
            detailUrl: item.detailUrl || '',
            parent: '',
            sum: item[sum],
            value: item[value],
            starNumber: item[starNumber],
            percent: item[sum] > 0 ? (Decimal.mul(Decimal.div(item[value], item[sum]).toNumber(), 100).toNumber() || 0) : 0,
            children: []
          }

          fromatTreeChildren(srcdata, root)
          arrdata.push(root)
        }
      })

      return arrdata
    }

    let fromatTreeChildren = function (data, root) {
      var index = root.lev + 1
      data.forEach(function (item) {
        if (item[obj.pid] === root.id || item[obj.pid] === parseInt(root.id)) {
          let sub = {
            srcitem: filterItemBy(srcdata, obj.id, item[obj.id]),
            parent: root.name || '',
            id: item[obj.id],
            lev: index,
            detailUrl: item.detailUrl || '',
            label: item[obj.name] || '',
            pid: item[obj.pid],
            sum: item[obj.sum],
            value: item[obj.value] || '',
            percent: item[obj.sum] > 0 ? (Decimal.mul(Decimal.div(item[obj.value], item[obj.sum]).toNumber(), 100).toNumber() || 0) : 0,
            children: [],
            starNumber: item[obj.starNumber]
          }
          if (root.children) {
            root.children.push(sub)
          }
          fromatTreeChildren(data, sub)
        }
      })
    }

    treeLst = toTreeData(srcdata)

    // let colors = fillTreeLstState(treeLst, 'status', colormap, obj.leafStateEnable, obj.errorStatusValue)
    obj.datas = treeLst
    result.config = obj
    result.json = json
    return result
  }
}
