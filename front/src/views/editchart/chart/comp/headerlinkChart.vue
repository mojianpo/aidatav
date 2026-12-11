<template>
  <div class="headerlink-chart"
       :ref="ref"
       :style="rootStyle">
    <div class="head"
         :style="headstyle">
      <div :style="leftStyle">
        <span v-for="(item,index) in leftdatas"
              :key="'left_' + index"
              :style="listyle('left',item)"
              :class="activeValueClass(item)"
              @click="interaction('left',item,index,$event)"
              :title="item.value">
          <span class="maintitle"> {{ formatValue(item.value) }} </span>
          <span class="subtitle"
                :style="substyle">{{ item.subvalue}}</span>
          <span class="border"
                :style="borderstyle('left',item)"></span>
        </span>
      </div>
      <div :style="centerStyle">
        <span class="centertitle"
              :style="centerstyle"
              v-if="mergedConfig  && mergedConfig.centerdata"> {{mergedConfig.centerdata}} </span>
        <span class="centersubtitle"
              :style="centersubstyle"
              v-if="mergedConfig && mergedConfig.centersubdata">{{mergedConfig.centersubdata}}</span>
      </div>
      <div :style="rightStyle">
        <span v-for="(item,index) in rightdatas"
              :key="'right_' + index"
              :style="listyle('right',item)"
              :class="activeValueClass(item)"
              @click="interaction('right',item,index,$event)"
              :title="item.value">
          <span class="maintitle"> {{ formatValue(item.value) }} </span>
          <span class="subtitle"
                :style="substyle">{{ item.subvalue}}</span>
          <span class="border"
                :style="borderstyle('left',item)"></span>
        </span>
      </div>

    </div>
    <a :href="homehref"
       class="home"
       :title="hometitle"
       :style="homeStyle"
       v-if="showhome"><i class="el-icon-back"></i><span style="margin-left: 5px;">{{hometitle}}</span></a>
  </div>
</template>

<script>
import { deepMerge, deepClone, formatBg } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import * as d3 from 'd3'
import $ from 'jquery'

