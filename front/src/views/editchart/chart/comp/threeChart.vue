<template>
  <div class="three-chart"
       :ref="ref">
    <canvas v-if="destroy" style="width: 100%;height: 100%;"></canvas>
    <div class='tooltip'
         ref="tooltip"
         :style="tooltipStyle"></div>
  </div>
</template>

<script>
import autoResize from '@/mixin/autoResize'
import * as d3 from 'd3'
/* eslint-disable */
export default { 
  name: 'threeChart',
  mixins: [autoResize],
  props: {
    mode: {
      type: String,
      default: function() {
        return 'preview'
      }
    }
  },
  data() {
    return {
      ref: 'threeElement',
      destroy: false,
      dataParam: {},
      $timer: null,
      activeIndex: 0
    }
  },
  beforeDestroy() {
    this.destroy = false
    this.dataParam = {}
    if (this.$refs[this.ref]) {
    }
  },
  watch: {},
  components: {},
  created() {},
  computed: {
    tooltipStyle: function() {
      let style = {}
      let tp = null
      if (
        this.dataParam &&
        this.dataParam.config &&
        this.dataParam.config.tooltip
      ) {
        if (typeof this.dataParam.config.tooltip === 'string') {
          tp = this.dataParam.config.tooltip
          // eslint-disable-next-line
          tp = eval('(' + tp + ')')
        } else {
          tp = this.dataParam.config.tooltip
        }
      }
      if (tp && tp.formatter) {
        try {
          let tstyle =  tp.style 
          if (typeof sstyle === 'string') {
            tstyle = eval('(' + tstyle + ')')
          }
          if(tstyle){
            for (let i in tstyle) {
              style[i] = tstyle[i]
            }
          }
        } catch (e) {
          // console.log(e)
        }
      }
     
      return style
    }
  },
  mounted() {},
  methods: {
    mousemove(event, data) { 
      if (!event || !event.data || !event.data.originalEvent) {
        // 没有数据 直接返回
        return
      }
      let tooltip = d3.select(this.$refs.tooltip)
      let left = Math.abs(event.data.originalEvent.offsetX)
      let top = Math.abs(event.data.originalEvent.offsetY)

      if (this.mode !== 'preview') {
        left = Math.abs(event.data.originalEvent.layerX)
        top = Math.abs(event.data.originalEvent.layerY)
        if (tooltip.node() && tooltip.node().getBoundingClientRect()) {
          left = left + tooltip.node().getBoundingClientRect().width * 1.5 + 230
          top = top + tooltip.node().getBoundingClientRect().height / 2
        }
      }

      let html = ''
      let tp = null
      if (
        this.dataParam &&
        this.dataParam.config &&
        this.dataParam.config.tooltip
      ) {
        if (typeof this.dataParam.config.tooltip === 'string') { 
          tp = this.dataParam.config.tooltip
          // eslint-disable-next-line
          tp = eval('(' + tp + ')')
        } else {
          tp = this.dataParam.config.tooltip
        }
      }
      if (tp && tp.formatter) {
        try {
          let formatter =  tp.formatter
          if (typeof formatter === 'string') {
            formatter = eval('(' + formatter + ')')
          }
          html = formatter(data, this.dataParam, window.g)
        } catch (e) {
          // console.log(e)
        }
      }

      tooltip
        .html(html)
        .style('left', left + 30 + 'px')
        .style('top', top + 40 + 'px')
        .style('pointer-events', 'none')
        .style('opacity', 1)
    },
    mouseout(event, data) {
      let tooltip = d3.select(this.$refs.tooltip)
      tooltip.style('opacity', 0)
    },
    resizeWin() {
      this.initWH(true)
    },
    beforerightMenu(item) {
      if (this.dataParam) {
        if (this.dataParam.beforerightMenu) {
          this.dataParam.beforerightMenu(this.$refs[this.ref], item)
        }
      }
    },
    interaction(item, index, event) {
      this.mousemove(event, item)
      this.activeIndex = index
      let label = item.dimField
      let value = item.item.name
      let pos = { x: 0, y: 0 }
      if (event) {
        pos = {
          x: event.data.originalEvent.offsetX + 10,
          y: event.data.originalEvent.offsetY + 10
        }
      }
      this.rightMenu(label, value, pos, item)
    },
    rightMenu(label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    updateTitle() {
      this.disposeDom()
      setTimeout(() => {
        this.loadChart(this.dataParam)
      }, 100)
    },
    disposeDom() {
      if (this.dataParam && this.dataParam.disposeDom) {
        this.dataParam.disposeDom(this.$refs[this.ref])
      }
    },
    onResize() {
      const { calcData } = this
      calcData()
    },
    loadChart(dataParam) {
      this.destroy = false
      this.activeIndex = -1
      this.dataParam = dataParam
      setTimeout(() => {
        this.calcData()
      }, 200);
      
    },
    updateStyle(themeId) {
      this.dataParam['themeId'] = themeId
      this.disposeDom()
      this.loadChart(this.dataParam)
    },
    calcData() {      
      this.destroy = true
      this.$nextTick(() => {
        let el = this.$refs[this.ref]
        if (el) {
          if (this.dataParam) {
            if (this.dataParam.init) {
              this.dataParam.init(el, this.mode, this.dataParam.themeId, this)
            }
          }
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.three-chart {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  z-index: 1;
}
.tooltip {
  width: '200px';
  height: '200px';
  opacity: 0; 
  font-size: 12;
  position: fixed;
  transition: 0.5s;
}
</style>
