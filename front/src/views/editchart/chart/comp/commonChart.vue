<template>

  <div class="common-chart"
       ref="commonElement">

  </div>

</template>

<script>
import autoResize from '@/mixin/autoResize'
import { formatBg } from '@/utils/index'
export default {
  name: 'commonChart',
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
      goone: 0,
      dataParam: {},
      $timer: null
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.commonElement) {
      this.$refs.commonElement.innerHTML = ''
    }
    if (this.$timer) {
      clearInterval(this.$timer)
      this.$timer = null
    }
  },
  watch: {},
  components: {},
  created () { },
  mounted () { },
  methods: {
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    formatBg (val) {
      return formatBg(val)
    },
    beforerightMenu (item) {
      if (this.dataParam) {
        if (this.dataParam.beforerightMenu) {
          this.dataParam.beforerightMenu(this.$refs.commonElement, item)
        }
      }
    },
    updateTitle (dataJson) {
      if (dataJson && (dataJson.type === 'weather' || dataJson.type === 'ajax' || dataJson.type === 'iframe')) {
        return
      }
      this.disposeDom()
      setTimeout(() => {
        this.loadChart(this.dataParam)
      }, 100)
    },
    disposeDom () {
      if (this.dataParam && this.dataParam.disposeDom) {
        this.dataParam.disposeDom(this.$refs.commonElement)
      }
    },
    onResize () {
      this.loadChart(this.dataParam)
    },
    loadChart (dataParam) {
      this.$nextTick(() => {
        if (this.$refs.commonElement) {
          this.$refs.commonElement.removeAttribute('datajson')
          // this.$refs.commonElement.removeAttribute('style')

          this.dataParam = dataParam
          if (!this.dataParam.obj || !this.dataParam.obj.refreshData) {
            this.$refs.commonElement.innerHTML = ''
          }

          if (this.dataParam && this.dataParam.init) {
            this.dataParam.init(
              this.$refs.commonElement,
              this.mode,
              dataParam.themeId,
              this
            )

            this.goone++
            if (this.goone > 1000) {
              this.goone = 1
            }
          }
        }
      })
    },
    updateStyle (themeId) {
      this.dataParam['themeId'] = themeId
      this.disposeDom()
      this.loadChart(this.dataParam)
    },
    resizeWin () {
      this.loadChart(this.dataParam)
    }
  }
}
</script>

<style lang="scss" scoped>
.common-chart {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  z-index: 1;
}

.style-radial-barchart path {
  fill: none;
}

/* Outer circle, tick-circles and spokes */
.style-radial-barchart circle.outer {
  stroke: #6bf6ff;
  stroke-width: 4;
  /* stroke-dasharray: 4, 4;   */
}
.style-radial-barchart .veryout {
  stroke: #6bf6ff;
  stroke-width: 1.5;
}
.style-radial-barchart circle.outerdash {
  stroke: #6bf6ff;
  stroke-width: 2;
  stroke-dasharray: 2, 2;
}

.style-radial-barchart .tick-circles circle {
  stroke: #ddd;
  stroke-dasharray: 2, 2;
}
.style-radial-barchart .spokes line {
  stroke: #6bf6ff;
  stroke-width: 1;
}

/* Axis */
.style-radial-barchart .axis text {
  font-size: 11px;
}
.style-radial-barchart .axis path {
  stroke: #fff;
  shape-rendering: crispEdges;
}
.style-radial-barchart .axis line {
  stroke: #fff;
  shape-rendering: crispEdges;
}

/* Labels */
.style-radial-barchart .labels text {
  fill: #fff;
  font-size: 10px;
  font-weight: 500;
}
</style>
