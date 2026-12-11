import chartSrv from '@/components/ChartList/charts.js'
import { dataConverter, fillTreeLstState } from '@/utils/commonDataConverter'
export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'treemenu'
      }
    }
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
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

    // 解析树形结构
    let treeLst = []
    if (obj.srcdataEnable) {
      let arr = JSON.parse(JSON.stringify(srcdata)) || []
      let blTree = function (root, pid) {
        root.label = root.name || ''
        root.pid = pid
        let children = root.children || []
        if (children && children.length > 0) {
          for (let sub of children) {
            sub.lev = root.lev + 1
            blTree(sub, root.id)
          }
        } else {
          // 叶子节点
          let status = root.status
          if (status === undefined || status === null) {
            let errorcount = root.errorcount
            if (errorcount === undefined || errorcount === null) {
              errorcount = root.errorCount
            }
            if (errorcount !== undefined && errorcount !== null) {
              let cc = parseInt(errorcount)
              root.status = 0
              if (!isNaN(cc) && cc > 0) {
                root.status = 1
              }
            }
          }
        }
      }
      for (let a of arr) {
        a.lev = 1
        blTree(a, '')
      }

      treeLst = arr
    } else {
      let toTreeData = function (srcdata) {
        let rootid = obj.rootid
        if (rootid === undefined || rootid === null) {
          rootid = ''
        }
        let pid = obj.pid
        let id = obj.id
        let name = obj.name
        let status = obj.status
        let key = obj.key || ''
        let arrdata = []
        srcdata.forEach(function (item) {
          let v = item[pid]
          if (v === undefined || v === null) {
            v = ''
          }
          if (v === rootid || v === parseInt(rootid)) {
            let root = {
              id: item[id],
              lev: 1,
              pid: item[pid],
              label: item[name] || '',
              parent: '',
              status: item[status],
              key: item[key] || '',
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
              parent: root.name || '',
              id: item[obj.id],
              lev: index,
              label: item[obj.name] || '',
              pid: item[obj.pid],
              status: item[obj.status],
              key: item[obj.key] || '',
              children: []
            }
            if (root.children) {
              root.children.push(sub)
            }
            fromatTreeChildren(data, sub)
          }
        })
      }

      treeLst = toTreeData(srcdata)
    }

    let colors = fillTreeLstState(treeLst, 'status', colormap, obj.leafStateEnable, obj.errorStatusValue)
    obj.datas = treeLst
    obj._colors = colors
    result.config = obj
    result.json = json
    return result
  }
}
