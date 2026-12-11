<template>
  <div class="baobiaotou-chart"
       ref="baobiaotouElement"
       :style="rootStyle">
    <div class="note"
         v-for="(item,index) in datas"
         :key="index"
         :style="listyle(item)">
      <div class="item"
           :style="itemstyle"
           @click="interaction(item,$event)">
        <div class="left">
          <div class="icon"
               :style="iconStyle(item)"></div>
          <div class="label"
               :style="labelstyle(item,index)"
               :title="getLabel(item)">
            {{getLabel(item)}}
            <!--根据条件设置可html的副标题 -->
            <span v-if="dataParam.config.formatterStr"
                  v-html="getSubTitle(item,dataParam.config.formatterStr)"></span>
          </div>
        </div>
        <div class="right">
          <div class="value"
               :style="item.srcitem[dataParam.config.valueStyle] || ''">
            <!--{{getValue(item)}}-->
            <span :style="valueNumeratorStyle(item,index)">{{ formatNum(item.value[0]) }}</span>
            <span :style="valuestyle(item,index)"><span>{{dataParam.config.splitcha}}</span>{{formatNum(item.value[1])}}</span>
            <span v-if="dataParam.config.rightsubdata"
                  v-html="item.srcitem[dataParam.config.rightsubdata]"></span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import autoResize from '@/mixin/autoResize'
import {
  numberGolbalFormat,
  isMob,
  formatBg,
  urlImageToBase64
} from '@/utils/index.js'

export default {
  name: 'baobiaotouChart',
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
      ref: 'baobiaotouElement'
    }
  },
  computed: {
    rootStyle () {
      let style = {}
      if (this.dataParam && this.dataParam.config) {
        style['justify-content'] = this.dataParam.config.hdirect
        style['align-content'] = this.dataParam.config.vdirect
      }
      return style
    },
    listyle () {
      return function (item) {
        let style = {}
        style['width'] = 100 + '%'
        style['height'] = this.rowheight + 'px'
        return style
      }
    },
    itemstyle () {
      let style = {}
      if (this.dataParam && this.dataParam.config) {
        let bg = this.dataParam.config.itembg || ''
        bg = formatBg(bg)
        if (bg.indexOf('http:') === 0) {
          bg = urlImageToBase64(bg)
        }
        if (this.dataParam.config.interactionClickJs) {
          style['cursor'] = 'pointer'
        }
        style['border-image'] = 'url(' + bg + ') 1 fill'
      }
      return style
    },
    iconStyle () {
      return function (item) {
        let style = {}
        let icon = item['icon']
        if (icon) {
          icon = formatBg(icon)
          if (icon.startsWith('linear')) {
            style['background-image'] = icon
          } else {
            style['background-image'] = 'url(' + icon + ')'
          }
        }
        style['height'] = `${this.dataParam.config.iconHeight}px` || '30px'
        style['width'] = `${this.dataParam.config.iconWidth}px` || '30px'
        return style
      }
    },
    labelstyle () {
      return function (item, index) {
        let style = {}
        if (this.dataParam && this.dataParam.config) {
          let labelfontSize = this.dataParam.config.labelfontSize || 12
          let labelcolor =
            this.dataParam.config.labelcolor || 'rgba(102, 102, 102, 1)'
          style['font-size'] = labelfontSize + 'px'
          // style['line-height'] = labelfontSize * 1.5 + 'px'
          style['color'] = labelcolor
        }

        // style['text-align'] = 'center'
        // style['width'] = '100%'
        return style
      }
    },
    valuecolor () {
      return function (item, index) {
        let color = '#ff0000'
        if (this.dataParam && this.dataParam.config) {
        }

        return color
      }
    },
    valuestyle () {
      return function (item, index) {
        let style = {}
        if (this.dataParam && this.dataParam.config) {
          let valuefontSize = this.dataParam.config.valuefontSize || 12
          let valueColor = this.dataParam.config.valuecolor || '#ff0000'
          if (this.dataParam.config.valueStyle) {
            style['color'] = valueColor
          }
          style['font-size'] = valuefontSize + 'px'
        }

        // style['text-align'] = 'center'
        return style
      }
    },
    valueNumeratorStyle () {
      return function (item, index) {
        let style = {}
        if (this.dataParam && this.dataParam.config) {
          let valuefontSize = this.dataParam.config.valueNumeratorfontSize || 12
          let valueColor =
            this.dataParam.config.valueNumeratorcolor || '#ff0000'
          if (this.dataParam.config.valueStyle) {
            style['color'] = valueColor
          }
          style['font-size'] = valuefontSize + 'px'
        }
        // style['text-align'] = 'center'
        return style
      }
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.baobiaotouElement) {
      this.$refs.baobiaotouElement.innerHTML = ''
    }
    window.removeEventListener('resize', this.resizeWin, false)
  },
  watch: {},
  components: {},
  created () {
    window.addEventListener('resize', this.resizeWin, false)
  },
  mounted () {},
  methods: {
    interaction (item, event) {
      let label = item.name
      let value = label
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
    getLabel (item) {
      return item.name
    },
    getSubTitle (item, key) {
      return item.srcitem[key]
    },
    getValue (item) {
      let varr = item.value
      if (varr === null || varr === undefined || varr === 'undefined') {
        varr = []
      }
      let tmp = []
      if (varr.length > 0) {
        if (this.dataParam.config.formatterNum) {
          // v = d3.format(',')(v)
          varr.forEach(v => {
            v = numberGolbalFormat(this.dataParam.config.formatterNum, v)
            tmp.push(v)
          })
        } else {
          tmp = varr
        }
      }
      if (tmp.length === 1) {
        let v = tmp[0]
        if (v === null || v === undefined) {
          v = '  '
        }
        return v + ''
      } else {
        let value = ''
        tmp.forEach((v, index) => {
          if (v === null || v === undefined) {
            v = '  '
          }
          if (index === 0) {
            value += v
          } else {
            value += this.dataParam.config.splitcha + v
          }
        })
        return value
      }
    },
    formatNum (v) {
      return numberGolbalFormat(this.dataParam.config.formatterNum, v)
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
.baobiaotou-chart {
  position: relative;
  overflow-x: hidden;
  overflow-y: auto;
  z-index: 1;
  .note {
    .item {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: stretch;
      justify-content: center;
      flex-direction: row;
      .left {
        flex: 0 0 50%;
        height: 100%;
        padding: 20px;
        overflow: hidden;
        display: flex;
        justify-content: flex-start;
        align-items: center;
        .label {
          white-space: nowrap;
          overflow: hidden;
        }
        .icon {
          background-repeat: no-repeat;
          background-size: 80% 80%;
          margin-right: 3%;
          background-position: center center;
        }
      }
      .right {
        flex: 0 0 50%;
        padding: 20px;
        white-space: nowrap;
        text-overflow: ellipsis;
        height: 100%;
        overflow: hidden;
        display: flex;
        justify-content: flex-end;
        align-items: center;
      }
      .value {
        align-self: center;
        white-space: nowrap;
        overflow: hidden;
      }
    }
  }
}
</style>
