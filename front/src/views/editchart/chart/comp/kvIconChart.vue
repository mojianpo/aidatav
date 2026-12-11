<template>
  <div
    class="kvicon-chart"
    ref="kviconElement"
    @mousemove="uimouseenter($event)"
    @scroll="upp"
  >
    <ul
      class="kvicon-ul"
      ref="ul-container"
      :style="{ height: boxHeight + 'px', top: topOffset + 'px' }"
    >
      <li
        class="li"
        v-for="(item, index) in sliceData"
        :key="index"
        :style="listyle(item, index)"
      >
        <div
          class="item"
          :style="itemstyle(item)"
          @click="interaction(item, $event)"
        >
          <div class="item_icon" :style="{ width: iconPercent + '%' }">
            <el-image
              class="image"
              :src="getIcon(item, index)"
              :style="imagestyle"
              fit="fill"
            >
              <span slot="error"></span>
            </el-image>
          </div>
          <div class="item_content" :style="{ width: 100 - iconPercent + '%' }">
            <div
              class="value"
              :style="valuestyle(item, index)"
              :key="index + '_kviconvalue_' + radKey"
            >
              {{ getValue(item, index)
              }}<span :style="unitstyle(item, index)">{{ getUnit(item) }}</span>
            </div>
            <div
              class="label"
              :style="labelstyle(item, index)"
              :key="index + '_kviconlabel_' + radKey"
            >
              {{ getLabel(item, index) }}
            </div>
          </div>
        </div>
      </li>
    </ul>

    <div class="tooltip" ref="tooltip" style="opacity: 0"></div>
  </div>
</template>

<script>
/*eslint-disable */
import * as d3 from 'd3'
import { formatBg, numberGolbalFormat } from '@/utils/index.js'
import { conflictColor } from '@/utils/commonDataConverter'
import autoResize from '@/mixin/autoResize'
import { deepMerge, deepClone } from '@/utils/index'

import kvicon from '@/assets/images/kvicon.svg'

