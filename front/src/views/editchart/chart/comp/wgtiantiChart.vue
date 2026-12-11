<template>
  <div class="wgtianti-chart"
       :ref="ref"
       :style="chartstyle">
    <div class="row-item"
         v-for="(item, i) in datas"
         :key="item.toString()"
         :style="rowStyle"
         @click="interaction(item,i,$event)"
         >
         <div v-if="showNo" :style="xuhaoStyle">{{xuhaotitle}}{{i + 1}}</div>
         <div :style="nameStyle"
              :title="item[mergedConfig.labelName]"
               v-text="item[mergedConfig.labelName]"></div>
         <div :style="middleStyle">
           <div style="position:relative;width: 100%;height: 100%;display: flex;flex-direction: row;align-items: center;justify-content: center;flex-wrap: nowrap;align-content: flex-start;">
             <div class="progress-bar" :style="processBarStyle">
               <div class="progress-bar-bar" :style="middleTiao(item,i)"></div>
            </div>
            <span :style="subValueStyle" :title="getSubValue(item)">{{getSubValue(item)}}</span>
          </div>
         </div>
         <div :style="valueStyle"
              :title="getValue(item)"
               v-text="getValue(item)" ></div>
    </div>
</div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import { numberGolbalFormat } from '@/utils/index.js'

