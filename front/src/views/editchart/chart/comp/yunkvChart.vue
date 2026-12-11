<template>
  <div class="yunkv-chart"
       ref="yunkvElement"
       @mousemove="uimouseenter($event)">

       <div class="text0" :style="firstBgStyle(firstData,-1)">

        </div>
       <div class="text1" :style="firstStyle(firstData,-1)"   @click="interaction(firstData,-1,$event)">
          <div class="flex" @mousemove="mousemove(firstData,$event)"  @mouseout="mouseleave(firstData,$event)">
             <span> {{getLabel(firstData)}} </span>
             <span :style="valueStyle(firstData,0)">{{getValue(firstData)}} </span>
          </div>
        </div>

         <div class="line">
              <div class="line-text-c" v-for="(item,index) in datas" :key="'bg_' +index" :style="bgStyle(item,index)"  >
              </div>
              <div class="line-text-c" v-for="(item,index) in datas" :key="index" :style="subLineStyle(item,index)"  @click="interaction(item,index,$event)" @mousemove="mousemove(item,$event)"  @mouseout="mouseleave(item,$event)">
                <div class="flex" @mouseout="mouseleave(item,$event)" @mousemove="mousemove(item,$event)">
                <span> {{getLabel(item)}} </span>
                <span :style="valueStyle(item,0)">{{getValue(item)}} </span>
                </div>
              </div>
         </div>

    <div class="tooltip"
         ref="tooltip"
         style="opacity: 0;">
    </div>
  </div>
</template>

<script>
import * as d3 from 'd3'
import { formatBg, numberGolbalFormat, urlImageToBase64 } from '@/utils/index.js'
import DigitalFlop from '@/components/DigitalFlop/index.vue'
import autoResize from '@/mixin/autoResize'
import yun from '@/assets/images/yun.png'

export default {
  name: 'yunkvChart',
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
      ref: 'yunkvElement',
      posArr: [
        { top: '50%', left: '5%' }, { top: '50%', right: '5%' }, { top: '10%', left: '15%' }, { top: '10%', right: '15%' }, { top: '35%', left: '38%' }, { top: '35%', left: '1%' }, { top: '35%', right: '1%' }
      ]
    }
  },
  computed: {
    valueStyle () {
      return function (item, index) {
        let style = {}

        let color = item._color || ''
        let shineAble = item._shineAble
        if (color) {
          style['color'] = color
        }
        style['font-weight'] = 500
        if (shineAble) {
          style['animation'] = 'opacityShine 2s'
          style['animation-iteration-count'] = 'infinite'
        }
        return style
      }
    },
    firstBgStyle () {
      return function (item, index) {
        let style = {}
        style['border'] = '1px solid'
        let bg = yun
        if (this.dataParam && this.dataParam.obj) {
          if (this.dataParam.obj.icon) {
            bg = formatBg(this.dataParam.obj.icon)
            if (bg.indexOf('http:') === 0) {
              bg = urlImageToBase64(bg)
            }
          }
          let rh = this.dataParam.obj.rowheight
          style['width'] = rh * 1.62 + 'px'
          style['height'] = rh + 'px'
          style['margin-left'] = -rh * 1.62 / 2 + 'px'
          if (this.dataParam.obj.animate) {
            style['animation-name'] = 'rotate-f'
            style['animation-duration'] = '10s'
            style['animation-timing-function'] = 'linear'
            style['animation-iteration-count'] = 'infinite'
          }
        }
        if (bg.startsWith('linear')) {
          style['border-image'] = bg
        } else {
          style['border-image'] = 'url(' + bg + ') 1 fill'
        }
        return style
      }
    },
    firstStyle () {
      return function (item, index) {
        let style = {}
        if (this.dataParam && this.dataParam.obj) {
          let rh = this.dataParam.obj.rowheight
          style['font-size'] = this.dataParam.obj.fontSize + 'px'
          style['color'] = this.dataParam.obj.color
          style['width'] = rh * 1.62 + 'px'
          style['height'] = rh + 'px'
          style['margin-left'] = -rh * 1.62 / 2 + 'px'
        }
        return style
      }
    },
    bgStyle () {
      return function (item, index) {
        let p = this.posArr[index % this.posArr.length]
        let style = JSON.parse(JSON.stringify(p))
        style['border'] = '1px solid'
        let bg = yun
        style['z-index'] = 1
        if (this.dataParam && this.dataParam.obj) {
          if (this.dataParam.obj.icon) {
            bg = formatBg(this.dataParam.obj.icon)
            if (bg.indexOf('http:') === 0) {
              bg = urlImageToBase64(bg)
            }
          }
          let rh = this.dataParam.obj.rowheight * 0.7
          style['width'] = rh * 1.62 + 'px'
          style['height'] = rh + 'px'
          if (this.dataParam.obj.animate) {
            style['animation-name'] = 'rotate-f'
            style['animation-duration'] = '10s'
            style['animation-timing-function'] = 'linear'
            style['animation-iteration-count'] = 'infinite'
          }
        }
        if (bg.startsWith('linear')) {
          style['border-image'] = bg
        } else {
          style['border-image'] = 'url(' + bg + ') 1 fill'
        }
        return style
      }
    },
    subLineStyle () {
      return function (item, index) {
        if (index >= this.posArr.length) {
          return { display: 'none' }
        }
        let p = this.posArr[index]
        let style = JSON.parse(JSON.stringify(p))
        style['z-index'] = 1
        if (this.dataParam && this.dataParam.obj) {
          let rh = this.dataParam.obj.rowheight * 0.7
          style['width'] = rh * 1.62 + 'px'
          style['height'] = rh + 'px'
          style['font-size'] = this.dataParam.obj.fontSize * 0.8 + 'px'
          style['color'] = this.dataParam.obj.color
        }

        return style
      }
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.yunkvElement) {
      this.$refs.yunkvElement.innerHTML = ''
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
      this.calcData()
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
.yunkv-chart {
  width: 100%;
  height: 100%;
  position: relative;
  z-index: 1;
.text0{
  position: absolute;
  bottom: 30px;
  left: 50%;
  z-index: 2;
  cursor: pointer;
}
.text1{
  position: absolute;
  bottom: 30px;
  left: 50%;
  z-index: 3;
  cursor: pointer;
}
 .line {
  position: absolute;
  width: 100%;
  height: 100%;
  text-align: center;
  top: 0;
  left: 0;
  z-index: 2;
}
.line-text-c {
  position: absolute;
  display: inline-block;
  white-space: nowrap;
  text-align: left;
  cursor: pointer;
}
.flex{
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
  width: 100%;
  padding-top: 20px;
  overflow: hidden;
  span{
    padding: 5px;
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
