<template>
  <div class="aiopskuaikv-chart"
       ref="aiopskuaikvElement"
       @mousemove="uimouseenter($event)">
    <div class="quankv-wrap">
      <div class="first"
           :style="firstBgStyle(firstData,-1)">
        <div class="flex"
             @mousemove="mousemove(firstData,$event)"
             @mouseout="mouseleave(firstData,$event)"
             :style="firstStyle(firstData,-1)"
             @click="interaction(firstData,-1,$event)">
          <!--<span :style="valueStyle(firstData,-1,1)">{{getValue(firstData)}} </span>-->
          <!--<span class="sanjiao" style="padding: 0;">  </span>-->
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
          <span :style="valueStyle(item,index,0.8)">{{getValue(item)}} </span>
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
import { numberGolbalFormat, formatBg, urlImageToBase64 } from '@/utils/index.js'
import DigitalFlop from '@/components/DigitalFlop/index.vue'
import autoResize from '@/mixin/autoResize'
import sysname from '@/assets/images/aiopskuai_sysname.svg'
import fault from '@/assets/images/aiopskuai_fault.svg'
import normal from '@/assets/images/aiopskuai_normal.svg'

export default {
  name: 'aiopskuaikvChart',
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
      ref: 'aiopskuaikvElement',
      posArr: [
        { top: '22%', left: '10%', background: `url(${fault}) no-repeat center` },
        { top: '50%', left: '11%', background: `url(${fault}) no-repeat center` },
        { top: '63%', right: '48%', background: `url(${normal}) no-repeat center` },
        { top: '59%', right: '21%', background: `url(${normal}) no-repeat center` },
        { top: '32%', right: '8%', background: `url(${normal}) no-repeat center` },
        { top: '12%', right: '15%', background: `url(${fault}) no-repeat center` },
        { top: '2%', right: '38%', background: `url(${normal}) no-repeat center` },
        { top: '8%', right: '57%', background: `url(${normal}) no-repeat center` }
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

        if (this.dataParam && this.dataParam.obj) {
          if (!color) {
            if (index === -1) {
              color = this.dataParam.obj.valueColor
            } else {
              color = this.dataParam.obj.color
            }
          }
          if (index === -1) {
            style['font-size'] = (this.dataParam.obj.fontSize * 1.6) * 3 + 'px'
          } else {
            style['font-size'] = this.dataParam.obj.fontSize * 2.6 + 'px'
          }
        }
        if (color) {
          style['color'] = color
        }
        if (item.name === '影响应用数' || item.name === '故障数据库数' || item.name === '数据库告警总数') {
          style['color'] = '#F13672'
        }
        return style
      }
    },
    firstBgStyle () {
      return function (item, index) {
        let style = {}
        style['z-index'] = 0
        if (this.dataParam && this.dataParam.obj) {
          let rh = 230
          style['width'] = 190 + 'px'
          style['height'] = 96 + 'px'
          style['margin-left'] = -rh / 2 + 'px'
          style['margin-top'] = -rh / 2 + 'px'
        }
        style['background'] = `url('${sysname}') no-repeat center`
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
      return function (item, index) {
        let p = this.posArr[index % this.posArr.length]
        let style = JSON.parse(JSON.stringify(p))
        // let color = item._background || ''
        style['z-index'] = 0
        style['cursor'] = 'pointer'
        if (this.dataParam && this.dataParam.obj) {
          style['border'] = '1px solid transparent'
          style['width'] = 190 + 'px'
          style['height'] = 96 + 'px'
          if (index < 2) {
            let bg = ''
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
            let bg = ''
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
          // style['background-repeat'] = 'no-repeat'
          // style['background-color'] = color || 'rgba(55,0,18,0.7)'
          // style['border'] = '3px solid'
          // style['border-color'] = color || 'rgba(241,54,114,1)'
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
          if (index < 2) {
            style['align-items'] = 'center'
          } else {
            style['align-items'] = 'center'
          }
        }
        return style
      }
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.aiopskuaikvElement) {
      this.$refs.aiopskuaikvElement.innerHTML = ''
    }
  },
  watch: {},
  components: {
    DigitalFlop
  },
  created () {

  },
  mounted () {
    this.tooltip = d3.select(this.$refs.tooltip)
  },
  methods: {
    interaction (item, index, event) {
      this.activeIndex = index
      let label = this.dataParam.obj.labelName
      let value = item[label]
      let pos = { x: event.clientX - this.$refs[this.ref].getBoundingClientRect().left + 10, y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top }
      this.rightMenu(label, value, pos, item)
    },
    beforerightMenu (item) {
      if (this.dataParam) {
        if (this.dataParam.beforerightMenu) {
          this.dataParam.beforerightMenu(this.$refs.commonElement,
            item
          )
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
      let html = labelname + ' : ' + '<div style="overflow:hidden;max-height:170px;display:inline-block;vertical-align: top">' + labelValue + '</div>'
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
        for (let index = 1; index < srcdata.length && index < 10; index++) {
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
        } catch (e) { }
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
    onResize () {

    }
  }
}
</script>

<style lang="scss" scoped>
.aiopskuaikv-chart {
  width: 100%;
  height: 100%;
  position: relative;
  z-index: 1;

  .quankv-wrap {
    width: 100%;
    height: 100%;
    position: relative;
    z-index: 1;
    background: transparent;
  }
  .bg_video {
    width: 100%;
    height: 100%;
    position: absolute;
    z-index: 0;
    top: 0;
    left: 0;
    video {
      width: 100%;
      height: 100%;
      object-fit: fill;
    }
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
  border-bottom: 10px solid red;
}
</style>
