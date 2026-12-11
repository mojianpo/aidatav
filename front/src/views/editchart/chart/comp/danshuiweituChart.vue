<template>
  <div class="danshuiweitu-chart"
       :ref="ref">
    <div class="chart" :style="chartstyle" @click="interaction($event)">
     <svg>
      <defs>
        <linearGradient :id="gradientId" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop v-for="lc in svgBorderGradient" :key="lc[0] + new Date().getTime()"
            :offset="lc[0]"
            :stop-opacity="mergedConfig.stopOpacity"
            :stop-color="lc[1]" />
        </linearGradient>
      </defs>

       <ellipse v-if="renderer"
                :style="ellipseStyle"
        :cx="renderer.area[0] / 2 +8"
        :cy="renderer.area[1] / 2 +8"
        :rx="renderer.area[0] / 2 +5"
        :ry="renderer.area[1] / 2 +5"
        :stroke="`url(#${gradientId})`"  />

        <text v-if="renderer"
        :stroke="color"
        :fill="color"
        :font-size="fontSize"
        text-anchor="middle" dominant-baseline="middle"
      >
        <tspan :x="namex" :y="width / 2 * 0.7 + 15" :font-size="fontSize" :stroke="valuecolor" :fill="valuecolor">{{ detailValue }}</tspan>
        <tspan ref="spanlabel" v-show="!mergedConfig || !mergedConfig.namebottom" :x="namex" :y="nameheight + (isNaN(rowheight)?25:rowheight) + 10"  :font-size="fontSize" stroke-width="0.5">{{ detailName }}</tspan>

      </text>

     </svg>
      <canvas ref="water-pond-level" style="border-radius: 50%;" />
      <div style="text-align: center;position: relative;top: 6px;white-space: nowrap;" :style="{'font-size': fontSize+'px', color: color}" v-if="mergedConfig&&mergedConfig.namebottom">{{ detailName }}</div>
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone, calcStrLen, createUUID } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import { numberGolbalFormat } from '@/utils/index.js'
import CRender from '@jiaminghi/c-render'

