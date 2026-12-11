<template>
  <div class="baifenbizhutu-chart"
       :ref="ref"
       :style="rootstyle">
    <div class="row-item"
         v-for="(item, i) in datas"
         :key="'baifenbizhutu_' + i"
         :style="rowstyle"
         @click="interaction(item, i, $event)">
      <span v-if="mergedConfig.isIncrement"
            style="text-align: center; padding-bottom: 10px">{{ item[mergedConfig.labelName] }}</span>
      <div style="height: 100%;align-self: center;width:80%;position:relative;"
           class="item-box"
           :style="containerstyle(item)">
        <div class="inside"
             :style="insidestyle(item)">
          <div class="inside-column"
               :style="tiaostyle(item)"></div>
        </div>
        <div v-if="(mergedConfig.isIncrement && mergedConfig.isShowTooltip)"
             class="item-box-tooltip"
             :style="`left: ${i !== datas.length - 1 ? '10px' : 'auto'};right: ${i !== datas.length - 1 ? 'auto' : '12px'}`">
          <div class="item-box-tooltip-text"
               v-html="getTooltipText(item)" />
        </div>
        <div v-if="!(mergedConfig.isIncrement && mergedConfig.isShowTooltip)"
             class="info-name"
             :title="item[mergedConfig.labelName]"
             v-html="getName(item)"
             :style="infonamestyle" />
        <div v-if="!(mergedConfig.isIncrement && mergedConfig.isShowTooltip)"
             class="ranking-value"
             :style="percentStyle(item)"
             v-html="getPercent(item)"> </div>
        <div class="linebg"
             :style="linebgStyle(item)"></div>
      </div>
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import { numberGolbalFormat } from '@/utils/index.js'
import { Base64 } from 'js-base64'

