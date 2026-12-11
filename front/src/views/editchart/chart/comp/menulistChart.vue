<template>
  <div class="menulist-chart"
       :ref="ref"
       :style="rootStyle">
    <div class="item"
         v-for="(item, index) in datas"
         :key="index"
         :style="style">
      <div class="content"
           @click="interaction(item, index, $event)"
           >
            <span :style="normalStyle(item, index)" v-text="item.name"
              :title="item.title"></span>
      </div>
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone, isMob } from '@/utils/index'
import autoResize from '@/mixin/autoResize'

export default {
  name: 'menulistChart',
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
      ref: 'menulistChart',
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
      $timer: null
    }
  },
  computed: {
    rootStyle () {
      let style = {}
      const { mergedConfig } = this
      if (mergedConfig) {
        style['justify-content'] = mergedConfig.hdirect
        style['align-content'] = mergedConfig.vdirect
      }
      return style
    },
    style () {
      let style = {}
      style['width'] = this.itemWidth + '%'
      const { mergedConfig } = this
      if (mergedConfig) {
        let h = mergedConfig.rowheight
        style['height'] = h + 'px'
      }

      return style
    },

    normalStyle () {
      return function (item, index) {
        let style = { 'height': '100%' }
        const { mergedConfig } = this
        if (!mergedConfig) {
          return style
        }

        let fontSize = mergedConfig.fontSize
        let color = mergedConfig.color
        let barColor = mergedConfig.barColor
        let barheight = mergedConfig.barheight
        if (index === this.activeIndex) {
          color = mergedConfig.activeColor
          barColor = mergedConfig.barActiveColor
        }
        style['font-size'] = fontSize + 'px'
        style['color'] = color
        style['border-bottom'] = barheight + 'px solid ' + barColor
        style['display'] = 'flex'
        style['justify-content'] = 'center'
        style['align-items'] = 'center'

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
  components: {},
  created () {},
  mounted () {},
  methods: {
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
      if (isMob()) {
        if (columncount > 2) {
          columncount = 2
        }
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
      if (this.mergedConfig.autoClickEnable && this.datas.length > 0) {
        this.interaction(this.datas[0], 0, null)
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
.menulist-chart {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  z-index: 1;
  .item {
    align-self: stretch;
    display: inline-block;
    vertical-align: top;
    box-sizing: border-box;
    text-align: center;
    cursor: pointer;
    .content {
      flex: 1;
      overflow: hidden;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100%;
    }
  }
}
</style>
