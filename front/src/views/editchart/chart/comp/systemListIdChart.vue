<template>
  <div class="devicestate-charts" :ref="ref">
    <div class="item" v-for="(item, index) in datas" :key="index">
      <div
        style="display: flex; margin-bottom: 20px; align-items: center"
        :style="backgroundimg"
      >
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
        <div
          v-html="getName(item)"
          :style="valueformats"
          :title="item.name"
        ></div>
        <div style="margin-left: 10px" :style="lengthvalue">
          ({{ item.items.length }})
        </div>
      </div>

      <ul style="display: flex; flex-wrap: wrap">
        <li
          class="note"
          v-for="(it, index) in item.items"
          :key="index"
          style="list-style: none; margin-bottom: 20px"
          :style="style"
        >
          <div
            class="content"
            @click="interaction(it, $event)"
            :style="contentstyle"
            style="width: 95%"
          >
            <div class="topbox" :style="topbox">
              <div
                class="subnamestyle"
                style="font-weight: normal"
                :style="leftStyle"
              >
                <span
                  class="centered-element"
                  v-html="getSubName(it)"
                  :title="it.subname"
                ></span>
              </div>

              <div
                class="subdatastyle"
                style="font-weight: normal"
                :style="leftStyle"
              >
                <span
                  class="centered-element"
                  v-html="getSubData(it)"
                  :title="it.subdata"
                ></span>
              </div>
            </div>

            <div class="middlebox">
              <div
                class="normalstyle"
                v-for="(one, mapindex) in it.subitem"
                :key="mapindex"
                :style="subitemstyle"
              >
                <span
                  class="formatstyle"
                  :style="countstyle"
                  v-html="getOneKey(one)"
                  :title="one"
                >
                </span>
              </div>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
/* eslint-disable */
import { deepMerge, deepClone, isMob } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import { numberGolbalFormat } from '@/utils/index.js'

export default {
  name: 'systemListIdChart',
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
    lengthvalue() {
      let style = {}
      let lengthvalueFontsize = this.mergedConfig.lengthvalueFontsize
      let lengthvaluecolor = this.mergedConfig.lengthvaluecolor
      style['font-size'] = `${lengthvalueFontsize}px`
      style['color'] = `${lengthvaluecolor}`
      return style
    },
    backgroundimg() {
      let style = {}
      if (this.mergedConfig) {
        let icon = this.mergedConfig.labelimg
        let width = this.mergedConfig.labelimgwidth
        let height = this.mergedConfig.labelimgheight

        if (icon) {
          style['border-image'] = 'url(' + icon + ') 1 fill / 1 / 0 stretch'
          style['border-width'] = '1px'
          style['border-style'] = 'solid'
          style['height'] = `${height}px`
          style['width'] = `${width}%`
        }
      }
      return style
    },
    contentstyle() {
      let style = {}
      let contentheight = this.mergedConfig.contentheight
      let contentborder = this.mergedConfig.contentborder
      let contentbordercolor = this.mergedConfig.contentbordercolor
      style['background-color'] = this.mergedConfig.backgroundcolor
      style['height'] = `${contentheight}px`
      style['border-radius'] = `${contentborder}px`
      style['border'] = '1px solid ' + contentbordercolor
      style['cursor'] = this.clickable ? 'pointer' : 'auto'

      return style
    },
    leftStyle() {
      let style = {}
      let topboxFontsize = this.mergedConfig.topboxFontsize
      let leftbold = this.mergedConfig.leftbold
      let leftcolor = this.mergedConfig.leftcolor
      style['font-size'] = `${topboxFontsize}px`
      style['font-weight'] = `${leftbold}`
      style['color'] = `${leftcolor}`
      return style
    },

    subitemstyle() {
      let style = {}
      let countheight = this.mergedConfig.countheight
      style['height'] = `${countheight}px`
      return style
    },
    topbox() {
      let style = {}
      let bottomheight = this.mergedConfig.bottomheight
      let topboxbold = this.mergedConfig.topboxbold
      let topboxcolor = this.mergedConfig.topboxcolor
      let topboxFontsize = this.mergedConfig.topboxFontsize
      let borderbottomcolor = this.mergedConfig.borderbottomcolor

      style['border-bottom'] = `1px solid ${borderbottomcolor}`
      style['height'] = `${bottomheight}px`
      style['font-weight'] = `${topboxbold}`
      style['color'] = `${topboxcolor}`
      style['font-size'] = `${topboxFontsize}px`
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
      // let countheight = this.mergedConfig.countheight
      style['font-size'] = `${countstyleFontsize}px`
      style['font-weight'] = `${countstylebold}`
      style['color'] = `${countstylecolor}`
      // style['height'] = `${countheight}px`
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

    valueformats() {
      let style = {}
      let valueformatcolor = this.mergedConfig.valueformatcolor
      let valueformatfontsize = this.mergedConfig.valueformatfontsize
      style['color'] = `${valueformatcolor}`
      style['font-size'] = `${valueformatfontsize}px`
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
  watch: {},
  components: {},
  created() {},
  mounted() {},
  methods: {
    getName(item) {
      return item.name || ''
    },
    getSubName(item) {
      return item.subname || ''
    },
    getSubData(item) {
      return item.subdata || ''
    },
    getOneKey(item) {
      return item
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
    removeProperties(arr, removevalues) {
      var removevalues = removevalues.split(',')
      return arr.map(function (obj) {
        var newObj = {}
        for (var key in obj) {
          if (!removevalues.includes(key)) {
            newObj[key] = obj[key]
          }
        }
        return newObj
      })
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
.devicestate-charts {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
  display: flex;
  flex-direction: column;
  align-content: flex-start;
  border-radius: 4px;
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

      .centered-element {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 20px;
      }

      .subnamestyle {
        display: flex;
        align-items: center;
        overflow: hidden;
        width: 40%;
        margin-left: 10px;
      }

      .subdatastyle {
        display: flex;
        align-items: center;
        overflow: hidden;
        width: 40%;
        margin-right: 10px;
      }

      .middlebox {
        display: flex;
        flex-wrap: wrap;
      }

      .bottombox {
        display: flex;
        justify-content: center;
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

      .normalstyle {
        display: flex;
        overflow: hidden;
        align-items: center;
        width: 50%;
      }

      .formatstyle {
        margin-bottom: 5px;
        font-weight: normal;
        text-shadow: rgba(255, 255, 255, 0) 0px 0px 0px;
        padding: 0px 10px 0px 10px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 20px;
      }
    }
  }
}
</style>
