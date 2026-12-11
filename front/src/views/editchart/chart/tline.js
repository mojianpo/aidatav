import chartSrv from '@/components/ChartList/charts.js'
import { formatDate } from '@/utils/commonDate.js'
import { htmlEncode, deepMerge, numberGolbalFormat } from '@/utils/index.js'
import * as echarts from 'echarts'
import storage from '@/utils/storage.js'
/* eslint-disable */
export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'tline'
      }
    }
    // 获取attrs参数
    let attrs = json.attrs || []
    let result = {}
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    let scaleColor = result.scaleColor

    let obj = chartSrv.mergeAttrs(json.type, attrs)
    let bignamefield = obj.bignamefield
    let bigdatafield = obj.bigdatafield
    let namefield = obj.namefield
    let datafield = obj.datafield
    let subnamefield = obj.subnamefield
    let subvaluefield = obj.subvaluefield
    let vgfs =[]
    
      let gfs = storage.getItemObj(storage.VGFS) || []
      gfs.forEach(e => {
        vgfs.push(e)
      })
   
    let datas = []

    srcdata.forEach((one, index) => {
      let options = []
      let bigname = one[bignamefield]
      let items = one[bigdatafield]
      if (typeof items === 'string') {
        items = JSON.parse(items) || []
      }
      items.forEach((item, i) => {
      
        let name = item[namefield]
        let data = item[datafield]
        if (typeof data === 'string') {
          data = JSON.parse(data) || []
        }
        let dataParam = { data, name, obj, json }
        let optiondata = []
        let xAxisdata = []
        let allok=true
        let allerror=true
        data.forEach(e => {
          let v = e[subvaluefield]
          let n = e[subnamefield]
          let xAxisdataFormatJs =obj.xAxisdataFormatJs
          if (xAxisdataFormatJs) {
            try {
              // eslint-disable-next-line no-new-func
              func = new Function('data', 'obj','vgfs','formatDate' ,xAxisdataFormatJs)
            n = func(n,obj,vgfs,formatDate)
            } catch (e) { }
          }
          xAxisdata.push(n)
          if (v) {
            allerror=false
            optiondata.push({
              value: 1,
              symbol: 'circle',
              symbolSize: 10,
              itemStyle: {
                color: obj.circlecolortop
              }
            })
          } else {
            allok=false
            optiondata.push({
              value: 0,
              symbol: 'circle',
              symbolSize: 10,
              itemStyle: {
                color: obj.circlecolorbottom
              }
            })
          }
        })
       let  itemStyletopcolor =obj.itemStyletopcolor
       let  itemStylebottomcolor =obj.itemStylebottomcolor
       if (allok) {
        itemStylebottomcolor=obj.itemStyletopcolor
       }else if (allerror) {
       
        itemStyletopcolor=obj.itemStylebottomcolor
       }
        let option = {
          name: name,
          color: scaleColor,
          forceColor: true,
          grid: { bottom: obj.gridBottom + 'px', top: obj.gridTop + 'px', right: obj.gridRight + 'px', left: obj.gridLeft + 'px' },
          tooltip: {
            show: obj.showTooltip,
            trigger: 'axis',
            axisPointer: {
              type: 'shadow'
            },
            formatter: params => {
              let p = params[1] || params[0]
              let t = numberGolbalFormat(obj.formatterNum, p.value)
              if (t === null) {
                t = ''
              }
              return htmlEncode(p.name) + ' : ' + t
            }
          },
          legend: {
            show: false
          },
          xAxis: {
            type: 'category',
            axisTick: { show: false },
            axisLine: { show: false },
            axisLabel: { show: true,
              color: obj.axisLabelcolor 
            },
            splitLine: {
              show: false
            },
            data: xAxisdata
          },
          yAxis: {
            type: 'value',
            minInterval: 1,
            name: '',
            nameLocation: 'middle',
            nameGap: 55,
            axisLabel: { show: true, color: obj.yaxisLabelcolor },
            splitLine: {
              show: true,
              lineStyle: {
                color: [obj.bottomxiancolor, obj.topxiancolor],
                width: 1
              }
            }
          },
          series: [
            {
              type: 'line',
              step: 'end',
              itemStyle: {
                borderRadius: [8, 8, 0, 0],
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  {
                    offset: 0,
                    color: itemStyletopcolor
                  },
                  {
                    offset: 1,
                    color: itemStylebottomcolor
                  }
                ])
              },

              data: optiondata
            }

          ]
        }
        if (obj.customOption) {
          let customOption = null
          try {
            // eslint-disable-next-line no-new-func
            let func = new Function('echarts', 'dataParam', obj.customOption)
            customOption = func(echarts, dataParam)
          } catch (e) { }
          if (customOption) {
            option = deepMerge(option, customOption || {})
          }
        }
        options.push(option)
      })
      datas.push({ name: bigname, options: options })
    })
  
    result.config = obj
    result.datas = datas
    result.init = function (el) { }
    result.disposeDom = function (el) { }
    return result
  }
}
