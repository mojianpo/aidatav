import { dataConverter, conflictColor, deelConflictColor } from '@/utils/commonDataConverter' //
import { numberGolbalFormat, deepMerge } from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'
import { cloneDeep } from 'lodash'
import * as echarts from 'echarts'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'shuiweitu'
      }
    }
    // 获取attrs参数
    let attrs = json.attrs || []
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    if (json.ds.d.length > 1 || (json.ds.d.length === 1 && json.ds.m.length === 0)) {
      return {
        type: json.type
      }
    }

    let obj = chartSrv.mergeAttrs(json.type, attrs)

    // 获取维度
    let dimField = ''
    if (json.ds.d.length > 0) {
      let subd = json.ds.d[0]
      dimField = subd.aliasName || ''
      if (dimField === '') {
        dimField = subd.fieldName
      }
    }
    let options = []
    let summap = {}
    result.data.forEach((item, i) => {
      json.ds.m.forEach(subd => {
        let scaleField = ''
        scaleField = subd.aliasName || ''
        if (scaleField === '') {
          scaleField = subd.fieldName
        }
        if (item[scaleField] === null) {
        }
        let v = summap[scaleField]
        if (v === null || v === undefined) {
          v = 0
        }
        v += item[scaleField]
        summap[scaleField] = v
      })
    })

    if (obj.sumvalue && obj.sumvalue.length > 0) {
      let sarr = obj.sumvalue.split(',')
      if (sarr.length === json.ds.m.length) {
        json.ds.m.forEach((subd, index) => {
          let scaleField = subd.aliasName || ''
          if (scaleField === '') {
            scaleField = subd.fieldName
          }
          let sv = parseFloat(sarr[index])
          if (!isNaN(sv)) {
            summap[scaleField] = sv
          }
        })
      }
    }
    let temarr = []
    result.data.forEach((item, i) => {
      let label = dimField
      let name = item[dimField]
      let data = []
      let srcdata = []
      let title = ''
      let scaleFields = []

      let tooltipMsg = dimField + ' : ' + name
      json.ds.m.forEach((subd, subdinx) => {
        let scaleField = subd.aliasName || ''
        if (scaleField === '') {
          scaleField = subd.fieldName
        }
        scaleFields.push(scaleField)
        if (item[scaleField] === null) {
        }
        let value = item[scaleField]
        let v = 0
        let sum = summap[scaleField]
        if (sum > 0) {
          v = value / sum
        }
        let temitem = cloneDeep(item)
        temitem[scaleField] = v
        temarr.push(temitem)
        let temv = value
        let cc
        let cfarr
        if (obj.displayPercent) {
          temv = v
          cfarr = deelConflictColor(result.scaleColor, temarr, json)
          cc = conflictColor(scaleField, temv, subdinx, cfarr, json)
        } else {
          cc = conflictColor(scaleField, temv, subdinx, result.cfarr, json)
        }
        data.push({
          value: v,
          itemStyle: {
            color: cc || result.scaleColor[subdinx % result.scaleColor.length]
          }
        })
        if (obj.displayPercent) {
          let t = (v * 100).toFixed(2) + '%'
          srcdata.push(t)
          tooltipMsg = tooltipMsg + '<br/>' + scaleField + ' : ' + t
        } else {
          let t = numberGolbalFormat(obj.formatterNum, value)
          if (t === null) {
            t = ''
          }
          srcdata.push(t)
          tooltipMsg = tooltipMsg + '<br/>' + scaleField + ' : ' + t
        }
      })

      let extra = { label: label, value: name, data: { scaleFields: scaleFields, srcdata: srcdata, tooltipMsg: tooltipMsg } }
      let option = {
        tooltipMsg: tooltipMsg,
        extra: extra,
        title: {
          text: title,
          left: 'center',
          top: 'middle',
          textStyle: {
            fontWeight: 'normal',
            fontSize: obj.fontSize,
            color: obj.color
          }
        },
        tooltip: {
          trigger: 'item',
          position: ['10%', '45%'],
          formatter: '',
          show: false
        },
        series: [
          {
            type: 'liquidFill',
            radius: '80%',
            data: data,
            backgroundStyle: {
              // borderWidth: 8,
              // borderColor: obj.borderColor,
              color: obj.bgColor
            },
            outline: {
              show: false
            },
            label: {
              normal: {
                formatter: p => {
                  let msg = srcdata[0]
                  if (obj.textshow) {
                    msg = msg + '\n' + name
                  }
                  return msg
                },
                fontSize: obj.fontSize,
                color: obj.color
              }
            }
          }
        ]
      }
      if (obj.customOption) {
        let customOption = null
        try {
          // eslint-disable-next-line no-new-func
          let func = new Function('echarts', obj.customOption)
          customOption = func(echarts)
        } catch (e) { }
        if (customOption) {
          option = deepMerge(option, customOption || {})
        }
      }
      options.push(option)
    })
    result.config = { options: options, formatterNum: obj.formatterNum, color: obj.borderColor, columncount: obj.columncount }
    result.json = json

    return result
  }
}
