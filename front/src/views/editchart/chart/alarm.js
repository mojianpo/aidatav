import { dataConverter } from '@/utils/commonDataConverter'

import chartSrv from '@/components/ChartList/charts.js'
import { AlarmUI } from './widget/AlarmUI.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'alarm'
      }
    }

    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type

    // 获取attrs参数
    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)
    result.obj = obj

    let value = null
    let row = {}
    if (srcdata && srcdata.length > 0) {
      row = srcdata[0]
      value = row[obj.valueField]
    }
    obj.alarmColor = ''
    obj.alarmState = false
    if (obj.colorJs) {
      try {
        // eslint-disable-next-line no-new-func
        let func = new Function('value', obj.colorJs)
        obj.alarmColor = func(value)
      } catch (e) { }
    }
    if (!obj.alarmColor) {
      obj.alarmColor = '#74F4F8'
    }
    if (obj.stateJs) {
      try {
        // eslint-disable-next-line no-new-func
        let func = new Function('value', obj.stateJs)
        let vv = func(value)
        if (vv) {
          obj.alarmState = true
        }
      } catch (e) { }
    }
    obj.value = value
    obj.data = srcdata
    obj.goClick = function () {

    }

    result.init = (el, mode, themeId, instance) => {
      let goClick = function (event) {
        let name = obj.valueField
        let pos = { x: 0, y: 0 }
        let data = { srcitem: row, value: value }
        if (event) {
          pos = { x: event.offsetX, y: event.offsetY }
        }
        instance.rightMenu(name, value, pos, data)
      }
      obj.goClick = goClick
      el.$ui = new AlarmUI(obj, el, mode, themeId, instance)
      el.$ui.init()
    }

    result.disposeDom = function (el) {
      if (el.$ui) {
        el.$ui.clearTime()
      }
      el.$ui = null
    }
    result.json = json

    return result
  }
}
