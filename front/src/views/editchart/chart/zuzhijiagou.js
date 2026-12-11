import chartSrv from '@/components/ChartList/charts.js'
import { dataConverter } from '@/utils/commonDataConverter'
import defaultIcon from './widget/topo.png'
import Storage from '@/utils/storage'
import { getUrlParam } from '@/utils/index'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'zuzhijiagou'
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
    let treetype = obj.treetype
    let treelock = obj.treelock
    let rootnum = obj.rootnum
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
    let toTreeData = []
    obj.colormap = colormap
    if (rootnum < 0) {
      toTreeData = []
    } else {
      toTreeData = function (copy) {
        let rootid = obj.rootid
        let roots = []
        copy.forEach(function (item) {
          if (item[obj.id] === (rootid) || item[obj.id] === parseInt(rootid)) {
            let a1 = item[obj.name]
            if (a1 === undefined || a1 === null) {
              a1 = ' '
            }
            let a2 = item[obj.position]
            if (a2 === undefined || a2 === null) {
              a2 = ' '
            }
            let root = {
              id: item[obj.id],
              pid: item[obj.pid],
              parent: 'null',
              name: a1,
              position: a2,
              level: 0,
              icon: item[obj.icon],
              status: item[obj.status],
              children: []
            }
            fromatTreeChildren(copy, root)
            roots.push(root)
          }
        })

        return roots
      }
    }

    let fromatTreeChildren = function (data, root) {
      data.forEach(function (item, index) {
        if (item[obj.pid] === root.id || item[obj.pid] === parseInt(root.id)) {
          let a1 = item[obj.name]
          if (a1 === undefined || a1 === null) {
            a1 = ' '
          }
          let a2 = item[obj.position]
          if (a2 === undefined || a2 === null) {
            a2 = ' '
          }
          let sub = {
            parent: root.name,
            id: item[obj.id],
            pid: item[obj.pid],
            name: a1,
            level: root.level + 1,
            position: a2,
            icon: item[obj.icon],
            status: item[obj.status],
            children: []
          }
          if (rootnum === '0' || sub.level < rootnum) {
            root.children.push(sub)
            fromatTreeChildren(data, sub)
          }
        }
      })
    }
    let treedata = toTreeData(srcdata)

    function imgbase64 (url) {
      if (url && url.startsWith('/')) {
        let tenantid = getUrlParam('t') || ''
        if (!tenantid && Storage.getItemObj(Storage.CUR_PO)) {
          tenantid = Storage.getItemObj(Storage.CUR_PO).tenantId || ''
        }
        if (tenantid === '') {
          tenantid = 'bes'
        }
        if (url.startsWith('/pm/image/')) {
          url = window.g.vue_app_media_api + '/' + tenantid + url
        } else if (url.startsWith('/' + tenantid + '/pm/image/')) {
          url = window.g.vue_app_media_api + url
        } else {
          url = window.g.vue_app_media_api + '/' + tenantid + '/pm/image/' + url
        }
      } else if (url && url.startsWith('data:image/')) {
        return url
      }
      let base64 = ''
      let body = JSON.stringify({ url: url, type: '' })
      let rurl = window.g.vue_app_base_api + '/api/v1/image/convertToBase64?synckey=' + window.g.synckey
      let request = new XMLHttpRequest()
      request.open('post', rurl, false)
      request.setRequestHeader('Content-Type', 'application/json')

      request.onreadystatechange = function () {
        let data = JSON.parse(request.responseText)
        base64 = data.data
      }
      request.send(body)
      if (base64 === '') {
        return defaultIcon
      }
      return base64
    }

    let status = obj
    let bgcolor = obj.colormap[status]
    if (!bgcolor) {
      bgcolor = obj.backgroundColor
    }
    let option = {
      series: [
        {
          type: 'tree',
          left: '10%',
          top: '15%',
          bottom: '15%',
          right: '10%',
          data: treedata,
          edgeShape: 'polyline',
          symbolKeepAspect: true,
          expandAndCollapse: treelock,
          orient: treetype,
          initialTreeDepth: rootnum === '0' ? -1 : rootnum,
          symbol: 'rect',
          symbolSize: [parseInt(obj.boxWidth), parseInt(obj.boxHeight)],
          lineStyle: {
            color: obj.lineColor
          },
          itemStyle: {
            color: obj.backgroundColor,
            borderColor: obj.borderColor
          },
          emphasis: {
            focus: 'none',
            itemStyle: {
              color: obj.backgroundColor,
              borderColor: obj.borderColor
            }
          },
          label: {
            formatter: params => {
              let arr
              if (params.data.id && params.data.position) {
                arr = ['{tu' + params.data.id + '|}', '{name|' + params.data.name + '}', '{position|' + params.data.position + '}']
              } else {
                arr = ['{tu' + params.data.id + '|}', '{name|' + '}', '{position|' + '}']
              }
              return arr.join('\n')
            },
            rich: {
              name: {
                fontSize: obj.namefontSize,
                color: obj.namefontColor,
                align: 'center',
                lineHeight: obj.namefontSize + 8
              },
              position: {
                fontSize: obj.positionfontSize,
                color: obj.positionfontColor,
                align: 'center',
                lineHeight: obj.positionfontSize + 8
              }
            }
          }
        }
      ]
    }
    srcdata.forEach((item, index) => {
      option.series[0].label.rich['tu' + item.id] = {
        backgroundColor: {
          image: imgbase64(item[obj.icon])
        },
        width: parseInt(obj.iconWidth),
        height: parseInt(obj.iconHeight)
        // fontsize: 100
        // verticalAlign: 'top'
      }
    })
    result.config = { option: option }
    result.json = json

    return result
  }
}
