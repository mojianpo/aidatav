<template>
  <div class="percenttiao-chart"
       :ref="ref"
       :title="title">
       <div class="percenttiao-chartsub">
    <div class="progress-bar-tip"
         :style="tipStyle"
         style="font-weight: bold;text-align: left;"
         v-text="details"></div>

    <div class="progress-bar"
         :style="bgStyle"
         style="border-radius: 10px;">
      <div class="progress-bar-bar"
           :style="barStyle"
           style=" border-radius: 10px;">
        <div class="progress-bar-bar-light"
             :style="circleStyle"
             style="border-radius: 6px; margin: 2px; background: rgb(255, 255, 255);"></div>
      </div>
    </div>
  </div>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'

export default {
  name: 'percentTiaoChart',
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
      ref: 'percentTiaoChart',
      dataParam: {},
      defaultConfig: {
        value: 0,
        tiaoHeight: 5,
        fontSize: 12,
        showPercent: true,
        displayPercent: true,
        localGradient: true,
        gradientColors: ['rgb(36, 203, 255)', 'rgb(144, 0, 255)']
      },
      mergedConfig: null
    }
  },
  computed: {
    title () {
      let title = ''
      const { mergedConfig } = this
      if (mergedConfig) {
        let name = mergedConfig.name || ''
        let value = mergedConfig.srcvalue
        if (name === '') {
          return ''
        }
        title = name + ' : '
        if (value) {
          title = title + value
        }
        return title
      }
    },
    tipStyle () {
      const { mergedConfig } = this
      let style = {}
      if (!mergedConfig) {
        return style
      }
      let fontSize = mergedConfig.fontSize
      let showPercent = mergedConfig.showPercent
      let textColor = mergedConfig.textColor
      let value = mergedConfig.srcvalue || 0
      if (value > 100) {
        value = 100
      }
      if (value < 1) {
        value = 1
      }

      style['font-size'] = fontSize + 'px'
      style['color'] = textColor

      if (!showPercent) {
        style['display'] = 'none'
      }
      if (value <= 1) {
        style['margin-left'] = '0px'
      } else {
        style['margin-left'] = 'calc(' + value + '% - 55px)'
      }

      return style
    },
    bgStyle () {
      const { mergedConfig } = this
      let style = {}
      if (!mergedConfig) {
        return style
      }
      style['height'] = mergedConfig.tiaoHeight + 'px'
      style['background-color'] = mergedConfig.bgcolor
      return style
    },
    circleStyle () {
      const { mergedConfig } = this
      let style = {}
      if (!mergedConfig) {
        return style
      }
      style['width'] = mergedConfig.tiaoHeight - 3 + 'px'
      style['height'] = mergedConfig.tiaoHeight - 3 + 'px'
      return style
    },
    barStyle () {
      const { mergedConfig } = this
      let style = {}
      if (!mergedConfig) {
        return style
      }

      let gradientColors = mergedConfig.gradientColors
      let v = mergedConfig.srcvalue || 0
      if (v > 100) {
        v = 100
      }
      let value = v + '%'
      let c0 = gradientColors[0]
      let c1 = gradientColors[1]
      if (!mergedConfig.localGradient) {
        c1 = gradientColors[0]
      }
      let bg = `linear-gradient(to right, ${c0} 30%, ${c1} 100%)`
      style['width'] = value
      style['background'] = bg

      return style
    },
    details () {
      const { mergedConfig } = this
      if (!mergedConfig) return ''
      const { value, srcvalue, showPercent, displayPercent } = mergedConfig
      if (!showPercent) {
        return ''
      }
      if (
        srcvalue === null ||
        srcvalue === undefined ||
        value === null ||
        value === undefined
      ) {
        return ''
      }
      if (displayPercent) {
        return value + '%'
      } else {
        return srcvalue
      }
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs[this.ref]) {
      this.$refs[this.ref].innerHTML = ''
    }
  },
  watch: {},
  components: {},
  created () {},
  mounted () {},
  methods: {
    loadChart (dataParam) {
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

.percenttiao-chart {
  position: relative;
  align-items: center;
  justify-content: center;
  z-index: 1;
  .percenttiao-chartsub {
    padding: 0 30px;
  }
  .progress-bar {
    width: 100%;

    position: relative;
    border-radius: 50%;
    .progress-bar-bar {
      height: 100%;
      overflow: hidden;
      position: relative;
    }
    .progress-bar-bar-light {
      float: right;
    }
    .progress-bar-tip {
      position: absolute;
      width: 100%;
      text-align: center;
    }
  }
}
</style>