export default {
  name: 'baifenbizhutuChart',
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
      clickable: false,
      ref: 'baifenbizhutuElement',
      dataParam: {},
      defaultConfig: {
        labelName: '',
        valueName: ''
      },
      mergedConfig: null,
      datas: []
    }
  },
  computed: {
    containerstyle: function () {
      return function (item) {
        let style = {}
        let color = 'rgba(59,139,255,1)'
        if (this.mergedConfig) {
          let bgcolor = item._color
          if (bgcolor) {
            color = bgcolor
          }
        }
        color = this.hexify(color)
        style['background-image'] =
          'linear-gradient(180deg, ' + color + '00 0%, ' + color + '33 100%)'
        style['border-top'] = color + ' 2px solid'
        style['border-bottom'] = color + ' 2px solid'
        style['position'] = 'relative'
        return style
      }
    },
    rootstyle () {
      let style = {}
      if (this.mergedConfig) {
        // style['justify-content'] = this.mergedConfig.vdirect
        if (this.mergedConfig.columncount > 1) {
          style['flex-direction'] = 'row'
          style['flex-wrap'] = 'wrap'
        }
        if (this.mergedConfig.isIncrement && this.mergedConfig.wholeTop) {
          style['margin-top'] = this.mergedConfig.wholeTop
        }
      }
      style['cursor'] = this.clickable ? 'pointer' : 'auto'
      return style
    },
    rowstyle () {
      let style = {}
      if (this.mergedConfig) {
        style['height'] = this.mergedConfig.rowheight + 'px'
        style['font-size'] = this.mergedConfig.fontSize + 'px'
        style['color'] = this.mergedConfig.labelColor
        style['width'] = 100 / this.mergedConfig.columncount + '%'
        if (this.datas.length > this.mergedConfig.columncount) {
          style['padding-bottom'] = '2%'
        }
      }

      return style
    },
    tiaostyle () {
      return function (item) {
        let style = {}
        let color = 'rgba(59,139,255,1)'
        if (this.mergedConfig) {
          style['height'] = item.percent > 100 ? 100 : item.percent + '%'
          let bgcolor = item._color
          if (bgcolor) {
            color = bgcolor
          }
        }
        color = this.hexify(color)
        style['z-index'] = 0
        style['width'] = '100%'
        style['background-image'] =
          'linear-gradient(180deg, ' + color + ' 0%, ' + color + '1a 100%)'
        return style
      }
    },
    linebgStyle () {
      return function (item) {
        let style = {}
        let color = 'rgba(59,139,255,1)'

        let bgcolor = item._color
        if (bgcolor) {
          color = bgcolor
        }

        let bg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="108px" height="165px" viewBox="0 0 108 165" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>光线</title>
    <defs>
        <linearGradient x1="50.0260515%" y1="0%" x2="49.9739485%" y2="50%" id="linearGradient-1">
            <stop stop-color="${color}" offset="0%"></stop>
            <stop stop-color="${color}" stop-opacity="0" offset="99.9918051%"></stop>
        </linearGradient>
        <linearGradient x1="50.162822%" y1="0%" x2="49.837178%" y2="50%" id="linearGradient-2">
            <stop stop-color="${color}" offset="0%"></stop>
            <stop stop-color="${color}" stop-opacity="0" offset="99.9918051%"></stop>
        </linearGradient>
    </defs>
    <g id="页面-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="数据资源中心" transform="translate(-1756.000000, -459.000000)">
            <g id="光线" transform="translate(1756.000000, 459.000000)">
                <polygon id="矩形备份-25" fill="url(#linearGradient-1)" opacity="0.6" points="19.2459292 103.166667 19.2459292 59.3571429 19.7540708 59.3571429 19.7540708 103.166667"></polygon>
                <polygon id="矩形备份-31" fill="url(#linearGradient-1)" opacity="0.573428199" points="92.2459292 86.7380952 92.2459292 42.9285714 92.7540708 42.9285714 92.7540708 86.7380952"></polygon>
                <polygon id="矩形备份-28" fill="url(#linearGradient-2)" opacity="0.529436384" points="42.7459292 56.0714286 42.7459292 38.547619 43.2540708 38.547619 43.2540708 56.0714286"></polygon>
                <polygon id="矩形备份-29" fill="url(#linearGradient-2)" opacity="0.553199405" points="61.7459292 87.8333333 61.7459292 70.3095238 62.2540708 70.3095238 62.2540708 87.8333333"></polygon>
                <polygon id="矩形备份-32" fill="url(#linearGradient-2)" points="81.7459292 97.6904762 81.7459292 80.1666667 82.2540708 80.1666667 82.2540708 97.6904762"></polygon>
                <polygon id="矩形备份-30" fill="url(#linearGradient-2)" points="42.7459292 106.452381 42.7459292 88.9285714 43.2540708 88.9285714 43.2540708 106.452381"></polygon>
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
    percentStyle () {
      return function (item) {
        let style = {}
        if (this.mergedConfig) {
          let color = this.mergedConfig.valuefontcolor || '#409fff'
          let fontsize = this.mergedConfig.valuefontsize
          style['line-height'] = fontsize * 2 + 'px'
          style['color'] = color
          style['font-size'] = fontsize + 'px'
          style['text-align'] = 'center'
          style['width'] = '100%'
          style['position'] = 'absolute'
          style['top'] = this.mergedConfig.topvalue
          style['z-index'] = '3000'
        }
        return style
      }
    },
    insidestyle () {
      return function (item) {
        let style = {}
        if (this.mergedConfig) {
          style['width'] = '80%'
          style['height'] = '100%'
          style['margin'] = 'auto'
        }
        let shineAble = item._shineAble
        if (shineAble) {
          style['animation'] = 'opacityShine 2s'
          style['animation-iteration-count'] = 'infinite'
        }
        return style
      }
    },
    infonamestyle () {
      let style = {}
      if (this.mergedConfig) {
        style['line-height'] = this.mergedConfig.fontSize * 2 + 'px'
        style['top'] = style['top'] = this.mergedConfig.toplabel
      }
      style['text-align'] = 'center'
      style['width'] = '100%'
      style['overflow'] = 'hidden'
      style['position'] = 'absolute'
      style['z-index'] = '3000'
      style['word-break'] = 'keep-all'
      return style
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.baifenbizhutuElement) {
      this.$refs.baifenbizhutuElement.innerHTML = ''
    }
  },
  watch: {},
  components: {},
  created () {},
  mounted () {},
  methods: {
    hexify (color) {
      let values = color
        .replace(/rgba?\(/, '')
        .replace(/\)/, '')
        .replace(/[\s+]/g, '')
        .split(',')
      let a = parseFloat(values[3] || 1)
      let r = Math.floor(a * parseInt(values[0]) + (1 - a) * 255)
      let g = Math.floor(a * parseInt(values[1]) + (1 - a) * 255)
      let b = Math.floor(a * parseInt(values[2]) + (1 - a) * 255)
      return (
        '#' +
        ('0' + r.toString(16)).slice(-2) +
        ('0' + g.toString(16)).slice(-2) +
        ('0' + b.toString(16)).slice(-2)
      )
    },

    interaction (item, i, event) {
      let label = this.mergedConfig.labelName
      let value = item[this.mergedConfig.labelName]
      let pos = {
        x:
          event.clientX -
          this.$refs.baifenbizhutuElement.getBoundingClientRect().left +
          10,
        y:
          event.clientY -
          this.$refs.baifenbizhutuElement.getBoundingClientRect().top
      }
      this.rightMenu(label, value, pos, item)
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    getName (item) {
      let res = ''
      if (this.mergedConfig.tuPercent) {
        res = item[this.mergedConfig.labelName]
      } else {
        res = item[this.mergedConfig.labelName]
      }
      return res
    },
    getTooltipText (item) {
      let res = ''
      res = '已用: ' + this.formatNum(item[this.mergedConfig.valueName])
      if (this.mergedConfig.isIncrement && this.mergedConfig.showCompany) {
        res = res + ' ' + item.unit
      }
      res = res + '</br>'
      res = res + '总量: ' + this.formatNum(item[this.mergedConfig.sumName])
      if (this.mergedConfig.isIncrement && this.mergedConfig.showCompany) {
        res = res + ' ' + item.unit
      }
      // console.log(res)
      return res
    },
    getPercent (item) {
      let res = ''
      if (this.mergedConfig.tuPercent) {
        res = this.formatNum(item.percent) + '%'
      } else {
        res =
          this.formatNum(item[this.mergedConfig.valueName]) +
          '/' +
          this.formatNum(item[this.mergedConfig.sumName])
        if (this.mergedConfig.isIncrement && this.mergedConfig.showCompany) {
          res = res + ' ' + item.unit
        }
      }
      return res
    },
    formatNum (v) {
      return numberGolbalFormat(this.mergedConfig.formatterNum, v)
    },
    onResize () {},
    calcData () {
      this.initMergeConfig()
    },
    initMergeConfig () {
      let { defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        this.dataParam.config || {}
      )
      let data = this.dataParam.data || []
      const indexs = [
        'firstCloumnColor',
        'secondCloumnColor',
        'thirdCloumnColor',
        'fouthCloumnColor'
      ]
      if (this.dataParam.srcdata && this.dataParam.srcdata.length) {
        this.dataParam.srcdata.forEach((e, index) => {
          const da = data[index]
          if (e.unit) {
            da['unit'] = e.unit
          }
          if (
            this.mergedConfig.isIncrement &&
            this.mergedConfig[indexs[index]]
          ) {
            da['_color'] = this.mergedConfig[indexs[index]]
          }
        })
      }
      this.datas = data
      if (this.mergedConfig.emitKey && this.mergedConfig.emitKey.length > 0) {
        this.clickable = true
      }
    },
    disposeDom () {},
    loadChart (dataParam) {
      this.dataParam = dataParam
      this.calcData()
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
// .el-tooltip {
//   position: relative;
//   z-index: 9999;
// }

.baifenbizhutu-chart {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  z-index: 1;
  .item-box {
    .item-box-tooltip {
      position: absolute;
      top: 16px;
      opacity: 0;
      font-size: 12px;
      padding: 10px;
      border-radius: 4px;
      white-space: pre-wrap;
      height: auto;
      width: max-content;
      background-color: #fff;
      z-index: 10000;
      .item-box-tooltip-text {
        white-space: normal;
        width: 100%;
        height: 100%;
        line-height: 18px;
        word-break: break-all;
      }
    }
    &:hover {
      .item-box-tooltip {
        opacity: 1;
      }
    }
  }
  .row-item {
    transition: all 0.3s;
    display: flex;
    flex-direction: column;
    justify-content: center;
    flex-shrink: 0;
    .linebg {
      position: absolute;
      width: 100%;
      height: 100%;
      z-index: 0;
      top: 30%;
      left: 0;
      overflow: hidden;
      -webkit-animation: top-bottom 3s 2s infinite linear;
      -moz-animation: top-bottom 3s 2s infinite linear;
      -o-animation: top-bottom 3s 2s infinite linear;
      animation: top-bottom 3s 2s infinite linear;
    }
  }
  .inside {
    position: relative;
    z-index: 2;
  }
  .inside-column {
    position: absolute;
    bottom: 0;
  }
}
</style>
