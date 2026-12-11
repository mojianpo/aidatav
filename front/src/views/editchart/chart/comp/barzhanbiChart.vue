<template>
  <div :class="`barzhanbi-chart ${dataParam.themeId}`"
       :ref="ref">
    <div class="item"
         v-for="(item,index) in datas"
         :key="index"
         :style="style">
      <div class="top"
           :style="topStyle(item,index)"
           @click="interaction(item,index,$event)"
           @mouseover="showtooltip(index,$event)"
           @mouseleave="hidetooltip">
        <div class="bar"
             :style="barStyle(item,index)">
          <div class="valuebar"
               :style="valuebarStyle(item,index)"></div>
        </div>
      </div>
      <div class="bottom"
           :style="bottomStyle(item,index)"
           @click="interaction(item,index,$event)">
        <div class="value"
             v-if="showvalue"
             :style="valueStyle(item,index)"> {{getPercentStr(item)}}</div>
        <div class="name"
             :style="nameStyle(item,index)">{{getName(item)}}</div>
      </div>
    </div>
    <div class="barzhanbitooltip"
         v-if="goshow"
         ref="tooltip"
         :style="tooltipStyle">
      <div>
        <div style="margin-bottom: 6px;overflow: hidden;white-space: nowrap;text-overflow: ellipsis;">
          名称: {{datas[toolindex][mergedConfig.labelName]}}{{getunit(toolindex)}}
        </div>
        <div style="margin-bottom: 6px">
          {{usedname}}: {{datas[toolindex][mergedConfig.valueName]}}
        </div>
        <div style="margin-bottom: 6px">
          总量: {{datas[toolindex][mergedConfig.sumName]}}
        </div>
        <div style="margin-bottom: 6px">
          占比: {{getpercent(toolindex)}}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import { numberGolbalFormat } from '@/utils/index.js'
import { Base64 } from 'js-base64'
import $ from 'jquery'

export default {
  name: 'barzhanbiChart',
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
      newX: 0,
      newY: 0,
      currentX: 0,
      currentY: 0,
      goshow: false,
      toolindex: 0,
      ref: 'barzhanbiElement',
      dataParam: {},
      showvalue: true,
      defaultConfig: {
        labelName: '',
        valueName: '',
        sumName: ''
      },
      mergedConfig: null,
      datas: []
    }
  },
  computed: {
    usedname () {
      let v = '已用'
      if (this.mergedConfig && this.mergedConfig.usedname) {
        v = this.mergedConfig.usedname
      }
      return v
    },
    style () {
      let style = {}
      if (this.mergedConfig && this.datas) {
        style['margin-top'] = this.mergedConfig.fixedtop + 'px'
        let len = this.datas.length || 0
        if (len === 0) {
          style['width'] = '100%'
        } else {
          style['width'] = 100 / len + '%'
        }
      }
      return style
    },
    topStyle () {
      return function (item, index) {
        let style = {}
        if (this.mergedConfig) {
          style['height'] =
            'calc( 100% - ' + this.mergedConfig.bottomheight + 'px)'
        }

        return style
      }
    },
    bottomStyle () {
      return function (item, index) {
        let style = {}
        if (this.mergedConfig) {
          style['height'] = this.mergedConfig.bottomheight + 'px'
        }

        return style
      }
    },
    valueStyle () {
      return function (item, index) {
        let style = {}
        if (this.mergedConfig) {
          style['color'] = this.mergedConfig.valueColor
          style['font-size'] = this.mergedConfig.valueFontSize + 'px'
        }

        return style
      }
    },
    nameStyle () {
      return function (item, index) {
        let style = {}
        if (this.mergedConfig) {
          style['color'] = this.mergedConfig.labelColor
          style['font-size'] = this.mergedConfig.labelFontSize + 'px'
        }

        return style
      }
    },
    barStyle () {
      return function (item, index) {
        let style = {}
        if (this.mergedConfig) {
          style['width'] = this.mergedConfig.barwidth + 'px'
          style['height'] = '80%' // this.mergedConfig.barwidth * 2.13 + 'px'
          let barcolors = []
          if (this.mergedConfig && this.mergedConfig.barcolors) {
            try {
              barcolors = JSON.parse(this.mergedConfig.barcolors) || []
            } catch (e) {}
          }

          let colors = [
            '#0D39A7',
            '#0E3AA9',
            '#3BBBFF',
            '#287BAD',
            '#067EFA',
            '#0F4F9E'
          ]
          if (barcolors && index < barcolors.length) {
            colors = barcolors[index]
          }
          let bg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="68px" height="100%" viewBox="0 0 68 144" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>内存-总量</title>
    <defs>
        <linearGradient x1="54.8649104%" y1="65.7400725%" x2="45.1350896%" y2="39.2441627%" id="linearGradient-1">
            <stop stop-color="${
  colors[0]
}" stop-opacity="0.356260927" offset="0%"></stop>
            <stop stop-color="${
  colors[1]
}" stop-opacity="0.2" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="100%" y1="57.850129%" x2="0.7551972%" y2="53.0401859%" id="linearGradient-2">
            <stop stop-color="${colors[2]}" offset="0%"></stop>
            <stop stop-color="${
  colors[3]
}" stop-opacity="0.3" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="100%" y1="1.42108547e-12%" x2="-3.55271368e-13%" y2="100%" id="linearGradient-3">
            <stop stop-color="${colors[4]}" offset="0%"></stop>
            <stop stop-color="${
  colors[5]
}" stop-opacity="0.3" offset="100%"></stop>
        </linearGradient>
    </defs>

                <polygon id="矩形" fill="url(#linearGradient-1)" points="0 34.0416306 34 52.470202 34 143.041631 -2.84286483e-14 124.613059"></polygon>
                <polygon id="矩形备份-19" fill="url(#linearGradient-2)" opacity="0.63942133" transform="translate(51.000000, 88.541631) scale(-1, 1) translate(-51.000000, -88.541631) " points="34 34.0416306 68 52.470202 68 143.041631 34 124.613059"></polygon>
                <polygon id="矩形" fill="url(#linearGradient-3)" transform="translate(34.000000, 34.041631) rotate(45.000000) translate(-34.000000, -34.041631) " points="20.9114134 21.9114134 58.0416306 10 47.0309678 47.0725984 9.95836944 58.0832611"></polygon>

