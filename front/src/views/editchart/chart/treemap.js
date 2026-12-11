import { dataConverter, dataGroupByKeysTree } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'
import { numberGolbalFormat, calcPoly, htmlEncode } from '@/utils/index.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'treemap'
      }
    }
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    result.type = json.type

    if (json.ds.d.length === 0 || json.ds.m.length !== 1) {
      return {
        type: json.type
      }
    }
    let scaleColor = result.scaleColor
    // 获取attrs参数
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)
    let keys = []
    let kk = []
    let levels = [
      {
        itemStyle: {
          borderColor: '#555',
          borderWidth: 4,
          gapWidth: 5
        }
      }
    ]
    let d = json.ds.d
    d.forEach((item, index) => {
      keys.push(item.fieldName)
      let fn = item.aliasName || item.fieldName
      kk.push(fn)
      if (index < json.ds.d.length - 1) {
        levels.push({
          colorSaturation: [0.3, 0.5],
          itemStyle: {
            borderWidth: 1,
            gapWidth: 1,
            borderColorSaturation: 0.9
          }
        })
      } else {
        levels.push({
          colorSaturation: [0.3, 0.5]
        })
      }
    })

    let subm = json.ds.m[0]
    let scaleField = subm.fieldName || ''
    let polyModel = subm.polyModel

    let treedatas = dataGroupByKeysTree(srcdata, keys)
    let datas = []

    let fillChidren = function (items, root, array) {
      let children = []
      let value0 = 0

      if (items) {
        if (Array.isArray(items)) {
          let fv0 = []
          for (let item of items) {
            let v = item[scaleField]
            fv0.push(v)
          }
          value0 = calcPoly(fv0, polyModel)
          // array.push(subitem)
        } else {
          // 还有层次
          for (let k in items) {
            let parent = root.parent || ''
            if (parent.length > 0) {
              parent = parent + '/'
            }
            parent = parent + root.name || ''
            let subitem = { name: k, level: root.level + 1, children: [], value: 0, parent: parent, key: kk[root.level + 1] }

            let subvalue = fillChidren(items[k], subitem, array)
            value0 += subvalue[0]
            children.push(subitem)
            // array.push(subitem)
          }
        }
        root.children = children
        // 计算value
        root.value = value0
        root.label = root.parent + '/' + root.name
        return [value0]
      }
    }
    let newdatas = []
    for (let name in treedatas) {
      let items = treedatas[name]
      if (name === 'undefined') {
        name = ''
      }
      let item = { name: name, level: 0, children: [], value: 0, parent: '', key: kk[0] }
      newdatas.push(item)
      fillChidren(items, item, newdatas)
      if (item.children.length === 0) {
        item.children = null
      }
      datas.push(item)
    }
    let option = {
      color: scaleColor,
      tooltip: {
        show: obj.showTooltip,
        trigger: 'item',
        formatter: function (params) {
          let value = params.value
          let lable = params.data.label
          if (!lable || lable === 'undefined') {
            lable = ''
          }
          let tooltip = htmlEncode(lable)
          tooltip += '</br>' + params.marker + scaleField + ' : ' + (numberGolbalFormat(obj.formatterNum, value))
          return tooltip
        }
      },
      series: {
        type: 'treemap',
        leafDepth: 1,
        name: kk,
        roam: false,
        sort: null,
        label: {
          show: obj.showLabel
        },
        levels: levels,
        data: newdatas,
        breadcrumb: {
          itemStyle: {
            color: json.themeId === 'blue' ? '#fff' : 'rgba(0,0,0,.7)',
            textStyle: {
              color: json.themeId === 'blue' ? '#333' : '#fff'
            }
          }
        }
      }
    }
    if (obj.drillable || obj.jumpable || obj.linkageable) {
      option.series.nodeClick = false
    }
    result.config = { option: option }
    result.json = json

    return result
  }
}
