<template>
  <div class="devicecompstate-chart"
       :ref="ref">

    <div class="item"
         v-for="(item,index) in datas"
         :key="index"
         :style="style(item)">
      <div class="content">
        <div class="left"
             :style="normalStyle"
             style="border: 1px solid rgb(42, 174, 255); box-shadow: rgba(42, 174, 255, 0.6) 0px 0px 16px inset, rgba(255, 255, 255, 0) 0px 0px 0px;   font-weight: normal; text-shadow: rgba(255, 255, 255, 0) 0px 0px 0px; padding: 10px;">
             <span class="devicename"  v-text="item.name" :style="deviceNameStyle" :title="item.name"></span>
                  <div class="comps">
                        <div class="compssub">
                                  <div class="comp" v-for="(comp,index) in item.comps" :key="comp + index" v-text="compTitle(comp)" :title="compTitle(comp)" :style="compStyle(comp)"></div>
                         </div>
                  </div>
        </div>
        <div class="right">
          <div class="text">
            <div :style="okStyle"
                 style="vertical-align: middle;display: flex;justify-content: center;align-items: center;line-height: 50%;height:50%; font-weight: normal; text-shadow: rgba(255, 255, 255, 0) 0px 0px 0px;  border: 1px solid rgb(169, 255, 231); box-shadow: rgba(23, 216, 161, 0.8) 0px 0px 10px inset, rgba(255, 255, 255, 0) 0px 0px 0px;"
                 v-html="okcountFormat(item.okcount)"
                 :title="okcountFormat(item.okcount)">
            </div>
            <div :style="errorStyle(item)"
                 style="vertical-align: middle;opacity: 1;display: flex;justify-content: center;align-items: center;line-height: 50%;height:50%; font-weight: normal; text-shadow: rgba(255, 255, 255, 0) 0px 0px 0px;  border: 1px solid rgb(255, 113, 68); box-shadow: rgba(255, 40, 40, 0.5) 0px 0px 10px inset, rgba(255, 255, 255, 0) 0px 0px 0px;"
                 v-html="errorcountFormat(item.errorcount)"
                 :title="errorcountFormat(item.okcount)">
            </div>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script>
import { deepMerge, deepClone, isMob } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import { numberGolbalFormat } from '@/utils/index.js'
import themeFacade from '@/utils/themeFacade'

