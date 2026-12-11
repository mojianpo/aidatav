<template>
  <div class="shuiweitu-chart"
       :ref="ref"
       @mousemove="uimouseenter($event)">
    <div v-for="(option,index) in options"
         :key="index"
         :style="`width: ${itemWidth}px;height: ${itemWidth}px`"
         class="shuiweiitem" @click="interaction(option,$event)">
      <ec ref="ec" />
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import ec from '@/components/Echarts/index'

export default {
  name: 'shuiweituChart',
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
      ref: 'shuiweitu',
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
      width: 0,
      height: 0,
      cx: 0,
      cy: 0
    }
  },
  computed: {},
  watch: {},
  components: { ec },
  created () {},
  mounted () {},
  methods: {
    interaction (option, event) {
      let label = option.extra.label
      let value = option.extra.value
      let data = option.extra.data
      let pos = { x: event.clientX - this.$refs[this.ref].getBoundingClientRect().left + 10, y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top }
      this.rightMenu(label, value, pos, data)
    },
    beforerightMenu (item) {
      if (this.dataParam) {
        if (this.dataParam.beforerightMenu) {
          this.dataParam.beforerightMenu(this.$refs.commonElement,
            item
          )
        }
      }
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    uimouseenter (e) {
      this.x = e.currentTarget.getBoundingClientRect().left
      this.y = e.currentTarget.getBoundingClientRect().top
      this.cx = e.clientX
      this.cy = e.clientY
      this.width = e.currentTarget.getBoundingClientRect().width
      this.height = e.currentTarget.getBoundingClientRect().height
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
                ec[i].updateWH(this.width, this.height)
                ec[i].updateCXCY(this.cx, this.cy)
              }
            }
          }
        })
      }, 10)
    },
    calcWidths () {},
    loadChart (dataParam) {
      this.dataParam = dataParam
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
    mergeConfig () {
      let { dataParam, defaultConfig } = this
      this.mergedConfig = deepMerge(deepClone(defaultConfig, true), dataParam.config || {})
      const { width } = this
      const { columncount } = this.mergedConfig
      if (!isNaN(width) && columncount > 0) {
        this.itemWidth = (width - 40) / columncount - 1
      }
      this.options = this.mergedConfig.options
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
    this.dataParam = {}
    if (this.$refs[this.ref]) {
      this.$refs[this.ref].innerHTML = ''
    }
  }
}
</script>

<style lang="scss" scoped>
.shuiweitu-chart {
  position: relative;
  width: 100%;
  height: 100%;
  overflow-x: hidden;
  overflow-y: auto;
  display: flex;
  flex-direction: row;
  justify-content: center;
  flex-wrap: wrap;
  z-index: 1;
  .shuiweiitem {
    align-self: stretch;
  }
}
</style>
