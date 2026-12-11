<template>
  <div class="freeChart"
       :style="freemapStyle"
       :ref="ref">
    <svg :width="width"
         :height="height"
         ref="svg" v-if="showData">
      <defs>
        <radialGradient :id="flylineGradientId"
                        cx="50%"
                        cy="50%"
                        r="50%">
          <stop offset="0%"
                stop-color="#fff"
                stop-opacity="1" />
          <stop offset="100%"
                stop-color="#fff"
                stop-opacity="0" />
        </radialGradient>

        <radialGradient :id="haloGradientId"
                        cx="50%"
                        cy="50%"
                        r="50%">
          <stop offset="0%"
                stop-color="#fff"
                stop-opacity="0" />
          <stop offset="100%"
                stop-color="#fff"
                stop-opacity="1" />
        </radialGradient>
      </defs>

      <!-- points -->
      <g v-for="(point,index) in flylinePoints"
         :key="point.key + Math.random()">
        <defs>
          <circle v-if="showData&&point.halo&&point.halo.show"
                  :id="`halo${unique}${point.key}`"
                  :cx="point.coordinate[0]"
                  :cy="point.coordinate[1]">
            <animate attributeName="r"
                     :values="`1;${point.halo.radius}`"
                     :dur="`${point.halo.time}s`"
                     repeatCount="indefinite" />
            <animate attributeName="opacity"
                     values="1;0"
                     :dur="`${point.halo.time}s`"
                     repeatCount="indefinite" />
          </circle>
        </defs>

        <!-- halo gradient mask -->
        <mask :id="`mask${unique}${point.key}`">
          <use v-if="showData&&point.halo&&point.halo.show"
               :xlink:href="`#halo${unique}${point.key}`"
               :fill="`url(#${haloGradientId})`" />
        </mask>

        <!-- point halo -->
        <use v-if="showData&&point.halo&&point.halo.show"
             :xlink:href="`#halo${unique}${point.key}`"
             :fill="point.halo.color"
             :mask="`url(#mask${unique}${point.key})`" />

        <!-- point icon -->
        <image v-if="showData&&point.icon&&point.icon.show"
               :xlink:href="formatbgImage(point.icon.src)"
               :width="point.icon.width"
               :height="point.icon.height"
               :x="point.icon.x"
               :y="point.icon.y" />

        <!-- point text -->
        <text v-if="showData&&point.text&&point.text.show"
              :style="`fontSize:${point.text.fontSize}px;`"
              :fill="textColor(point)"
              :x="point.text.x"
              :y="point.text.y"
              :index="index"
              :class="textCss(point)"
              @click="interaction(point,index,$event)"
              @mousemove="mousemove($event,point)"
              @mouseout="mouseout($event,point)">
          {{ point.name }}
        </text>

        <!-- point bar -->
        <g v-if="showData&&point.bar&&point.bar.show" :transform="transformG(point)" transform-origin="left top" >

          <path

                :stroke="strokePath(point)"
                :fill="fillPath(point)"
                stroke-width="1"
                shape-rendering="crispedges"
                @click="interaction(point,index,$event)"
                @mousemove="mousemove($event,point)"
                @mouseout="mouseout($event,point)"
                >
                 <animate attributeName="d"
                     :from="d0Path(point,true)"
                     :to="d0Path(point)"
                     dur="1s"
                     :begin="`${2+index}s`"
                    :repeatCount="1"
                     fill="freeze"
                     />

          </path>
          <path

                :stroke="strokePath(point)"
                :fill="fillPath(point)"
                stroke-width="1"
                shape-rendering="crispedges"
                 @click="interaction(point,index,$event)"
                 @mousemove="mousemove($event,point)"
                 @mouseout="mouseout($event,point)"
                >
                <animate attributeName="d"
                     :from="d1Path(point,true)"
                     :to="d1Path(point)"
                     dur="1s"
                     :begin="`${2+index}s`"
                     :repeatCount="1"
                     fill="freeze"
                     />
          </path>

        </g>
      </g>

      <!-- flylines -->
      <g v-for="(line, i) in flylines"
         :key="line.key + Math.random()">
        <defs>
          <path :id="line.key"
                :ref="line.key"
                :d="line.d"
                fill="transparent" />
        </defs>

        <!-- orbit line -->
        <use :xlink:href="`#${line.key}`"
             :stroke-width="line.width"
             :stroke="line.orbitColor" />

        <!-- fly line gradient mask -->
        <mask :id="`mask${unique}${line.key}`">
          <circle cx="0"
                  cy="0"
                  :r="line.radius"
                  :fill="`url(#${flylineGradientId})`">
            <animateMotion :dur="line.time"
                           :path="line.d"
                           rotate="auto"
                           repeatCount="indefinite" />
          </circle>
        </mask>

        <!-- fly line -->
        <use v-if="showData&&flylineLengths[i]"
             :xlink:href="`#${line.key}`"
             :stroke-width="line.width"
             :stroke="line.color"
             :mask="`url(#mask${unique}${line.key})`">
          <animate attributeName="stroke-dasharray"
                   :from="`0, ${flylineLengths[i]}`"
                   :to="`${flylineLengths[i]}, 0`"
                   :dur="line.time"
                   repeatCount="indefinite" />
        </use>
      </g>
    </svg>
    <div class='tooltip'
         ref="tooltip"
         :style="tooltipStyle"></div>
  </div>
