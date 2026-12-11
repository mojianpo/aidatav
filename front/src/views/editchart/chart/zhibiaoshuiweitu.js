import { dataConverter } from '@/utils/commonDataConverter' //
import { Message } from 'element-ui'
import { numberGolbalFormat, deepMerge } from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'
import * as echarts from 'echarts'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'zhibiaoshuiweitu'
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
      })
      let value = item[scaleFields[0]]
      let v = 0
      let sum = item[scaleFields[1]]
      if (sum > 0) {
        v = value / sum
      }
      function handleformset (name, value) {
        let bc = ''
        let formulabgset = []
        if (obj.formulabgset) {
          try {
            formulabgset = JSON.parse(obj.formulabgset)
          } catch (e) {
            console.warn(e)
          }
        }
        for (let f of formulabgset.entries()) {
          let color = f[1].color
          let js = f[1].value || ''
          if (js.indexOf('name') < 0) {
            Message({
              message: '表达式必须包含name字段,如 name==="name"&&value>0',
              duration: 2 * 1000,
              center: true,
              type: 'warning'
            })
            break
          }
          if (js.indexOf('return ') === -1) {
            js = 'return ' + js
          }
          let func = null
          try {
            // eslint-disable-next-line no-new-func
            func = new Function('name', 'value', js)
            let v = func(name, value)
            if (v) {
              bc = color
              return bc
            } else {
            }
          } catch (e) { 
            // console.log(e) 
          }
        }
      }
      let shuiColor = handleformset(item[dimField], item[scaleFields[0]])
      data[0] = {
        value: v,
        radius: obj.radius,
        itemStyle: {
          color: shuiColor || obj.shuiColor
        }
      }
      value = numberGolbalFormat(obj.formatterNum, value)
      sum = numberGolbalFormat(obj.formatterNum, sum)
      if (value === null) {
        value = ''
      }
      if (sum === null) {
        sum = ''
      }
      if (obj.waveTextType === 'ratio') {
        let t = (v * 100).toFixed(2) + '%'
        srcdata.push(t)
        tooltipMsg = tooltipMsg + '<br/>' + value + ' / ' + sum
      } else if (obj.waveTextType === 'num') {
        // value = numberGolbalFormat(obj.formatterNum, value)
        // sum = numberGolbalFormat(obj.formatterNum, sum)
        if (value === null) {
          value = ''
        }
        if (sum === null) {
          sum = ''
        }
        srcdata.push(`${value}/${sum}`)
        tooltipMsg = tooltipMsg + '<br/>' + value + ' / ' + sum
      } else if (obj.waveTextType === 'custom') {
        let t = (v * 100).toFixed() + obj.customUnit
        srcdata.push(t)
        tooltipMsg = tooltipMsg + '<br/>' + value + ' / ' + sum
      }
      if (obj.showDetail) {
        title = {
          text: [
            `{a|${name}}`
          ].join('/'),
          subtext: [
            `{a|${value}}`,
            `{b|${sum}}`
          ].join('/'),
          show: true,
          right: '0',
          top: '45%',
          textStyle: {
            rich: {
              a: {
                color: obj.titleColor,
                fontWeight: 'normal',
                fontSize: obj.cirnamesize
              }
            }
          },
          // subtextStyle: {
          //   color: obj.titleColor,
          //   fontWeight: 'normal',
          //   fontSize: obj.DetailCirnamesize
          // },
          subtextStyle: {
            rich: {
              a: {
                color: obj.detaiLmoleColor,
                fontWeight: 'normal',
                fontSize: obj.detailmoleSize
              },
              b: {
                color: obj.DetailCirnameColor,
                fontWeight: 'normal',
                fontSize: obj.DetailCirnamesize
              }
            }
          }
        }
      } else {
        title = {
          subtext: name,
          show: true,
          left: 'center',
          bottom: '0px',
          subtextStyle: {
            color: obj.titleColor,
            fontWeight: 'normal',
            fontSize: obj.cirnamesize
          }
        }
      }
      let extra = { label: label, value: name, data: { scaleFields: scaleFields, srcdata: srcdata, tooltipMsg: tooltipMsg } }
      let option = {
        tooltipMsg: tooltipMsg,
        extra: extra,
        title: title,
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
              borderWidth: 2,
              borderColor: shuiColor || obj.borderColor,
              color: 'rgba(0,0,0,0.1)'
            },
            outline: {
              show: false
            },
            label: {
              normal: {
                formatter: p => {
                  let msg = srcdata[0]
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
