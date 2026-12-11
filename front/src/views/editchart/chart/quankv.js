import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'
import colorSrc from '@/utils/colorSrc.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'quankv'
      }
    }
    // 获取attrs参数
    let attrs = json.attrs || []
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    if (!json.ds.d || !json.ds.m || json.ds.d.length < 1 || json.ds.m.length < 1) {
      return {
        type: json.type
      }
    }

    result.theme = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type

    function filterItemBy (items, field, value) {
      if (items) {
        for (let item of items) {
          let name = item[field] || ''
          if (name === value) {
            return item
          }
        }
      }
      return null
    }

    let obj = chartSrv.mergeAttrs(json.type, attrs)
    let formulaset = []
    if (obj.formulaset) {
      try {
        formulaset = JSON.parse(obj.formulaset)
      } catch (e) {
        // console.log(e)
      }
    }

    let labelName = ''
    let valueName = ''
    if (json.ds) {
      if (json.ds.d && json.ds.d.length > 0) {
        labelName = json.ds.d[0].aliasName || json.ds.d[0].fieldName
      }
      if (json.ds.d && json.ds.m.length > 0) {
        valueName = json.ds.m[0].aliasName || json.ds.m[0].fieldName
      }
    }

    let chartData = []
    let bgcolors = []
    if (obj && obj.bgcolors) {
      bgcolors = obj.bgcolors.split(';') || []
    }

    let chartColors = []
    result.data.forEach((item, index) => {
      let name = item[labelName] || ''
      let value = item[valueName]
      let srcitem = filterItemBy(srcdata, json.ds.d[0].fieldName, name)
      item['srcitem'] = srcitem

      let _color = ''
      let _shineAble = false
      for (let f of formulaset) {
        let color = f.color
        let js = f.value || ''
        let shineAble = f.shineAble
        if (js.indexOf('return ') === -1) {
          js = 'return ' + js
        }
        let func = null
        try {
          // eslint-disable-next-line no-new-func
          func = new Function('name', 'value', js)
          let v = func(name, value)
          if (v) {
            _color = color
            _shineAble = shineAble
          }
        } catch (e) { 
          // console.log(e) 
        }
      }
      item['_color'] = _color
      item['_shineAble'] = _shineAble

      if (index > 0) {
        chartData.push({ value: value, name: name })
        let color = ''
        if ((index - 1) < bgcolors.length) {
          color = bgcolors[index - 1]
        } else {
          color = colorSrc.randomColor()
        }
        chartColors.push(color)
      }
    })
    // 设置 中心环数据

    let huanOption = {
      color: chartColors,
      series: [{
        name: '',
        type: 'pie',
        radius: ['86%', '90%'],
        avoidLabelOverlap: false,
        label: {
          show: false,
          position: 'center'
        },
        emphasis: {
          label: {
            show: true,
            fontSize: '30',
            fontWeight: 'bold'
          }
        },
        labelLine: {
          show: false
        },
        data: chartData,
        roundCap: 1
      }]
    }
    obj.huanOption = huanOption
    obj.labelName = labelName
    obj.valueName = valueName
    result.obj = obj
    obj.json = json
    obj.cfarr = result.cfarr

    return result
  }
}
