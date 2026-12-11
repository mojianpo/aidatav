<template>
  <ul class="rcduozhibiao-chart"
      :ref="ref"
      :style="ulStyle">
    <li class="note"
        v-for="(item,index) in dataParam.data"
        :key="index + new Date().getTime()"
        :style="listyle(item)"
        :data-key="JSON.stringify(item)"
        :data-name="item.name">

      <div class="item"
           :style="itemstyle(item,index)"
           @click="interaction(item,$event)">

        <div class="top">
          <div :style="labelstyle(item,index)"
               :title="getLabel(item)">{{getLabel(item)}}</div>
        </div>

        <div class="bottom">
          <div :style="valuestyle(item,index)">{{getValue(item) }}<i :style="unitstyle(item,index)">{{getUnit(item)}}</i></div>
          <div :style="subvaluestyle(item,index)"
               v-show="dataParam.obj && dataParam.obj.showdata">{{getSubvalue(item) }}<i :style="unitstyle(item,index)">{{getSubUnit(item)}}</i></div>
        </div>

      </div>
    </li>
  </ul>
</template>

<script>
import { numberGolbalFormat, isMob } from '@/utils/index.js'
import { conflictColor } from '@/utils/commonDataConverter'
import autoResize from '@/mixin/autoResize'
import { Base64 } from 'js-base64'

