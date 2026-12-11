import { dataConverter } from '@/utils/commonDataConverter'
import { FlyLineMapUI } from './widget/FlyLineMapUI'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'flyLineMap'
      }
    }

    // 获取attrs参数
    let attrs = json.attrs || []
    let objattr = chartSrv.mergeAttrs(json.type, attrs)

    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type

    if (json.ds.d.length < 1 || json.ds.m.length < 1) {
      return result
    }
    let dcarr = []
    let fromLabelName = json.ds.d[0].fieldName
    if (json.ds.d[0].aliasName && json.ds.d[0].aliasName !== '') {
      fromLabelName = json.ds.d[0].aliasName
      dcarr.push([json.ds.d[0].fieldName, json.ds.d[0].aliasName])
    }

    let toLabelName = json.ds.d[1].fieldName
    if (json.ds.d[1].aliasName && json.ds.d[1].aliasName !== '') {
      toLabelName = json.ds.d[1].aliasName
      dcarr.push([json.ds.d[1].fieldName, json.ds.d[1].aliasName])
    }

    let tooltipName = ''
    if (json.ds.d.length === 3) {
      tooltipName = json.ds.d[2].fieldName
      if (json.ds.d[2].aliasName && json.ds.d[2].aliasName !== '') {
        tooltipName = json.ds.d[2].aliasName
        dcarr.push([json.ds.d[2].fieldName, json.ds.d[2].aliasName])
      }
    }

    let valueName = json.ds.m[0].fieldName
    if (json.ds.m[0].aliasName && json.ds.m[0].aliasName !== '') {
      valueName = json.ds.m[0].aliasName
      dcarr.push([json.ds.m[0].fieldName, json.ds.m[0].aliasName])
    }
    let temarr = JSON.parse(JSON.stringify(srcdata))
    temarr.map((e, i) => {
      dcarr.forEach((m, k) => {
        e[m[1]] = e[m[0]]
        delete e[m[0]]
      })
    })
    let obj = {
      width: 0,
      height: 0,
      el: null,
      maptree: objattr.maptree,
      mapcolor: objattr.mapcolor,
      strokecolor: objattr.strokecolor,
      bubblecolor: objattr.bubblecolor,
      flylinecolor: objattr.flylinecolor,
      fontColor: objattr.fontColor,
      fontSize: objattr.fontSize,
      data: temarr,
      fromLabelName: '',
      toLabelName: '',
      valueName: '',
      showBubble: objattr.showBubble,
      bubbleBling: objattr.bubbleBling,
      formatterNum: objattr.formatterNum,
      cityname: objattr.cityname,
      mapScale: objattr.mapScale,
      transformX: objattr.transformX,
      transformY: objattr.transformY,
      maptextconfig: objattr.maptextconfig,
      dataOrderAble: objattr.dataOrderAble
    }
    obj.fromLabelName = fromLabelName
    obj.toLabelName = toLabelName
    obj.valueName = valueName
    obj.tooltipName = tooltipName
    result.init = (el, mode, themeId, instance) => {
      obj.el = el
      obj.mode = mode
      obj.width = el.offsetWidth
      obj.height = el.offsetHeight
      obj.theme = themeId
      el.$map = new FlyLineMapUI(obj, instance)
      el.$map.init()
    }

    result.disposeDom = el => {
      obj.el = el
      el.$map = null
    }
    result.json = json

    return result
  }
}
