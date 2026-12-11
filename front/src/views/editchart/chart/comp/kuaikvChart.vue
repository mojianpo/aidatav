<template>
  <div :class="`kuaikv-chart ${dataParam.themeId}`"
       ref="kuaikvElement"
       @mousemove="uimouseenter($event)">
    <div class="quankv-wrap">
      <div class="first"
           :style="firstBgStyle(firstData,-1)">
        <div class="flex"
             @mousemove="mousemove(firstData,$event)"
             @mouseout="mouseleave(firstData,$event)"
             :style="firstStyle(firstData,-1)"
             @click="interaction(firstData,-1,$event)">
          <span :style="valueStyle(firstData,-1,1)"
                class="firstdata"
                :title="getValue(firstData)">{{getValue(firstData)}} </span>
          <span class="sanjiao"
                style="padding: 0;"> </span>
          <span v-if="subtitle"> {{subtitle}}</span>
          <span v-else> {{getLabel(firstData)}} </span>

        </div>
      </div>

      <div class="others"
           v-for="(item,index) in datas"
           :key="getLabel(item) +index"
           :style="othersBgStyle(item,index)">
        <div class="flex"
             @mousemove="mousemove(item,$event)"
             @mouseout="mouseleave(item,$event)"
             :style="othersStyle(item,index)"
             @click="interaction(item,index,$event)">
          <span> {{getLabel(item)}}{{subsubtitle}} </span>
          <span :style="valueStyle(item,index,0.8) + ';padding:0 3px;font-size:16px;font-weight:bold;'">{{getValue(item)}} </span>
        </div>
      </div>

      <div class="tooltip"
           ref="tooltip"
           style="opacity: 0;">
      </div>
    </div>
  </div>
</template>

<script>
import * as d3 from 'd3'
import { Base64 } from 'js-base64'
import {
  numberGolbalFormat,
  formatBg,
  urlImageToBase64
} from '@/utils/index.js'
import DigitalFlop from '@/components/DigitalFlop/index.vue'
import autoResize from '@/mixin/autoResize'