export default {
  name: 'rcduozhibiaoChart',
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
      itemWidth: 100,
      rowheight: 100,
      ref: 'rcduozhibiaoElement'
    }
  },
  computed: {
    ulStyle () {
      let style = {}
      if (this.dataParam && this.dataParam.obj) {
        style['justify-content'] = this.dataParam.obj.hdirect
        style['align-items'] = this.dataParam.obj.vdirect
      }
      return style
    },
    listyle () {
      return function (item) {
        let style = {}
        style['width'] = this.itemWidth + '%'
        style['height'] = this.rowheight + 'px'
        if (this.dataParam && this.dataParam.obj) {
          style['justify-content'] = this.dataParam.obj.hdirect
          style['align-content'] = this.dataParam.obj.vdirect
        }
        return style
      }
    },
    itemstyle () {
      return function (item, index) {
        let style = {}
        let color = '#00AEFF'
        let bgcolors = []
        if (this.dataParam && this.dataParam.obj) {
          bgcolors = (this.dataParam.obj.bgcolors || '').split(';')
        }
        if (bgcolors && index < bgcolors.length) {
          color = bgcolors[index] || '#00AEFF'
        }

        let bg = `<svg width="261px" height="73px" viewBox="0 0 261 73" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>数据统计背景</title>
    <defs>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-1">
            <stop stop-color="${color}" stop-opacity="0" offset="0%"></stop>
            <stop stop-color="${color}" stop-opacity="0.4" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-2">
            <stop stop-color="${color}" stop-opacity="0.404884178" offset="0%"></stop>
            <stop stop-color="${color}" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-3">
            <stop stop-color="${color}" stop-opacity="0.29649257" offset="0%"></stop>
            <stop stop-color="${color}" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
    </defs>
    <g id="湛江" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="湛江市委收发文总览" transform="translate(-54.000000, -255.000000)">
            <g id="数据统计背景" transform="translate(54.000000, 255.000000)">
                <polygon id="L_2" fill="url(#linearGradient-1)" points="215.913 55 212 73 0 73 3.913 55"></polygon>
                <polygon id="L_1" fill="url(#linearGradient-2)" points="222 27 218.304 44 6.304 44 10 27"></polygon>
                <path d="M221.379626,27.5 L211.597017,72.5 L0.620374013,72.5 L10.4029827,27.5 L221.379626,27.5 Z" id="L" stroke="${color}"></path>
                <polygon id="M" fill="url(#linearGradient-3)" points="92.1900826 0 248 0 240.809917 33 85 33"></polygon>
                <path d="M247.379329,0.5 L240.407128,32.5 L85.6206711,32.5 L92.5928725,0.5 L247.379329,0.5 Z" id="M_1" stroke-opacity="0.6" stroke="${color}"></path>
                <path d="M260.379329,18.5 L253.407128,50.5 L188.620671,50.5 L195.592872,18.5 L260.379329,18.5 Z" id="S" stroke-opacity="0.2" stroke="${color}" fill-opacity="0.1" fill="${color}"></path>
                <rect id="S_1" stroke-opacity="0.6" stroke="${color}" fill-opacity="0.4" fill="${color}" transform="translate(65.378680, 11.500000) rotate(-315.000000) translate(-65.378680, -11.500000) " x="60.8786797" y="7" width="9" height="9"></rect>
            </g>
        </g>
    </g>
</svg>`
        bg = 'data:image/svg+xml;base64,' + Base64.encode(bg)
        style['border'] = '1px solid transparent'
        style['border-image'] = 'url(' + bg + ') 1 fill'

        return style
      }
    },
    labelstyle () {
      return function (item, index) {
        let style = {}
        if (this.dataParam && this.dataParam.obj) {
          let labelfontSize = this.dataParam.obj.labelfontSize || 12
          let labelcolor =
            this.dataParam.obj.labelcolor || 'rgba(102, 102, 102, 1)'

          style['font-size'] = labelfontSize + 'px'
          style['color'] = labelcolor
        }
        let conColor = conflictColor(
          this.dataParam.obj.valueName,
          item[this.dataParam.obj.valueName],
          index,
          this.dataParam.obj.cfarr,
          this.dataParam.obj.json
        )
        if (conColor) {
          style['color'] = conColor
        }

        style['text-align'] = 'center'
        style['width'] = '100%'
        style['height'] = '100%'
        style['display'] = 'flex'
        style['justify-content'] = 'center'
        style['align-items'] = 'center'

        return style
      }
    },
    unitstyle () {
      return function (item, index) {
        let style = {}
        if (this.dataParam && this.dataParam.obj) {
          let unitfontSize = this.dataParam.obj.unitfontSize || 12
          let unitcolor = this.dataParam.obj.unitcolor || '#ff0000'

          style['color'] = unitcolor
          style['font-size'] = unitfontSize + 'px'
        }
        return style
      }
    },
    valuestyle () {
      return function (item, index) {
        let style = {}
        if (this.dataParam && this.dataParam.obj) {
          style['flex'] = '0 0 ' + this.dataParam.obj.leftwidth + '%'
          let valuefontSize = this.dataParam.obj.valuefontSize || 12
          let valueColor = this.dataParam.obj.valuecolor || '#ff0000'
          style['color'] = valueColor
          style['font-size'] = valuefontSize + 'px'
          if (this.dataParam.obj.ledAble) {
            style['font-family'] = 'lcd'
          }
          let conColor = conflictColor(
            this.dataParam.obj.valueName,
            item[this.dataParam.obj.valueName],
            index,
            this.dataParam.obj.cfarr,
            this.dataParam.obj.json
          )
          if (conColor) {
            style['color'] = conColor
          }
        }

        style['text-align'] = 'left'
        style['padding-left'] = '20px'
        style['width'] = '100%'

        return style
      }
    },

    subvaluestyle () {
      return function (subitem, index) {
        let style = {}
        if (this.dataParam && this.dataParam.obj) {
          let datafontSize = this.dataParam.obj.datafontSize
          let datacolor = this.dataParam.obj.datacolor
          style['color'] = datacolor
          style['font-size'] = datafontSize + 'px'
          let conColor = conflictColor(
            this.dataParam.obj.valueName,
            subitem[this.dataParam.obj.valueName],
            index,
            this.dataParam.obj.cfarr,
            this.dataParam.obj.json
          )
          if (conColor) {
            style['color'] = conColor
          }
        }
        style['flex'] = 1
        style['padding-right'] = '40px'
        return style
      }
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.rcduozhibiaoElement) {
      this.$refs.rcduozhibiaoElement.innerHTML = ''
    }
    window.removeEventListener('resize', this.resizeWin, false)
  },
  watch: {},
  components: {},
  created () {
    window.addEventListener('resize', this.resizeWin, false)
  },
  mounted () {
    this.$el.addEventListener('click', val => {
      const data = val.path
      const item = JSON.parse(
        data.find(e => e.className === 'note' && e.localName === 'li').dataset
          .key
      )
      this.interaction(item, val)
    })
  },
  methods: {
    interaction (item, event) {
      let label = item[this.dataParam.obj.labelName]
      let value = item[this.dataParam.obj.valueName]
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
      let columncount = 1
      let rowheight = 100
      if (this.dataParam && this.dataParam.obj) {
        columncount = this.dataParam.obj.columncount
        rowheight = this.dataParam.obj.rowheight + 20 || 100
      }
      if (isMob()) {
        if (columncount > 1) {
          columncount = 1
        }
      }
      if (columncount > 0) {
        this.itemWidth = 100 / columncount
      }

      this.rowheight = rowheight
    },
    getLabel (item) {
      let name = this.dataParam.obj.labelName
      return item[name] || ''
    },
    getValue (item) {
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
    getUnit (item) {
      let n = this.dataParam.obj.value2Name || ''
      if (!n) {
        return ''
      }
      let unit = ''
      if (this.dataParam.obj) {
        unit = this.dataParam.obj.unit || ''
      }
      return unit
    },
    getSubUnit (item) {
      let unit = ''
      if (this.dataParam.obj) {
        unit = this.dataParam.obj.unit || ''
      }
      return unit
    },
    getSubvalue (subitem) {
      let v = subitem[this.dataParam.obj.value2Name]
      let n = this.dataParam.obj.value2Name || ''
      if (!n) {
        return ''
      }
      if (v === null || v === undefined) {
        v = 0
      }
      if (v < 0) {
        return n + '-' + Math.abs(v)
      } else {
        return n + '+' + Math.abs(v)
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
      this.calcItemWidth()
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
.rcduozhibiao-chart {
  position: relative;
  overflow-x: hidden;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  z-index: 1;
  width: 100%;
  height: 100%;
  .note {
    padding: 10px;
    list-style: none;
    .item {
      width: 100%;
      height: 100%;
      margin: 0;
      padding: 0;
      display: flex;
      align-items: stretch;
      justify-content: center;
      flex-direction: column;
      background-position-y: center;
      background-size: 100%;
      background-repeat: no-repeat;

      .top {
        height: 40%;
        width: 100%;
        overflow: hidden;
        text-align: center;
      }
      .bottom {
        flex: 1;
        width: 100%;
        height: 60%;
        overflow: hidden;
        text-align: center;
        display: flex;
        align-items: center;
        flex-direction: row;
        justify-content: flex-start;
      }
    }
  }
}
.rcduozhibiao-chart::-webkit-scrollbar {
  display: none;
}
</style>
