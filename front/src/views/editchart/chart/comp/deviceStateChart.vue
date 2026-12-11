<template>
  <div class="devicestate-chart"
       :ref="ref">

    <div class="item"
         v-for="(item,index) in datas"
         :key="index"
         :style="style">
      <div class="content" @click="interaction(item,$event)">
        <div class="left"
             :style="normalStyle"
             style="font-weight: normal; text-shadow: rgba(255, 255, 255, 0) 0px 0px 0px; padding: 0px 30px;">

          <span class="devicename"
                v-html="formatName(item.name)"
                :title="item.name"></span>

        </div>
        <div class="right" :style="rightStyle">
          <div class="text">
            <div :style="okStyle(item)"
                 style="vertical-align: middle;display: flex;justify-content: center;align-items: center;line-height: 50%;height:50%; font-weight: normal; text-shadow: rgba(255, 255, 255, 0) 0px 0px 0px;"
                 v-html="okcountFormat(item.okcount)"
                 :title="okcountFormat(item.okcount)">
            </div>
            <div :style="errorStyle(item)"
                 style="vertical-align: middle;opacity: 1;display: flex;justify-content: center;align-items: center;line-height: 50%;height:50%; font-weight: normal; text-shadow: rgba(255, 255, 255, 0) 0px 0px 0px;"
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
import colorSrc from '@/utils/colorSrc.js'