export default {
  name: 'danshuiweituChart',
  mixins: [autoResize],
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      }
    }
  },
  watch: {
  },
  data () {
    return {
      namex: 0,
      renderer: null,
      width: 0,
      height: 0,
      ref: 'danshuiweituElement',
      gradientId: createUUID(),
      dataParam: {},
      defaultConfig: {
        cc: ['#3DE7C9', '#00BAFF'],
        name: '',
        value: 0,
        waveNum: 3,
        waveHeight: 40,
        waveOpacity: 0.4,
        stopOpacity: 1,
        ellipseStrokeWidth: 3
      },
      svgBorderGradient: [],
      mergedConfig: null,
      waves: [],
      animation: false
    }
  },
  computed: {
    shadowColor () {
      let c = ''
      if (this.mergedConfig && this.mergedConfig.cc) {
        c = this.mergedConfig.cc[1]
      }
      return c
    },
    nameheight () {
      let h = this.width / 2 * 0.7 + 10
      if (this.mergedConfig && this.mergedConfig.namebottom) {
        h = this.width + 10
      }
      return h
    },
    ellipseStyle () {
      let style = {}
      if (!this.mergedConfig && this.mergedConfig.ellipseStrokeWidth) {
        return style
      }
      let w = this.mergedConfig.ellipseStrokeWidth
      style['stroke-width'] = w + 'px'
      return style
    },
    chartstyle () {
      let style = {}
      if (!this.mergedConfig) {
        return style
      }
      let w = this.width
      let h = this.height
      if (w > h) {
        w = h
      }
      style['width'] = w + 'px'
      style['height'] = w + 'px'
      let scalexy = this.mergedConfig.scalexy
      if (scalexy) {
        style['transform'] = 'scale(' + scalexy + ',' + scalexy + ')'
      }
      return style
    },
    color () {
      if (!this.mergedConfig) {
        return '#000'
      }

      return this.mergedConfig.color
    },
    valuecolor () {
      if (!this.mergedConfig) {
        return '#000'
      }

      return this.mergedConfig.valuecolor
    },
    rowheight () {
      if (!this.mergedConfig) {
        return 30
      }
      let rowheight = this.mergedConfig.rowheight
      return rowheight
    },
    fontSize () {
      if (!this.mergedConfig) {
        return 12
      }
      let fontSize = this.mergedConfig.fontSize
      return fontSize
    },
    detailName () {
      if (!this.mergedConfig) {
        return ''
      }
      let name = this.mergedConfig.name || ''
      return name
    },
    detailValue () {
      if (!this.mergedConfig) {
        return ''
      }
      if (this.mergedConfig.valuestr) {
        return this.mergedConfig.valuestr
      }
      let value = this.mergedConfig.value || 0
      value = this.formatNum(value)

      return value
    }
  },
  beforeDestroy () {
    const { renderer } = this
    renderer.delAllGraph()
    this.waves = []
    this.dataParam = {}
    if (this.$refs.danshuiweituElement) {
      this.$refs.danshuiweituElement.innerHTML = ''
    }
  },
  components: {},
  created () {},
  mounted () {
  },
  methods: {
    updatelabelx () {
      this.$nextTick(() => {
        setTimeout(() => {
          if (this.$refs['spanlabel'] && this.renderer) {
            // let rect = this.$refs['spanlabel'].getBoundingClientRect()
            this.namex = this.renderer.area[0] / 2 + 10
          }
        }, 200)
      })
    },
    fittingString (str, maxwidth, fontsize) {
      return calcStrLen(str)
    },
    interaction (event) {
      let label = this.detailName
      let value = this.mergedConfig.value
      let item = { name: label, value: value }
      let pos = { x: event.clientX - this.$refs.danshuiweituElement.getBoundingClientRect().left + 10, y: event.clientY - this.$refs.danshuiweituElement.getBoundingClientRect().top }
      this.rightMenu(label, value, pos, item)
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },

    formatNum (v) {
      return numberGolbalFormat(this.mergedConfig.formatterNum, v)
    },
    onResize () {
      setTimeout(() => {
        this.calcData()
      }, 10)
    },
    calcData () {
      if (this.renderer) {
        this.renderer.delAllGraph()
        this.renderer = null
      }

      this.animation = false
      this.renderer = new CRender(this.$refs['water-pond-level'])
      this.waves = []
      this.initMergeConfig()
      this.calcSvgBorderGradient()
      this.addWave()
      this.animationWave()

      this.updatelabelx()
    },
    addWave () {
      const { renderer, getWaveShapes, getWaveStyle, drawed } = this

      const shapes = getWaveShapes()
      const style = getWaveStyle()

      this.waves = shapes.map(shape => renderer.add({
        name: 'smoothline',
        animationFrame: 300,
        shape,
        style,
        drawed
      }))
    },
    getWaveShapes () {
      const { mergedConfig, renderer, mergeOffset } = this

      const { waveNum, waveHeight, value } = mergedConfig

      const [w, h] = renderer.area

      const pointsNum = waveNum * 4 + 4

      const pointXGap = w / waveNum / 2

      return [value].map(v => {
        if (v < 0) {
          v = 0
        } else if (v > 100) {
          v = 100
        }
        let points = new Array(pointsNum).fill(0).map((foo, j) => {
          const x = w - pointXGap * j

          const startY = (1 - v / 100) * h

          const y = j % 2 === 0 ? startY : startY - waveHeight

          return [x, y]
        })

        points = points.map(p => mergeOffset(p, [pointXGap * 2, 0]))

        return { points }
      })
    },
    mergeOffset ([x, y], [ox, oy]) {
      return [x + ox, y + oy]
    },
    getWaveStyle () {
      const { renderer, mergedConfig } = this

      const h = renderer.area[1]

      return {
        gradientColor: mergedConfig.cc,
        gradientType: 'linear',
        gradientParams: [0, 0, 0, h],
        gradientWith: 'fill',
        opacity: mergedConfig.waveOpacity,
        translate: [0, 0]
      }
    },
    drawed ({ shape: { points } }, { ctx, area }) {
      const firstPoint = points[0]
      const lastPoint = points.slice(-1)[0]

      const h = area[1]

      ctx.lineTo(lastPoint[0], h)
      ctx.lineTo(firstPoint[0], h)

      ctx.closePath()

      ctx.fill()
    },
    async animationWave (repeat = 1) {
      const { waves, renderer, animation } = this

      if (animation) return

      this.animation = true

      const w = renderer.area[0]

      waves.forEach(graph => {
        graph.attr('style', { translate: [0, 0] })

        graph.animation('style', {
          translate: [w, 0]
        }, true)
      })

      await renderer.launchAnimation()

      this.animation = false

      if (!renderer.graphs.length) return

      this.animationWave(repeat + 1)
    },
    calcSvgBorderGradient () {
      const { cc } = this.mergedConfig
      const colorNum = cc.length
      const colorOffsetGap = 100 / (colorNum - 1)
      this.svgBorderGradient = cc.map((c, i) => [colorOffsetGap * i, c])
    },
    initMergeConfig () {
      let { defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        this.dataParam.config || {}
      )
      if (this.renderer.area[1]) {
        this.mergedConfig.waveHeight = this.renderer.area[1] * 0.1
      }
    },
    disposeDom () {

    },
    loadChart (dataParam) {
      this.dataParam = dataParam
      this.calcData()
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
.danshuiweitu-chart {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 1;
  .chart{
    width: 100%;
    height: 100%;
    position: relative;
  }

  svg {
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0px;
    left: 0px;
  }

  text {
    text-anchor: middle;
    dominant-baseline: middle;
  }

  ellipse, rect {
    fill: none;
    stroke-width: 3;
  }

  canvas {
    margin: 8px;
    width: calc(100% - 16px);
    height: calc(100% - 16px);
    box-sizing: border-box;
  }
}
</style>