export default {
  name: 'kvIcon',
  mixins: [autoResize],
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      },
    },
  },
  data() {
    return {
      radKey: 0,
      defaultConfig: {},
      dataParam: {},
      tooltip: null,
      x: 0,
      y: 0,
      ref: 'kviconElement',
      rowHeight: 70,
      offset: 0,
      offsetIndex: 0,
      sliceData: [],
      offsetW: '',
      offsetH: '',
      boxHeight: '',
      autoScroll: false,
      seI: null,
    }
  },
  computed: {
    topOffset() {
      let num = 0
      if (this.dataParam && this.dataParam.obj) {
        num = this.dataParam.obj.topOffset
      }
      return num
    },
    iconPercent() {
      let num = 0
      if (this.dataParam && this.dataParam.obj) {
        num = this.dataParam.obj.iconPercent
      }
      return num
    },
    imagestyle() {
      let style = {}

      if (!this.dataParam || !this.dataParam.obj) {
        return style
      }
      let h = this.dataParam.obj.rowheight || 100
      style['width'] = h / 1.7 + 'px'
      style['height'] = h / 1.7 + 'px'
      style['border-radius'] = '50%'
      style['padding-right'] = '15px'
      return style
    },
    itemstyle() {
      return function (item) {
        let style = {}
        if (!this.dataParam || !this.dataParam.obj) {
          return style
        }
        let borderwidth = this.dataParam.obj.borderwidth
        let borderRadius = this.dataParam.obj.borderRadius
        let bordercolor =
          this.dataParam.obj.bordercolor || 'rgba(241, 244, 245, 1)'
        style['border'] = borderwidth + 'px solid ' + bordercolor
        style['border-radius'] = borderRadius + 'px'

        let bgangle = this.dataParam.obj.bgangle
        let bgstartcolor = this.dataParam.obj.bgstartcolor
        let bgendcolor = this.dataParam.obj.bgendcolor
        if (item._startcolor) {
          bgstartcolor = item._startcolor
        }
        if (item._endcolor) {
          bgendcolor = item._endcolor
        }

        style[
          'background-image'
        ] = `linear-gradient(${bgangle}deg, ${bgstartcolor} 0%, ${bgendcolor} 100%)`

        if (item._shineAble) {
          style['animation'] = 'opacityShine 2s'
          style['animation-iteration-count'] = 'infinite'
        }

        return style
      }
    },
    listyle() {
      return function (item, index) {
        let style = {}
        if (!this.dataParam || !this.dataParam.obj) {
          return style
        }
        let cc = this.dataParam.obj.columncount || 3
        let h = this.dataParam.obj.rowheight || 100
        style['width'] = 100 / cc + '%'
        style['height'] = h + 'px'
        style['display'] = 'flex'
        // 给每个li设置设置top值并保持每行的top值一致
        style['top'] = Math.floor((index + this.offsetIndex) / cc) * h + 'px'
        // 每行第一个不设置其left值，第二个至第columncount-1个设置其对应left的值
        if (index % cc === 0) {
        } else {
          style['left'] =
            (index % cc) * (this.$refs[this.ref].offsetWidth / cc) + 'px'
        }
        style['cursor'] = this.clickable ? 'pointer' : 'auto'

        return style
      }
    },

    labelstyle() {
      return function (item, index) {
        let style = {}
        if (!this.dataParam || !this.dataParam.obj) {
          return style
        }
        let labelfontSize = this.dataParam.obj.labelfontSize || 12
        let labelcolor =
          this.dataParam.obj.labelcolor || 'rgba(102, 102, 102, 1)'

        let align = this.dataParam.obj.labelAlgin
        style['font-size'] = labelfontSize + 'px'
        style['color'] = labelcolor

        let a = conflictColor(
          this.dataParam.obj.valueName,
          item[this.dataParam.obj.valueName],
          index,
          this.dataParam.obj.cfarr,
          this.dataParam.obj.json
        )
        if (a) {
          style['color'] = a
        }
        style['justify-content'] = align

        return style
      }
    },
    valuecolor() {
      return function (item, index) {
        if (!this.dataParam || !this.dataParam.obj) {
          return '#ff0000'
        }
        let color = this.dataParam.obj.valuecolor || '#ff0000'
        let a = conflictColor(
          this.dataParam.obj.valueName,
          item[this.dataParam.obj.valueName],
          index,
          this.dataParam.obj.cfarr,
          this.dataParam.obj.json
        )
        if (a) {
          color = a
        }

        return color
      }
    },
    valuestyle() {
      return function (item, index) {
        let style = {}
        if (!this.dataParam || !this.dataParam.obj) {
          return style
        }
        let valuefontSize = this.dataParam.obj.valuefontSize || 12
        let valueColor = this.dataParam.obj.valuecolor || '#333'
        style['font-size'] = valuefontSize + 'px'
        style['color'] = valueColor
        if (this.dataParam.obj.ledAble) {
          style['font-family'] = 'lcd'
        } else {
          style['line-height'] = valuefontSize * 1.5 + 'px'
        }

        style['justify-content'] = this.dataParam.obj.valueAlign

        return style
      }
    },
    unitstyle() {
      return function (item, index) {
        let style = {}
        if (!this.dataParam || !this.dataParam.obj) {
          return style
        }
        let valuefontSize = this.dataParam.obj.valuefontSize || 12
        style['font-size'] = valuefontSize / 2 + 'px'
        style['margin-bottom'] = '-1px'

        return style
      }
    },
  },
  beforeDestroy() {
    this.dataParam = {}
    if (this.$refs.kviconElement) {
      this.$refs.kviconElement.innerHTML = ''
    }
    if (this.seI) {
      window.clearInterval(this.seI)
      this.seI = null
    }
    window.removeEventListener('resize', this.resizeWin, false)
    this.$refs[this.ref].removeEventListener(
      'mouseover',
      this.mouseoverEventFun,
      false
    )
    this.$refs[this.ref].removeEventListener(
      'mouseleave',
      this.mouseleaveEventFun,
      false
    )
  },
  watch: {},
  components: {},
  created() {
    window.addEventListener('resize', this.resizeWin, false)
  },
  mounted() {
    this.tooltip = d3.select(this.$refs.tooltip)
  },
  methods: {
    interaction(item, event) {
      let label = this.dataParam.obj.labelName
      let value = item[label]
      let pos = {
        x:
          event.clientX -
          this.$refs[this.ref].getBoundingClientRect().left +
          10,
        y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top,
      }
      this.rightMenu(label, value, pos, item)
    },
    beforerightMenu(item) {
      if (this.dataParam) {
        if (this.dataParam.beforerightMenu) {
          this.dataParam.beforerightMenu(this.$refs.commonElement, item)
        }
      }
    },
    rightMenu(label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    uimouseenter(e) {
      this.x = e.currentTarget.getBoundingClientRect().left
      this.y = e.currentTarget.getBoundingClientRect().top
    },
    getLabel(item, index) {
      let name = this.dataParam.obj.labelName
      return item[name]
    },
    getIcon(item, index) {
      let icon = item[this.dataParam.obj.iconName] || ''
      let name = item[this.dataParam.obj.labelName] || ''
      let value = item[this.dataParam.obj.valueName]
      if (!icon || (icon === 'undefined') | (icon === 'null')) {
        icon = kvicon
      } else {
        icon = formatBg(icon)
      }
      if (this.dataParam.obj.iconJs) {
        try {
          let iconJs = this.dataParam.obj.iconJs
          if (iconJs.indexOf('return ') === -1) {
            iconJs = 'return ' + js
          }
          let func = new Function(
            'name',
            'value',
            'icon',
            'row',
            'data',
            iconJs
          )
          let vv = func(name, value, icon, item, item)
          if (vv) {
            icon = formatBg(vv)
          }
        } catch (e) {
          // TODO
        }
      }
      return icon
    },
    getValue(item, index) {
      let name = this.dataParam.obj.valueName
      let v = item[name]
      if (v === null || v === undefined || v === 'undefined') {
        v = ''
      }
      if (this.dataParam.obj.formatterNum) {
        // v = d3.format(',')(v)
        v = numberGolbalFormat(this.dataParam.obj.formatterNum, v)
      }

      return v
    },
    getUnit(item, index) {
      let unit = this.dataParam.obj.unit || ''
      if (unit && unit.indexOf(',') >= 0) {
        let arr = unit.split(',')
        if (arr.length > index) {
          unit = arr[index]
        }
      }
      return unit
    },
    mousemove(item, e) {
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
    mouseleave() {
      this.tooltip.style('opacity', 0)
    },
    disposeDom() {
      if (this.dataParam && this.dataParam.disposeDom) {
        this.dataParam.disposeDom()
      }
    },
    resizeWin() {
      if (this.dataParam && this.dataParam.init) {
        this.dataParam.init()
        // 改变组件大小时重新计算显示li的数量
        this.upp()
      }
    },
    loadChart(dataParam) {
      this.radKey++
      this.dataParam = dataParam
      if (this.dataParam) {
        if (this.dataParam.init) {
          this.dataParam.init(
            this.$refs.commonElement,
            this.mode,
            dataParam.themeId
          )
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
      this.autoScroll = this.mergedConfig.autoScroll
      this.calcData()
      if (this.autoScroll) {
        this.$nextTick(() => {
          this.autoScrollY()
          this.$refs[this.ref].removeEventListener(
            'mouseover',
            this.mouseoverEventFun,
            false
          )
          this.$refs[this.ref].removeEventListener(
            'mouseleave',
            this.mouseleaveEventFun,
            false
          )
          this.$refs[this.ref].addEventListener(
            'mouseover',
            this.mouseoverEventFun,
            false
          )
          this.$refs[this.ref].addEventListener(
            'mouseleave',
            this.mouseleaveEventFun,
            false
          )
        })
      } else {
        if (this.seI) {
          window.clearInterval(this.seI)
          this.seI = null
        }
      }
    },
    mouseoverEventFun() {
      if (this.seI) {
        window.clearInterval(this.seI)
        this.seI = null
      }
    },
    mouseleaveEventFun() {
      if (this.autoScroll) {
        this.autoScrollY()
      }
    },
    autoScrollY() {
      if (this.seI) {
        window.clearInterval(this.seI)
        this.seI = null
      }
      this.seI = setInterval(() => {
        let refContainer = this.$refs[this.ref] || null
        if (refContainer) {
          if (
            refContainer &&
            refContainer.scrollHeight -
              (refContainer.scrollTop + refContainer.clientHeight) <
              1
          ) {
            refContainer.scrollTop = 0
          }
          refContainer.scrollTop += 1
        }
      }, 100)
    },
    updateStyle(themeId) {
      this.dataParam['themeId'] = themeId
      this.disposeDom()
      this.loadChart(this.dataParam)
    },
    upp() {
      if (this.$refs[this.ref]) {
        this.offset = this.$refs[this.ref].scrollTop || 0
        // 每次滚动时重新计算
        this.calcData()
      }
    },
    calcData() {
      // 获取arrayList数据
      let data = this.dataParam.data || []
      this.rowHeight = this.mergedConfig.rowheight || 70
      // 获取当前组件内容宽度并赋值
      this.offsetW = this.$refs['kviconElement'].offsetWidth
      // 获取当前组件内容高度并赋值
      this.offsetH = this.$refs['kviconElement'].offsetHeight
      // 计算当前高度能放几个li
      let count =
        Math.ceil(this.offsetH / this.rowHeight) * this.mergedConfig.columncount
      // 计算滚动后当前可是区域内第一个li的索引
      let index =
        Math.floor(this.offset / this.rowHeight) * this.mergedConfig.columncount
      // 将box的索引赋值给offsetIndex
      this.offsetIndex = index
      // 计算大容器（ul）的实际高度
      this.boxHeight =
        (data.length * this.rowHeight) / this.mergedConfig.columncount
      // 将处理过的数组赋值
      this.sliceData = data.slice(index, count * 2 + index)
    },
  },
}
</script>

<style lang="scss" scoped>
.kvicon-chart {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  overflow-y: auto;
  overflow-x: hidden;
  z-index: 1;
  // margin-top: 37px;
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
.kvicon-ul {
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  .li {
    float: left;
    padding: 5px;
    list-style: none;
    position: absolute;
    .item {
      width: 100%;
      height: 100%;
      border: 1px solid #f1f4f5;
      border-radius: 4px;
      display: flex;
      align-items: stretch;
      justify-content: center;
      flex-direction: column;
      flex-wrap: wrap;
      .item_icon {
        height: 100%;
        display: flex;
        align-items: flex-end;
        justify-content: center;
        flex-direction: column;
        flex-wrap: nowrap;
      }
      .item_content {
        flex: 1;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: flex-start;
        flex-direction: row;
        flex-wrap: wrap;
        .label {
          margin: 0;
          padding: 0;
          white-space: nowrap;
          width: 100%;
          height: 45%;
          overflow: hidden;
          justify-content: flex-start;
          align-items: flex-start;
          display: flex;
        }
        .value {
          margin: 0;
          padding: 0;
          white-space: nowrap;
          width: 100%;
          height: 55%;
          overflow: hidden;
          justify-content: flex-start;
          align-items: flex-end;
          display: flex;
          font-weight: 500;
          padding-bottom: 5px;
        }
      }
    }
  }
}
</style>
