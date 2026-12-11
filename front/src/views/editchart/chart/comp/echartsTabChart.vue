<template>
  <div class="echartstab-chart"
       :ref="ref">
    <div class="tabs"
         v-if="mergedConfig">
      <div class="tab"
           v-for="(item,index) in mergedConfig.datas"
           :style="tabStyle(index)"
           @click="clicktab(index)"
           :key="index"
           :title="item.name"
           v-text="item.name">
      </div>
    </div>
    <div class="echarts"
         ref="echart"></div>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import * as echarts from 'echarts'
import themeFacade from '@/utils/themeFacade'
import { Base64 } from 'js-base64'

export default {
  name: 'echartsTabChart',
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
        datas: []
      },
      mergedConfig: null,
      dataParam: {},
      curIndex: -1,
      $timer: null
    }
  },
  computed: {
    tabStyle () {
      return function (index) {
        let style = {}
        if (!this.mergedConfig) {
          return style
        }
        style['overflow'] = 'hidden'
        let bgcolor = this.mergedConfig.bgcolor
        style['width'] = this.mergedConfig.tabprecent + '%'
        if (this.curIndex === index) {
          style['color'] = this.mergedConfig.tabactcolor
          bgcolor = this.mergedConfig.bgactcolor
        } else {
          style['color'] = this.mergedConfig.tabcolor
        }
        style['font-size'] = this.mergedConfig.tabFontSize + 'px'
        style['line-height'] = this.mergedConfig.tabheight + 'px'
        style['border'] = '1px solid'

        let v = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192.98 35.45"><defs><style>.cls-1{fill:${bgcolor};opacity:0.2;}.cls-2{fill:${bgcolor};}.cls-3{fill:${bgcolor};}</style></defs><title></title><g id="图层_2" data-name="图层 2"><g id="图层_1-2" data-name="图层 1"><polygon class="cls-1" points="155.91 0 152.16 0 0.45 0 0.45 35.45 145.23 35.45 155.91 35.45 157.79 35.45 192.98 0 155.91 0"/><polygon class="cls-2" points="0 0 0 35.45 157.35 35.45 192.53 0 0 0"/><path class="cls-3" d="M188,2.06l-31.1,31.34H2.51V2.06H188M193,0H.45V35.45H157.8L193,0Z"/></g></g></svg>`

        let cc = parseInt(100 / this.mergedConfig.tabprecent)
        if (cc && !isNaN(cc)) {
          let vv = index % cc
          if (vv > 0) {
            v = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 225.42 35.45"><defs><style>.cls-1{fill:${bgcolor};}</style></defs><title></title><g id="图层_2" data-name="图层 2"><g id="图层_1-2" data-name="图层 1"><polygon class="cls-1" points="35.18 0 0 35.45 190.24 35.45 225.42 0 35.18 0"/></g></g></svg>`
            style['transform'] =
              'translate(' + this.mergedConfig.transx * vv + 'px' + ', 0px)'
          } else {
          }
        }
        v = 'data:image/svg+xml;base64,' + Base64.encode(v)

        style['border-image'] = 'url(' + v + ') 1 fill'

        return style
      }
    }
  },
  watch: {},
  components: {},
  created () {},
  mounted () {},
  methods: {
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    clicktab (index) {
      if (this.$timer) {
        clearInterval(this.$timer)
        this.$timer = null
      }
      this.curIndex = index
      this.showTab()
    },
    showTab () {
      const el = this.$refs['echart']
      if (el) {
        let myChart = el.myChart
        if (myChart === null || myChart === undefined || !myChart) {
          myChart = echarts.init(el)
        } else {
          myChart.clear()
          myChart.dispose()
          myChart = echarts.init(el)
          el.myChart = myChart
        }
        let themeId = this.dataParam['themeId'] || 'white'
        let datas = this.mergedConfig.datas || []

        if (this.curIndex >= datas.length) {
          this.curIndex = 0
        }
        let curOption = {}
        if (this.curIndex < datas.length) {
          curOption = datas[this.curIndex].option || {}
        }

        let color = themeFacade[themeId].label.color
        if (curOption.title) {
          if (!curOption.title.textStyle) {
            curOption.title.textStyle = {}
          }
          curOption.title.textStyle.color = color
        }
        if (curOption.legend) {
          if (!curOption.legend.textStyle) {
            curOption.legend.textStyle = {}
          }
          curOption.legend.textStyle.color = color
        }
        if (curOption.xAxis) {
          if (curOption.xAxis instanceof Array) {
            for (let x of curOption.xAxis) {
              if (!x.axisLabel) {
                x.axisLabel = {}
              }
              if (!x.axisLine) {
                x.axisLine = {
                  lineStyle: {}
                }
              }
              x.axisLabel.color = color
              x.axisLine.lineStyle.color = color
            }
          } else {
            if (!curOption.xAxis.axisLabel) {
              curOption.xAxis.axisLabel = {}
            }
            if (!curOption.xAxis.axisLine) {
              curOption.xAxis.axisLine = {
                lineStyle: {}
              }
            }
            curOption.xAxis.axisLabel.color = color
            curOption.xAxis.axisLine.lineStyle.color = color
          }
        }

        if (curOption.yAxis) {
          if (curOption.yAxis instanceof Array) {
            for (let y of curOption.yAxis) {
              if (!y.axisLabel) {
                y.axisLabel = {}
              }
              if (!y.nameTextStyle) {
                y.nameTextStyle = {}
              }
              y.axisLabel.color = color
              y.nameTextStyle.color = color
            }
          } else {
            if (!curOption.yAxis.axisLabel) {
              curOption.yAxis.axisLabel = {}
            }
            if (!curOption.yAxis.nameTextStyle) {
              curOption.yAxis.nameTextStyle = {}
            }
            curOption.yAxis.axisLabel.color = color
            curOption.yAxis.nameTextStyle.color = color
          }
        }
        if (myChart) {
          myChart.setOption(curOption)
          myChart.resize()
          el.myChart = myChart
        }
      }
    },
    loadChart (dataParam) {
      this.dataParam = dataParam || {}
      const { mergeConfig } = this
      mergeConfig()
      this.curIndex = 0
      if (this.$timer) {
        clearInterval(this.$timer)
        this.$timer = null
      }
      this.showTab()
      if (this.mergedConfig.loopTab) {
        this.$timer = setInterval(() => {
          this.curIndex++
          this.showTab()
        }, this.mergedConfig.interval * 1000)
      }
    },
    onResize () {
      this.loadChart(this.dataParam)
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
    if (this.$timer) {
      clearInterval(this.$timer)
      this.$timer = null
    }
    if (el && el.myChart && el.myChart.clear) {
      el.myChart.clear()
      el.myChart.dispose()
      el.myChart = null
    }
    this.dataParam = {}
    if (el) {
      el.innerHTML = ''
    }
  }
}
</script>

<style lang="scss" scoped>
.echartstab-chart {
  width: 100%;
  height: 100%;
  display: flex;
  position: relative;
  flex-direction: column;
  justify-content: top;
  align-items: flex-start;
  z-index: 1;
  .tabs {
    width: 100%;
    display: flex;
    overflow: hidden;
    flex-direction: row;
    justify-content: flex-start;
    align-items: center;
    flex-wrap: wrap;
    .tab {
      flex-shrink: 0;
      text-align: center;
      align-self: center;
      background-repeat: no-repeat;
      background-size: 100% 100%;
      background-position: center;
      cursor: pointer;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      margin-bottom: 5px;
    }
  }
  .echarts {
    width: 100%;
    height: calc(100% - 35px);
    overflow: hidden;
    padding: 10px;
    padding-top: 15px;
  }
}
</style>
