<template>
  <div class="textcloudstate-chart" :ref="ref" :style="rootStyle" @mousemove="uimouseenter($event)">
    <div ref="content" class="content">
      <div
        class="item"
        v-for="(item, index) in datas"
        :key="index"
        :style="style(item, index)"
        @click="interaction(item, index, $event)"
        @mousemove="mousemove(item, $event)"
        @mouseout="mouseleave(item, $event)"
      >
        {{ showName(item) }}
      </div>
    </div>
    <div class="tooltip" ref="tooltip" style="opacity: 0;"></div>
  </div>
</template>

<script>
import { deepMerge, deepClone, numberGolbalFormat } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import { Base64 } from 'js-base64'
import * as d3 from 'd3'

export default {
  name: 'textcloudstateChart',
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
      w: 0,
      h: 0,
      x: 0,
      y: 0,
      ref: 'textcloudstateChart',
      dataParam: {},
      defaultConfig: {
        datas: []
      },
      mergedConfig: null,
      datas: [],
      activeIndex: -1,
      $timer: null,
      posArr: []
    }
  },
  computed: {
    rootStyle () {
      let style = {}
      const { mergedConfig } = this
      if (!mergedConfig) {
        return style
      }

      if (mergedConfig.showBg) {
        let treestate = window.g.vue_app_media_api + '/global/img/tree.png'
        style['background-image'] = 'url(' + treestate + ')'
      }
      return style
    },
    style () {
      return function (item, index) {
        let style = {}
        const { mergedConfig } = this
        if (!mergedConfig) {
          return style
        }
        let r = mergedConfig.rowheight
        let fontSize = mergedConfig.fontSize
        let color = mergedConfig.labelColor
        let itemWidth = mergedConfig.itemWidth
        let bgcolor = item._color || '#4B6EEF'
        let shineAble = item._shineAble

        style['left'] = this.posArr[index].x + 'px'
        style['top'] = this.posArr[index].y + 'px'
        style['width'] = itemWidth + 'px'
        style['height'] = r + 'px'
        style['line-height'] = r + 'px'
        style['font-size'] = fontSize + 'px'
        style['color'] = color
        if (shineAble) {
          style['animation'] = 'opacityShine 2s'
          style['animation-iteration-count'] = 'infinite'
        }

        let v = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 188.08 54.42" ><defs><style>.cls-1,.cls-13,.cls-2,.cls-4,.cls-5,.cls-6{fill:none;}.cls-13,.cls-2,.cls-4,.cls-5,.cls-6{stroke-miterlimit:10;}.cls-2{stroke:url(#未命名的渐变_7);}.cls-3{fill:${bgcolor};}.cls-4{stroke:${bgcolor};}.cls-5{stroke:url(#未命名的渐变_7-2);}.cls-6{stroke:url(#未命名的渐变_7-3);}.cls-7{opacity:0.7;}.cls-8{clip-path:url(#clip-path);}.cls-9{fill:url(#未命名的渐变_13);}.cls-10{fill:url(#未命名的渐变_13-2);}.cls-11{fill:url(#未命名的渐变_13-3);}.cls-12{fill:url(#未命名的渐变_13-4);}.cls-13{opacity:0.5;stroke:url(#未命名的渐变_7-4);}</style><linearGradient id="未命名的渐变_7" y1="27.21" x2="188.08" y2="27.21" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#33d9ff"/><stop offset="1" stop-color="${bgcolor}"/></linearGradient><linearGradient id="未命名的渐变_7-2" x1="24.54" y1="1.91" x2="164.62" y2="1.91" xlink:href="#未命名的渐变_7"/><linearGradient id="未命名的渐变_7-3" x1="24.54" y1="52.51" x2="164.62" y2="52.51" xlink:href="#未命名的渐变_7"/><clipPath id="clip-path"><rect class="cls-1" x="4.06" y="7.39" width="179.97" height="39.64"/></clipPath><linearGradient id="未命名的渐变_13" x1="92.55" y1="25.85" x2="92.55" y2="6.4" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${bgcolor}" stop-opacity="0"/><stop offset="1" stop-color="${bgcolor}"/></linearGradient><linearGradient id="未命名的渐变_13-2" x1="92.55" y1="-2726.16" x2="92.55" y2="-2745.61" gradientTransform="matrix(1, 0, 0, -1, 0, -2696.54)" xlink:href="#未命名的渐变_13"/><linearGradient id="未命名的渐变_13-3" x1="-8485.12" y1="5810.31" x2="-8485.12" y2="5765.63" gradientTransform="translate(8511.52 -5760.97)" xlink:href="#未命名的渐变_13"/><linearGradient id="未命名的渐变_13-4" x1="-8485.12" y1="-8761.46" x2="-8485.12" y2="-8806.14" gradientTransform="matrix(1, 0, 0, -1, 8646.8, -8756.8)" xlink:href="#未命名的渐变_13"/><linearGradient id="未命名的渐变_7-4" x1="3.56" y1="27.21" x2="184.52" y2="27.21" xlink:href="#未命名的渐变_7"/></defs><title>资源 2</title><g id="图层_2" data-name="图层 2"><g id="图层_1-2" data-name="图层 1"><rect class="cls-2" x="0.5" y="5.36" width="187.08" height="43.7"/><polygon class="cls-3" points="0.5 1.29 18.79 1.29 22.86 5.36 0.5 5.36 0.5 1.29"/><polygon class="cls-3" points="0.5 53.13 18.79 53.13 22.86 49.06 0.5 49.06 0.5 53.13"/><line class="cls-4" x1="0.5" y1="1.29" x2="0.5" y2="53.13"/><polygon class="cls-3" points="187.58 1.29 169.29 1.29 165.22 5.36 187.58 5.36 187.58 1.29"/><polygon class="cls-3" points="187.58 53.13 169.29 53.13 165.22 49.06 187.58 49.06 187.58 53.13"/><line class="cls-4" x1="187.58" y1="1.29" x2="187.58" y2="53.13"/><polyline class="cls-5" points="24.89 1.29 26.93 3.33 162.17 3.33 164.21 0.28"/><polyline class="cls-6" points="24.89 53.13 26.93 51.09 162.17 51.09 164.21 54.14"/><g class="cls-7"><g class="cls-8"><rect class="cls-9" x="4.06" y="6.4" width="176.99" height="19.45"/><rect class="cls-10" x="4.06" y="29.61" width="176.99" height="19.45"/><rect class="cls-11" x="4.75" y="4.66" width="43.28" height="44.68" transform="translate(-0.6 53.4) rotate(-90)"/><rect class="cls-12" x="140.04" y="4.66" width="43.28" height="44.68" transform="translate(134.68 188.69) rotate(-90)"/></g></g><rect class="cls-13" x="4.06" y="7.39" width="179.97" height="39.64"/></g></g></svg>`

        v = 'data:image/svg+xml;base64,' + Base64.encode(v)

        style['border-image'] = 'url(' + v + ') 1 fill'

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
  mounted () {
    this.tooltip = d3.select(this.$refs.tooltip)
  },
  methods: {
    uimouseenter (e) {
      this.x = e.currentTarget.getBoundingClientRect().left
      this.y = e.currentTarget.getBoundingClientRect().top
    },
    showName (item) {
      let label = this.mergedConfig.labelName
      let value = item[label]
      return value
    },
    interaction (item, index, event) {
      this.activeIndex = index
      let label = this.mergedConfig.labelName
      let value = item[label]
      let pos = { x: 0, y: 0 }
      if (event) {
        pos = {
          x: event.clientX - this.$refs[this.ref].getBoundingClientRect().left + 10,
          y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top
        }
      }
      this.rightMenu(label, value, pos, item)
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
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
      let w = 0
      let h = 0
      if (this.$refs.content) {
        w = this.$refs.content.offsetWidth - 50
        h = this.$refs.content.offsetHeight - 50
      }
      if (w <= 0) {
        w = 0
      }
      if (h <= 0) {
        h = 0
      }
      this.w = w
      this.h = h
      this.posArr = []
      let { dataParam, defaultConfig } = this
      this.mergedConfig = deepMerge(deepClone(defaultConfig, true), dataParam.config || {})
      let datas = this.mergedConfig.datas || []
      let itemWidth = this.mergedConfig.itemWidth
      let rowheight = this.mergedConfig.rowheight
      function sameXY (arr, key, value, rowheight) {
        let flag = false
        arr.forEach((e) => {
          if (e[key] === value) {
            flag = true
          } else if (rowheight) {
            let jj = Math.abs(e[key] - value)
            if (jj < rowheight / 2) {
              flag = true
            }
          }
        })
        return flag
      }
      datas.forEach((e, i) => {
        let x = Math.round(Math.random() * this.w)
        if (x + itemWidth >= this.w) {
          x = this.w - itemWidth * (1 + Math.random())
        }
        let y = Math.round(Math.random() * this.h)

        if (this.posArr.length > 0) {
          while (sameXY(this.posArr, 'x', x, 0)) {
            x = Math.round(Math.random() * this.w)
            if (x + itemWidth >= this.w) {
              x = this.w - itemWidth * (1 + Math.random())
            }
          }
          let flagcount = 0
          while (sameXY(this.posArr, 'y', y, rowheight)) {
            flagcount++
            y = Math.round(Math.random() * this.h)
            if (flagcount > 100) {
              break
            }
          }
        }

        this.posArr.push({ x: x, y: y })
      })
      this.datas = datas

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
    },
    mousemove (item, e) {
      var x = e.currentTarget.getBoundingClientRect().left - this.x + e.offsetX
      var y = e.currentTarget.getBoundingClientRect().top - this.y + e.offsetY
      let labelname = this.mergedConfig.labelName
      let valuename = this.mergedConfig.valueName
      let name = item[labelname]
      if (name === null || name === undefined) {
        name = ''
      }
      let value = numberGolbalFormat(this.mergedConfig.formatterNum, item[valuename])
      if (value === null || value === undefined) {
        value = ''
      }

      let html = labelname + ' : ' + '<div style="overflow:hidden;max-height:170px;display:inline-block;vertical-align: top">' + name + '</div>'
      html = html + '</br>' + valuename + ' : ' + value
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
          .html(html)
          .style('left', currentX + 'px')
          .style('top', currentY + 25 + 'px')
          .style('opacity', 1)
          .style('color', '#e6e6e6')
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
          .html(html)
          .style('left', currentX + 'px')
          .style('top', currentY + 'px')
          .style('opacity', 1)
          .style('color', '#e6e6e6')
      }
    },
    mouseleave () {
      this.tooltip.style('opacity', 0)
    }
  }
}
</script>

<style lang="scss" scoped>
.textcloudstate-chart {
  display: flex;
  width: 100%;
  height: 100%;
  justify-content: center;
  align-items: center;
  background-repeat: no-repeat;
  background-position: center center;
  background-size: contain;
  z-index: 1;
  .content {
    width: 80%;
    height: 65%;
    top: 50px;
    position: absolute;
    .item {
      position: absolute;
      text-align: center;
      vertical-align: middle;
      cursor: pointer;
      overflow: hidden;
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
    padding: 5px 15px;
    color: #666;
    background-color: #595959;
    pointer-events: none;
    transition: 0.5s;
  }
}
</style>