export default {
  name: 'kuaikvChart',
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
      activeIndex: -1,
      firstData: {},
      datas: [],
      dataParam: {},
      tooltip: null,
      x: 0,
      y: 0,
      ref: 'kuaikvElement',
      posArr: [
        { top: '15%', left: '15%' },
        { top: '0%', right: '25%' },
        { top: '70%', left: '25%' },
        { top: '60%', right: '18%' },
        { top: '48%', left: '10%' },
        { top: '23%', right: '15%' }
      ]
    }
  },
  computed: {
    subsubtitle () {
      if (this.dataParam && this.dataParam.obj) {
        return this.dataParam.obj.subsubtitle || ''
      }
      return ''
    },
    subtitle () {
      if (this.dataParam && this.dataParam.obj) {
        return this.dataParam.obj.subtitle || ''
      }
      return ''
    },
    showCenterHuan () {
      if (this.dataParam && this.dataParam.obj) {
        return this.dataParam.obj.showCenterHuan
      }
      return false
    },
    valueStyle () {
      return function (item, index, s) {
        let style = {}

        let color = item._color || ''
        let shineAble = item._shineAble
        style['font-weight'] = 500
        if (shineAble) {
          style['animation'] = 'opacityShine 2s'
          style['animation-iteration-count'] = 'infinite'
        }
        style['backgroud'] = 500
        if (this.dataParam && this.dataParam.obj) {
          if (!color) {
            if (index === -1) {
              color = this.dataParam.obj.valueColor
            } else {
              color = this.dataParam.obj.color
            }
          }
          if (index === -1) {
            style['font-size'] = this.dataParam.obj.fontSize * 1.6 * 3 + 'px'
          } else {
            style['font-size'] = this.dataParam.obj.fontSize * 1.6 + 'px'
          }
        }
        if (color) {
          style['color'] = color
        }
        return style
      }
    },
    firstBgStyle () {
      return function (item, index) {
        let style = {}
        style['z-index'] = 0
        if (this.dataParam && this.dataParam.obj) {
          let rh = 210
          style['width'] = rh + 'px'
          style['height'] = rh + 'px'
          style['margin-left'] = -rh / 2 + 'px'
          style['margin-top'] = -rh / 2 + 'px'
        }

        return style
      }
    },
    firstStyle () {
      return function (item, index) {
        let style = {}
        style['z-index'] = 1
        style['cursor'] = 'pointer'
        if (this.dataParam && this.dataParam.obj) {
          style['font-size'] = this.dataParam.obj.fontSize * 1.6 + 'px'
          style['color'] = this.dataParam.obj.color
        }
        return style
      }
    },
    othersBgStyle () {
      let isWhite = this.dataParam.themeId === 'white'
      return function (item, index) {
        let p = this.posArr[index % this.posArr.length]
        let style = JSON.parse(JSON.stringify(p))
        style['z-index'] = 0
        style['cursor'] = 'pointer'
        if (this.dataParam && this.dataParam.obj) {
          style['border'] = '1px solid transparent'
          style['width'] = 270 * 0.7 + 'px'
          style['height'] = 96 * 0.7 + 'px'
          if (index % 2 !== 1) {
            let lineColor = this.dataParam.obj.lineColor || '#fff'
            let bg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="265px" height="93px" viewBox="0 0 265 93" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>编组 12备份 4</title>
    <g id="总览页" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="告警总览" transform="translate(-619.000000, -902.000000)">
            <g id="编组-12备份-4" transform="translate(619.000000, 903.608324)">
                <g id="编组-11" transform="translate(0.000000, 6.391276)">
                    <polygon id="矩形" fill="#060E2C99" opacity="0.8" points="0 0 156 0 156 57.8623872 156 72 0 72"></polygon>
                    <polygon id="路径-6" fill="rgb(255,154,0)" fill-rule="nonzero" points="52.277433 0.0393914095 52.277433 2.03939141 4.26325641e-14 2.03939141 4.26325641e-14 0.0393914095"></polygon>
                    <polygon id="路径-8" fill="rgb(255,154,0)" fill-rule="nonzero" points="156 53.3858574 156 72 100.403931 72 100.403931 70 154 70 154 53.3858574"></polygon>
                </g>
                <g id="编组-2" transform="translate(233.000000, 58.391276)" fill="rgb(255,255,255)">
                    <circle id="椭圆形" opacity="0.295830305" cx="12" cy="12" r="12"></circle>
                    <circle id="椭圆形备份-3" cx="12" cy="12" r="7"></circle>
                </g>
                <polygon id="路径-5" fill="${lineColor}" fill-rule="nonzero" points="0 -0.5 122.963532 -0.5 249.326626 74.0131061 248.673374 74.7702465 122.592 0.5 0 0.5"></polygon>
            </g>
        </g>
    </g>
</svg>`
            if (isWhite) {
              bg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="296px" height="105px" viewBox="0 0 296 105" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>中心位-left</title>
    <g id="页面-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="事件总览" transform="translate(-583.000000, -324.000000)">
            <g id="中心位-left" transform="translate(583.000000, 324.608324)">
                <g id="编组-11" transform="translate(0.000000, 8.391676)" fill="#4B6EEF" opacity="0.3">
                    <polygon id="矩形" points="2.19824159e-14 0 176 0 176 64.2915413 176 80 0 80"></polygon>
                </g>
                <g id="编组-2" transform="translate(242.000000, 49.391676)" fill="#4B6EEF">
                    <circle id="椭圆形" opacity="0.2" cx="27" cy="27" r="27"></circle>
                    <circle id="椭圆形备份-3" cx="27" cy="27" r="7"></circle>
                </g>
                <polyline id="路径-5" stroke="#4B6EEF" points="2.05321871e-14 2 182.777647 2 269 76.3916763"></polyline>
                <rect id="矩形" fill="#4B6EEF" x="0" y="0" width="65" height="4"></rect>
            </g>
        </g>
    </g>
</svg>`
            }

            bg = 'data:image/svg+xml;base64,' + Base64.encode(bg)

            if (this.dataParam.obj.leftBg) {
              bg = formatBg(this.dataParam.obj.leftBg)
            }
            if (bg.startsWith('linear')) {
              style['border-image'] = bg
            } else {
              if (bg.indexOf('http:') === 0) {
                bg = urlImageToBase64(bg)
              }
              style['border-image'] = 'url(' + bg + ') 1 fill '
            }
          } else {
            let lineColor = this.dataParam.obj.lineColor || '#fff'
            let bg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="266px" height="93px" viewBox="0 0 266 93" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>编组 12备份 3</title>
    <g id="总览页" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="告警总览" transform="translate(-464.000000, -123.000000)">
            <g id="编组-12备份-3" transform="translate(464.000000, 123.608324)">
                <g id="编组-11" transform="translate(108.000000, 7.391276)">
                    <polygon id="矩形" fill="#060E2C99" opacity="0.8" points="0 0 156 0 156 57.8623872 156 72 0 72"></polygon>
                    <polygon id="路径-6" fill="rgb(255,154,0)" fill-rule="nonzero" points="52.277433 0.0393914095 52.277433 2.03939141 4.26325641e-14 2.03939141 4.26325641e-14 0.0393914095"></polygon>
                    <polygon id="路径-8" fill="rgb(255,154,0)" fill-rule="nonzero" points="156 53.3858574 156 72 100.403931 72 100.403931 70 154 70 154 53.3858574"></polygon>
                </g>
                <g id="编组-2" transform="translate(0.000000, 59.391276)" fill="rgb(255,255,255)">
                    <circle id="椭圆形" opacity="0.295830305" cx="12" cy="12" r="12"></circle>
                    <circle id="椭圆形备份-3" cx="12" cy="12" r="7"></circle>
                </g>
                <polygon id="路径" fill="${lineColor}" fill-rule="nonzero" points="265.326626 0.5 102.363094 0.5 12 75.0131061 12.6532522 75.7702465 102.734626 1.5 265.326626 1.5"></polygon>
            </g>
        </g>
    </g>
</svg>`
            if (isWhite) {
              bg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="296px" height="105px" viewBox="0 0 296 105" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>中心位</title>
    <g id="页面-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="事件总览" transform="translate(-1054.000000, -353.000000)">
            <g id="中心位" transform="translate(1054.000000, 353.608324)">
                <g id="编组-11" transform="translate(120.000000, 8.391676)" fill="#4B6EEF" opacity="0.3">
                    <polygon id="矩形" points="2.19824159e-14 0 176 0 176 64.2915413 176 80 0 80"></polygon>
                </g>
                <g id="编组-2" transform="translate(0.000000, 49.391676)" fill="#4B6EEF">
                    <circle id="椭圆形" opacity="0.295830305" cx="27" cy="27" r="27"></circle>
                    <circle id="椭圆形备份-3" cx="27" cy="27" r="7"></circle>
                </g>
                <polyline id="路径-5" stroke="#4B6EEF" transform="translate(161.500000, 39.195838) scale(-1, 1) translate(-161.500000, -39.195838) " points="27 2 209.777647 2 296 76.3916763"></polyline>
                <rect id="矩形" fill="#4B6EEF" x="231" y="0" width="65" height="4"></rect>
            </g>
        </g>
    </g>
</svg>`
            }
            bg = 'data:image/svg+xml;base64,' + Base64.encode(bg)
            if (this.dataParam.obj.rightBg) {
              bg = formatBg(this.dataParam.obj.rightBg)
            }
            if (bg.startsWith('linear')) {
              style['border-image'] = bg
            } else {
              if (bg.indexOf('http:') === 0) {
                bg = urlImageToBase64(bg)
              }
              style['border-image'] = 'url(' + bg + ') 1 fill '
            }
          }
          style['background-repeat'] = 'no-repeat'
        }

        return style
      }
    },
    othersStyle () {
      return function (item, index) {
        let style = {}
        style['z-index'] = 1
        if (this.dataParam && this.dataParam.obj) {
          style['font-size'] = this.dataParam.obj.fontSize + 'px'
          style['color'] = this.dataParam.obj.valueColor
          if (index % 2 !== 1) {
            style['align-items'] = 'flex-start'
            style['padding-left'] = '10px'
            style['padding-bottom'] = '10px'
          } else {
            style['align-items'] = 'flex-start'
            style['padding-left'] = '78px'
            style['padding-bottom'] = '10px'
          }
        }
        return style
      }
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.kuaikvElement) {
      this.$refs.kuaikvElement.innerHTML = ''
    }
  },
  watch: {},
  components: {
    DigitalFlop
  },
  created () {},
  mounted () {
    this.tooltip = d3.select(this.$refs.tooltip)
  },
  methods: {
    interaction (item, index, event) {
      this.activeIndex = index
      let label = this.dataParam.obj.labelName
      let value = item[label]
      let pos = {
        x:
          event.clientX -
          this.$refs[this.ref].getBoundingClientRect().left +
          10,
        y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top
      }
      this.rightMenu(label, value, pos, item)
    },
    beforerightMenu (item) {
      if (this.dataParam) {
        if (this.dataParam.beforerightMenu) {
          this.dataParam.beforerightMenu(this.$refs.commonElement, item)
        }
      }
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    uimouseenter (e) {
      this.x = e.currentTarget.getBoundingClientRect().left
      this.y = e.currentTarget.getBoundingClientRect().top
    },
    getLabel (item) {
      if (!item || !this.dataParam.obj) {
        return ''
      }
      let name = this.dataParam.obj.labelName
      return item[name]
    },
    getValue (item) {
      if (!item || !this.dataParam.obj) {
        return ''
      }
      let name = this.dataParam.obj.valueName
      let v = item[name]
      if (v === null || v === undefined || v === 'undefined') {
        v = ''
      }
      if (this.dataParam.obj.formatterNum) {
        // v = d3.format(',')(v)
        v = numberGolbalFormat(this.dataParam.obj.formatterNum, v)
      }
      return v + ''
    },
    mousemove (item, e) {
      var x = e.currentTarget.getBoundingClientRect().left - this.x + e.offsetX
      var y = e.currentTarget.getBoundingClientRect().top - this.y + e.offsetY
      let labelname = this.dataParam.obj.labelName
      let valuename = this.dataParam.obj.valueName
      let v = item[valuename]
      if (this.dataParam.obj.formatterNum) {
        // v = d3.format(',')(v)
        v = numberGolbalFormat(this.dataParam.obj.formatterNum, v)
      }
      if (v === null) {
        v = ''
      }
      var labelValue = ''
      var displayName = item[labelname]
      if (displayName.length > 50) {
        for (let index = 0; index < displayName.length; index += 50) {
          labelValue += displayName.substr(index, 50) + '</br > '
        }
      } else {
        labelValue = displayName
      }
      let html =
        labelname +
        ' : ' +
        '<div style="overflow:hidden;max-height:170px;display:inline-block;vertical-align: top">' +
        labelValue +
        '</div>'
      html = html + '</br>' + valuename + ' : ' + v
      var tooltipWidth = this.tooltip._groups[0][0].offsetWidth
      var currentX = 0
      var tooltipHeight = this.tooltip._groups[0][0].offsetHeight
      var currentY = 0
      if (this.dataParam.obj.showTooltip) {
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
            .style('left', currentX + 30 + 'px')
            .style('top', currentY + 50 + 'px')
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
            .style('left', currentX + 30 + 'px')
            .style('top', currentY + 30 + 'px')
            .style('opacity', 1)
            .style('color', '#e6e6e6')
        }
      }
    },
    mouseleave () {
      this.tooltip.style('opacity', 0)
    },
    disposeDom () {
      if (this.dataParam && this.dataParam.disposeDom) {
        this.dataParam.disposeDom()
      }
    },
    calcData () {
      let srcdata = this.dataParam.data || []
      if (srcdata && srcdata.length > 0) {
        this.firstData = srcdata[0]
        let data = []
        for (let index = 1; index < srcdata.length && index < 7; index++) {
          data.push(srcdata[index])
        }
        this.datas = data
      } else {
        this.firstData = {}
        this.datas = []
      }
    },
    loadChart (dataParam) {
      this.dataParam = dataParam
      if (this.dataParam && this.dataParam.obj && this.dataParam.obj.posArr) {
        try {
          let pa = JSON.parse(this.dataParam.obj.posArr)
          if (pa && pa.length > 0) {
            // this.posArr = pa
          }
        } catch (e) {}
      }
      this.calcData()
      if (this.showCenterHuan) {
        this.$nextTick(() => {
          setTimeout(() => {
            let ec = this.$refs.ec
            if (ec) {
              ec.loadChart({
                option: this.dataParam.obj.huanOption,
                themeId: 'white',
                mode: 'preview'
              })
            }
          }, 100)
        })
      }
    },
    updateStyle (themeId) {
      this.dataParam['themeId'] = themeId
      this.disposeDom()
      this.loadChart(this.dataParam)
    },
    onResize () {}
  }
}
</script>

