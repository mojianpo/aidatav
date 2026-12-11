import { dataConverter } from '@/utils/commonDataConverter'
import { numberGolbalFormat } from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'
import themeFacade from '@/utils/themeFacade'

export default {
  converter: function (json, srcdata, param) {
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type

    let attrs = json.attrs || []
    let config = chartSrv.mergeAttrs(json.type, attrs)

    config.textColor = themeFacade[result.theme].label.color
    config.bgcolor = themeFacade[result.theme].widget.bgcolor
    config.gradientColors = [...(themeFacade[result.theme].widget.gradientColors)]
    if (config.fromColor) {
      config.gradientColors[0] = config.fromColor
    }
    if (config.toColor) {
      config.gradientColors[1] = config.toColor
    }

    let ds = result.data || []
    let v = null
    if (ds.length > 0 && json.ds.m.length > 0) {
      let subd = json.ds.m[0]
      let scaleField = ''
      scaleField = subd.aliasName || ''
      if (scaleField === '') {
        scaleField = subd.fieldName
      }
      v = ds[0] || 0
      config.name = scaleField
    }

    config.srcvalue = v
    if (v === null || v === undefined) {
      config.value = null
    } else {
      let sumvalue = parseFloat(config.sumvalue)
      if (isNaN(sumvalue) || sumvalue === 0) {
        sumvalue = 1
      }
      let pv = (v * 100) / sumvalue
      config.srcvalue = pv
      let percentValue = numberGolbalFormat(config.formatterNum, pv)
      if (percentValue === null) {
        percentValue = 0
      }
      config.value = percentValue
    }

    result.config = config
    result.json = json

    return result
  }
}
