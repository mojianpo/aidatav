<template>
  <div class="quankv-chart"
       ref="quankvElement"
       @mousemove="uimouseenter($event)">
        <div class="quankv-wrap">
          <div class="first" :style="firstBgStyle(firstData,-1)">
            <div class="first-quan" :style="firstQuanBgStyle(firstData,-1)"></div>
            <div class="first-huan" v-if="showCenterHuan">
                <ec ref="ec" />
            </div>
            <div class="flex" @mousemove="mousemove(firstData,$event)"  @mouseout="mouseleave(firstData,$event)" :style="firstStyle(firstData,-1)"   @click="interaction(firstData,-1,$event)">
              <span> {{getLabel(firstData)}} </span>
              <span :style="valueStyle(firstData,-1,1)">{{getValue(firstData)}} </span>
               <span> {{subtitle}} </span>
            </div>
          </div>

          <div class="others" v-for="(item,index) in datas" :key="getLabel(item) +index" :style="othersBgStyle(item,index)">
            <div class="quan" :style="othersQuanBgStyle(item,index)"></div>
            <div class="flex" @mousemove="mousemove(item,$event)"  @mouseout="mouseleave(item,$event)" :style="othersStyle(item,index)"   @click="interaction(item,index,$event)">
              <span> {{getLabel(item)}} </span>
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
import { numberGolbalFormat } from '@/utils/index.js'
import DigitalFlop from '@/components/DigitalFlop/index.vue'
import autoResize from '@/mixin/autoResize'
import colorSrc from '@/utils/colorSrc.js'
import guangqiu from '@/assets/images/guangqiu.png'
import ec from '@/components/Echarts/index'

export default {
  name: 'quankvChart',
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
      ref: 'quankvElement',
      posArr: [
        { top: '20%', left: '35%' }, { top: '18%', right: '20%' }, { top: '35%', left: '15%' }, { top: '50%', right: '10%' }, { top: '65%', left: '20%' }, { top: '75%', right: '15%' }
      ]
    }
  },
  computed: {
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
            color = this.dataParam.obj.valueColor
          }
          style['font-size'] = this.dataParam.obj.valuefontSize * s + 'px'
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
          let rh = this.dataParam.obj.rowheight
          style['width'] = rh + 'px'
          style['height'] = rh + 'px'
          style['margin-left'] = -rh / 2 + 'px'
          style['margin-top'] = -rh / 2 + 'px'
          style['background-image'] = 'url(' + guangqiu + ')'
        }

        return style
      }
    },
    firstQuanBgStyle () {
      return function (item, index) {
        let style = {}
        style['z-index'] = 1
        if (this.dataParam && this.dataParam.obj) {
          if (this.dataParam.obj.animate) {
            style['animation-name'] = 'toscale3'
            style['animation-duration'] = '10s'
            style['animation-timing-function'] = 'linear'
            style['animation-iteration-count'] = 'infinite'
          }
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
          style['font-size'] = this.dataParam.obj.fontSize + 'px'
          style['color'] = this.dataParam.obj.color
        }
        return style
      }
    },
    othersBgStyle () {
      return function (item, index) {
        let p = this.posArr[index % this.posArr.length]
        let style = JSON.parse(JSON.stringify(p))
        style['z-index'] = 0
        style['cursor'] = 'pointer'
        if (this.dataParam && this.dataParam.obj && this.dataParam.obj.bgcolors) {
          let bgcolors = this.dataParam.obj.bgcolors.split(';')
          let bgc = ''
          if (bgcolors && bgcolors.length > (index)) {
            bgc = bgcolors[index]
          }
          if (!bgc) {
            bgc = colorSrc.randomColor()
          }
          if (bgc.indexOf('#') === 0) {
            bgc = bgc + '66'
          }
          style['border'] = '1px solid ' + bgc
          let rh = this.dataParam.obj.rowheight * 0.6
          style['width'] = rh + 'px'
          style['height'] = rh + 'px'
          style['margin-left'] = -rh / 2 + 'px'
          style['margin-top'] = -rh / 2 + 'px'
        }

        return style
      }
    },
    othersQuanBgStyle () {
      return function (item, index) {
        let style = {}
        style['z-index'] = 1
        if (this.dataParam && this.dataParam.obj && this.dataParam.obj.bgcolors) {
          let bgcolors = this.dataParam.obj.bgcolors.split(';')
          let bgc = ''
          if (bgcolors && bgcolors.length > (index)) {
            bgc = bgcolors[index]
          }
          if (!bgc) {
            bgc = colorSrc.randomColor()
          }
          style['border'] = this.dataParam.obj.border + 'px solid ' + bgc
          style['background-color'] = this.dataParam.obj.fillColor
          if (this.dataParam.obj.animate) {
            style['animation-name'] = 'toscale3'
            style['animation-duration'] = '10s'
            style['animation-timing-function'] = 'linear'
            style['animation-iteration-count'] = 'infinite'
            style['animation-delay'] = (Math.floor(Math.random() * 20) + 1) + 's'
          }
        }

        return style
      }
    },
    othersStyle () {
      return function (item, index) {
        let style = {}
        style['z-index'] = 1
        if (this.dataParam && this.dataParam.obj) {
          style['font-size'] = this.dataParam.obj.fontSize * 0.7 + 'px'
          style['color'] = this.dataParam.obj.color
        }
        return style
      }
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.quankvElement) {
      this.$refs.quankvElement.innerHTML = ''
    }
  },
  watch: {},
  components: {
    DigitalFlop,
    ec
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
            this.posArr = pa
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
    onResize () {

    }
  }
}
</script>

<style lang="scss" scoped>
.quankv-chart {
  width: 100%;
  height: 100%;
  position: relative;
  z-index: 1;

  .quankv-wrap{
    width: 100%;
    height: 100%;
    position: relative;
    z-index: 1;
  }
.first{
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 2;
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  background-position: center center;
  background-size: 100%;
  background-repeat: no-repeat;
  background-position: center;
  .first-quan{
    position: absolute;
    z-index: 0;
     width: 100%;
     height: 100%;
     transform: scale(0.8);
     border-radius: 50%;
  }
  .first-huan{
    position: absolute;
    z-index: 1;
    width: 80%;
    height: 80%;
    border-radius: 50%;

  }
  .flex{
    position: absolute;
    display: flex;
    z-index: 2;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 100%;
    width: 100%;
    overflow: hidden;
    span{
      padding: 5px;
    }
  }
}

.others{
  position: absolute;
  z-index: 2;
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  .quan{
    position: absolute;
    top: 0;
    left: 0;
     width: 100%;
     height: 100%;
     transform: scale(0.8);
     border-radius: 50%;
     z-index: 1;
  }
  .flex{
    position: absolute;
    top: 0;
    left: 0;
    display: flex;
    z-index: 2;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 100%;
    width: 100%;
    overflow: hidden;
    span{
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

</style>
