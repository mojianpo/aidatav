<template>
  <div class="percentsHuan-chart"
       :ref="ref"
       :style="rootStyle"
       @mousemove="uimouseenter($event)">
    <div v-for="(option,index) in options"
         :key="index"
         :style="style"
         class="echartitem"
         @click="interaction(option,index,$event)">
      <ec ref="ec" />
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import ec from '@/components/Echarts/index'

export default {
  name: 'percentsHuanChart',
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
      ref: 'percentsHuan',
      defaultConfig: {
        options: [],
        columncount: 3,
        color: '#4B6EEF'
      },
      options: [],
      mergedConfig: null,
      itemWidth: 100,
      dataParam: {},
      x: 0,
      y: 0,
      curPos: 0,
      activeIndex: -1,
      $timer: null
    }
  },
  computed: {
    rootStyle () {
      let style = {}
      if (this.mergedConfig) {
        style['justify-content'] = this.mergedConfig.direct
      }
      return style
    },
    style () {
      let style = {}
      style['height'] = this.itemWidth + 'px'
      style['width'] = this.itemWidth - 10 + 'px'
      if (this.mergedConfig.singleRowShow) {
        style['height'] = '100%'
      }
      return style
    }
  },
  watch: {},
  components: { ec },
  created () {},
  mounted () {},
  methods: {
    interaction (option, index, event) {
      this.activeIndex = index
      let label = option.extra.label
      let value = option.extra.value
      let data = option.extra.data
      let pos = { x: 0, y: 0 }
      if (event) {
        pos = {
          x:
            event.clientX -
            this.$refs[this.ref].getBoundingClientRect().left +
            10,
          y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top
        }
      }
      this.rightMenu(label, value, pos, data)
    },
    beforerightMenu (item) {
      if (this.dataParam) {
        if (this.dataParam.beforerightMenu) {
          this.dataParam.beforerightMenu(this.$refs.commonElement, item)
        }
      }
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    uimouseenter (e) {
      this.x = e.currentTarget.getBoundingClientRect().left
      this.y = e.currentTarget.getBoundingClientRect().top
      setTimeout(() => {
        this.$nextTick(() => {
          let ec = this.$refs['ec']
          if (ec) {
            if (!(ec instanceof Array)) {
              ec = [ec]
            }
            for (let i = 0; i < ec.length; i++) {
              if (ec[i] && ec[i].loadChart) {
                ec[i].updateXY(this.x, this.y)
              }
            }
          }
        })
      }, 10)
    },
    calcWidths () {},
    loadChart (dataParam) {
      this.dataParam = dataParam
      this.activeIndex = -1
      this.calcData()
    },
    onResize () {
      const { mergedConfig } = this
      if (!mergedConfig) return
      this.loadChart(this.dataParam)
    },
    calcData () {
      const { mergeConfig } = this
      mergeConfig()
    },
    fillOptions () {
      if (this.$timer) {
        clearInterval(this.$timer)
        this.$timer = null
      }
      if (this.mergedConfig) {
        if (this.mergedConfig.singleRowShow) {
          this.curPos = 0
          const { interval } = this.mergedConfig
          this._fillOptions()
          this.$timer = setInterval(() => {
            this.curPos++
            this._fillOptions()
          }, interval * 1000)
        } else {
          this.options = this.mergedConfig.options
        }
      }
    },
    _fillOptions () {
      let { columncount } = this.mergedConfig
      let length = this.mergedConfig.options.length
      if (length === 0) {
        this.options = []
        return
      } else if (length < columncount) {
        columncount = length
      }

      let start = this.curPos
      let end = start + columncount
      if (start >= length) {
        this.curPos = 0
        start = 0
        end = start + columncount
      }

      if (end >= length) {
        end = length
      }
      let subs = []
      let cha = columncount - (end - start)
      if (cha < columncount) {
        let s = 0
        let e = s + cha
        if (e > start) {
          e = start - 1
          if (e < 0) {
            e = 0
          }
        }
        if (s < e) {
          subs = this.mergedConfig.options.slice(s, e)
        }
      }
      this.options = [...this.mergedConfig.options.slice(start, end), ...subs]

      let themeId = this.dataParam.themeId || 'white'

      setTimeout(() => {
        this.$nextTick(() => {
          let ec = this.$refs['ec']
          if (ec) {
            if (!(ec instanceof Array)) {
              ec = [ec]
            }
            for (let i = 0; i < ec.length; i++) {
              if (ec[i] && ec[i].loadChart) {
                ec[i].loadChart({
                  option: this.options[i],
                  themeId: themeId,
                  mode: this.mode,
                  x: this.x,
                  y: this.y
                })
              }
            }
          }
        })
      }, 10)
    },
    mergeConfig () {
      let { dataParam, defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )
      const { width } = this
      const { columncount } = this.mergedConfig
      if (!isNaN(width) && columncount > 0) {
        this.itemWidth = (width - 30) / columncount - 1
      }
      this.fillOptions()
      let themeId = dataParam.themeId || 'white'
      setTimeout(() => {
        this.$nextTick(() => {
          let ec = this.$refs['ec']
          if (ec) {
            if (!(ec instanceof Array)) {
              ec = [ec]
            }
            for (let i = 0; i < ec.length; i++) {
              if (ec[i] && ec[i].loadChart) {
                ec[i].loadChart({
                  option: this.options[i],
                  themeId: themeId,
                  mode: this.mode,
                  x: this.x,
                  y: this.y
                })
              }
            }
          }

          if (this.mergedConfig.autoClickEnable && this.options.length > 0) {
            if (this.$timer) {
              clearInterval(this.$timer)
              this.$timer = null
            }
            if (this.mergedConfig.firstok) {
              this.interaction(this.options[0], 0, null)
              let firstChart = ec[0].$el.childNodes[0].myChart
              firstChart.dispatchAction({
                type: 'highlight',
                seriesIndex: 0,
                dataIndex: 0
              })
              setTimeout(() => {
                firstChart.dispatchAction({
                  type: 'downplay',
                  seriesIndex: 0,
                  dataIndex: 0
                })
              }, this.mergedConfig.autointerval * 1000)
            }
            if (this.mergedConfig.autoLoop || !this.mergedConfig.firstok) {
              this.$timer = setInterval(() => {
                let nowindex = this.activeIndex + 1
                if (nowindex >= this.options.length) {
                  if (!this.mergedConfig.autoLoop) {
                    clearInterval(this.$timer)
                    this.$timer = null

                    let lastChart
                    if (nowindex === 0) {
                      lastChart =
                        ec[this.options.length - 1].$el.childNodes[0].myChart
                    } else {
                      lastChart = ec[nowindex - 1].$el.childNodes[0].myChart
                    }
                    if (lastChart.dispatchAction) {
                      lastChart.dispatchAction({
                        type: 'downplay',
                        seriesIndex: 0,
                        dataIndex: 0
                      })
                    }
                    return
                  }
                  nowindex = 0
                }
                let ins = ec[nowindex]
                let myChart = ins.$el.childNodes[0].myChart
                let lastChart
                if (nowindex === 0) {
                  lastChart =
                    ec[this.options.length - 1].$el.childNodes[0].myChart
                } else {
                  lastChart = ec[nowindex - 1].$el.childNodes[0].myChart
                }

                if (myChart.dispatchAction) {
                  lastChart.dispatchAction({
                    type: 'downplay',
                    seriesIndex: 0,
                    dataIndex: 0
                  })
                  myChart.dispatchAction({
                    type: 'highlight',
                    seriesIndex: 0,
                    dataIndex: 0
                  })
                }

                this.interaction(this.options[nowindex], nowindex, null)
              }, this.mergedConfig.autointerval * 1000)
            }
          }
        })
      }, 10)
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
    if (this.$timer) {
      clearInterval(this.$timer)
      this.$timer = null
    }
    this.dataParam = {}
    if (this.$refs[this.ref]) {
      this.$refs[this.ref].innerHTML = ''
    }
  }
}
</script>

<style lang="scss" scoped>
.percentsHuan-chart {
  position: relative;
  width: 100%;
  height: 100%;
  overflow-x: hidden;
  overflow-y: auto;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  z-index: 1;
  .echartitem {
    align-self: stretch;
  }
}
</style>