export default {
  name: 'deviceStateChart',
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
      ref: 'deviceStateChart',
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
    style () {
      let style = {}
      style['width'] = this.itemWidth + '%'
      return style
    },
    normalStyle () {
      let style = {}
      const { mergedConfig } = this
      let fontSize = 12
      let rowheight = 90
      let nameBorderColor = 'rgb(42, 174, 255)'
      let nameBackgroundColor = 'rgba(0, 79, 231, 0.6)'
      let nameFontColor = '#fff'
      if (mergedConfig) {
        fontSize = mergedConfig.fontSize
        rowheight = mergedConfig.rowheight
        nameBorderColor = mergedConfig.nameBorderColor
        nameBackgroundColor = mergedConfig.nameBackgroundColor
        nameFontColor = mergedConfig.nameFontColor
      }
      let cc = colorSrc.normalColor(nameBorderColor)
      if (cc.length > 7) {
        cc = cc.substr(0, 7)
      }
      let nameBorderColors = cc + 'aa'
      let nameBorderColore = cc + '00'
      // let theme = this.dataParam.theme || 'white'
      style['border'] = 'border: 1px solid ' + nameBorderColor
      style['box-shadow'] = nameBorderColors + ' 0px 0px 16px inset, ' + nameBorderColore + ' 0px 0px 0px'
      style['background-color'] = nameBackgroundColor
      style['font-size'] = fontSize + 'px'
      style['height'] = rowheight + 'px'
      style['color'] = nameFontColor
      return style
    },
    rightStyle () {
      let style = {}
      const { mergedConfig } = this
      let valuewidth = 50
      if (mergedConfig) {
        valuewidth = mergedConfig.valuewidth
      }
      style['width'] = valuewidth + 'px'
      return style
    },
    okStyle () {
      return function (item) {
        let style = {}
        const { mergedConfig } = this
        let vvBorderColor = 'rgb(42, 174, 255)'
        let vvBackgroundColor = 'rgba(23, 216, 161, 0.6)'
        let vvFontColor = '#fff'
        let fontSize = 12
        let vv0Op = '=='
        let vv0Value = '0'
        let vv0shineAble = true
        let vv0BackgroundColor = '#ff0000'
        if (mergedConfig) {
          fontSize = mergedConfig.fontSize
          vvBorderColor = mergedConfig.vvBorderColor
          vvBackgroundColor = mergedConfig.vvBackgroundColor
          vvFontColor = mergedConfig.vvFontColor

          vv0Op = mergedConfig.vv0Op
          vv0Value = mergedConfig.vv0Value
          vv0shineAble = mergedConfig.vv0shineAble
          vv0BackgroundColor = mergedConfig.vv0BackgroundColor
        }
        let js = item.okcount + ' ' + vv0Op + ' ' + vv0Value
        if (fontSize > 18) {
          fontSize = 18
        }
        let cc = colorSrc.normalColor(vvBorderColor)
        if (cc.length > 7) {
          cc = cc.substr(0, 7)
        }
        let vvBorderColors = cc + 'aa'
        let vvBorderColore = cc + '00'

        let flag = false
        if (vv0Value !== null && vv0Value !== undefined && vv0Value !== '') {
          try {
          // eslint-disable-next-line no-eval
            flag = eval('(' + js + ')')
          } catch (e) {}
        }
        if (flag) {
          vvBackgroundColor = vv0BackgroundColor
          if (vv0shineAble) {
            style['animation'] = 'opacityShine 2s'
            style['animation-iteration-count'] = 'infinite'
          }
        }
        style['border'] = 'border: 1px solid ' + vvBorderColor
        style['box-shadow'] = vvBorderColors + ' 0px 0px 16px inset, ' + vvBorderColore + ' 0px 0px 0px'
        style['background-color'] = vvBackgroundColor
        style['font-size'] = fontSize + 'px'
        style['color'] = vvFontColor
        return style
      }
    },
    errorStyle () {
      return function (item) {
        let style = {}
        const { mergedConfig } = this
        let vvBorderColor = 'rgb(42, 174, 255)'
        let vvBackgroundColor = 'rgba(23, 216, 161, 0.6)'
        let vvFontColor = '#fff'
        let fontSize = 12
        let vv1Op = '=='
        let vv1Value = '0'
        let vv1shineAble = true
        let vv1BackgroundColor = '#ff0000'
        if (mergedConfig) {
          fontSize = mergedConfig.fontSize
          vvBorderColor = mergedConfig.vvBorderColor
          vvBackgroundColor = mergedConfig.vvBackgroundColor
          vvFontColor = mergedConfig.vvFontColor

          vv1Op = mergedConfig.vv1Op
          vv1Value = mergedConfig.vv1Value
          vv1shineAble = mergedConfig.vv1shineAble
          vv1BackgroundColor = mergedConfig.vv1BackgroundColor
        }
        let js = item.errorcount + ' ' + vv1Op + ' ' + vv1Value
        if (fontSize > 18) {
          fontSize = 18
        }
        let cc = colorSrc.normalColor(vvBorderColor)
        if (cc.length > 7) {
          cc = cc.substr(0, 7)
        }
        let vvBorderColors = cc + 'aa'
        let vvBorderColore = cc + '00'
        let flag = false
        if (vv1Value !== null && vv1Value !== undefined && vv1Value !== '') {
          try {
          // eslint-disable-next-line no-eval
            flag = eval('(' + js + ')')
          } catch (e) {}
        }
        if (flag) {
          vvBackgroundColor = vv1BackgroundColor
          if (vv1shineAble) {
            style['animation'] = 'opacityShine 2s'
            style['animation-iteration-count'] = 'infinite'
          }
        }
        style['border'] = 'border: 1px solid ' + vvBorderColor
        style['box-shadow'] = vvBorderColors + ' 0px 0px 16px inset, ' + vvBorderColore + ' 0px 0px 0px'
        style['background-color'] = vvBackgroundColor
        style['font-size'] = fontSize + 'px'
        style['color'] = vvFontColor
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
    formatName (name) {
      if (name) {
        name = name.replace('\n', '<br>')
      }
      return name
    },
    interaction (item, event) {
      let label = this.mergedConfig.dimField
      let value = item.name
      let pos = { x: event.clientX - this.$refs[this.ref].getBoundingClientRect().left + 10, y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top }
      this.rightMenu(label, value, pos, item)
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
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
      let unit = ''
      if (mergedConfig) {
        formatterNum = mergedConfig.formatterNum
        okerrorText = mergedConfig.okerrorText || ''
        unit = mergedConfig.unit || ''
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

      return v + t + unit
    },
    errorcountFormat (count) {
      const { mergedConfig } = this
      let formatterNum = false
      let okerrorText = ''
      let unit = ''
      if (mergedConfig) {
        formatterNum = mergedConfig.formatterNum
        okerrorText = mergedConfig.okerrorText || ''
        unit = mergedConfig.unit || ''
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

      return v + t + unit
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
.devicestate-chart {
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
    .content {
      width: 100%;
      height: 100%;
      display: flex;
      .left {
        flex: 1;
        position: relative;
        overflow: hidden;
        display: flex;
        justify-content: center;
        align-content: center;
        overflow: hidden;
        .devicename {
          text-align: center;
          align-self: center;
        }
      }

      .right {
        display: flex;
        min-width: 50px;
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
