<template>
  <div class="devicestate-chart" :ref="ref">
    <div
      class="item"
      v-for="(item, index) in datas"
      :key="index"
      :style="style"
    >
      <div
        class="content"
        @click="interaction(item, $event)"
        :style="contentstyle"
      >
        <div class="topbox" :style="topbox">
          <div
            class="left"
            style="
              font-weight: normal;
              text-shadow: rgba(255, 255, 255, 0) 0px 0px 0px;
              padding: 0px 20px;
            "
            :style="leftStyle"
          >
            <span
              v-html="cityNameformat(item.bigname)"
              :title="item.bigname"
            ></span>
          </div>
          <div
            class="value"
            :style="valuestyle(item, index)"
            :key="index + '_digitalflop_' + radKey"
          >
            <div
              style="width: 100%; height: 100%"
              v-html="formatHtml(item, index)"
            ></div>
          </div>
        </div>

        <div class="bottombox" :style="bottombox">
          <div class="normalstyle">
            <div
              class="formatstyle"
              style="
                font-weight: normal;
                text-shadow: rgba(255, 255, 255, 0) 0px 0px 0px;
                padding: 0px 30px;
              "
              :style="countstyle"
              v-html="countFormat(item.namedata)"
              :title="countFormat(item.namedata)"
            ></div>
            <div v-html="countFormats()" :style="normalstyle"></div>
          </div>
          <div class="normalstyle">
            <div
              class="formatstyle"
              style="
                font-weight: normal;
                text-shadow: rgba(255, 255, 255, 0) 0px 0px 0px;
                padding: 0px 30px;
              "
              :style="dataoptionstyle"
              v-html="okcountFormat(item.dataoption)"
              :title="okcountFormat(item.dataoption)"
            ></div>
            <div v-html="okcountFormats()" :style="normalstyle"></div>
          </div>
          <div class="normalstyle">
            <div
              class="formatstyle"
              style="
                font-weight: normal;
                text-shadow: rgba(255, 255, 255, 0) 0px 0px 0px;
                padding: 0px 30px;
              "
              :style="subnamestyle"
              v-html="errorcountFormat(item.subname)"
              :title="errorcountFormat(item.subname)"
            ></div>
            <div v-html="errorcountFormats()" :style="normalstyle"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
/* eslint-disable */
import { deepMerge, deepClone, isMob } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import { numberGolbalFormat } from '@/utils/index.js'

