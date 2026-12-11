<template>
  <div class="wuxing-chart"
       ref="wuxingElement">
    <div class="wc"
         :style="rootStyle">
      <div class="note"
           v-for="(item,index) in datas"
           :key="index"
           :style="listyle(item)">
        <div class="item"
             :style="itemstyle"
             @click="interaction(item,$event)">
          <div class="left"
               :style="leftStyle">
            <div class="icon"
                 :style="iconStyle(item)"></div>
          </div>
          <div class="leftborder"
               :style="leftborderStyle(item)"></div>
          <div class="right"
               :style="rightStyle">
            <div class="label"
                 :style="labelstyle(item,index)"
                 :title="item.name">{{item.name}}</div>
            <div class="value"
                 :style="valuestyle(item,index)">
              <star :size="xingSize"
                    :color="xingColor"
                    :LENGTH="xingtotal"
                    :activeColor="xingActiveColor"
                    :score="item.value || 0"></star>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { isMob, formatBg, urlImageToBase64 } from '@/utils/index.js'
import star from '@/components/Star/index.vue'
import autoResize from '@/mixin/autoResize'

export default {
  name: 'wuxingChart',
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
      datas: [],
      itemWidth: 100,
      rowheight: 100,
      ref: 'wuxingElement'
    }
  },
  computed: {
    shangxiaAble () {
      if (this.dataParam && this.dataParam.config) {
        return this.dataParam.config.labeldirect === 'shangxia'
      } else {
        return true
      }
    },
    xingSize () {
      if (this.dataParam && this.dataParam.config) {
        return this.dataParam.config.valuefontSize
      }
      return 14
    },
    xingColor () {
      if (this.dataParam && this.dataParam.config) {
        return this.dataParam.config.valuedefaultcolor
      }
      return '#ccc'
    },
    xingtotal () {
      if (this.dataParam && this.dataParam.config && this.dataParam.config.valuetotal) {
        return this.dataParam.config.valuetotal
      }
      return 5
    },
    xingActiveColor () {
      if (this.dataParam && this.dataParam.config) {
        return this.dataParam.config.valuecolor
      }
      return '#666'
    },
    leftStyle () {
      let style = {}
      let iconWZhanbi = 30
      if (this.dataParam && this.dataParam.config) {
        iconWZhanbi = this.dataParam.config.iconWZhanbi
      }
      if (this.dataParam && this.dataParam.config && this.dataParam.config.icon) {
        style['flex'] = '0 0 ' + iconWZhanbi + '%'
      } else {
        style['flex'] = '0 0 0%'
        style['display'] = 'none'
      }
      return style
    },
    rightStyle () {
      let style = {}
      let iconWZhanbi = 30
      if (this.dataParam && this.dataParam.config) {
        iconWZhanbi = this.dataParam.config.iconWZhanbi
      }
      if (this.dataParam && this.dataParam.config && this.dataParam.config.icon) {
        style['flex'] = '0 0 ' + (100 - iconWZhanbi) + '%'
      } else {
        style['flex'] = '0 0 98%'
      }
      if (this.shangxiaAble) {
        style['flex-direction'] = 'column'
      } else {
        style['flex-direction'] = 'row'
      }
      return style
    },
    rootStyle () {
      let style = {}
      style['height'] = '100%'
      if (this.dataParam && this.dataParam.config) {
        style['justify-content'] = this.dataParam.config.hdirect
        style['align-content'] = this.dataParam.config.vdirect
        style['align-items'] = this.dataParam.config.vdirect
      }
      return style
    },
    listyle () {
      return function (item) {
        let style = {}
        style['width'] = this.itemWidth + '%'
        style['height'] = this.rowheight + 'px'
        if (this.dataParam && this.dataParam.config) {
          style['justify-content'] = this.dataParam.config.hdirect
          style['align-content'] = this.dataParam.config.vdirect
          style['align-items'] = this.dataParam.config.vdirect
        }
        return style
      }
    },
    itemstyle () {
      let style = {}
      return style
    },
    iconStyle () {
      return function (item) {
        let style = {}
        let icon = item['icon']
        if (icon) {
          icon = formatBg(icon)
          if (icon.indexOf('http:') === 0) {
            icon = urlImageToBase64(icon)
          }
          style['background-image'] = 'url(' + icon + ')'
          style['height'] = '100%'
        }
        return style
      }
    },
    leftborderStyle () {
      return function (item) {
        let style = {}
        if (this.dataParam && this.dataParam.config) {
          style['background'] = this.dataParam.config.valuecolor
          style['height'] = this.dataParam.config.leftBorderHeight + '%'
          style['width'] = this.dataParam.config.leftBorderWidth + 'px'
        }
        return style
      }
    },
    labelstyle () {
      return function (item, index) {
        let style = {}
        if (this.dataParam && this.dataParam.config) {
          let labelfontSize = this.dataParam.config.labelfontSize || 12
          let labelcolor = this.dataParam.config.labelcolor || 'rgba(102, 102, 102, 1)'
          style['font-size'] = labelfontSize + 'px'
          style['color'] = labelcolor
        }
        if (this.shangxiaAble) {
          style['width'] = '100%'
        } else {
          style['flex'] = '0 0 auto'
          style['padding-right'] = '10px'
        }

        return style
      }
    },
    valuestyle () {
      return function (item, index) {
        let style = {}
        if (this.dataParam && this.dataParam.config) {
          let valuefontSize = this.dataParam.config.valuefontSize || 12
          let valueColor = this.dataParam.config.valuecolor || '#ff0000'
          style['color'] = valueColor
          style['font-size'] = valuefontSize + 'px'
        }

        style['width'] = '100%'

        return style
      }
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.wuxingElement) {
      this.$refs.wuxingElement.innerHTML = ''
    }
    window.removeEventListener('resize', this.resizeWin, false)
  },
  watch: {},
  components: {
    star
  },
  created () {
    window.addEventListener('resize', this.resizeWin, false)
  },
  mounted () {

  },
  methods: {
    interaction (item, event) {
      let label = ''
      if (this.dataParam && this.dataParam.config) {
        label = this.dataParam.config.dimField
      }
      let value = item.name
      let pos = { x: 0, y: 0 }
      if (event) {
        pos = {
          x:
            event.clientX -
            this.$refs[this.ref].getBoundingClientRect().left +
            10,
          y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top
        }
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
    calcItemWidth () {
      let columncount = 3
      let rowheight = 100
      if (this.dataParam && this.dataParam.config) {
        columncount = this.dataParam.config.columncount
        rowheight = this.dataParam.config.rowheight || 100
      }
      if (isMob()) {
        if (columncount > 2) {
          columncount = 2
        }
      }
      if (columncount > 0) {
        this.itemWidth = 100 / columncount
      }

      this.rowheight = rowheight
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
      this.calcItemWidth()
      if (dataParam.config) {
        this.datas = dataParam.config.datas || []
      } else {
        this.datas = []
      }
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
.wuxing-chart {
  position: relative;
  z-index: 1;
  overflow: auto;
  overflow-x: hidden;
  *::-webkit-scrollbar {
    display: none;
  }
  .wc {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    .note {
      .item {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: stretch;
        justify-content: center;
        flex-direction: row;
        cursor: pointer;
        box-sizing: border-box;
        padding-left: 10px;
        .left {
          height: 100%;
          padding: 10px;
          overflow: hidden;
          .icon {
            background-repeat: no-repeat;
            background-size: 80% 80%;
            margin-right: 30%;
            background-position: center center;
          }
        }
        .leftborder {
          flex-shrink: 0;
          align-self: center;
        }
        .right {
          white-space: nowrap;
          text-overflow: ellipsis;
          height: 100%;
          overflow: hidden;
          display: flex;
          justify-content: space-around;
          align-items: center;
          box-sizing: border-box;
          padding-left: 10px;
        }

        .label {
          margin: 0;
          align-self: center;
          white-space: nowrap;
          overflow: hidden;
          text-align: left;
        }
        .value {
          margin: 0;
          align-self: center;
          white-space: nowrap;
          overflow: hidden;
        }
      }
    }
  }
}
</style>
