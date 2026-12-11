import { tabledataSort } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'
import themeFacade from '@/utils/themeFacade'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'shaixuanbiaoge'
      }
    }
    let _arr = srcdata
    let d = json.ds.d
    let m = json.ds.m
    let c = json.ds.c
    let arrfieldName = []
    arrfieldName = c.map(e => {
      return e.fieldName
    })
    let colors = param.colors || []
    let attrs = json.attrs || []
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
    const maxrow = config.maxrow || 0
    tabledataSort(_arr, d, m, c, colors, true, true)

    let header = []
    let aliasHeader = []
    let datas = []
    c.forEach(item => {
      aliasHeader.push(item.aliasName || item.fieldName)
      header.push(item.fieldName)
    })
    if (c.length > 0) {
      let groupfield = config.groupfield
      if (groupfield !== '') {
        let tabsmap = {}
        let tabs = []
        for (let item of _arr) {
          let gv = item[groupfield]
          let vs = tabsmap[gv]
          if (vs === null || vs === undefined) {
            vs = []
            tabsmap[gv] = vs
            tabs.push(gv)
          }
          let r = []
          header.forEach(f => {
            r.push(item[f])
          })
          vs.push(r)
        }
        config.tabs = tabs
        config.tabsmap = tabsmap
      } else {
        for (let i = 0; i < _arr.length; i++) {
          datas.push([])
          header.forEach(f => {
            datas[i].push(_arr[i][f])
          })
        }
      }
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
    } catch (e) { }
    config.colormap = colormap

    config.indexHeader = '#'
    config.headerHeight = 35
    config.columnWidth = []
    if (json.ds) {
      config.fieldMap = json.ds.fieldMap || ''
    }
    config.align = []
    config.header = aliasHeader || []
    if (maxrow > 0) {
      if (datas.length > maxrow) {
        datas = datas.splice(0, maxrow)
      }
    }
    // console.log(datas, '123123123')
    config.data = datas
    config.dataJson = json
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
    json.ds.c.forEach(item => {
      setFieldImage.push({
        fieldName: item.fieldName,
        type: 'text'
      })
    })

    // 分组列
    config.headerGroups = []
    if (config.showHeader && config.header.length > 0) {
      let headerlen = config.header.length
      if (config.showNo) {
        headerlen = headerlen + 1
      }
      let columnGroupPos = (config.columnGroupPos || '').split(',')
      let columnGroupNames = (config.columnGroupNames || '').split(',')
      if ((config.columnGroupPos || '').length > 0 && columnGroupPos.length > 0 && columnGroupPos.length === columnGroupNames.length) {
        let start = 0
        let end = 0
        for (let i = 0; i < columnGroupPos.length; i++) {
          if (columnGroupPos[i] === '') {
            continue
          }
          if (start > (headerlen - 1) || end > (headerlen - 1)) {
            break
          }
          let v = parseInt(columnGroupPos[i])
          if (isNaN(v) || v >= headerlen || v < start) {
            v = config.header.length - 1
          }
          end = v
          let groupItem = { start: start, end: end, name: columnGroupNames[i], title: columnGroupNames[i] }
          config.headerGroups.push(groupItem)
          start = end + 1
        }
        if (end < (headerlen - 1)) {
          end = headerlen - 1
          let groupItem = { start: start, end: end, name: '-', title: '-' }
          config.headerGroups.push(groupItem)
        }
      }
    }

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
    let result = {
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