export default {
  name: 'devicecompstateChart',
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
      width: 0,
      height: 0,
      ref: 'devicecompstateChart',
      dataParam: {},
      defaultConfig: {
        datas: [],
        formatterNum: false,
        columncount: 1,
        fontSize: 12,
        shineAble: true,
        showCount: false
      },
      mergedConfig: null,
      datas: [],
      itemWidth: 100
    }
  },
  computed: {
    compTitle () {
      return function (comp) {
        let name = comp.name || ''

        const { mergedConfig } = this
        let formatterNum = false
        if (mergedConfig) {
          formatterNum = mergedConfig.formatterNum
        }
        let okcount = numberGolbalFormat(formatterNum, comp.okcount)
        if (!okcount) {
          okcount = '0'
        }
        let errorcount = numberGolbalFormat(formatterNum, comp.errorcount)
        if (!errorcount) {
          errorcount = '0'
        }

        return name + '(' + okcount + ',' + errorcount + ')'
      }
    },
    compStyle () {
      return function (comp) {
        let style = {}
        // let theme = this.dataParam.theme || 'white'
        // let okcount = comp.okcount || 0
        let errorcount = comp.errorcount || 0

        let fontSize = 12
        let comprowheight = 25
        if (this.mergedConfig) {
          fontSize = this.mergedConfig.fontSize
          comprowheight = this.mergedConfig.comprowheight
        }
        fontSize = fontSize * 0.8

        style['box-shadow'] = 'rgba(23, 216, 161, 0.8) 0px 0px 10px inset, rgba(255, 255, 255, 0) 0px 0px 0px'
        style['border'] = '1px solid rgb(169, 255, 231)'

        if (fontSize > 16) {
          fontSize = 16
        }
        if (errorcount > 0) {
          style['box-shadow'] = 'rgba(255, 40, 40, 0.5) 0px 0px 10px inset, rgba(255, 255, 255, 0) 0px 0px 0px'
          style['border'] = '1px solid rgb(255, 113, 68)'
        }

        style['font-size'] = fontSize + 'px'

        style['height'] = comprowheight + 'px'
        return style
      }
    },
    style () {
      return function (item) {
        let style = {}
        const { mergedConfig } = this

        let rowheight = 90
        let comprowheight = 25
        let rowheightauto = false
        let deviceNameDirect = 'zong'

        if (mergedConfig) {
          rowheight = mergedConfig.rowheight
          comprowheight = this.mergedConfig.comprowheight
          rowheightauto = this.mergedConfig.rowheightauto
          deviceNameDirect = mergedConfig.deviceNameDirect
        }
        if (rowheightauto) {
          let subcount = 0
          if (item.comps) {
            subcount = item.comps.length
          }

          if (deviceNameDirect === 'heng') {
            if (subcount <= 1) {
              rowheight = 90 + mergedConfig.fontSize * 2 + 20
            } else {
              rowheight = comprowheight * (subcount + 1) + mergedConfig.fontSize * 2 + 20
            }
          } else {
            if (subcount <= 1) {
              rowheight = 90
            } else {
              rowheight = comprowheight * (subcount + 1)
            }
          }
        }

        style['width'] = this.itemWidth + '%'
        style['height'] = rowheight + 'px'
        return style
      }
    },
    deviceNameStyle () {
      let style = {}
      const { mergedConfig } = this
      let deviceNameDirect = 'zong'
      let fontSize = 12
      let deviceTitleDirect = 'medium'
      let fontColor = '#fff'
      if (mergedConfig) {
        fontSize = mergedConfig.fontSize
        deviceNameDirect = mergedConfig.deviceNameDirect
        deviceTitleDirect = mergedConfig.deviceTitleDirect
        fontColor = mergedConfig.deviceTitleColor
      }
      if (deviceNameDirect === 'zong') {
        style['height'] = 'inherit'
        style['writing-mode'] = 'vertical-lr'
        style['text-orientation'] = 'upright'
        style['line-height'] = fontSize * 2 + 'px'
        style['text-align'] = deviceTitleDirect
      } else {
        style['width'] = 'inherit'
        style['text-align'] = deviceTitleDirect
      }
      style['flex'] = fontSize * 2 + 'px 0 0'
      style['color'] = fontColor
      return style
    },
    normalStyle () {
      let style = {}
      const { mergedConfig } = this
      let fontSize = 12
      let deviceNameDirect = 'zong'
      let theme = this.dataParam.theme || 'white'
      let bgColor = themeFacade[theme].state.normalBgColor
      let fontColor = themeFacade[theme].state.color
      if (mergedConfig) {
        fontSize = mergedConfig.fontSize
        deviceNameDirect = mergedConfig.deviceNameDirect
        bgColor = mergedConfig.normalBgColor
        fontColor = mergedConfig.norfontColor
      }
      if (deviceNameDirect === 'zong') {
        style['flex-direction'] = 'row'
      } else {
        style['flex-direction'] = 'column'
      }

      style['background-color'] = bgColor
      style['font-size'] = fontSize + 'px'
      style['overflow'] = 'hidden'

      style['color'] = fontColor
      return style
    },
    okStyle () {
      let style = {}
      let theme = this.dataParam.theme || 'white'
      let bgColor = themeFacade[theme].state.okBgColor
      let fontColor = themeFacade[theme].state.color

      const { mergedConfig } = this
      let fontSize = 12
      if (mergedConfig) {
        fontSize = mergedConfig.fontSize
        bgColor = mergedConfig.okBgColor
        fontColor = mergedConfig.okfontColor
      }
      style['background-color'] = bgColor
      fontSize = fontSize * 0.8
      if (fontSize > 16) {
        fontSize = 16
      }
      style['color'] = fontColor
      style['font-size'] = fontSize + 'px'
      return style
    },
    errorStyle () {
      return function (item) {
        let style = {}
        let theme = this.dataParam.theme || 'white'
        let bgColor = themeFacade[theme].state.errorBgColor0

        let color = themeFacade[theme].state.errorColor0
        let fontSize = 12
        let shineAble = true
        if (this.mergedConfig) {
          fontSize = this.mergedConfig.fontSize
          shineAble = this.mergedConfig.shineAble
          bgColor = this.mergedConfig.errorBgColor0
          color = this.mergedConfig.errfontColor0
        }
        fontSize = fontSize * 0.8
        if (fontSize > 16) {
          fontSize = 16
        }
        if (item.errorcount > 0) {
          bgColor = this.mergedConfig.errorBgColor1
          color = this.mergedConfig.errfontColor1
          if (shineAble) {
            style['animation'] = 'opacityShine 2s'
            style['animation-iteration-count'] = 'infinite'
          }
        }
        style['background-color'] = bgColor
        style['color'] = color

        style['font-size'] = fontSize + 'px'
        return style
      }
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs[this.ref]) {
      this.$refs[this.ref].innerHTML = ''
    }
  },
  watch: {},
  components: {},
  created () {},
  mounted () {},
  methods: {
    calcItemWidth () {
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
    okcountFormat (count) {
      const { mergedConfig } = this
      let formatterNum = false
      let okerrorText = ''
      if (mergedConfig) {
        formatterNum = mergedConfig.formatterNum
        okerrorText = mergedConfig.okerrorText || ''
      }
      let t = numberGolbalFormat(formatterNum, count)
      if (t === null) {
        t = ''
      }
      okerrorText = okerrorText.split(',')
      let v = this.$t('state.ok')
      if (okerrorText && okerrorText.length > 1) {
        v = okerrorText[0]
      }

      return v + t
    },
    errorcountFormat (count) {
      const { mergedConfig } = this
      let formatterNum = false
      let okerrorText = ''
      if (mergedConfig) {
        formatterNum = mergedConfig.formatterNum
        okerrorText = mergedConfig.okerrorText || ''
      }
      let t = numberGolbalFormat(formatterNum, count)
      if (t === null) {
        t = ''
      }
      okerrorText = okerrorText.split(',')
      let v = this.$t('state.error')
      if (okerrorText && okerrorText.length > 1) {
        v = okerrorText[1]
      }

      return v + t
    },
    loadChart (dataParam) {
      this.dataParam = dataParam
      this.calcData()
    },
    onResize () {
      const { mergedConfig, calcData } = this
      if (!mergedConfig) return
      calcData()
    },
    calcData () {
      const { mergeConfig } = this
      mergeConfig()
    },
    mergeConfig () {
      let { dataParam, defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )
      this.calcItemWidth()
      this.datas = this.mergedConfig.datas || []
    },
    updateStyle (themeId) {
      this.dataParam['themeId'] = themeId
      this.loadChart(this.dataParam)
    },
    resizeWin () {
      this.initWH(true)
    }
  }
}
</script>

