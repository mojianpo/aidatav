<template>
  <div class="echarts-chart"
       :ref="ref">

  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import * as echarts from 'echarts'
import * as d3 from 'd3'
import 'echarts-gl'
import 'echarts-liquidfill'
import themeFacade from '@/utils/themeFacade'
import { Message } from 'element-ui'

export default {
  name: 'echartsChart',
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      }
    }
  },
  mixins: [autoResize],
  data () {
    return {
      ref: 'echarts',
      defaultConfig: {
        option: {}
      },
      mergedConfig: null,
      dataParam: {},
      $timer: null
    }
  },
  computed: {},
  watch: {},
  components: {},
  created () {},
  mounted () {},
  methods: {
    bindEvent (srcdata) {
      const self = this
      const { $refs, ref } = self
      const el = $refs[ref]
      if (!el) {
        return
      }
      if (!el.myChart) {
        return
      }

      el.myChart.getZr().off('click')

      el.myChart.off('click')
      el.myChart.getZr().on('click', function (params) {
        if (
          params.target &&
          params.target.shape &&
          !(params.target.type === 'ec-polygon')
        ) {
          return
        }
        const pointInPixel = [params.offsetX, params.offsetY]
        let pointInGrid = el.myChart.convertFromPixel(
          { seriesIndex: 0 },
          pointInPixel
        )
        let xIndex = pointInGrid[0]
        let op = el.myChart.getOption()

        let datas = []
        if (op.dataset && op.dataset.length > 0) {
          datas = op.dataset[0].source || []
          if (datas.length === 0) {
            datas = op.dataset[0].ds || []
          }
        }
        if (datas.length === 0 && srcdata && srcdata.length > 0) {
          datas = srcdata
        } else {
          if (op.series && op.series.length > 0) {
            datas = op.series[0].data || []
          }
        }
        if (datas.length <= xIndex) {
          return
        }

        let data = datas[xIndex]
        let pos = { x: params.event.offsetX, y: params.event.offsetY }
        let name = ''
        let value = ''
        for (let key in data) {
          let v = data[key]
          if (typeof v === 'string') {
            name = key
            value = v
          }
        }
        self.rightMenu(name, value, pos, data)
      })
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    loadChart (dataParam) {
      // console.log('pie echartChart loadChart before:', new Date().getTime())
      this.dataParam = dataParam || {}
      const { mergeConfig, $refs, ref } = this
      mergeConfig()
      const el = $refs[ref]
      if (el) {
        if (el.myChart === null || el.myChart === undefined || !el.myChart) {
          el.myChart = echarts.init(el)
        } else {
          el.myChart.clear()
        }

        let themeId = dataParam['themeId'] || 'white'
        let option = this.mergedConfig.option || {}
        if (option.titleParam) {
          this.setTitleParam(option.titleParam)
        }
        if (dataParam.type === 'fenquline' || dataParam.type === 'fenqubar') {
          if (option.dataZoom && option.dataZoom.show) {
            for (let index = 0; index < option.grid.length; index++) {
              option.grid[index].bottom =
                60 +
                ((el.myChart.getHeight() - 60) / option.grid.length) * index +
                'px'
              option.grid[index].height =
                (el.myChart.getHeight() - 60) / option.grid.length - 20 + 'px'
            }
          } else {
            if (option.grid) {
              for (let index = 0; index < option.grid.length; index++) {
                option.grid[index].bottom =
                  20 +
                  ((el.myChart.getHeight() - 20) / option.grid.length) * index +
                  'px'
                option.grid[index].height =
                  (el.myChart.getHeight() - 20) / option.grid.length - 20 + 'px'
              }
            }
          }
        }
        if (option.color && option.color.length === 0) {
          option.color = [
            '#409fff',
            '#4b6eef',
            '#f4ad00',
            '#38c082',
            '#6a50ed',
            '#d05ede',
            '#ec466b',
            '#f46d00',
            '#e4bd51',
            '#76bf4d',
            '#28bbae',
            '#8688ff'
          ]
        }
        let color = themeFacade[themeId].label.color
        if (option.title) {
          if (!option.title.textStyle) {
            option.title.textStyle = {}
          }
          option.title.textStyle.color = color
        }
        if (option.tooltip) {
          if (!option.tooltip.backgroundColor && themeId !== 'white') {
            option.tooltip.backgroundColor = '#08124A'
          }
          if (!option.tooltip.borderColor && themeId !== 'white') {
            option.tooltip.borderColor = 'rgba(52,252,255,1)'
          }
          if (!option.tooltip.borderWidth && themeId !== 'white') {
            option.tooltip.borderWidth = 1
          }
          if (!option.tooltip.textStyle && themeId !== 'white') {
            option.tooltip.textStyle = { color: '#ffffff' }
          }
        } else {
          option.tooltip = {
            backgroundColor: '#08124A',
            borderColor: 'rgba(52,252,255,1)',
            borderWidth: 1,
            textStyle: {
              color: '#ffffff'
            }
          }
        }
        if (option.legend) {
          if (!option.legend.textStyle) {
            option.legend.textStyle = {}
          }
          if (!option.forceColor) {
            option.legend.textStyle.color = color
          }
          if (option.legend.type === 'scroll') {
            option.legend.pageIconColor =
              themeFacade[themeId].legend.pageIconColor
            option.legend.pageIconInactiveColor =
              themeFacade[themeId].legend.pageIconInactiveColor
            option.legend.pageTextStyle = { color: color }
          }
        }
        if (option.xAxis) {
          if (option.xAxis instanceof Array) {
            for (let x of option.xAxis) {
              if (!x.axisLabel) {
                x.axisLabel = {}
              }
              if (!x.axisLine) {
                x.axisLine = {
                  show: true,
                  lineStyle: {}
                }
              }
              if (!x.axisLabel.color && !option.forceColor) {
                x.axisLabel.color = color
              }
              if (!x.axisLine.lineStyle.color && !option.forceColor) {
                x.axisLine.lineStyle.color = color
              }
              if (x.axisLine.show === false) {
                x.axisLine.lineStyle.color = ''
              }
            }
          } else {
            if (!option.xAxis.axisLabel) {
              option.xAxis.axisLabel = {}
            }
            if (!option.xAxis.axisLine) {
              option.xAxis.axisLine = {
                show: true,
                lineStyle: {}
              }
            }
            if (!option.xAxis.axisLabel.color && !option.forceColor) {
              option.xAxis.axisLabel.color = color
            }
            if (
              option.xAxis.axisLine.lineStyle &&
              !option.xAxis.axisLine.lineStyle.color &&
              !option.forceColor
            ) {
              option.xAxis.axisLine.lineStyle.color = color
            }
          }
        }

        if (option.yAxis) {
          if (option.yAxis instanceof Array) {
            for (let y of option.yAxis) {
              if (!y.axisLabel) {
                y.axisLabel = {}
              }
              if (!y.axisLine) {
                y.axisLine = {
                  show: true,
                  lineStyle: {}
                }
              }
              if (!y.axisTick) {
                y.axisTick = {
                  show: true,
                  lineStyle: {}
                }
              }
              if (!y.nameTextStyle) {
                y.nameTextStyle = {}
              }
              if (!option.forceColor) {
                y.axisLabel.color = color
                y.nameTextStyle.color = color
              }
            }
          } else {
            if (!option.yAxis.axisLine) {
              option.yAxis.axisLine = {
                show: true,
                lineStyle: {}
              }
            }
            if (!option.yAxis.axisTick) {
              option.yAxis.axisTick = {
                show: true,
                lineStyle: {}
              }
            }
            if (!option.yAxis.axisLabel) {
              option.yAxis.axisLabel = {}
            }
            if (!option.yAxis.nameTextStyle) {
              option.yAxis.nameTextStyle = {}
            }
            if (!option.forceColor) {
              option.yAxis.axisLabel.color = color
              option.yAxis.nameTextStyle.color = color
            }
          }
        }
        if (option.visualMap) {
          if (option.visualMap instanceof Array) {
            for (let y of option.visualMap) {
              if (!y.textStyle) {
                y.textStyle = {}
              }
              if (!option.forceColor) {
                y.textStyle.color = color
              }
            }
          } else {
            if (!option.visualMap.textStyle) {
              option.visualMap.textStyle = {}
            }
            if (!option.forceColor) {
              option.visualMap.textStyle.color = color
            }
          }
        }
        if (option.dataZoom) {
          if (option.dataZoom instanceof Array) {
            for (let y of option.dataZoom) {
              if (!y.textStyle) {
                y.textStyle = {}
              }
              y.textStyle.color = color
            }
          } else {
            if (!option.dataZoom.textStyle) {
              option.dataZoom.textStyle = {}
            }
            if (!option.forceColor) {
              option.dataZoom.textStyle.color = color
            }
          }
        }
        if (option.series) {
          if (option.series instanceof Array) {
            for (let ser of option.series) {
              if (ser.label && !ser.label.color) {
                ser.label.color = color
              }
              if (
                ser.markLine &&
                ser.markLine.label &&
                !ser.markLine.label.color
              ) {
                ser.markLine.label.color = color
              }
              if (
                ser.itemStyle &&
                ser.itemStyle.label &&
                !ser.itemStyle.label.color
              ) {
                ser.itemStyle.label.color = color
              }
              if (
                ser.itemStyle &&
                ser.itemStyle.normal &&
                ser.itemStyle.normal.label &&
                !ser.itemStyle.normal.label.color
              ) {
                ser.itemStyle.normal.label.color = color
              }
            }
          } else {
            if (option.series.label && !option.series.label.color) {
              option.series.label.color = color
            }
            if (
              option.series.markLine &&
              option.series.markLine.label &&
              !option.series.markLine.label.color
            ) {
              option.series.markLine.label.color = color
            }
            if (
              option.series.itemStyle &&
              option.series.itemStyle.label &&
              !option.series.itemStyle.label.color
            ) {
              option.series.itemStyle.label.color = color
            }
            if (
              option.series.itemStyle &&
              option.series.itemStyle.normal &&
              option.series.itemStyle.normal.label &&
              !option.series.itemStyle.normal.label.color
            ) {
              option.series.itemStyle.normal.label.color = color
            }
          }
        }
        if (el.myChart) {
          try {
            el.myChart.clear()
          } catch (e) {}
          el.myChart.setOption(option)
          el.myChart.resize()
          let warnmsg = option.warnmsg || ''
          if (
            this.mode &&
            this.mode !== 'preview' &&
            warnmsg &&
            warnmsg.length > 0
          ) {
            Message({
              message: warnmsg,
              type: 'error',
              duration: 3 * 1000
            })
          }
        }
        if (this.mergedConfig) {
          let customdataEevent = this.mergedConfig.customdataEevent || ''
          if (customdataEevent) {
            try {
              // eslint-disable-next-line no-new-func
              let func = new Function(
                'self',
                'myChart',
                'd3',
                'dataParam',
                customdataEevent
              )
              func(this, el.myChart, d3, dataParam)
            } catch (e) {}
          }
        }
        // console.log('pie echartChart loadChart end:', new Date().getTime())
      }
    },
    onResize () {
      this.loadChart(this.dataParam)
      this.$emit('rebindClickEvent', {})
    },
    mergeConfig () {
      let { dataParam, defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )
    },

    updateStyle (themeId) {
      this.dataParam['themeId'] = themeId
      this.loadChart(this.dataParam)
    },
    resizeWin () {
      this.initWH(true)
    }
  },
  beforeDestroy () {
    const { $refs, ref } = this
    const el = $refs[ref]
    if (el && el.myChart) {
      try {
        el.myChart.getZr().off('click')
        el.myChart.off('click')
      } catch (e) {}
      try {
        el.myChart.clear()
        el.myChart.dispose()
      } catch (e) {}
      el.myChart = null
    }

    this.dataParam = {}
    if (el) {
      el.innerHTML = ''
    }
    if (this.$timer) {
      clearInterval(this.$timer)
      this.$timer = null
    }
  }
}
</script>

<style lang="scss" scoped>
.echarts-chart {
  width: 100%;
  height: 100%;
  display: flex;
  position: relative;
  justify-content: center;
  align-items: center;
  z-index: 1;
}
::v-deep .echarts-chart div {
  cursor: pointer !important;
}
</style>
