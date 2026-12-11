<template>
   <div class="liushuistate-chart"
    :ref="ref"
 @mousemove="uimouseenter($event)">

              <div v-for="(item, dex) in datas" :key="dex + new Date().getTime()" class="row" @mouseleave='mouseleave()' @mousemove='mousemove(item,dex,$event)'  :style="rowStyle(dex)" >
                <div class="nodegroup" v-if="hasLine(dex)">
                  <div class="icon line" :style="linestyle(item)" aria-hidden="true" ></div>
                </div>
                  <div class="nodegroup" :style="nametyle">
                      <div class="icon node"
             :style="nodestyle(item,dex)" aria-hidden="true" @click="interaction(item,dex,$event)"></div>
                      <span class="name"
             :style="nametyle" onmouse>{{item.name}}</span>
                  </div>
              </div>

         <div class="tooltip"
         ref="tooltip"
         :style="tooltipstyle"></div>
   </div>
</template>

<script>
import * as d3 from 'd3'
import liushuistate0 from '@/assets/images/liushuistate0.png'
import liushuistate1 from '@/assets/images/liushuistate1.png'
import line from '@/assets/images/right-line-2.svg'

import tooltipBg from '@/assets/images/tooltip_bg.png'
import themeFacade from '@/utils/themeFacade'
import { isMob, formatBg, urlImageToBase64 } from '@/utils/index.js'
import autoResize from '@/mixin/autoResize'