<style lang="scss" scoped>
.devicecompstate-chart {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
  display: flex;
  flex-direction: row;
  justify-content: center;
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
    height: 100%;
    .content {
      width: 100%;
      height: 100%;
      display: flex;
      .left {
        flex: 1;
        position: relative;
        overflow: hidden;
        overflow: hidden;
        text-align: left;
        width: 100%;
        display: flex;
        height: 100%;
        .devicename {
          text-align: center;
          align-self: flex-start;
          overflow: hidden;
          text-overflow: ellipsis;
          display: inline-block;
          white-space: nowrap;
        }
        .comps{
          flex: 1;
          height: inherit;
          .compssub{
            width: 100%;
            height: inherit;
            display: flex;
            flex-direction: column;
             overflow: hidden;
             .comp{
               vertical-align: middle;
               display: flex;
               justify-content: center;
               align-items: center;
               min-height: 20px;
               line-height: 100%;
               margin-bottom: 2px;
               white-space: nowrap;
               text-shadow: rgba(255, 255, 255, 0) 0px 0px 0px;

             }
          }
        }
      }

      .right {
        display: flex;
        width: 100px;
        overflow: hidden;
        .text {
          overflow: hidden;
          width: 100%;
        }
        .text > div {
          height: 50%;
          box-sizing: border-box;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          cursor: default;
        }
      }
    }
  }
}
</style>
