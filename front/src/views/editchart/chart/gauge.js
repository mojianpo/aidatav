import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'
import { numberGolbalFormat } from '@/utils/index.js'

// import { GaugeUI } from './widget/GaugeUI.js'
export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'gauge'
      }
    }
    // 获取attrs参数
    let attrs = json.attrs || []
    let config = chartSrv.mergeAttrs(json.type, attrs)
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    var obj = {}
    obj.config = config
    obj.config.data = result.data

    // result.init = function (el, mode, themeId, instance) {
    //   obj.el = el
    //   el.$gauge = new GaugeUI(JSON.stringify(obj.config), obj.el, config.formatterNum, instance)
    //   el.$gauge.init()
    // }

    // result.disposeDom = function (el) {
    //   obj.el = el
    //   el.$gauge = null
    // }

    const { data, needleCol, maxVal, formatterNum, gradientStartCol, gradientEndCol, loopbgCol, fontcolor } = obj.config
    const scale = data[0]/maxVal

    let option = {
      dataset: { source: [] },
      numberType: '百分比',
      tooltip: {
        show: false
      },
      title: [
        {
          text: '',
          bottom: '10%',
          x: 'center',
          textStyle: {
            fontWeight: 'bold',
            fontSize: 14,
            fontFamily: 'MiSans-Bold',
            color: '#fff',
          },
        },
      ],
      angleAxis: {
        show: false,
        max: (100 * 360) / 180,
        type: 'value',
        startAngle: 180,
        splitLine: {
          show: false,
        },
      },
      barMaxWidth: 25,
      radiusAxis: {
        show: false,
        type: 'category',
      },
      polar: {
        center: ['50%', '90%'],
        radius: '200%',
      },
      series: [
        {
          type: 'bar',
          data: [
            {
              value: scale * 100,
              itemStyle: {
                color: {
                  type: 'linear',
                  x: 0,
                  y: 0,
                  x2: 0,
                  y2: 1,
                  colorStops: [
                    {
                      offset: 0,
                      color: gradientStartCol,
                    },
                    {
                      offset: 1,
                      color: gradientEndCol,
                    },
                  ],
                },
              },
            },
          ],

          barGap: '-100%',
          coordinateSystem: 'polar',
          roundCap: false,
          z: 3,
        },
        {
          type: 'bar',
          data: [
            {
              value: 100,
              itemStyle: {
                color: loopbgCol,
                borderWidth: 0,
              },
            },
          ],
          barGap: '-100%',
          coordinateSystem: 'polar',
          roundCap: false,
          z: 1,
        },

        {
          type: 'gauge',
          startAngle: 0,
          endAngle: -180,
          radius: '140%',
          center: ['50%', '90%'],
          axisLine: {
            show: false,
          },
          splitLine: {
            show: false,
          },
          axisTick: {
            show: false,
          },
          axisLabel: {
            show: false,
          },
          splitLabel: {
            show: false,
          },
          pointer: {
            icon: 'triangle',
            length: '6%',
            width: 14,
            height: 24,
            offsetCenter: [0, '92%'],
            itemStyle: {
              color: needleCol,
              shadowColor: '#1378F5',
              shadowBlur: 10,
            },
          },
          detail: {
            formatter: numberGolbalFormat(formatterNum, data[0]) + '',
            color: fontcolor,
            fontSize: 20,
            offsetCenter: [0, -10],
          },
          title: {
            show: false,
          },
          data: [
            {
              value: scale * 100,
            },
          ],
        },
      ],
    }

    result.config = { option: option }
    result.json = json

    return result
  }
}