export default {
  name: 'liushuistateChart',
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
      ref: 'liushuistateChart',
      dataParam: {},
      datas: [],
      config: {},
      tooltip: null,
      x: 0,
      y: 0
    }
  },
  computed: {
    tooltipstyle () {
      let style = { opacity: 0 }
      style['border-image'] = 'url(' + tooltipBg + ') 1 fill'
      style['background-size'] = '100% 100%'
      if (this.dataParam && this.dataParam.themeId) {
        style['background-color'] = themeFacade[this.dataParam.themeId].dashboardbg
      }
      style['color'] = this.config['messagecolor']
      return style
    },
    rowStyle () {
      return function (dex) {
        let s = 0
        s = s + dex * 3
        let style = {}
        style['animation-delay'] = s + 's'
        style['animation-name'] = 'showop'
        style['animation-duration'] = '1s'
        style['animation-iteration-count'] = 1
        style['animation-fill-mode'] = 'forwards'

        return style
      }
    },
    linestyle () {
      return function (item) {
        let style = { width: '100px', height: '100px' }
        if (this.dataParam && this.dataParam.config) {
          style['width'] = this.dataParam.config['linewidth'] + 'px'
          style['height'] = this.dataParam.config['nodewidth'] + 'px'
        }
        if (isMob()) {
          style['width'] = '100%'
        }

        let img = line
        if (this.dataParam && this.dataParam.config && this.dataParam.config.lineicon) {
          img = formatBg(this.dataParam.config.lineicon)
          if (img.indexOf('http:') === 0) {
            img = urlImageToBase64(img)
          }
        }
        style['background-image'] = 'url(' + img + ')'
        style['background-size'] = '100% 100%'
        return style
      }
    },
    nodestyle () {
      return function (item, dex) {
        let style = { width: '100px', height: '100px' }
        let alarmvalue = ''
        if (this.dataParam && this.dataParam.config) {
          style['width'] = this.dataParam.config['nodewidth'] + 'px'
          style['height'] = this.dataParam.config['nodewidth'] + 'px'
          alarmvalue = this.dataParam.config.alarmvalue
        }
        if (isMob()) {
          style['width'] = '100%'
        }
        let img = liushuistate0

        if (this.dataParam && this.dataParam.config && this.dataParam.config.icon0) {
          img = formatBg(this.dataParam.config.icon0)
          if (img.indexOf('http:') === 0) {
            img = urlImageToBase64(img)
          }
        }

        if (alarmvalue === item.value || parseInt(alarmvalue) === item.value) {
          style['animation'] = 'opacityShine 2s'
          style['animation-iteration-count'] = 'infinite'
          img = liushuistate1
          if (this.dataParam && this.dataParam.config && this.dataParam.config.icon1) {
            img = formatBg(this.dataParam.config.icon1)
            if (img.indexOf('http:') === 0) {
              img = urlImageToBase64(img)
            }
          }
        }
        style['background-image'] = 'url(' + img + ')'
        style['background-size'] = '100% 100%'
        return style
      }
    },
    nametyle () {
      let style = { }
      if (this.dataParam && this.dataParam.config) {
        style['font-size'] = this.dataParam.config['namesize'] + 'px'
        style['color'] = this.dataParam.config['namecolor']
        style['width'] = this.dataParam.config.rowwidth + 'px'
      }
      return style
    }

  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.kpiElement) {
      this.$refs.kpiElement.innerHTML = ''
    }
    window.removeEventListener('resize', this.resizeWin, false)
  },
  watch: {},
  components: {
  },
  created () {
    window.addEventListener('resize', this.resizeWin, false)
  },
  mounted () {
    this.tooltip = d3.select(this.$refs.tooltip)
  },
  methods: {
    hasLine (dex) {
      if (dex === 0) {
        return false
      }
      return true
    },
    interaction (item, dex, $event) {
      let label = this.config.dimField
      let value = item.name
      let pos = { x: 0, y: 0 }
      if (event) {
        pos = { x: event.clientX - this.$refs[this.ref].getBoundingClientRect().left + 10, y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top }
      }
      this.rightMenu(label, value, pos, item)
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    updateStyle (themeId) {
      this.dataParam['themeId'] = themeId
      this.loadChart(this.dataParam)
    },
    uimouseenter (e) {
      this.x = e.currentTarget.getBoundingClientRect().left
      this.y = e.currentTarget.getBoundingClientRect().top
    },
    disposeDom () {
      if (this.dataParam && this.dataParam.disposeDom) {
        this.dataParam.disposeDom()
      }
    },
    resizeWin () {
      if (this.dataParam && this.dataParam.init) {
        this.dataParam.init()
      }
    },
    loadChart (dataParam) {
      this.dataParam = dataParam
      if (this.dataParam) {
        this.config = this.dataParam.config || {}
        this.datas = this.config.datas || []
      }
    },
    mousemove (item, dex, e) {
      if (e.target.className === 'row' && getComputedStyle(e.target).getPropertyValue('opacity') === '1') {
        var x = e.currentTarget.getBoundingClientRect().left - this.x + e.offsetX
        var y = e.currentTarget.getBoundingClientRect().top - this.y + e.offsetY

        let html = ''
        let dimField = this.config.dimField || ''
        let scaleField = this.config.scaleField || ''

        html += '<p style=\'width: 100%;text-align: center;\'>'
        html += '<span>' + dimField + ':</span>'
        html += '&nbsp;&nbsp;<span>' + item.name + '</span><br>'
        html += '<span>' + scaleField + ':</span>'
        html += '&nbsp;&nbsp;<span>' + item.value + '</span><br>'
        html += '</p>'

        this.tooltip.html(html)
        var tooltipWidth = this.tooltip._groups[0][0].offsetWidth
        var currentX = 0
        var tooltipHeight = this.tooltip._groups[0][0].offsetHeight
        var currentY = 0
        if (this.mode === 'preview') {
          currentX = x
          currentY = y
          if (x + tooltipWidth > document.body.clientWidth) {
            currentX = x - tooltipWidth
          }
          if (y + tooltipHeight > document.body.clientHeight) {
            currentY = y - tooltipHeight - 30
          }
          this.tooltip
            .style('left', currentX + 10 + 'px')
            .style('top', currentY + 35 + 'px')
            .style('opacity', 1)
        } else {
          currentX = e.pageX
          if (e.pageX + tooltipWidth > document.body.clientWidth) {
            currentX = e.pageX - tooltipWidth
          }
          currentY = e.pageY
          if (e.pageY + tooltipHeight > document.body.clientHeight) {
            currentY = e.pageY - tooltipHeight - 30
          }

          this.tooltip
            .style('left', currentX + 10 + 'px')
            .style('top', currentY + 10 + 'px')
            .style('opacity', 1)
        }
      }
    },
    mouseleave () {
      this.tooltip.style('opacity', 0)
    }
  }
}
</script>

<style lang="scss" scoped>
*::-webkit-scrollbar {
  display: none;
}
.liushuistate-chart {
  width: 100%;
  height: 100%;
  display: flex;
  position: relative;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  overflow:auto;
  z-index: 1;
    .row {
      display: inline-flex;
      flex-direction: row;
      justify-content: top;
      align-items: flex-start;
      flex-wrap: nowrap;
      opacity: 0;
      svg {
        flex-grow: 1;
      }
      .nodegroup {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        pointer-events: none;
        .name{
          height: 35px;
          line-height: 35px;
          text-align: center;
          overflow: hidden;
          text-overflow: ellipsis;
        }
      }
    }

}

.tooltip {
  height: auto;
  width: auto;
  font-size: 12px;
  line-height: 25px;
  position: fixed;
  text-align: left;
  border-radius: 5px;
  padding: 20px 20px;
transition: 0.5s;
  pointer-events: none;
}
</style>
