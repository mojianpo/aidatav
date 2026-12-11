<template>
  <div class="tabs-chart"
       :ref="ref">
    <div class="tabs"
         :style="tabsstyle">
      <div class="tab"
           v-for="(item,index) in datas"
           :key="index"
           :style="tabstyle">
        <div class="content"
             @click="interaction(item,index,$event)">

          <div class="left"
               style=" box-shadow: rgba(42, 174, 255, 0.3) 0px 0px 16px inset, rgba(255, 255, 255, 0) 0px 0px 0px;   font-weight: normal; text-shadow: rgba(255, 255, 255, 0) 0px 0px 0px; padding: 0px 10px;"
               :style="normalStyle(item,index)">

            <span class="buttonname"
                  v-text="item.name"
                  :title="item.title"></span>

          </div>

        </div>
      </div>
    </div>

    <div class="tabcontent run-widget dvi-widget"
         :style="tabcontentStyle">
      <chart-run-widget :dataJson="subDataJson"
                        mode="preview" />
    </div>

  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import ChartRunWidget from '@/views/editchart/chart/others/ChartRunWidget.vue'

export default {
  name: 'tabsChart',
  mixins: [autoResize],
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      }
    }
  },
  data () {
    return {
      width: 0,
      height: 0,
      ref: 'tabsChart',
      dataParam: {},
      defaultConfig: {
        datas: [],
        columncount: 3,
        fontSize: 12,
        borderRadius: 5
      },
      mergedConfig: null,
      datas: [],
      itemWidth: 100,
      activeIndex: -1,
      $timer: null,
      subDataJson: { type: 'blank' }
    }
  },
  computed: {
    tabcontentStyle () {
      let style = {}
      const { mergedConfig } = this
      if (mergedConfig) {
        let h = mergedConfig.rowheight
        style['flex'] = '0 0 calc( 100% - ' + h + 'px)'
      }

      return style
    },
    tabsstyle () {
      let style = {}
      const { mergedConfig } = this
      if (mergedConfig) {
        let h = mergedConfig.rowheight
        style['height'] = h + 'px'
        let direct = mergedConfig.direct
        style['justify-content'] = direct
      }

      return style
    },
    tabstyle () {
      let style = {}
      style['width'] = this.itemWidth + '%'
      style['height'] = '85%'
      return style
    },

    normalStyle () {
      return function (item, index) {
        let style = {}
        const { mergedConfig } = this
        if (!mergedConfig) {
          return style
        }

        let fontSize = mergedConfig.fontSize
        let color = mergedConfig.color
        let borderRadius = mergedConfig.borderRadius
        let bgColor = mergedConfig.bgColor
        if (index === this.activeIndex) {
          color = mergedConfig.activeColor
          bgColor = mergedConfig.bgActiveColor
        }

        style['border'] = '1px solid ' + bgColor
        style['border-radius'] = borderRadius + '%'
        style['background-color'] = bgColor
        style['font-size'] = fontSize + 'px'
        style['color'] = color

        return style
      }
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs[this.ref]) {
      this.$refs[this.ref].innerHTML = ''
    }
    if (this.$timer) {
      clearInterval(this.$timer)
      this.$timer = null
    }
  },
  watch: {},
  components: {
    ChartRunWidget
  },
  created () { },
  mounted () { },
  methods: {
    renderUI () {
      if (this.activeIndex < 0) {
        return
      }
      const { mergedConfig } = this
      let result = null
      let functionJs = mergedConfig.functionJs || ''
      if (functionJs) {
        let func = null

        try {
          // eslint-disable-next-line no-new-func
          func = new Function('data', 'self', functionJs)
          result = func(this.datas[this.activeIndex], this)
        } catch (e) { }
      }
      if (!result) {
        result = { type: 'blank' }
      }
      if (this.dataParam && this.dataParam.json && this.dataParam.json.srcparam) {
        let srcparam = result.srcparam || {}
        srcparam = deepMerge(srcparam, this.dataParam.json.srcparam || {})
        result.srcparam = srcparam
      }
      this.subDataJson = result
    },
    interaction (item, index, event) {
      this.activeIndex = index
      let label = this.mergedConfig.dimField
      let value = item.name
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
      this.renderUI()
      this.rightMenu(label, value, pos, item)
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    calcItemWidth () {
      const { mergedConfig, width } = this
      let columncount = 3
      if (mergedConfig) {
        columncount = mergedConfig.columncount
      }

      if (!isNaN(width) && columncount > 0) {
        this.itemWidth = 100 / columncount
      }
    },
    loadChart (dataParam) {
      this.activeIndex = -1
      this.dataParam = dataParam
      this.calcData()
    },
    onResize () {
      const { mergedConfig, calcData } = this
      if (!mergedConfig) return
      calcData()
    },
    calcData () {
      const { mergeConfig } = this
      mergeConfig()
    },
    mergeConfig () {
      let { dataParam, defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )
      this.calcItemWidth()
      this.datas = this.mergedConfig.datas || []

      if (this.$timer) {
        clearInterval(this.$timer)
        this.$timer = null
      }
      if (this.datas.length > 0) {
        this.interaction(this.datas[0], 0, null)
      }
      if (this.mergedConfig.autoClickEnable && this.datas.length > 0) {
        if (this.mergedConfig.autoLoop || !this.mergedConfig.firstok) {
          this.$timer = setInterval(() => {
            let nowindex = this.activeIndex + 1
            if (nowindex >= this.datas.length) {
              nowindex = 0
              if (!this.mergedConfig.autoLoop) {
                clearInterval(this.$timer)
                this.$timer = null
                return
              }
            }
            this.interaction(this.datas[nowindex], nowindex, null)
          }, this.mergedConfig.autointerval * 1000)
        }
      }
    },
    updateStyle (themeId) {
      this.dataParam['themeId'] = themeId
      this.loadChart(this.dataParam)
    },
    resizeWin () {
      this.initWH(true)
    }
  }
}
</script>

<style lang="scss" scoped>
.tabs-chart {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-content: flex-start;
  z-index: 1;
  .tabs {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    align-content: flex-start;
    width: 100%;
    .tab {
      align-self: stretch;
      display: inline-block;
      vertical-align: top;
      box-sizing: border-box;
      text-align: center;
      padding: 5px 1px;
      cursor: pointer;
      .content {
        width: 100%;
        height: 100%;
        display: flex;
        .left {
          flex: 1;
          position: relative;
          overflow: hidden;
          display: flex;
          justify-content: center;
          align-content: center;
          overflow: hidden;
          .buttonname {
            text-align: center;
            align-self: center;
          }
        }
      }
    }
  }
  .tabcontent {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
  }
}
</style>