<style lang="scss" scoped>
.kuaikv-chart {
  width: 100%;
  height: 100%;
  position: relative;
  z-index: 1;

  .quankv-wrap {
    width: 100%;
    height: 100%;
    position: relative;
    z-index: 1;
  }
  .first {
    position: absolute;
    top: 50%;
    left: 50%;
    z-index: 2;
    display: inline-flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background-position: center center;
    background-size: 100%;
    background-repeat: no-repeat;
    background-position: center;
    .first-quan {
      position: absolute;
      z-index: 0;
      width: 100%;
      height: 100%;
      transform: scale(0.8);
    }
    .first-huan {
      position: absolute;
      z-index: 1;
      width: 80%;
      height: 80%;
    }
    .flex {
      position: absolute;
      display: flex;
      z-index: 2;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      height: 100%;
      width: 100%;
      overflow: hidden;
      .firstdata {
        background: linear-gradient(
              to top,
              rgba(255, 154, 0, 1),
              rgba(255, 154, 0, 1)
            )
            left top no-repeat,
          /**/
            linear-gradient(
              to right,
              rgba(255, 154, 0, 1),
              rgba(255, 154, 0, 1)
            )
            left top no-repeat,
          /**/
            linear-gradient(to left, rgba(255, 154, 0, 1), rgba(255, 154, 0, 1))
            right top no-repeat,
          /**/
            linear-gradient(
              to bottom,
              rgba(255, 154, 0, 1),
              rgba(255, 154, 0, 1)
            )
            right top no-repeat,
          /**/
            linear-gradient(to left, rgba(255, 154, 0, 1), rgba(255, 154, 0, 1))
            left bottom no-repeat,
          /**/
            linear-gradient(
              to bottom,
              rgba(255, 154, 0, 1),
              rgba(255, 154, 0, 1)
            )
            left bottom no-repeat,
          /**/
            linear-gradient(to top, rgba(255, 154, 0, 1), rgba(255, 154, 0, 1))
            right bottom no-repeat,
          /**/
            linear-gradient(to left, rgba(255, 154, 0, 1), rgba(255, 154, 0, 1))
            right bottom no-repeat; /**/
        background-size: 1px 12px, 12px 1px, 1px 12px, 12px 1px;
        background-color: rgba(255, 154, 0, 0.2);
        padding: 10px 0px;
        text-align: center;
        text-overflow: ellipsis;
        overflow: hidden;
        box-sizing: border-box;
        font-size: 72px;
        line-height: 80px;
        padding: 0 20px;
        min-width: 200px;
        width: auto;
      }
      span {
        padding: 5px;
      }
    }
  }

  .others {
    position: absolute;
    z-index: 2;
    display: inline-flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    .flex {
      position: absolute;
      top: 0;
      left: 0;
      display: flex;
      z-index: 2;
      flex-direction: column;
      justify-content: center;

      height: 100%;
      width: 100%;
      overflow: hidden;
      span {
        padding: 5px;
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
  padding: 5px 15px;
  color: #666;
  background-color: #595959;
  pointer-events: none;
  transition: 0.5s;
  z-index: 10;
}
.sanjiao {
  padding: 0;
  width: 0;
  height: 0;
  border: 10px solid transparent;
  border-bottom: 10px solid rgb(255, 154, 0);
}
// 简约风
.white {
  .sanjiao {
    padding: 0;
    width: 0;
    height: 0;
    border: 10px solid transparent;
    border-bottom: 10px solid transparent;
  }
  .first {
    .flex {
      .firstdata {
        background: linear-gradient(to top, #4b6eef, #4b6eef) left top no-repeat,
          /**/ linear-gradient(to right, #4b6eef, #4b6eef) left top no-repeat,
          /**/ linear-gradient(to left, #4b6eef, #4b6eef) right top no-repeat,
          /**/ linear-gradient(to bottom, #4b6eef, #4b6eef) right top no-repeat,
          /**/ linear-gradient(to left, #4b6eef, #4b6eef) left bottom no-repeat,
          /**/ linear-gradient(to bottom, #4b6eef, #4b6eef) left bottom
            no-repeat,
          /**/ linear-gradient(to top, #4b6eef, #4b6eef) right bottom no-repeat,
          /**/ linear-gradient(to left, #4b6eef, #4b6eef) right bottom no-repeat; /**/
        background-size: 1px 12px, 12px 1px, 1px 12px, 12px 1px;
        background-color: #4b6eef44;
        padding: 10px 0px;
        text-align: center;
        text-overflow: ellipsis;
        overflow: hidden;
        box-sizing: border-box;
        font-size: 72px;
        line-height: 80px;
        padding: 0 20px;
        min-width: 200px;
        width: auto;
      }
    }
  }
}
</style>
