import { dataConverter } from '@/utils/commonDataConverter'
import { TopoUI } from './widget/TopoUI'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata || srcdata.length === 0) {
      return {
        type: 'topo'
      }
    }
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    // 获取attrs参数
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)
    let tmpNodes = []
    let nodes = []
    let lines = []

    let groupfield = obj.groupfield
    let groupnames = ''
    let groupnamelen = 0
    if (obj.groupnames.indexOf(',') > 0) {
      groupnames = obj.groupnames.split(',')
      groupnamelen = groupnames.length
    }
    let grouplinelength = obj.grouplinelength

    if (obj.srcdataEnable) {
      let dataVo = srcdata[0].dataVo || {}
      let anodes = dataVo.nodes || []
      let links = dataVo.links || []

      anodes.forEach(item => {
        let len = 0
        if (groupnamelen > 0) {
          if (groupnames instanceof Array) {
            let loc = groupnames.findIndex(e => { return e === item[groupfield] || parseInt(e) === parseInt(item[groupfield]) })
            if (loc > -1) {
              len = loc * grouplinelength
            } else {
              len = grouplinelength * (groupnamelen - 1)
            }
          }
        }
        let status = item.status
        let realstatus = 0
        Object.keys(status).forEach(e => {
          if ((e === 'down' || e === 'warn') && status[e] > 0) {
            realstatus = 1
          }
        })

        nodes.push({
          id: item['id'] || '',
          name: item['name'] || '',
          type: '',
          status: realstatus,
          groupname: item['groupname'] || '',
          len: len * 2
        })
      })

      links.forEach(e => {
        let status = 0
        let source = nodes.findIndex(k => {
          return k.id === e.source
        })
        let target = nodes.findIndex(k => {
          return k.id === e.target
        })
        let s = nodes[source]
        let t = nodes[target]
        if (s.status) {
          if (s.down > 0 || s.warn > 0) {
            status = 1
          }
        }
        if (t.status) {
          if (t.down > 0 || t.warn > 0) {
            status = 1
          }
        }
        lines.push({
          source: source,
          target: target,
          status: status,
          lineValue: ''
        })
      })
    } else {
      srcdata.forEach(item => {
        tmpNodes.push(item[obj.nodeKey])
        let len = 0
        if (groupnamelen > 0) {
          if (groupnames instanceof Array) {
            let loc = groupnames.findIndex(e => { return e === item[groupfield] || parseInt(e) === parseInt(item[groupfield]) })
            if (loc > -1) {
              len = loc * grouplinelength
            } else {
              len = grouplinelength * (groupnamelen - 1)
            }
          }
        }
        nodes.push({
          id: item[obj.nodeKey] || '',
          name: item[obj.nodeName] || '',
          type: item[obj.nodeType] || '',
          status: item[obj.nodeStatus],
          groupname: item[groupfield] || '',
          len: len * 2
        })
      })
      srcdata.forEach((item, i) => {
        let target = item[obj.targetNode]
        if (target === undefined || target === '') {
          return
        }
        let targetNodes = []
        if (typeof target === 'string') {
          targetNodes = JSON.parse(target)
        } else {
          targetNodes = target
        }

        targetNodes.forEach(tmp => {
          let targetIndex = tmpNodes.indexOf(tmp)
          if (targetIndex === -1) {
            return
          }
          let status = 0
          if (item[obj.nodeStatus] + '' !== obj.healthStatus || nodes[targetIndex]['status'] + '' !== obj.healthStatus) {
            status = 1
          }
          lines.push({
            source: i,
            target: targetIndex,
            status: status,
            lineValue: item[obj.lineValue]
          })
        })
      })
    }
    obj.data = { nodes: nodes, lines: lines }
    obj.width = 0
    obj.height = 0
    obj.el = null
    obj.groupnamelen = groupnamelen
    obj.groupnames = groupnames

    result.init = (el, mode, themeId, instance) => {
      obj.el = el
      obj.width = el.offsetWidth
      obj.height = el.offsetHeight
      el.$topo = new TopoUI(obj, instance)
      el.$topo.init()
    }

    result.disposeDom = el => {
      el.$topo = null
    }
    result.json = json

    return result
  }
}