</svg>`
          bg = 'data:image/svg+xml;base64,' + Base64.encode(bg)
          style['border-image'] = 'url(' + bg + ') 1 fill'
        }

        return style
      }
    },
    valuebarStyle () {
      return function (item, index) {
        let style = {}
        if (this.mergedConfig) {
          let p = item.percent
          if (p > 0) {
            if (p < 20) {
              p = 20
            }
          }
          if (p >= 70) {
            p = p * 0.9
          }
          if (p > 80) {
            p = 80
          }
          style['height'] = p + '%'
          let barcolors = []
          if (this.mergedConfig && this.mergedConfig.barcolors) {
            try {
              barcolors = JSON.parse(this.mergedConfig.barcolors) || []
            } catch (e) {}
          }

          let colors = [
            '#0D39A7',
            '#0E3AA9',
            '#3BBBFF',
            '#287BAD',
            '#067EFA',
            '#0F4F9E'
          ]
          if (barcolors && index < barcolors.length) {
            colors = barcolors[index]
          }
          let bg = ''

          if (p >= 40) {
            bg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="46px" height="100%" viewBox="0 0 46 102" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>内存</title>
    <defs>
        <linearGradient x1="53.4155475%" y1="50%" x2="45.258519%" y2="0.8205316%" id="linearGradient-1">
            <stop stop-color="${colors[0]}" offset="0%"></stop>
            <stop stop-color="${
  colors[1]
}" stop-opacity="0.2" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="100%" y1="57.850129%" x2="0.2115037%" y2="53.0401859%" id="linearGradient-2">
            <stop stop-color="${colors[2]}" offset="0%"></stop>
            <stop stop-color="${
  colors[3]
}" stop-opacity="0.3" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="100%" y1="35.7766513%" x2="-3.55271368e-13%" y2="64.2233487%" id="linearGradient-3">
            <stop stop-color="${colors[4]}" offset="0%"></stop>
            <stop stop-color="${
  colors[5]
}" stop-opacity="0.3" offset="100%"></stop>
        </linearGradient>
    </defs>
    <g id="驾驶舱" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="资产总览" transform="translate(-104.000000, -565.000000)">
            <g id="编组-16备份" transform="translate(93.000000, 530.000000)">
                <g id="内存" transform="translate(11.000000, 35.793040)">
                    <polygon id="矩形" fill="url(#linearGradient-1)" points="0 12.2485906 23 24.5343049 23 100.248591 -1.92311445e-14 87.9628763"></polygon>
                    <polygon id="矩形备份-19" fill="url(#linearGradient-2)" opacity="0.63942133" transform="translate(34.500000, 56.248591) scale(-1, 1) translate(-34.500000, -56.248591) " points="23 12.2485906 46 24.5343049 46 100.248591 23 87.9628763"></polygon>
                    <polygon id="矩形" fill="url(#linearGradient-3)" points="23 2.13162821e-14 46 12.2485906 23 24.5343049 1.42108547e-14 12.2485906"></polygon>
                </g>
            </g>
        </g>
    </g>
</svg>`
          } else {
            bg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="46px" height="100%" viewBox="0 0 46 64" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>内存数</title>
    <defs>
        <linearGradient x1="68.3171745%" y1="50%" x2="24.5720022%" y2="0.8205316%" id="linearGradient-1">
            <stop stop-color="${colors[0]}" offset="0%"></stop>
            <stop stop-color="${
  colors[1]
}" stop-opacity="0.2" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="100%" y1="57.850129%" x2="0.9569838%" y2="53.0401859%" id="linearGradient-2">
            <stop stop-color="${colors[2]}" offset="0%"></stop>
            <stop stop-color="${
  colors[3]
}" stop-opacity="0.3" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="100%" y1="1.42108547e-12%" x2="-3.55271368e-13%" y2="100%" id="linearGradient-3">
            <stop stop-color="${colors[4]}" offset="0%"></stop>
            <stop stop-color="${
  colors[5]
}" stop-opacity="0.3" offset="100%"></stop>
        </linearGradient>
    </defs>
    <g id="驾驶舱" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">

                    <polygon id="矩形" fill="url(#linearGradient-1)" points="-1.92311445e-14 23.0416306 23 35.3273448 23 61.0416306 -1.92311445e-14 48.7559163"></polygon>
                    <polygon id="矩形备份-19" fill="url(#linearGradient-2)" opacity="0.63942133" transform="translate(34.500000, 42.041631) scale(-1, 1) translate(-34.500000, -42.041631) " points="23 23.0416306 46 35.3273448 46 61.0416306 23 48.7559163"></polygon>
                    <polygon id="矩形" fill="url(#linearGradient-3)" transform="translate(23.000000, 23.041631) rotate(45.000000) translate(-23.000000, -23.041631) " points="14.3389385 14.3805691 39.263456 6.77817459 31.6873119 31.7289424 6.73654403 39.3050865"></polygon>

    </g>