export default {
  name: 'wgtiantiChart',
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
      ref: 'wgtiantiElement',
      dataParam: {},
      defaultConfig: {
        data: [],
        showNo: false,
        unit: '',
        labelName: '',
        valueName: '',
        middleName: ''
      },
      mergedConfig: null,
      datas: [],
      widths: []
    }
  },
  computed: {
    showNo () {
      if (this.mergedConfig) {
        return this.mergedConfig.showNo
      }
      return false
    },
    xuhaotitle () {
      if (this.mergedConfig) {
        return this.mergedConfig.xuhaotitle || ''
      }
      return 'No.'
    },
    rowStyle () {
      let style = {}
      if (this.mergedConfig) {
        style['height'] = this.mergedConfig.rowheight + 'px'
        style['line-height'] = this.mergedConfig.rowheight + 'px'
      }
      return style
    },
    xuhaoStyle () {
      let style = {}
      if (this.mergedConfig) {
        if (this.mergedConfig.xuhaostyle) {
          try {
            style = JSON.parse(this.mergedConfig.xuhaostyle) || {}
          } catch (e) {}
        }
        let color = this.mergedConfig.xuhaoColor || '#409fff'
        let fontSize = this.mergedConfig.fontSize
        style['font-size'] = fontSize + 'px'
        style['color'] = color
      }
      if (this.widths.length > 0) {
        style['width'] = this.widths[0]
      }
      style['padding-left'] = '10px'
      style['text-align'] = 'left'
      return style
    },
    nameStyle () {
      let style = {}
      let index = 0
      if (this.showNo) {
        index = 1
      }
      if (this.mergedConfig) {
        let color = this.mergedConfig.color || '#409fff'
        let fontSize = this.mergedConfig.fontSize
        style['font-size'] = fontSize + 'px'
        style['color'] = color
      }
      if (this.widths.length > index) {
        style['width'] = this.widths[index]
      }
      style['padding-left'] = '10px'
      style['text-align'] = 'left'
      style['white-space'] = 'nowrap'
      style['overflow'] = 'hidden'
      return style
    },
    middleStyle () {
      let style = {}
      let index = 1
      if (this.showNo) {
        index = 2
      }
      if (this.mergedConfig) {
        let color = this.mergedConfig.color || '#409fff'
        let fontSize = this.mergedConfig.fontSize
        style['font-size'] = fontSize + 'px'
        style['color'] = color
      }
      if (this.widths.length > index) {
        style['width'] = this.widths[index]
      }
      style['padding-left'] = '10px'
      style['text-align'] = 'left'
      return style
    },
    valueStyle () {
      let style = {}
      let index = 2
      if (this.showNo) {
        index = 3
      }
      if (this.mergedConfig) {
        let color = this.mergedConfig.color || '#409fff'
        let fontSize = this.mergedConfig.fontSize
        style['font-size'] = fontSize + 'px'
        style['color'] = color
      }
      if (this.widths.length > index) {
        style['width'] = this.widths[index]
      }
      style['padding-left'] = '10px'
      style['text-align'] = 'left'
      style['overflow'] = 'hidden'
      return style
    },
    subValueStyle () {
      let style = {}

      if (this.mergedConfig) {
        let color = this.mergedConfig.tiaotextcolor || '#409fff'
        let fontSize = this.mergedConfig.fontSize
        style['font-size'] = fontSize * 0.8 + 'px'
        style['color'] = color
      }
      style['padding-left'] = '10px'
      style['text-align'] = 'left'
      style['position'] = 'absolute'
      style['left'] = 0
      return style
    },
    processBarStyle () {
      let style = {}
      style['width'] = '100%'
      style['border-radius'] = '5px'
      style['height'] = '10px'
      if (this.mergedConfig) {
        style['height'] = this.mergedConfig.tiaoheight + 'px'
        style['background-color'] = this.mergedConfig.tiaobgcolor
      }
      return style
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.wgtiantiElement) {
      this.$refs.wgtiantiElement.innerHTML = ''
    }
  },
  watch: {},
  components: {},
  created () {},
  mounted () {},
  methods: {
    interaction (item, i, event) {
      let label = this.mergedConfig.labelName
      let value = item[this.mergedConfig.labelName]
      let pos = { x: event.clientX - this.$refs.wgtiantiElement.getBoundingClientRect().left + 10, y: event.clientY - this.$refs.wgtiantiElement.getBoundingClientRect().top }
      this.rightMenu(label, value, pos, item)
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    getValue (item) {
      if (!this.mergedConfig) {
        return ''
      }

      let res = ''
      let unit = (this.mergedConfig.unit || '').split(',') || []
      if (unit.length > 0) {
        res = this.formatNum(item[this.mergedConfig.valueName]) + unit[0]
      } else {
        res = this.formatNum(item[this.mergedConfig.valueName])
      }

      if (res === 'null') {
        return ''
      } else {
        return res
      }
    },
    getSubValue (item) {
      if (!this.mergedConfig || !this.mergedConfig.middleName) {
        return ''
      }
      let res = ''
      let unit = (this.mergedConfig.unit || '').split(',') || []
      if (unit.length > 1) {
        res = this.formatNum(item[this.mergedConfig.middleName]) + unit[1]
      } else {
        res = this.formatNum(item[this.mergedConfig.middleName])
      }

      if (res === 'null') {
        return ''
      } else {
        return res
      }
    },
    middleTiao (item, index) {
      let style = {}
      let bg = 'linear-gradient(to right, rgb(36, 203, 255) 30%, rgb(144, 0, 255) 100%)'
      let maxvalue = 0
      if (this.mergedConfig) {
        maxvalue = this.mergedConfig.maxvalue
        let value = item[this.mergedConfig.valueName]
        let value1 = item[this.mergedConfig.middleName]
        let name = item[this.mergedConfig.labelName]
        let shineAble = false
        let sc = ''
        let ec = ''
        let stcolorset = this.mergedConfig.stcolorset || ''
        let dd = []
        try {
          if (stcolorset) {
            dd = JSON.parse(stcolorset)
          }
        } catch (e) {}
        if (dd) {
          for (let d of dd) {
            let dv = d.value
            let startColor = d.startColor
            let endColor = d.endColor
            let dshineAble = d.shineAble
            try {
              if (name === dv || dv === value || parseInt(dv) === value) {
                sc = startColor
                ec = endColor
                shineAble = dshineAble
                break
              } else {
                if (dv.indexOf('return') === -1 && dv.indexOf('if') === -1 && dv.indexOf('&') === -1 && dv.indexOf('<') === -1 && dv.indexOf('>') === -1 && dv.indexOf('=') === -1 && dv.indexOf('|') === -1) {
                  continue
                }
                if (dv.indexOf('return') === -1) {
                  dv = 'return ' + dv
                }
                // eslint-disable-next-line no-new-func
                let func = new Function('name', 'value', 'value1', 'index', dv)
                let v = func(name, value, value1, index)
                if (v) {
                  sc = startColor
                  ec = endColor
                  shineAble = dshineAble
                  break
                }
              }
            } catch (ee) {}
          }
        }
        if (sc && ec) {
          bg = 'linear-gradient(to right, ' + sc + ' 30%, ' + ec + ' 100%)'
        }
        if (shineAble) {
          style['animation'] = 'opacityShine 2s'
          style['animation-iteration-count'] = 'infinite'
        }
      }
      if (bg.startsWith('linear')) {
        style['background-image'] = bg
      } else {
        style['background-image'] = 'url(' + bg + ')'
      }
      let percent = 0
      if (maxvalue) {
        percent = item[this.mergedConfig.valueName] * 100 / maxvalue
      }
      if (percent < 0) {
        percent = 0
      }

      style['width'] = percent + '%'
      style['height'] = '100%'
      style['overflow'] = 'hidden'
      style['border-radius'] = '5px'
      style['background-repeat'] = 'norepeat'
      style['background-size'] = '100% 100%'
      return style
    },
    formatNum (v) {
      return numberGolbalFormat(this.mergedConfig.formatterNum, v)
    },
    onResize () {

    },
    calcData () {
      this.initMergeConfig()
    },
    initMergeConfig () {
      let { defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        this.dataParam.config || {}
      )
      let ws = []
      if (this.mergedConfig.columnWidth) {
        ws = this.mergedConfig.columnWidth.split(',')
      }
      this.widths = ws
      this.datas = this.dataParam.data || []
    },

    disposeDom () {

    },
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
.wgtianti-chart {
  width: 100%;
  height: 100%;
  padding-bottom: 5px;
  padding-right: 5px;
  position: relative;
  overflow-x: hidden;
  z-index: 1;
  .row-item {
    transition: all 0.3s;
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    align-items: center;
    overflow: hidden;

  }

}

</style>
