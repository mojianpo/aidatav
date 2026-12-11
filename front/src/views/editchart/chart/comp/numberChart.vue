<template>
  <div class="number-chart" ref="numberElement" @mousemove="uimouseenter($event)">
    <div class="wrap">
      <span class="number" v-for="(item, index) in dataParam.data || []" :key="index" :style="listyle(item)">
        <span v-if="index > 0" v-html="qianfenHtml()" :style="qianfenstyle"></span>
        <span :style="jjstyle(item, index)" v-html="jjvalue(item)" v-if="dataParam.obj && dataParam.obj.showjj"></span>
        <digital-flop  :themeId="dataParam.themeId" :color="valuecolor(item, index)" :fontSize="dyDataParam.fontSize"
          :ledAble="dyDataParam.ledAble" :height="dyDataParam.rowheight" :weimincount="dyDataParam.weimincount"
          :value="getValue(item)">
        </digital-flop>
        <span :style="jtstyle(item)" v-if="dyDataParam.showjt" :class="jtvalueclazz(item)"></span>
      </span>
    </div>
  </div>
</template>

<script>
import DigitalFlop from '@/components/DigitalFlop/index.vue'
import { numberGolbalFormat } from '@/utils/index.js'
import { conflictColor } from '@/utils/commonDataConverter'
import autoResize from '@/mixin/autoResize'
export default {
  name: 'numberChart',
  mixins: [autoResize],
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      }
    }
  },
  data() {
    return {
      dataParam: { obj: {} },
      x: 0,
      y: 0
    }
  },
  computed: {
    dyDataParam(){
      if(this.dataParam && this.dataParam.obj){
        return this.dataParam.obj
      }
      return {}
    },
    listyle() {
      return function (item) {
        let style = {}
        if (this.dataParam && this.dataParam.obj) {
          let fontSize = this.dataParam.obj.fontSize
          let color = [this.dataParam.obj.fontStartColor, this.dataParam.obj.fontEndColor]
          style['font-size'] = fontSize
          // style['line-height'] = this.dataParam.obj.rowheight + 'px'
          style['background'] = `linear-gradient(${color[0]}, ${color[1]})`
        }
        return style
      }
    },
    qianfenstyle() {
      let style = {}
      if (this.dataParam && this.dataParam.obj) {
        let fontsize = this.dataParam.obj.fontSize
        if (fontsize < 12) {
          fontsize = 12
        }
        style['font-size'] = fontsize + 'px'
      }
      return style
    },
    jjstyle() {
      return function (item, index) {
        let style = {}
        let color = ''
        if (this.dataParam && this.dataParam.obj) {
          let fontsize = this.dataParam.obj.fontSize / 1.3
          if (fontsize < 12) {
            fontsize = 12
          }
          if (this.dataParam.obj.piaohongset) {
            if (item < this.dataParam.obj.piaohongvalue) {
              color = this.dataParam.obj.piaohongcolor
            } else {
              color = this.dataParam.obj.piaolvcolor
            }
            style['color'] = color
            style['font-size'] = fontsize + 'px'
          } else {
            style['display'] = 'none'
          }
        }

        return style
      }
    },
    jtstyle() {
      return function (item) {
        let style = {}
        let color = ''
        if (this.dataParam && this.dataParam.obj) {
          let fontsize = this.dataParam.obj.fontSize / 1.6
          if (fontsize < 12) {
            fontsize = 12
          }
          if (this.dataParam.obj.piaohongset) {
            if (item < this.dataParam.obj.piaohongvalue) {
              color = this.dataParam.obj.piaohongcolor
            } else {
              color = this.dataParam.obj.piaolvcolor
            }
            style['color'] = color
            style['font-size'] = fontsize + 'px'
          } else {
            style['display'] = 'none'
          }
        }
        return style
      }
    },

    valuecolor() {
      return function (item, index) {
        let color
        if (this.dataParam && this.dataParam.obj) {
          color = this.dataParam.obj.fontStartColor
          if (this.dataParam.obj.piaohongset) {
            if (item < this.dataParam.obj.piaohongvalue) {
              color = this.dataParam.obj.piaohongcolor
            } else {
              color = this.dataParam.obj.piaolvcolor
            }
          }

          let a = conflictColor(this.fieldNameByIndex(index), item, index, this.dataParam.obj.cfarr, this.dataParam.obj.json)
          if (a) {
            color = a
          }
        }

        return color
      }
    },
    jtvalueclazz() {
      return function (item) {
        let v = ''
        if (this.dataParam.obj.piaohongset) {
          if (item < this.dataParam.obj.piaohongvalue) {
            v = 'iconfont jt bes-xiajiantou'
          } else {
            v = 'iconfont jt bes-shangjiantou'
          }
        }
        return v
      }
    }
  },
  beforeDestroy() {
    this.dataParam = {}
    if (this.$refs.numberElement) {
      this.$refs.numberElement.innerHTML = ''
    }
    window.removeEventListener('resize', this.resizeWin, false)
  },
  watch: {},
  components: {
    DigitalFlop
  },
  created() {
    window.addEventListener('resize', this.resizeWin, false)
  },
  mounted() {

  },
  methods: {
    fieldNameByIndex(index) {
      let tem = ''
      let m = this.dataParam.obj.json.ds.m || []
      if (index < m.length) {
        tem = m[index].aliasName || ''
        if (tem === '') {
          tem = m[index].fieldName
        }
      }
      return tem
    },
    qianfenHtml() {
      return '&nbsp;' + this.dyDataParam.separator + '&nbsp;'
    },
    uimouseenter(e) {
      this.x = e.currentTarget.getBoundingClientRect().left
      this.y = e.currentTarget.getBoundingClientRect().top
    },
    jjvalue(item) {
      if (item < this.dyDataParam.piaohongvalue) {
        return '-'
      } else {
        return '+'
      }
    },
    getValue(item) {
      let v = item
      if (v === null || v === undefined || v === 'undefined') {
        v = ''
      }
      if (this.dyDataParam.formatterNum) {
        // v = d3.format(',')(v)
        v = numberGolbalFormat(this.dataParam.obj.formatterNum, v, null, this.dataParam.obj.lang)
      }
      return v + ''
    },
    disposeDom() {
      if (this.dataParam && this.dataParam.disposeDom) {
        this.dataParam.disposeDom()
      }
    },
    resizeWin() {
      if (this.dataParam && this.dataParam.init) {
        this.dataParam.init()
      }
    },
    loadChart(dataParam) {
      this.dataParam = dataParam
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
    updateStyle(themeId) {
      this.dataParam['themeId'] = themeId
      this.disposeDom()
      this.loadChart(this.dataParam)
    }
  }
}
</script>

<style lang="scss" scoped>
.number-chart {
  width: 95%;
  height: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  position: relative;
  overflow: auto;
  margin: 0 auto;
  text-align: center;
  overflow-y: hidden;
  white-space: nowrap;
  z-index: 1;

  .wrap {
    margin: 0 auto;
    font-family: lcd;

    .number {
      margin: 0;
      padding: 0;
      display: inline-flex;
      align-items: center;
      vertical-align: middle;
      -webkit-background-clip: text !important;
      color: transparent;
      font-family: lcd;
    }
  }
}
</style>
