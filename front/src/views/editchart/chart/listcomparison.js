import {
  tabledataSort,
  dataConverter
} from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'
import themeFacade from '@/utils/themeFacade'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'listcomparison'
      }
    }
    if (json.ds.d.length < 1) {
      return {
        type: json.type
      }
    }
    let _arr = srcdata
    let d = json.ds.d
    let m = json.ds.m
    let arrfieldName = []
    let colors = param.colors || []
    let attrs = json.attrs || []
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    if (attrs.length > 0) {
      attrs.forEach(e => {
        if (e.label && e.label === 'setFieldImage') {
          e.value.forEach((k, i) => {
            let tem = arrfieldName.some(j =>
              j === k.fieldName
            )
            if (!tem) {
              e.value.splice(i, 1)
            }
          })
        }
      })
    }
    let config = chartSrv.mergeAttrs(json.type, attrs)
    tabledataSort(_arr, d, m, colors, true, true)
    let header = []
    let aliasHeader = []
    let datas = []
    let finDatas = []
    let headers = []
    header.push(d[0].fieldName)
    aliasHeader.push(d[0].aliasName || d[0].fieldName)

    // let finDatas = [...datas]
    if (m.length === 1) {
      let mm = []
      m.forEach((i, index) => {
        mm.push(i.aliasName || i.fieldName)
        headers.push(mm)
        mm = []
      })
      headers.unshift(aliasHeader[0])
      m.forEach(i => {
        header.push(i.fieldName)
        aliasHeader.push(i.aliasName || i.fieldName)
      })
      for (let i = 0; i < _arr.length; i++) {
        datas.push([])
        header.forEach(f => {
          datas[i].push(_arr[i][f])
        })
      }
      datas.forEach((e, index) => {
        let arr = []
        finDatas.push([])
        e.forEach((c, i) => {
          if (i > 0) {
            arr.push(c)
            finDatas[index].push(arr)
            arr = []
          }
        })
        finDatas[index].unshift(e[0])
      })
    } else {
      let mm = []
      m.forEach((i, index) => {
        if (index !== 0 && index % 2 === 1) {
          mm.push(i.aliasName || i.fieldName)
          headers.push(mm)
          mm = []
        } else {
          mm.push(i.aliasName || i.fieldName)
        }
      })
      headers.unshift(aliasHeader[0])
      m.forEach(i => {
        header.push(i.fieldName)
        aliasHeader.push(i.aliasName || i.fieldName)
      })
      for (let i = 0; i < _arr.length; i++) {
        datas.push([])
        header.forEach(f => {
          datas[i].push(_arr[i][f])
        })
      }
      datas.forEach((e, index) => {
        let arr = []
        finDatas.push([])
        e.forEach((c, i) => {
          if (i > 0) {
            if (i % 2 === 0) {
              arr.push(c)
              finDatas[index].push(arr)
              arr = []
            } else {
              arr.push(c)
            }
          }
        })
        finDatas[index].unshift(e[0])
      })
    }
    let colormap = {}
    let keyset = config.keyset
    try {
      if (keyset) {
        keyset = JSON.parse(keyset)
        if (keyset) {
          for (let d of keyset) {
            let k = d.value.trim()
            let v = d.color
            colormap[k + ''] = v
          }
        }
      }
    } catch (e) {}
    config.colormap = colormap
    config.indexHeader = '#'
    config.headerHeight = 35
    config.columnWidth = []
    config.align = []
    config.header = aliasHeader || []
    config.headers = headers
    config.data = finDatas
    config.dataJson = json
    if (json.ds) {
      config.fieldMap = json.ds.fieldMap || ''
    }
    config._arr = _arr
    if (config.stateField) {
      let stateFieldIndex = -1
      header.forEach((e, i) => {
        if (e === config.stateField) {
          stateFieldIndex = i
        }
      })
      if (config.showNo && stateFieldIndex >= 0) {
        stateFieldIndex++
      }
      config.stateFieldIndex = stateFieldIndex
    }
    let setFieldImage = []

    let attrs1 = JSON.parse(JSON.stringify(attrs))
    attrs1.forEach(item => {
      if (item.key === 'setFieldImage') {
        // item.value = item.value.concat(setFieldImage)
        setFieldImage.forEach((c, index) => {
          for (let i = 0; i < item.value.length; i++) {
            let v = item.value[i]
            if (c.fieldName === v.fieldName) {
              c.type = v.type
              item.value.splice(i, 1)
            }
          }
        })
        setFieldImage.forEach(i => {
          item.value.push(i)
        })
        config.setFieldImage = setFieldImage
      }
    })
    result = {
      config: config
    }
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type

    // config.bgcolor = themeFacade[result.theme].widget.bgcolor
    let configgradientColors = themeFacade[result.theme].widget.gradientColors

    if (config.gradientColor) {
      let jc = config.gradientColor.split(';')
      if (jc && jc.length > 1) {
        configgradientColors = jc
      }
    }
    config.gradientColors = configgradientColors
    result.json = json
    return result
  }
}