export default {
  name: 'headerlinkChart',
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
      ref: 'headerlinkChart',
      dataParam: {},
      defaultConfig: {},
      mergedConfig: null,
      leftdatas: [],
      rightdatas: [],
      activeValue: '',
      activeIndex: '',
      $timer: null,
      headerkey: 'headerkey'
    }
  },
  computed: {
    homeStyle () {
      let style = {}
      if (this.dataParam && this.dataParam.themeId === 'blue') {
        style['color'] = '#fff'
      } else {
        style['color'] = '#666'
      }
      const { mergedConfig } = this
      if (mergedConfig) {
        style['top'] = mergedConfig.hometop + 'px'
        style['left'] = mergedConfig.homeleft + 'px'
      }
      return style
    },
    activeValueClass () {
      return function (item) {
        if (item && item.value && item.value === this.activeValue) {
          return 'item active ' + item.clazz
        } else {
          return 'item ' + item.clazz
        }
      }
    },
    showhome () {
      const { mergedConfig } = this
      if (mergedConfig) {
        return mergedConfig.showhome
      }
      return false
    },
    hometitle () {
      const { mergedConfig } = this
      let hometitle = ''
      if (mergedConfig) {
        hometitle = mergedConfig.hometitle || ''
      }
      return hometitle
    },
    homehref () {
      const { mergedConfig } = this
      if (mergedConfig) {
        let homelink = mergedConfig.homelink || '#'
        if (homelink.startsWith('/')) {
          homelink = window.g.vue_app_base_api + homelink
        }
        return homelink
      }
      return '#'
    },
    rootStyle () {
      let style = {}
      style['justify-content'] = 'center'
      style['align-items'] = 'center'

      return style
    },
    headstyle () {
      let style = {}
      const { mergedConfig } = this
      if (!mergedConfig) {
        return style
      }
      let fontSize = mergedConfig.fontSize
      let rowheight = mergedConfig.rowheight
      style['font-size'] = fontSize + 'px'
      style['height'] = rowheight + 'px'
      style['overflow'] = 'hidden'

      return style
    },
    centerStyle () {
      let style = {}
      const { mergedConfig } = this
      if (!mergedConfig) {
        return style
      }
      let centerwidth = mergedConfig.centerwidth
      style['width'] = centerwidth + '%'
      style['height'] = '100%'
      style['display'] = 'flex'
      style['flex-direction'] = 'column'
      style['justify-content'] = 'center'
      style['align-items'] = 'center'
      style['margin-top'] = '10px'

      return style
    },
    leftStyle () {
      let style = {}
      const { mergedConfig } = this
      if (!mergedConfig) {
        return style
      }
      let centerwidth = mergedConfig.centerwidth
      let v = (100 - centerwidth) / 2
      style['width'] = v + '%'
      style['height'] = '100%'
      style['display'] = 'flex'
      style['flex-direction'] = 'row'
      style['justify-content'] = 'center'
      style['align-items'] = 'flex-start'
      return style
    },
    rightStyle () {
      let style = {}
      const { mergedConfig } = this
      if (!mergedConfig) {
        return style
      }
      let centerwidth = mergedConfig.centerwidth
      let v = (100 - centerwidth) / 2
      style['width'] = v + '%'
      style['height'] = '100%'
      style['display'] = 'flex'
      style['flex-direction'] = 'row'
      style['justify-content'] = 'center'
      style['align-items'] = 'flex-start'
      return style
    },
    borderstyle () {
      return function (key, item) {
        let style = {}
        const { mergedConfig } = this
        if (!mergedConfig) {
          style['visiblity'] = 'hidden'
          return style
        }
        let activeColor = mergedConfig.activeColor
        let bg = mergedConfig.activeBg
        bg = formatBg(bg)

        if (item && item.value && item.value === this.activeValue) {
          style['visiblity'] = ''

          if (bg) {
            if (bg.startsWith('linear')) {
              style['background-image'] = bg
            } else {
              style['background-image'] = 'url(' + bg + ') '
            }
          } else {
            style['background-color'] = activeColor
          }
        } else {
          style['visiblity'] = 'hidden'
        }

        return style
      }
    },
    centerstyle () {
      let style = {}
      const { mergedConfig } = this
      if (!mergedConfig) {
        return style
      }
      let fontSize = mergedConfig.fontSize * 1.6
      style['font-size'] = fontSize + 'px'
      style['font-weight'] = '700'
      return style
    },
    centersubstyle () {
      let style = {}
      style['padding-top'] = '3px'
      const { mergedConfig } = this
      if (!mergedConfig) {
        return style
      }

      return style
    },
    substyle () {
      let style = {}
      const { mergedConfig } = this
      if (!mergedConfig) {
        return style
      }
      let fontSize = mergedConfig.fontSize * 0.8
      style['margin-top'] = '3px'

      style['font-size'] = fontSize + 'px'
      return style
    },
    listyle () {
      return function (key, item) {
        let style = {}
        const { mergedConfig } = this
        if (!mergedConfig) {
          return style
        }
        let paddingv = mergedConfig.paddingv
        let color = mergedConfig.color
        let activeColor = mergedConfig.activeColor

        style['padding'] = 0 + ' ' + paddingv + '%'
        style['color'] = color
        if (item && item.value && item.value === this.activeValue) {
          style['color'] = activeColor
        }
        if (item.value) {
          style['cursor'] = 'pointer'
        }
        let count = 1
        if (key === 'left') {
          if (this.leftdatas && this.leftdatas.length > 0) {
            count = this.leftdatas.length
          }
        } else {
          if (this.rightdatas && this.rightdatas.length > 0) {
            count = this.rightdatas.length
          }
        }
        style['width'] = 100 / count + '%'
        style['height'] = '80%'

        return style
      }
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs[this.ref]) {
      this.$refs[this.ref].innerHTML = ''
    }
    if (this.$timer) {
      clearInterval(this.$timer)
      this.$timer = null
    }
  },
  watch: {},
  components: {},
  created () { },
  mounted () { },
  methods: {
    formatValue (value) {
      if (!value) {
        return '　'
      } else {
        return value
      }
    },
    interaction (key, item, index, event) {
      let value = item.value
      this.activeIndex = key + '_' + index
      if (!value) {
        return
      }
      let label = ''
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
      this.activeValue = value
      this.addVGFSData(this.headerkey, this.headerkey, this.activeValue)
      this.rightMenu(label, value, pos, item)
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    loadChart (dataParam) {
      this.activeIndex = ''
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
      let self = this
      if (this.mergedConfig.functionJs) {
        let funcObj = null
        try {
          // eslint-disable-next-line no-new-func
          funcObj = new Function(
            'dataParam',
            'd3',
            '$',
            'el',
            'self',
            this.mergedConfig.functionJs
          )
          funcObj(self.dataParam, d3, $, self.$refs[self.ref], self)
        } catch (ex) {
          console.error('error', this.mergedConfig.functionJs, ex)
        }
      }
    },
    mergeConfig () {
      let self = this
      let { dataParam, defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )
      this.activeValue = this.mergedConfig.activeValue || ''
      this.leftdatas = dataParam.leftdatas
      this.rightdatas = dataParam.rightdatas

      this.headerkey = this.mergedConfig.headerkey || 'headerkey'
      this.addVGFSData(this.headerkey, this.headerkey, this.activeValue)

      if (this.$timer) {
        clearInterval(this.$timer)
        self.$timer = null
      }
      if (
        this.mergedConfig.autoClickEnable &&
        this.leftdatas.length > 0 &&
        this.rightdatas.length > 0
      ) {
        self.activeIndex = 'left_0'
        self.interaction('left', this.leftdatas[0], 0, null)
        if (self.mergedConfig.autoLoop || !self.mergedConfig.firstok) {
          self.$timer = setInterval(() => {
            let nowindex = ''
            if (!self.activeIndex) {
              nowindex = 'left_' + 0
            } else {
              let arr = self.activeIndex.split('_')
              let vvv = parseInt(arr[1]) + 1
              if (arr[0] === 'left') {
                if (vvv >= self.leftdatas.length) {
                  nowindex = 'right_' + 0
                } else {
                  nowindex = arr[0] + '_' + vvv
                }
              } else {
                if (vvv >= self.rightdatas.length) {
                  nowindex = 'left_' + 0
                } else {
                  nowindex = arr[0] + '_' + vvv
                }
              }
            }
            let vs = nowindex.split('_')

            if (!self.mergedConfig.autoLoop) {
              clearInterval(self.$timer)
              self.$timer = null
              return
            }
            let data = {}
            if (vs[0] === 'left') {
              data = self.leftdatas[parseInt(vs[1])]
            } else {
              data = self.rightdatas[parseInt(vs[1])]
            }

            self.interaction(vs[0], data, parseInt(vs[1]), null)
          }, self.mergedConfig.autointerval * 1000)
        }
      }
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
.headerlink-chart {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  z-index: 2001;
  width: 100%;
  .home {
    z-index: 9999;
    font-size: 14px;
    position: absolute;
    top: 0;
    left: 0;
  }
  .head {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    z-index: 1;
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
  }
  .left {
    text-align: center;
    text-overflow: ellipsis;
  }
  .right {
    text-align: center;
    text-overflow: ellipsis;
  }
  .item {
    display: flex;
    flex-direction: column;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    position: relative;
    height: 100%;
    .maintitle {
    }
    .border {
      position: absolute;
      bottom: 0;
      width: 30px;
      height: 4px;
    }
  }
}
</style>
