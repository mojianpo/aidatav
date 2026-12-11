<template>
  <div
    :style="{
      width: '100%',
      height: '100%',
      position: 'relative',
      padding: padding,
    }"
  >
    <div
      class="ec"
      :ref="ref"
      @mousemove="mousemove($event)"
      @mouseleave="mouseleave()"
    ></div>
    <div class="tooltip" ref="tooltip" style="display: none"></div>
  </div>
</template>

<script>
import * as echarts from 'echarts'
import 'echarts-liquidfill'
import themeFacade from '@/utils/themeFacade'
import autoResize from '@/mixin/autoResize'
import * as d3 from 'd3'

export default {
  name: 'ec',
  mixins: [autoResize],
  props: {
    padding: {
      type: String,
      default: function () {
        return '0px'
      },
    },
    itemdata: {
      type: Object,
      default: function () {
        return {}
      },
    },
  },
  data() {
    return {
      ref: 'ec',
      option: null,
      themeId: 'white',
      mode: 'privew',
      tooltip: null,
      x: 0,
      y: 0,
      width: 0,
      height: 0,
      clientX: 0,
      clientY: 0,
      tooltipMsg: '',
      dataParam: {},
    }
  },
  computed: {},
  watch: {},
  components: {},
  created() {},
  mounted() {
    this.tooltip = d3.select(this.$refs.tooltip)
  },
  methods: {
    rightMenu(label, value, pos, data) {
      this.$emit('rightmenuevent', label, value, pos, data)
    },
    mousemove(e) {
      if (!this.tooltipMsg || this.tooltipMsg === '') {
        return
      }

      var x = e.offsetX
      var y = e.offsetY

      var tooltipWidth = this.tooltip._groups[0][0].offsetWidth
      var currentX = 0
      var tooltipHeight = this.tooltip._groups[0][0].offsetHeight
      var currentY = 0
      if (this.mode === 'preview') {
        currentX = x
        currentY = y
        if (this.clientX + tooltipWidth > this.x + this.width + 10) {
          currentX = x - tooltipWidth
        }
        if (this.clientY + tooltipHeight > this.y + this.height) {
          currentY = y - tooltipHeight - 30
        }
      } else {
        currentX = e.offsetX
        if (e.pageX + tooltipWidth > document.body.clientWidth) {
          currentX = e.offsetX - tooltipWidth
        }
        currentY = e.offsetY
        if (e.pageY + tooltipHeight > document.body.clientHeight) {
          currentY = e.offsetY - tooltipHeight - 30
        }
      }

      this.tooltip
        .html(this.tooltipMsg)
        .style('display', '')
        .style('left', currentX + 10 + 'px')
        .style('top', currentY + 25 + 'px')
        .style('color', '#e6e6e6')
    },
    mouseleave() {
      this.tooltip.style('display', 'none')
    },
    onResize() {
      const { $refs, ref } = this
      const el = $refs[ref]
      if (el) {
        let myChart = el.myChart
        if (myChart) {
          myChart.resize()
        }
      }
    },
    updateXY(x, y) {
      this.x = x
      this.y = y
    },
    updateWH(W, H) {
      this.width = W
      this.height = H
    },
    updateCXCY(CX, CY) {
      this.clientX = CX
      this.clientY = CY
    },
    loadChart(dataParam) {
      this.dataParam = dataParam
      this.option = dataParam.option || {}
      this.themeId = dataParam.themeId || 'white'
      this.mode = dataParam.mode || 'preview'
      this.x = dataParam.x || 0
      this.y = dataParam.y || 0
      this.tooltipMsg = this.option.tooltipMsg || ''
      const { $refs, ref } = this
      const el = $refs[ref]
      let self = this
      if (el) {
        let myChart = el.myChart
        if (myChart === undefined || !myChart) {
          if (dataParam.type === 'kvwaterfall') {
            myChart = echarts.init(el, null, { renderer: 'svg' })
          } else {
            myChart = echarts.init(el)
          }
        } else {
          myChart.clear()
          myChart.dispose()
          if (dataParam.type === 'kvwaterfall') {
            myChart = echarts.init(el, null, { renderer: 'svg' })
          } else {
            myChart = echarts.init(el)
          }
          el.myChart = myChart
        }

        myChart.on('click', function (prams) {
          let label = prams['name']
          let value = prams['value']
          let pos = { x: 0, y: 0 }
          if (prams.event) {
            pos = {
              x: prams.event.offsetX,
              y: prams.event.offsetY,
            }
          }
          self.rightMenu(label, value, pos, self.itemdata)
        })
        let themeId = this.themeId || 'white'
        let option = this.option || {}
        let color = themeFacade[themeId].label.color
        if (option.title) {
          if (!option.title.textStyle) {
            option.title.textStyle = {}
          }
          if (!option.forceColor) {
            option.title.textStyle.color = color
          }
        }
        if (option.legend) {
          if (!option.legend.textStyle) {
            option.legend.textStyle = {}
          }
          if (!option.forceColor) {
            option.legend.textStyle.color = color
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
                  lineStyle: {},
                }
              }
              if (!option.forceColor) {
                x.axisLabel.color = color
                x.axisLine.lineStyle.color = color
              }
            }
          } else {
            if (!option.xAxis.axisLabel) {
              option.xAxis.axisLabel = {}
            }
            if (!option.xAxis.axisLine) {
              option.xAxis.axisLine = {
                lineStyle: {},
              }
            }
            if (!option.forceColor) {
              option.xAxis.axisLabel.color = color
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
              if (!y.nameTextStyle) {
                y.nameTextStyle = {}
              }
              if (!option.forceColor) {
                y.axisLabel.color = color
                y.nameTextStyle.color = color
              }
            }
          } else {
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

        myChart.setOption(option)
        // myChart.resize({ height: '100vh' })
        el.myChart = myChart
      }
    },
  },
  beforeDestroy() {
    this.tooltip = null
    const { $refs, ref } = this
    const el = $refs[ref]
    if (el && el.myChart && el.myChart.clear) {
      el.myChart.clear()
      el.myChart.dispose()
      el.myChart = null
    }
    if (el) {
      el.innerHTML = ''
    }
  },
}
</script>

<style lang="scss" scoped>
.ec {
  width: 100%;
  height: 100%;
  position: relative;
}
.tooltip {
  height: auto;
  width: auto;
  font-size: 12px;
  line-height: 25px;
  position: absolute;
  text-align: left;
  border-radius: 5px;
  padding: 5px 15px;
  top: 0;
  left: 0;
  text-overflow: ellipsis;
  color: #e6e6e6;
  background-color: #595959;
  pointer-events: none;
  z-index: 2000;
  transition: 0.5s;
}
</style>