export default {
  name: 'stateChart',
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
      clickable: false,
      width: 0,
      height: 0,
      ref: 'deviceStateChart',
      dataParam: {},
      defaultConfig: {
        datas: [],
        formatterNum: false,
        columncount: 1,
        fontSize: 12,
        shineAble: true,
        showCount: false,
        radKey: 0,
      },
      mergedConfig: null,
      datas: [],
      itemWidth: 100,
    }
  },
  computed: {
    style() {
      let style = {}
      style['width'] = this.itemWidth + '%'
      return style
    },

    contentstyle() {
      let style = {}
      let contentheight = this.mergedConfig.contentheight
      let contentborder = this.mergedConfig.contentborder
      let contentbordercolor = this.mergedConfig.contentbordercolor
      style['height'] = `${contentheight}px`
      style['border-radius'] = `${contentborder}px`
      style['border'] = '1px solid ' + contentbordercolor
      style['cursor'] = this.clickable ? 'pointer' : 'auto'

      return style
    },
    leftStyle() {
      let style = {}
      let leftFontsize = this.mergedConfig.leftFontsize
      let leftbold = this.mergedConfig.leftbold
      let leftcolor = this.mergedConfig.leftcolor
      style['font-size'] = `${leftFontsize}px`
      style['font-weight'] = `${leftbold}`
      style['color'] = `${leftcolor}`
      return style
    },
    topbox() {
      let style = {}
      let topheight = this.mergedConfig.topheight
      style['height'] = `${topheight}px`
      return style
    },
    bottombox() {
      let style = {}
      let bottomheight = this.mergedConfig.bottomheight
      style['height'] = `${bottomheight}px`
      return style
    },
    countstyle() {
      let style = {}
      let countstyleFontsize = this.mergedConfig.countstyleFontsize
      let countstylebold = this.mergedConfig.countstylebold
      let countstylecolor = this.mergedConfig.countstylecolor
      style['font-size'] = `${countstyleFontsize}px`
      style['font-weight'] = `${countstylebold}`
      style['color'] = `${countstylecolor}`
      return style
    },
    dataoptionstyle() {
      let style = {}
      let dataoptionFontsize = this.mergedConfig.dataoptionFontsize
      let dataoptionbold = this.mergedConfig.dataoptionbold
      let dataoptioncolor = this.mergedConfig.dataoptioncolor
      style['font-size'] = `${dataoptionFontsize}px`
      style['font-weight'] = `${dataoptionbold}`
      style['color'] = `${dataoptioncolor}`
      return style
    },
    subnamestyle() {
      let style = {}
      let subnameFontsize = this.mergedConfig.subnameFontsize
      let subnamebold = this.mergedConfig.subnamebold
      let subnamecolor = this.mergedConfig.subnamecolor
      style['font-size'] = `${subnameFontsize}px`
      style['font-weight'] = `${subnamebold}`
      style['color'] = `${subnamecolor}`
      return style
    },
    normalstyle() {
      let style = {}
      let normalfontcolor = this.mergedConfig.normalfontcolor
      let normalfontsize = this.mergedConfig.normalfontsize
      style['color'] = `${normalfontcolor}`
      style['font-size'] = `${normalfontsize}px`
      return style
    },
    valuestyle() {
      return function (item, index) {
        let style = {}
        if (!this.dataParam || !this.dataParam.obj) {
          return style
        }
        let valuefontSize = this.dataParam.obj.valuefontSize || 12
        style['font-size'] = valuefontSize + 'px'
        if (this.dataParam.obj.ledAble) {
        } else {
          style['line-height'] = valuefontSize * 1.5 + 'px'
        }

        if (this.dataParam.obj.kvdirect === 'zy') {
          style['text-align'] = 'left'
          style['width'] = 100 - this.dataParam.obj.labelprecent + '%'
        } else {
          style['text-align'] = 'center'
          style['width'] = '100%'
        }

        let shineAble = item._shineAble

        if (shineAble) {
          style['animation'] = 'opacityShine 2s'
          style['animation-iteration-count'] = 'infinite'
        }
        return style
      }
    },
  },
  beforeDestroy() {
    this.dataParam = {}
    if (this.$refs[this.ref]) {
      this.$refs[this.ref].innerHTML = ''
    }
  },
  watch: {},
  components: {},
  created() {},
  mounted() {},
  methods: {
    stateformat(items) {
      if (items) {
        items = items.replace('\n', '<br>')
      }
      return items
    },
    cityNameformat(bigname) {
      if (bigname) {
        bigname = bigname.replace('\n', '<br>')
      }
      return bigname
    },

    interaction(item, event) {
      let label = this.mergedConfig.bignamefield
      let value = item.bigname
      let pos = {
        x:
          event.clientX -
          this.$refs[this.ref].getBoundingClientRect().left +
          10,
        y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top,
      }
      this.rightMenu(label, value, pos, item)
    },
    rightMenu(label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    calcItemWidth() {
      const { mergedConfig } = this
      let columncount = 1
      this.itemWidth = 100
      if (mergedConfig) {
        columncount = mergedConfig.columncount
      }
      if (isMob()) {
        if (columncount > 2) {
          columncount = 2
        }
      }
      if (columncount > 0) {
        this.itemWidth = 100 / columncount
      }
    },
    okcountFormat(dataoption) {
      const { mergedConfig } = this
      let formatterNum = false

      if (mergedConfig) {
        formatterNum = mergedConfig.formatterNum
      }
      let t = numberGolbalFormat(formatterNum, dataoption)
      if (t === null) {
        t = ''
      }

      return t
    },
    okcountFormats() {
      const { mergedConfig } = this
      let okcountFormats = ''
      if (mergedConfig) {
        okcountFormats = mergedConfig.okcountFormats || ''
      }
      return okcountFormats
    },
    countFormat(namedata) {
      const { mergedConfig } = this
      let formatterNum = false

      if (mergedConfig) {
        formatterNum = mergedConfig.formatterNum
      }
      let t = numberGolbalFormat(formatterNum, namedata)
      if (t === null) {
        t = ''
      }

      return t
    },
    countFormats() {
      const { mergedConfig } = this
      let countFormats = ''
      if (mergedConfig) {
        countFormats = mergedConfig.countFormats || ''
      }
      return countFormats
    },
    errorcountFormat(subname) {
      const { mergedConfig } = this
      let formatterNum = false

      if (mergedConfig) {
        formatterNum = mergedConfig.formatterNum
      }
      let t = numberGolbalFormat(formatterNum, subname)
      if (t === null) {
        t = ''
      }

      return t
    },
    errorcountFormats() {
      const { mergedConfig } = this
      let errorcountFormats = ''
      if (mergedConfig) {
        errorcountFormats = mergedConfig.errorcountFormats || ''
      }
      return errorcountFormats
    },
    formatHtml(item, index) {
      let html = ''

      if (this.dataParam && this.dataParam.config) {
        let js = this.dataParam.config.statusHtml

        if (js) {
          if (js.indexOf('return ') < 0) {
            js = 'return ' + js
          }
          let fun = null
          try {
            fun = new Function('data', 'index', js)
            html = fun(item, index)
          } catch (error) {
            // console.log(error)
          }
        } else {
          const data = item[this.dataParam.config.bigdatafield] || ''
          html = `<div style="font-size:16px;width:50px;height:50px;text-align:center;line-height:50px">${data}</div>`
        }
      }
      return html
    },
    loadChart(dataParam) {
      this.dataParam = dataParam
      this.calcData()
    },
    onResize() {
      const { mergedConfig, calcData } = this
      if (!mergedConfig) return
      calcData()
    },
    calcData() {
      this.datas = this.dataParam.datas || []
      const { mergeConfig } = this
      mergeConfig()
    },
    mergeConfig() {
      let { dataParam, defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )
      this.calcItemWidth()
      if (this.mergedConfig.emitKey && this.mergedConfig.emitKey.length > 0) {
        this.clickable = true
      } else {
        this.clickable = false
      }
    },
    updateStyle(themeId) {
      this.dataParam['themeId'] = themeId
      this.loadChart(this.dataParam)
    },
    resizeWin() {
      this.initWH(true)
    },
  },
}
</script>

<style lang="scss" scoped>
.devicestate-chart {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-content: flex-start;
  z-index: 1;

  .item {
    align-self: stretch;
    display: inline-block;
    vertical-align: top;
    box-sizing: border-box;
    text-align: center;
    padding: 10px;

    .content {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;

      .topbox {
        display: flex;
        justify-content: space-between;
      }

      .bottombox {
        display: flex;
        justify-content: space-around;
      }

      .left {
        display: flex;
        align-items: center;
        width: 100%;
      }

      .right {
        display: flex;
        align-items: center;
      }

      .formatstyle {
        display: flex;
        align-items: center;
        margin-bottom: 5px;
      }

      .normalstyle {
        display: flex;
        align-items: center;
        flex-direction: column;
        justify-content: center;
      }
    }
  }
}
</style>
