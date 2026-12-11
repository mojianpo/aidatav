<template>
  <div class="wgbaifenbizhutu-chart"
       :ref="ref"
       :style="rootstyle">
    <div class="row-item"
         v-for="(item, i) in datas"
         :key="'wgbaifenbizhutu_' + i"
         :style="rowstyle"
         @click="interaction(item, i, $event)">
      <div
        style="height: 100%;align-self: left;width:80%;position:relative;overflow:hidden;"
        :style="containerstyle(item)">
        <div class="inside"
            :style="insidestyle(item)">
          <div class="inside-column" :style="tiaostyle(item)" />
        </div>
        <div class="linebg" :style="linebgStyle(item)"></div>
      </div>
      <div class="row-text" style="height: 100%;display: flex;">
          <el-col style="padding-left:15px;" :style="colStyle(item)">
            <el-row style="color: #FFF; font-size: 12px;padding-top: 10px;" :style="labelStyle(item)">
              {{ item[mergedConfig.labelName] }}
            </el-row>
            <el-row style="font-size: 18px;padding-top: 10px;" :style="perStyle(item)">
              {{ getPercent(item, 'per') }}
            </el-row>
            <el-row style="color: #BFD9FF; font-size: 12px;padding-top: 10px;" :style="slashStyle(item)">
              {{ getPercent(item, '/')  }}
            </el-row>
          </el-col>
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
  name: 'wgbaifenbizhutuChart',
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
      ref: 'wgbaifenbizhutuElement',
      colors: [
        { name: '提示', rgb: 'rgba(255,225,132)', color: '#FFE184' },
        { name: '警告', rgb: 'rgba(255,117,52)', color: '#FF7534' },
        { name: '严重', rgb: 'rgba(255,53,53)', color: '#FF3535' },
        { name: '紧急', rgb: 'rgba(229,0,65)', color: '#E50041' }
      ],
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
    textstyle () {
      return null
    },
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
        if (this.mergedConfig.wgleftvalue) {
          style['margin-left'] = this.mergedConfig.wgleftvalue
        }
        if (this.mergedConfig.wgtopvalue) {
          style['margin-top'] = this.mergedConfig.wgtopvalue
        }
        color = this.hexify(color)
        const name = item.levelChi
        color = this.colors.find(e => e.name === name) ? this.isExistColor(name) : color
        style['width'] = this.mergedConfig.wgzhuzhuangkuandu + 'px' || '100%'
        style['background-image'] = 'linear-gradient(180deg, ' + color + '66 100%, ' + color + '00 0%)'
        style['border-top'] = color + ' 1px solid'
        style['border-bottom'] = color + ' 1px solid'
        style['position'] = 'relative'
        style['float'] = 'left'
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
      style['float'] = 'left'
      return style
    },
    labelStyle () {
      return function (item) {
        let style = {}
        return style
      }
    },
    perStyle () {
      return function (item) {
        let style = {}
        let color = '#FFF'
        const name = item.levelChi
        color = this.colors.find(e => e.name === name) ? this.isExistColor(name) : color
        style['color'] = color
        return style
      }
    },
    slashStyle () {
      return function (item) {
        let style = {}
        return style
      }
    },
    colStyle () {
      return function (item) {
        let style = {}
        if (this.mergedConfig.wgtopvalue) {
          style['padding-top'] = this.mergedConfig.wgtopvalue
        }
        return style
      }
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
        const name = item.levelChi
        color = this.colors.find(e => e.name === name) ? this.isExistColor(name) : color
        style['z-index'] = 0
        style['width'] = '100%'
        style['background-image'] = 'linear-gradient(180deg, ' + color + '66 100%, ' + color + '00 0%)'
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
        const name = item.levelChi
        color = this.colors.find(e => e.name === name) ? this.isExistColor(name) : color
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
    if (this.$refs.wgbaifenbizhutuElement) {
      this.$refs.wgbaifenbizhutuElement.innerHTML = ''
    }
  },
  watch: {},
  components: {},
  created () {},
  mounted () {},
  methods: {
    isExistColor (name) {
      let result = null
      this.colors.forEach(e => {
        result = (e.name === name) ? e.color : result
      })
      return result
    },
    hexify (color) {
      let values = color.replace(/rgba?\(/, '')
        .replace(/\)/, '')
        .replace(/[\s+]/g, '')
        .split(',')
      let a = parseFloat(values[3] || 1)
      let r = Math.floor(a * parseInt(values[0]) + (1 - a) * 255)
      let g = Math.floor(a * parseInt(values[1]) + (1 - a) * 255)
      let b = Math.floor(a * parseInt(values[2]) + (1 - a) * 255)
      return '#' +
('0' + r.toString(16)).slice(-2) +
('0' + g.toString(16)).slice(-2) +
('0' + b.toString(16)).slice(-2)
    },

    interaction (item, i, event) {
      let label = this.mergedConfig.labelName
      let value = item[this.mergedConfig.labelName]
      let pos = {
        x:
          event.clientX -
          this.$refs.wgbaifenbizhutuElement.getBoundingClientRect().left +
          10,
        y:
          event.clientY -
          this.$refs.wgbaifenbizhutuElement.getBoundingClientRect().top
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
    getPercent (item, type) {
      let res = ''
      if (type === 'per') {
        res =
          this.formatNum(item.percent) +
          '%'
      } else {
        res =
          this.formatNum(item[this.mergedConfig.valueName]) +
          '/' +
          this.formatNum(item[this.mergedConfig.sumName])
      }
      return res
    },
    formatNum (v) {
      return numberGolbalFormat(',.2f', v)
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
.wgbaifenbizhutu-chart {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  z-index: 1;

  .row-item {
    transition: all 0.3s;
    display: inline;
    flex-direction: column;
    justify-content: center;
    flex-shrink: 0;
    .linebg{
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