</template>

<script>
import autoResize from '@/mixin/autoResize'
import * as d3 from 'd3'
import { formatMap } from '@/utils/index'
export default {
  name: 'freemapChart',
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
    const id = new Date().getTime()
    return {
      activeIndex: -1,
      $timer: null,
      ref: 'freeChart',
      unique: Math.random(),
      flylineGradientId: `flyline-gradient-id-${id}`,
      haloGradientId: `halo-gradient-id-${id}`,
      mergedConfig: {},
      dataParam: {},
      flylines: [],
      flylinePoints: [],
      showData: false
    }
  },
  computed: {
    textColor () {
      return function (point) {
        let c = ''
        if (point.text && point.text.color) {
          c = point.text.color
        }
        if (!c && this.mergedConfig) {
          c = this.mergedConfig.labelColor
        }
        return c
      }
    },
    transformG: function () {
      return function (point) {
        let barConfig = {}
        if (this.mergedConfig && this.mergedConfig.option &&
        this.mergedConfig.option.bar) {
          barConfig = this.mergedConfig.option.bar
        }
        let xshift = barConfig.xshift || 5 // x偏移
        let yshift = barConfig.yshift || 5 // y偏移

        // let range = barConfig.range || [0, 100]
        // let domain = barConfig.domain || [0, 1000]
        // let linear = d3
        //   .scaleLinear()
        //   .domain(domain)
        //   .range(range)

        let x = point.text.x
        let y = point.text.y
        // let height = linear(point.value || 0)
        let width = barConfig.width || 15

        let x0 = -xshift + x - 50 - width
        let y0 = -yshift + y - 50 - 30

        let value = 'translate(' + x0 + ',' + y0 + ')'
        return value
      }
    },
    strokePath: function () {
      return function (point) {
        let barConfig = {}
        if (this.mergedConfig && this.mergedConfig.option &&
        this.mergedConfig.option.bar) {
          barConfig = this.mergedConfig.option.bar
        }
        let value = point.bar.stroke || barConfig.stroke
        return value
      }
    },
    fillPath: function () {
      return function (point) {
        let barConfig = {}
        if (this.mergedConfig && this.mergedConfig.option &&
        this.mergedConfig.option.bar) {
          barConfig = this.mergedConfig.option.bar
        }
        let value = point.bar.fill || barConfig.fill
        return value
      }
    },
    d0Path: function () {
      return function (point, flag) {
        let barConfig = {}
        if (this.mergedConfig && this.mergedConfig.option &&
        this.mergedConfig.option.bar) {
          barConfig = this.mergedConfig.option.bar
        }
        let range = barConfig.range || [0, 40]
        let domain = barConfig.domain || [0, 100]
        let linear = d3
          .scaleLinear()
          .domain(domain)
          .range(range)
        let height = linear(point.value || 0)
        if (flag) {
          height = 0
        }
        let width = barConfig.width || 15
        let value = `m80 ${80 - height} l${width} ${-width} l ${-width} ${-width} l ${-width} ${width} z`
        return value
      }
    },
    d1Path: function () {
      return function (point, flag) {
        let barConfig = {}
        if (this.mergedConfig && this.mergedConfig.option &&
        this.mergedConfig.option.bar) {
          barConfig = this.mergedConfig.option.bar
        }
        let range = barConfig.range || [0, 50]
        let domain = barConfig.domain || [0, 100]
        let linear = d3
          .scaleLinear()
          .domain(domain)
          .range(range)
        let height = linear(point.value || 0)
        if (flag) {
          height = 0
        }
        let width = barConfig.width || 15
        let value = `m80 80 l 0 ${-height} l ${width} ${-width} l 0 ${height} l ${-width} ${width} l ${-width} ${-width} l 0 ${-height} l ${width} ${width} z`
        return value
      }
    },
    tooltipStyle: function () {
      let style = {}
      if (
        this.mergedConfig &&
        this.mergedConfig.option &&
        this.mergedConfig.option.tooltip
      ) {
        let tstyle = this.mergedConfig.option.tooltip.style || {}
        for (let i in tstyle) {
          style[i] = tstyle[i]
        }
      }
      return style
    },
    freemapStyle: function () {
      let style = {}

      let bgScale = 1
      if (this.mergedConfig.option && this.mergedConfig.option.bgScale) {
        bgScale = this.mergedConfig.option.bgScale
      }
      let scale = 100 * bgScale

      let bg = formatMap(
        this.mergedConfig.option ? this.mergedConfig.option.bg || '' : ''
      )
      if (this.mode === 'preview') {
        if (bgScale === 1) {
          style['background-size'] = 'contain'
        } else {
          style['background-size'] = scale + '% auto'
        }
      } else {
        style['background-size'] = 'contain'
      }
      style['background-image'] = `url(${bg})`
      style['background-position'] = 'center'
      style['background-repeat'] = 'no-repeat'
      return style
    },
    textCss () {
      return function (point) {
        if (point.item) {
          return 'text'
        } else {
          return ''
        }
      }
    }
  },
  watch: {},
  mounted () {},
  methods: {
    interaction (point, index, event) {
      this.mousemove(event, point)
      if (!point.item) {
        // 没有数据直接忽略
        return
      }
      this.activeIndex = index
      let label = this.mergedConfig.dimField
      let value = point.name
      let pos = { x: 0, y: 0 }
      if (event) {
        let rec = { left: 0, top: 0 }
        if (
          this.$refs[this.ref] &&
          this.$refs[this.ref].getBoundingClientRect()
        ) {
          rec = this.$refs[this.ref].getBoundingClientRect()
        }
        pos = { x: event.clientX - rec.left + 10, y: event.clientY - rec.top }
      }
      this.rightMenu(label, value, pos, point.item)
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    formatbgImage (src) {
      return formatMap(src)
    },
    updateStyle (themeId) {
      this.dataParam['themeId'] = themeId
      this.loadChart(this.dataParam)
    },
    resizeWin () {
      this.initWH(true)
    },
    getPointDistance (pointOne, pointTwo) {
      const minusX = Math.abs(pointOne[0] - pointTwo[0])

      const minusY = Math.abs(pointOne[1] - pointTwo[1])

      return Math.sqrt(minusX * minusX + minusY * minusY)
    },
    randomExtend (minNum, maxNum) {
      if (arguments.length === 1) {
        return parseInt(Math.random() * minNum + 1, 10)
      } else {
        return parseInt(Math.random() * (maxNum - minNum + 1) + minNum, 10)
      }
    },
    onResize () {
      const { calcData } = this
      calcData()
    },
    initAuto () {
      const self = this
      setTimeout(() => {
        if (self.$timer) {
          clearInterval(self.$timer)
          self.$timer = null
        }
        self.showData = true
        if (
          self.mergedConfig &&
          self.mergedConfig.autoClickEnable &&
          self.flylinePoints &&
          self.flylinePoints.length > 0
        ) {
          const doms = self.$refs['svg'].querySelectorAll('text.text')
          if (doms && doms.length > 0) {
            let point = self.flylinePoints[doms[0].getAttribute('index') || 0]
            let event = {
              offsetX: doms[0].getAttribute('x'),
              layerX: doms[0].getAttribute('x'),
              offsetY: doms[0].getAttribute('y'),
              layerY: doms[0].getAttribute('y')
            }
            self.interaction(point, 0, event)
            if (self.mergedConfig.autoLoop || !self.mergedConfig.firstok) {
              self.$timer = setInterval(() => {
                let nowindex = self.activeIndex + 1
                if (nowindex >= doms.length) {
                  nowindex = 0
                  if (!self.mergedConfig.autoLoop) {
                    clearInterval(self.$timer)
                    self.$timer = null
                  }
                }

                let point =
                  self.flylinePoints[doms[nowindex].getAttribute('index') || 0]
                let event = {
                  offsetX: doms[nowindex].getAttribute('x'),
                  layerX: doms[nowindex].getAttribute('x'),
                  offsetY: doms[nowindex].getAttribute('y'),
                  layerY: doms[nowindex].getAttribute('y')
                }
                // this.mouseout(point, event)
                self.interaction(point, nowindex, event)
              }, self.mergedConfig.autointerval * 1000)
            }
          }
        }
      }, 2100)
    },
    async calcData () {
      let self = this
      self.mergedConfig = JSON.parse(
        JSON.stringify(this.dataParam.config || {})
      )
      const {
        calcflylinePoints,
        calcLinePaths,
        calcLineLengths,
        initAuto
      } = self
      calcflylinePoints()
      calcLinePaths()
      await calcLineLengths()
      initAuto()
    },
    loadChart (dataParam) {
      this.activeIndex = -1
      this.dataParam = dataParam
      this.showData = false
      this.calcData()
    },
    calcflylinePoints () {
      const { mergedConfig, width, height } = this
      const { points = [] } = mergedConfig.option || {}
      this.flylinePoints = points.map((item, i) => {
        let {
          coordinate: [x, y]
        } = item

        item.coordinate = [x * width, y * height]
        if (!item.icon) {
          item.icon = {}
        }
        if (!item.halo) {
          item.halo = {}
        }
        if (!item.tooltip) {
          item.tooltip = { show: false }
        }
        if (!item.text) {
          item.text = { show: true }
        }
        if (!item.halo.time) {
          item.halo.time = 1.69
        }
        if (!item.halo.radius) {
          item.halo.radius = 50
        }
        const { width: iw, height: ih } = item.icon
        item.icon.x = item.coordinate[0] - iw / 2
        item.icon.y = item.coordinate[1] - ih / 2
        if (isNaN(item.icon.x)) {
          item.icon.x = 0
        }
        if (isNaN(item.icon.y)) {
          item.icon.y = 0
        }
        const [ox, oy] = item.text.offset || [0, 0]
        item.text.x = item.coordinate[0] + ox
        item.text.y = item.coordinate[1] + oy
        item.key = `${item.coordinate.toString()}${i}`
        return item
      })
    },
    calcLinePaths () {
      const { getPath, mergedConfig } = this
      const { points = [], lines = [] } = mergedConfig.option || {}
      this.flylines = lines.map(item => {
        const { source, target, duration } = item
        const sourcePoint = points.find(({ name }) => name === source)
          .coordinate
        const targetPoint = points.find(({ name }) => name === target)
          .coordinate
        const path = getPath(sourcePoint, targetPoint).map(item =>
          item.map(v => parseFloat(v.toFixed(10)))
        )
        const d = `M${path[0].toString()} Q${path[1].toString()} ${path[2].toString()}`
        const key = `path${path.toString()}`
        const time = this.randomExtend(...duration) / 10
        return { ...item, path, key, d, time }
      })
    },
    getPath (start, end) {
      const { getControlPoint } = this
      const controlPoint = getControlPoint(start, end)
      return [start, controlPoint, end]
    },
    getControlPoint ([sx, sy], [ex, ey]) {
      const { getKLinePointByx, mergedConfig } = this
      const { curvature, k } = mergedConfig.option || {}
      const [mx, my] = [(sx + ex) / 2, (sy + ey) / 2]
      const distance = this.getPointDistance([sx, sy], [ex, ey])
      const targetLength = distance / curvature
      const disDived = targetLength / 2
      let [dx, dy] = [mx, my]
      do {
        dx += disDived
        dy = getKLinePointByx(k, [mx, my], dx)[1]
      } while (this.getPointDistance([mx, my], [dx, dy]) < targetLength)
      return [dx, dy]
    },
    getKLinePointByx (k, [lx, ly], x) {
      const y = ly - k * lx + k * x
      return [x, y]
    },
    async calcLineLengths () {
      const { $nextTick, flylines = [], $refs } = this
      await $nextTick()
      this.flylineLengths = flylines.map(({ key }) =>
        $refs[key][0].getTotalLength()
      )
    },
    mousemove (event, point) {
      if (!event || !point.item) {
        // 没有数据 直接返回
        return
      }
      let tooltip = d3.select(this.$refs.tooltip)
      let left = Math.abs(event.offsetX)
      let top = Math.abs(event.offsetY)
      if (this.mode !== 'preview') {
        left = Math.abs(event.layerX)
        top = Math.abs(event.layerY)
        if (tooltip.node() && tooltip.node().getBoundingClientRect()) {
          left = left + tooltip.node().getBoundingClientRect().width * 1.5 + 230
          top = top + tooltip.node().getBoundingClientRect().height / 2
        }
      }
      let html = ''
      if (
        this.mergedConfig.option &&
        this.mergedConfig.option.tooltip &&
        this.mergedConfig.option.tooltip.formatter
      ) {
        try {
          // eslint-disable-next-line no-new-func
          let funcObj = new Function(
            'point',
            'dataParam',
            'windowg',
            this.mergedConfig.option.tooltip.formatter
          )
          html = funcObj(point, this.dataParam, window.g)
        } catch (e) {
          // console.log(e)
        }
      }

      tooltip
        .html(html)
        .style('left', left + 30 + 'px')
        .style('top', top + 40 + 'px')
        .style('opacity', 1)
    },
    mouseout (event, point) {
      let tooltip = d3.select(this.$refs.tooltip)
      tooltip.style('opacity', 0)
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
  }
}
</script>

<style scoped>
.freeChart {
  display: flex;
  flex-direction: column;
  transition: 1s;
  position: relative;
  z-index: 1;
}
.freeChart text {
  text-anchor: middle;
  dominant-baseline: middle;
}
.tooltip {
  width: '200px';
  min-height: '90px';
  opacity: 0;
  font-size: 12;
  position: fixed;
  transition: 0.5s;
}
</style>
