<template>
  <div class="vpi-chart"
       ref="vpiElement"
       @mousemove="uimouseenter($event)">
    <ul class="vpi-ul">
      <li class="li"
          v-for="(item,index) in dataParam.data"
          :key="index"
          :style="listyle(item)">
        <div class="item"
             :style="itemstyle" @click="interaction(item,$event)">
          <div class="label"
               :style="labelstyle(item, index)">{{getLabel(item)}}</div>
          <div class="value"
               :style="valuestyle(item,index)">
            <digital-flop :themeId="dataParam.themeId"
                          :fontSize="dataParam.obj.valuefontSize"
                          :color="valuecolor(item,index)"
                          :weimincount="dataParam.obj.weimincount"
                          :value="getValue(item)"
                          :ledAble="dataParam.obj.ledAble"
                          :height="dataParam.obj.rowheight/ 2">
            </digital-flop>

          </div>
        </div>
      </li>
    </ul>

    <div class="tooltip"
         ref="tooltip"
         style="opacity: 0;">
    </div>
  </div>
</template>

<script>
import * as d3 from 'd3'
import { numberGolbalFormat } from '@/utils/index.js'
import DigitalFlop from '@/components/DigitalFlop/index.vue'
import { conflictColor } from '@/utils/commonDataConverter'
import autoResize from '@/mixin/autoResize'

export default {
  name: 'vpiChart',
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
      dataParam: {},
      tooltip: Object,
      ref: 'vpiElement',
      x: 0,
      y: 0
    }
  },
  computed: {
    valuecolor () {
      return function (item, index) {
        let color = this.dataParam.obj.valuecolor || '#ff0000'
        let a = conflictColor(item.name, item.value, index, this.dataParam.obj.cfarr, this.dataParam.obj.json)
        if (a) {
          color = a
        }
        return color
      }
    },
    itemstyle () {
      let style = {}
      let borderwidth = this.dataParam.obj.borderwidth
      let bordercolor =
        this.dataParam.obj.bordercolor || 'rgba(241, 244, 245, 1)'
      style['border'] = borderwidth + 'px solid ' + bordercolor
      if (this.dataParam.obj.kvdirect === 'zy') {
        style['flex-direction'] = 'row'
      } else {
        style['flex-direction'] = 'column'
      }

      return style
    },
    listyle () {
      return function (item) {
        let style = {}
        let cc = this.dataParam.obj.columncount || 3
        let h = this.dataParam.obj.rowheight || 100
        style['width'] = 100 / cc + '%'
        style['height'] = h + 'px'
        return style
      }
    },
    labelstyle () {
      return function (item, index) {
        let style = {}
        let labelfontSize = this.dataParam.obj.labelfontSize || 12
        let labelcolor =
          this.dataParam.obj.labelcolor || 'rgba(102, 102, 102, 1)'
        style['font-size'] = labelfontSize + 'px'
        style['line-height'] = labelfontSize * 1.5 + 'px'
        style['color'] = labelcolor
        let a = conflictColor(item.name, item.value, index, this.dataParam.obj.cfarr, this.dataParam.obj.json)
        if (a) {
          style['color'] = a
        }
        if (this.dataParam.obj.kvdirect === 'zy') {
          style['text-align'] = 'right'
          style['width'] = '50%'
        } else {
          style['text-align'] = 'center'
          style['width'] = '100%'
        }

        return style
      }
    },
    valuestyle () {
      return function (item, index) {
        let style = {}
        let valuefontSize = this.dataParam.obj.valuefontSize || 12
        style['font-size'] = valuefontSize + 'px'
        if (this.dataParam.obj.ledAble) {
        } else {
          style['line-height'] = valuefontSize * 1.5 + 'px'
        }
        if (this.dataParam.obj.kvdirect === 'zy') {
          style['text-align'] = 'left'
          style['width'] = '50%'
        } else {
          style['text-align'] = 'center'
          style['width'] = '100%'
        }
        return style
      }
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.vpiElement) {
      this.$refs.vpiElement.innerHTML = ''
    }
    window.removeEventListener('resize', this.resizeWin, false)
  },
  watch: {},
  components: {
    DigitalFlop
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
    getValue (item) {
      let name = this.dataParam.obj.valueName
      let v = item[name]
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
      this.dataParam = dataParam
      if (this.dataParam) {
        if (this.dataParam.init) {
          this.dataParam.init(
            this.$refs.commonElement,
            this.mode,
            dataParam.themeId
          )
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
.vpi-chart {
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
.vpi-ul {
  width: 100%;
  height: 100%;

  .li {
    float: left;
    padding: 5px;
    list-style: none;
    .item {
      width: 100%;
      height: 100%;
      border: 1px solid #f1f4f5;
      border-radius: 4px;
      display: flex;
      align-items: stretch;
      justify-content: center;
      .label {
        margin: 0;
        padding: 5px;
        align-self: center;
        white-space: nowrap;
        overflow: hidden;
      }
      .value {
        margin: 0;
        padding: 5px;
        align-self: center;
        white-space: nowrap;
        overflow: hidden;
      }
    }
  }
}
</style>
