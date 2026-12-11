<template>
  <div class="rczhibiao-chart"
       :ref="ref"
       @mousemove="uimouseenter($event)">

    <div class="rc"
         :style="rcstyle">

      <div class="rcitem"
           :style="rcitemstyle(item)"
           v-for="(item,index) in dataParam.data"
           :key="index"
           @click="interaction(item,$event)">
        <div :style="valuestyle(item, index)"
             :title="getValue(item)">
          {{getValue(item)}}
        </div>
        <div :style="labelstyle(item)"
             :title="getLabel(item)">{{getLabel(item)}}</div>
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
import { formatBg, numberGolbalFormat } from '@/utils/index.js'
import pan from '@/assets/images/pan.png'
import { conflictColor } from '@/utils/commonDataConverter'
import autoResize from '@/mixin/autoResize'
import { deepMerge, deepClone } from '@/utils/index'

export default {
  name: 'rczhibiaoChart',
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
      radKey: 0,
      defaultConfig: {
      },
      dataParam: {},
      tooltip: null,
      x: 0,
      y: 0,
      ref: 'rczhibiaoElement'
    }
  },
  computed: {
    rcstyle () {
      let style = {}
      if (!this.dataParam || !this.dataParam.obj) {
        return style
      }
      let rclayouttype = this.dataParam.obj.rclayouttype
      if (!rclayouttype || rclayouttype === 'r') {
        style['flex-direction'] = 'row'
      } else {
        style['flex-direction'] = 'column'
      }

      return style
    },
    rcitemstyle () {
      return function (item) {
        let style = {}
        if (!this.dataParam || !this.dataParam.obj) {
          return style
        }
        let count = 1
        if (this.dataParam.data) {
          count = this.dataParam.data.length || 1
        }
        let rclayouttype = this.dataParam.obj.rclayouttype
        if (!rclayouttype || rclayouttype === 'r') {
          style['width'] = 100 / count + '%'
          style['flex-direction'] = 'row'
        } else {
          style['height'] = 100 / count + '%'
          style['flex-direction'] = 'column'
        }
        style['display'] = 'flex'
        style['cursor'] = this.clickable ? 'pointer' : 'auto'
        let bgicon = ''
        if (this.dataParam.obj) {
          bgicon = this.dataParam.obj.bgicon || ''
        }
        if (bgicon) {
          bgicon = formatBg(bgicon)
        }
        if (!bgicon) {
          bgicon = pan
        }

        if (bgicon.startsWith('linear')) {
          style['background-image'] = bgicon
        } else {
          style['background-image'] = 'url(' + bgicon + ')'
        }
        return style
      }
    },
    labelstyle () {
      return function (item, index) {
        let style = {}
        if (!this.dataParam || !this.dataParam.obj) {
          return style
        }
        let rclayouttype = this.dataParam.obj.rclayouttype
        let labelfontSize = this.dataParam.obj.labelfontSize || 12
        let labelpos = this.dataParam.obj.labelpos || 0
        let labelpos1 = this.dataParam.obj.labelpos1 || 0
        let labelcolor = this.dataParam.obj.labelcolor || 'rgba(102, 102, 102, 1)'
        style['font-size'] = labelfontSize + 'px'
        style['line-height'] = labelfontSize * 1.5 + 'px'
        style['color'] = labelcolor
        let a = conflictColor(this.dataParam.obj.valueName, item[this.dataParam.obj.valueName], index, this.dataParam.obj.cfarr, this.dataParam.obj.json)
        if (a) {
          style['color'] = a
        }
        style['position'] = 'absolute'
        style['flex'] = 1
        if (!rclayouttype || rclayouttype === 'r') {
          style['top'] = labelpos + '%'
          if (labelpos1) {
            style['left'] = labelpos1 + '%'
          }
        } else {
          style['left'] = labelpos + '%'
          if (labelpos1) {
            style['top'] = labelpos1 + '%'
          }
        }
        return style
      }
    },
    valuestyle () {
      return function (item, index) {
        let style = {}
        if (!this.dataParam || !this.dataParam.obj) {
          return style
        }
        let valuefontSize = this.dataParam.obj.valuefontSize || 12
        let valuepos = this.dataParam.obj.valuepos || 0
        let valuepos1 = this.dataParam.obj.valuepos1 || 0
        style['font-size'] = valuefontSize + 'px'
        if (this.dataParam.obj.ledAble) {
        } else {
          style['line-height'] = valuefontSize * 1.5 + 'px'
        }
        let shineAble = item._shineAble

        if (shineAble) {
          style['animation'] = 'opacityShine 2s'
          style['animation-iteration-count'] = 'infinite'
        }
        let rclayouttype = this.dataParam.obj.rclayouttype
        let color = this.dataParam.obj.valuecolor || '#ff0000'
        let a = conflictColor(this.dataParam.obj.valueName, item[this.dataParam.obj.valueName], index, this.dataParam.obj.cfarr, this.dataParam.obj.json)
        if (a) {
          color = a
        }
        let cc = item._color || ''
        if (cc) {
          color = cc
        }
        style['color'] = color
        style['position'] = 'absolute'
        style['flex'] = 1
        if (!rclayouttype || rclayouttype === 'r') {
          style['top'] = valuepos + '%'
          if (valuepos1) {
            style['left'] = valuepos1 + '%'
          }
        } else {
          style['left'] = valuepos + '%'
          if (valuepos1) {
            style['top'] = valuepos1 + '%'
          }
        }
        if (this.dataParam.obj.valueanimate) {
          style['animation'] = 'shangxiacuan 1.3s ease-in-out 2.7s infinite alternate'
        }
        return style
      }
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.rczhibiaoElement) {
      this.$refs.rczhibiaoElement.innerHTML = ''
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
    interaction (item, event) {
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
      let name = this.dataParam.obj.labelName
      return item[name]
    },
    getValue (item, index) {
      let name = this.dataParam.obj.valueName
      let v = item[name]
      if (v === null || v === undefined || v === 'undefined') {
        v = ''
      }
      if (this.dataParam.obj.formatterNum) {
        // v = d3.format(',')(v)
        v = numberGolbalFormat(this.dataParam.obj.formatterNum, v)
      }
      let unit = this.dataParam.obj.unit || ''
      if (unit && unit.indexOf(',') >= 0) {
        let arr = unit.split(',')
        if (arr.length > index) {
          unit = arr[index]
        }
      }
      return v + unit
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
      this.radKey++
      this.dataParam = dataParam
      if (this.dataParam) {
        if (this.dataParam.init) {
          this.dataParam.init(this.$refs.commonElement, this.mode, dataParam.themeId)
        }
        let { defaultConfig } = this
        this.mergedConfig = deepMerge(
          deepClone(defaultConfig, true),
          this.dataParam.obj || {}
        )
        if (this.mergedConfig.emitKey && this.mergedConfig.emitKey.length > 0) {
          this.clickable = true
        }
      }
    },
    updateStyle (themeId) {
      this.dataParam['themeId'] = themeId
      this.disposeDom()
      this.loadChart(this.dataParam)
    }
  }
}
</script>

<style lang="scss" scoped>
.rczhibiao-chart {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  overflow: auto;
  z-index: 1;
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
.rc {
  width: 100%;
  height: 100%;
  display: flex;
  font-family: lcd;
  .rcitem {
    background-position-y: center;
    background-size: 100%;
    height: 100%;
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    flex: 1;
    background-repeat: no-repeat;
    position: relative;
  }
}
</style>