</svg>`
          }
          bg = 'data:image/svg+xml;base64,' + Base64.encode(bg)
          style['border-image'] = 'url(' + bg + ') 1 fill'
        }

        return style
      }
    },
    tooltipStyle () {
      let style = {}
      style['pointer-events'] = 'none'
      style['position'] = 'absolute'
      style['z-index'] = 5
      style['width'] = '160px'
      style['height'] = '100px'
      style['left'] = this.currentX + 'px' // + 20
      style['top'] = this.currentY + 'px'
      style['text-align'] = 'left'
      return style
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.barzhanbiElement) {
      this.$refs.barzhanbiElement.innerHTML = ''
    }
  },
  watch: {},
  components: {},
  created () {},
  mounted () {},
  methods: {
    getpercent (index) {
      let tem = this.datas[index]['percent']
      if (tem) {
        return parseFloat(tem).toFixed(2) + '%'
      } else {
        return 0
      }
    },
    getunit (index) {
      if (this.mergedConfig.unitfield) {
        return (
          '(' +
          (this.datas[index]['srcitem'][this.mergedConfig.unitfield] || '') +
          ')'
        )
      } else {
        return ''
      }
    },
    showtooltip (index, e) {
      this.newX = e.x
      this.newY = e.y
      let chartWidth = this.$refs['barzhanbiElement'].getBoundingClientRect()
        .width
      let chartHeight = this.$refs['barzhanbiElement'].getBoundingClientRect()
        .height
      let tooltipWidth = 160
      let tooltipHeight = 100
      let padddleft = $(this.$refs['barzhanbiElement']).css('padding-left')
      // console.log(e.currentTarget.getBoundingClientRect())
      let x =
        parseInt(padddleft) +
        e.offsetX +
        (e.currentTarget.getBoundingClientRect().width + 20) * index

      let y = e.clientY - e.currentTarget.getBoundingClientRect().top
      if (this.mode === 'preview' || this.mode === 'edit') {
        this.currentX = x
        if (x + tooltipWidth + 40 > chartWidth) {
          this.currentX = x - tooltipWidth - 40
          if (this.currentX < 0) {
            this.currentX = 0
          }
        } else {
          this.currentX = this.currentX + 40
        }
        this.currentY = y
        if (y + tooltipHeight + 30 > chartHeight) {
          this.currentY = y - tooltipHeight - 30
          if (this.currentY < 0) {
            this.currentY = 0
          }
        } else {
          this.currentY = this.currentY + 30
        }
      }
      this.toolindex = index
      this.goshow = true
    },
    hidetooltip () {
      this.goshow = false
    },
    interaction (item, i, event) {
      let label = this.mergedConfig.labelName
      let value = item[this.mergedConfig.labelName]
      let pos = {
        x:
          event.clientX -
          this.$refs.barzhanbiElement.getBoundingClientRect().left +
          10,
        y:
          event.clientY -
          this.$refs.barzhanbiElement.getBoundingClientRect().top
      }
      this.rightMenu(label, value, pos, item)
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    getName (item) {
      let res = ''
      res = item[this.mergedConfig.labelName]
      if (this.mergedConfig.unitfield) {
        let srcitem = item.srcitem || {}
        let unit = srcitem[this.mergedConfig.unitfield] || ''
        if (this.showvalue) {
          res = res + '(' + unit + ')'
        }
      }
      return res
    },
    getPercentFormat (item) {
      return this.formatNum(item.percent) + '%'
    },
    getPercentStr (item) {
      let res = ''
      res =
        this.formatNum(item[this.mergedConfig.valueName]) +
        '/' +
        this.formatNum(item[this.mergedConfig.sumName])
      // if (this.mergedConfig.unitfield) {
      //   let srcitem = item.srcitem || {}
      //   let unit = srcitem[this.mergedConfig.unitfield] || ''
      //   res = res + unit
      // }

      return res
    },
    formatNum (v) {
      return numberGolbalFormat(this.mergedConfig.formatterNum, v)
    },
    onResize () {},
    calcData () {
      this.initMergeConfig()
    },
    initMergeConfig () {
      let { defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        this.dataParam.config || {}
      )
      this.datas = this.dataParam.data || []
      this.showvalue = this.mergedConfig.showvalue
    },
    disposeDom () {},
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
.barzhanbi-chart {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
  justify-content: center;
  align-items: center;
  flex-direction: row;
  flex-wrap: nowrap;
  display: flex;
  z-index: 1;

  .item {
    transition: all 0.3s;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    flex-shrink: 0;
    height: 100%;
    flex-wrap: nowrap;
    position: relative;
    .top {
      width: 100%;
      margin: 0 auto;
      text-align: center;
      display: flex;
      justify-content: center;
      align-items: center;
      overflow: hidden;
      position: relative;
      .bar {
        position: absolute;
        border: 1px solid transparent;
        display: flex;
        justify-content: flex-end;
        align-items: center;
        flex-direction: column;
        .valuebar {
          width: 70%;
          border: 1px solid transparent;
          z-index: 1;
          margin-bottom: 10px;
        }
      }
    }
    .bottom {
      width: 100%;
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
      align-items: center;
      flex-wrap: wrap;
      .value {
        text-align: center;
        font-weight: 500;
      }
      .name {
        margin-top: 15px;
        text-align: center;
      }
    }
  }
}
.barzhanbitooltip {
  & > div {
    width: 100%;
    height: 100%;
    background-color: #08124a;
    border: 1px solid #34fcff;
    color: #fff;
    padding: 15px;
  }
}
.white {
  .barzhanbitooltip {
    & > div {
      width: 100%;
      height: 100%;
      background-color: #fff;
      border: none;
      box-shadow: 0 3px 6px -4px rgba(0, 0, 0, 0.12),
        0 6px 16px 0 rgba(0, 0, 0, 0.08), 0 9px 28px 8px rgba(0, 0, 0, 0.05);
      border-radius: 2px;
      color: rgba(0, 0, 0, 0.85);
      padding: 15px;
    }
  }
}
</style>
