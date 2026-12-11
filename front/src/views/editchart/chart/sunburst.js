import { dataConverter, conflictColorSun, dataGroupByKeysTree } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'
import { numberGolbalFormat, calcPoly, htmlEncode ,toJsonParse } from '@/utils/index.js'
import Decimal from 'decimal.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'sunburst'
      }
    }
    let d = JSON.parse(JSON.stringify(json.ds.d))
    let result = dataConverter.apply(json, [[], d, json.ds.m, json.ds.c, param.colors])
    result.type = json.type
    if (json.ds.d.length === 0 || json.ds.m.length > 1) {
      return {
        type: json.type
      }
    }
    // let scaleColor = result.scaleColor

    // 获取attrs参数
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)
    let keys = []
    let kk = []
    let levels = [{}]
    let vv = 100 / (d.length + 2)

    d.forEach((item, index) => {
      keys.push(item.fieldName)
      kk.push(item.fieldName)
      if (index < json.ds.d.length - 1) {
        levels.push({
          r0: `${(vv * (index + 1))}%`,
          r: `${(vv * (index + 2))}%`,
          itemStyle: {
            borderWidth: 2
          }
        })
      } else {
        levels.push({
          r0: `${(vv * (index + 1))}%`,
          r: `${(vv * (index + 1.5))}%`,
          label: {
            position: 'outside',
            padding: 3,
            silent: false
          },
          itemStyle: {
            borderWidth: 3
          }
        })
      }
    })
    let colors = []
    if (obj.colorChange) {
      colors = toJsonParse(obj.colorChange) || []
    }
    let subm = json.ds.m[0]
    let scaleField = subm.fieldName || ''
    let polyModel = subm.polyModel

    let treedatas = dataGroupByKeysTree(srcdata, kk)
    let datas = []

    let fillChidren = function (items, root) {
      let children = []
      let value = 0
      if (items) {
        if (Array.isArray(items)) {
          let fv = []
          for (let item of items) {
            let v = item[scaleField]
            fv.push(v)
          }
          value += calcPoly(fv, polyModel)
        } else {
          // 还有层次
          for (let k in items) {
            let parent = root.parent || ''
            if (parent.length > 0) {
              parent = parent + ','
            }
            if (root.name === 'undefined' || root.name === undefined) {
              root.name = ''
            }
            parent = parent + root.name

            let subitem = {
              name: k,
              level: root.level + 1,
              children: [],
              value: 0,
              parent: parent,
              key: keys[root.level + 1] }
            let subvalue = fillChidren(items[k], subitem)
            value = Decimal.add(value, subvalue).toNumber()
            children.push(subitem)
          }
        }
        root.children = children
        // 计算value
        root.value = value
        let cf = null
        if (json.extra) {
          cf = json.extra.cf
        }
        let color = conflictColorSun(scaleField, root.value, cf)
        if (color === null) {
          color = null
        }

        root.itemStyle = {
          color: color
        }
        return value
      }
    }

    for (let name in treedatas) {
      let items = treedatas[name]
      let item = {
        name: name,
        level: 0,
        children: [],
        value: 0,
        parent: '',
        key: keys[0] }
      fillChidren(items, item)
      if (item.children.length === 0) {
        item.children = null
      }
      datas.push(item)
    }

    let option = {
      color: colors,
      tooltip: {
        show: obj.showTooltip,
        trigger: 'item',
        formatter: function (params) {
          let tem = json.ds.m.length === 1 ? json.ds.m[0].aliasName || json.ds.m[0].fieldName : params.data.name
          let msg = params.data.parent || ''
          if (msg.length > 0) {
            msg = msg + ','
          }
          msg = msg + params.name || ''
          let tooltip = htmlEncode(msg)
          tooltip += '</br>' + params.marker + tem + ' : ' + (numberGolbalFormat(obj.formatterNum, params.data.value))
          return tooltip
        }
      },
      series: {
        type: 'sunburst',
        highlightPolicy: 'ancestor',
        sort: null,
        radius: [0, '95%'],
        label: {
          show: obj.showLabel
        },
        levels: levels,
        data: datas
      }
    }
    if (obj.drillable || obj.jumpable || obj.linkageable) {
      option.series.nodeClick = false
    }
    result.config = { option: option }
    result.json = json
    result.srcdata = srcdata

    return result
  }
}
