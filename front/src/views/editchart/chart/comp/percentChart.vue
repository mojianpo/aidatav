<template>
  <div class="percent-chart"
       :ref="ref"
       :title="title">
    <svg>
      <defs>
        <linearGradient :id="gradientId1"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="0%">
          <stop v-for="lc in linearGradient"
                :key="lc[0]"
                :offset="`${lc[0]}%`"
                :stop-color="lc[1]">

          </stop>
        </linearGradient>

        <linearGradient :id="gradientId2"
                        x1="0%"
                        y1="0%"
                        :x2="gradient2XPos"
                        y2="0%">
          <stop v-for="lc in linearGradient2"
                :key="lc[0]"
                :offset="`${lc[0]}%`"
                :stop-color="lc[1]">

          </stop>
        </linearGradient>
      </defs>
      <rect :x="mergedConfig ? mergedConfig.borderWidth / 2 : '0'"
            :y="mergedConfig ? mergedConfig.borderWidth / 2 : '0'"
            :rx="mergedConfig ? mergedConfig.borderRadius : '0'"
            :ry="mergedConfig ? mergedConfig.borderRadius : '0'"
            fill="transparent"
            :stroke-width="mergedConfig ? mergedConfig.borderWidth : '0'"
            :stroke="`url(#${gradientId1})`"
            :width="rectWidth > 0 ? rectWidth : 0"
            :height="rectHeight > 0 ? rectHeight : 0" />
      <polyline :stroke-width="polylineWidth"
                :stroke-dasharray="mergedConfig ? mergedConfig.lineDash.join(',') : '0'"
                :stroke="`url(#${polylineGradient})`"
                :points="points" />
      <text :stroke="mergedConfig ? mergedConfig.textColor : '#fff'"
            :fill="mergedConfig ? mergedConfig.textColor : '#fff'"
            :style="textStyle"
            :x="width / 2"
            :y="height / 2">
        {{ details }}
      </text>
    </svg>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import { fade } from '@/utils/color/index'

export default {
  name: 'percentChart',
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
    const timestamp = Date.now()
    return {
      gradientId1: `percent-pond-gradientId1-${timestamp}`,
      gradientId2: `percent-pond-gradientId2-${timestamp}`,

      width: 0,
      height: 0,
      ref: 'percentChart',
      dataParam: {},
      defaultConfig: {
        pv: 0,
        value: 0,
        colors: ['#2773e6', '#86c4fb'],
        borderWidth: 3,
        borderGap: 3,
        lineDash: [5, 1],
        textColor: '#fff',
        borderRadius: 5,
        localGradient: true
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
    textStyle () {
      const { mergedConfig } = this
      let style = {}
      let fontSize = 12
      if (mergedConfig) {
        fontSize = mergedConfig.fontSize || 12
      }

      style['font-size'] = fontSize + 'px'
      return style
    },
    rectWidth () {
      const { mergedConfig, width } = this

      if (!mergedConfig) return 0

      const { borderWidth } = mergedConfig

      return width - borderWidth
    },
    rectHeight () {
      const { mergedConfig, height } = this

      if (!mergedConfig) return 0

      const { borderWidth } = mergedConfig

      return height - borderWidth
    },
    points () {
      const { mergedConfig, width, height } = this

      const halfHeight = height / 2

      if (!mergedConfig) return `0, ${halfHeight} 0, ${halfHeight}`

      const { borderWidth, borderGap, pv } = mergedConfig

      const polylineLength =
        ((width - (borderWidth + borderGap) * 2) / 100) * pv

      return `
        ${borderWidth + borderGap}, ${halfHeight}
        ${borderWidth + borderGap + polylineLength}, ${halfHeight + 0.001}
      `
    },
    polylineWidth () {
      const { mergedConfig, height } = this

      if (!mergedConfig) return 0

      const { borderWidth, borderGap } = mergedConfig

      return height - (borderWidth + borderGap) * 2
    },
    linearGradient () {
      const { mergedConfig } = this

      if (!mergedConfig) return []

      const { colors } = mergedConfig

      const colorNum = colors.length

      const colorOffsetGap = 100 / (colorNum - 1)

      let c = colors.map((c, i) => [colorOffsetGap * i, c])
      return c
    },
    linearGradient2 () {
      const { mergedConfig } = this

      if (!mergedConfig) return []

      const { colors } = mergedConfig
      if (!colors || colors.length === 0) return []

      let arr = [[0, colors[0]], [100, colors[0]]]
      return arr
    },
    polylineGradient () {
      const { gradientId1, gradientId2, mergedConfig } = this

      if (!mergedConfig) return gradientId2

      if (mergedConfig.localGradient) return gradientId1

      return gradientId2
    },
    gradient2XPos () {
      const { mergedConfig } = this

      if (!mergedConfig) return '100%'

      let { pv } = mergedConfig
      if (pv && pv > 200) {
        pv = 200
      }

      return `${200 - pv}%`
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
    },
    fade
  }
}
</script>

<style lang="scss" scoped>
.percent-chart {
  position: relative;
  display: flex;
  flex-direction: column;
  z-index: 1;

  svg {
    position: absolute;
    left: 0px;
    top: 0px;
    width: 100%;
    height: 100%;
  }

  polyline {
    transition: all 0.3s;
  }

  text {
    font-weight: bold;
    text-anchor: middle;
    dominant-baseline: middle;
  }
}
</style>
