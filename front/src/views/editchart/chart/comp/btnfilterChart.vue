<template>
  <div class="btnfilter-chart" >
    <div class="btnfilter"  :ref="ref"  @mouseover="mouseOver()"  @mouseout="mouseOut()">
       <ul class="ulTab" ref="tabWrapper" :style="style">
                <li
                v-for="(item,index) in datas"
                :key="index"
                :style="normalStyle(item,index)" ref="tabitem" :title="item.name" @click="interaction(item,index,$event)" >
                  <div class="tab_text" :title="item.name">
                    {{item.name}}
                  </div>
                </li>
       </ul>
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone, formatBg, urlImageToBase64 } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import BScroll from 'better-scroll'

export default {
  name: 'btnfilternChart',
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
      mouseInAble: false,
      width: 0,
      height: 0,
      ref: 'btnfilterChart',
      dataParam: {},
      defaultConfig: {
        datas: [],
        fontSize: 12,
        borderRadius: 5
      },
      mergedConfig: null,
      datas: [],
      activeIndex: -1,
      $timer: null
    }
  },
  computed: {
    style () {
      let style = {}
      const { mergedConfig } = this
      if (mergedConfig) {
        let h = mergedConfig.rowheight
        let w = mergedConfig.width
        let leftTransSize = mergedConfig.leftTransSize
        let len = 0
        if (this.datas) {
          len = this.datas.length
        }
        let ww = w * len + leftTransSize * len
        if (ww <= 0) {
          ww = w
        }
        style['width'] = ww + 'px'
        style['height'] = h + 'px'
      }
      return style
    },

    normalStyle () {
      return function (item, index) {
        let style = {}
        const { mergedConfig } = this
        if (!mergedConfig) {
          return style
        }

        let fontSize = mergedConfig.fontSize
        let color = mergedConfig.color
        let borderRadius = mergedConfig.borderRadius
        let bgColor = mergedConfig.bgColor
        let bgImage = mergedConfig.bgImage
        let h = mergedConfig.rowheight
        if (index === this.activeIndex) {
          color = mergedConfig.activeColor
          bgColor = mergedConfig.bgActiveColor
          bgImage = mergedConfig.activeBgImage
        }
        let w = mergedConfig.width
        if (index === 0) {
          style['margin-left'] = '0px'
        } else {
          style['margin-left'] = mergedConfig.leftTransSize + 'px'
        }
        style['width'] = w + 'px'
        style['border-radius'] = borderRadius + '%'
        style['background-color'] = bgColor
        style['font-size'] = fontSize + 'px'
        style['color'] = color
        style['line-height'] = h + 'px'
        if (bgImage) {
          try {
            let bg = formatBg(bgImage)
            if (bg.indexOf('http:') === 0) {
              bg = urlImageToBase64(bg)
            }
            if (bg.startsWith('linear')) {
              style['background-image'] = bg
            } else {
              style['background-image'] = 'url(' + bg + ')'
            }
          } catch (e) {
            console.warn(e)
          }
        }

        return style
      }
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.scroll) {
      this.scroll.destroy()
      this.scroll = null
    }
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
  created () {},
  mounted () {},
  methods: {
    mouseOver () {
      this.mouseInAble = true
    },
    mouseOut () {
      this.mouseInAble = false
    },
    interaction (item, index, event) {
      this.activeIndex = index
      let label = this.mergedConfig.dimField || ''
      let value = item.name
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
      let varkey = this.mergedConfig.varkey
      this.addVGFSData(varkey, varkey, value)
      let interactionJs = this.mergedConfig.interactionJs

      if (interactionJs) {
        try {
          // eslint-disable-next-line no-new-func
          let func = new Function('intance', 'data', 'varkey', 'name', 'value', interactionJs)
          func(this, item, varkey, label, value)
        } catch (e) { console.log(e) }
      }

      this.busBroadcast({ ignoreself: true, pos: pos, label: label, value: value, data: item })
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    loadChart (dataParam) {
      this.activeIndex = -1
      this.dataParam = dataParam
      this.calcData()
    },
    onResize () {
      const { mergedConfig, calcData } = this
      if (!mergedConfig) return
      calcData()
    },
    calcData () {
      let self = this
      const { mergeConfig } = this
      mergeConfig()
      this.$nextTick(() => {
        setTimeout(() => {
          try {
            if (self.scroll) {
              self.scroll.destroy()
              self.scroll = null
            }

            self.scroll = new BScroll(self.$refs[self.ref], {
              startX: 0,
              click: true,
              scrollX: true,
              scrollY: false,
              bounce: true,
              eventPassthrough: 'vertical'
            })
          } catch (e) {}
        }, 2000)
      })
    },
    mergeConfig () {
      let self = this
      let { dataParam, defaultConfig } = self
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )
      self.datas = dataParam.data || []
      let varkey = self.mergedConfig.varkey
      let vv = self.getVGFSData(varkey, varkey)
      if (vv) {
        for (let i = 0; i < self.datas.length; i++) {
          let item = self.datas[i]
          if (item.name === vv) {
            self.activeIndex = i
            break
          }
        }
      }

      if (self.$timer) {
        clearInterval(self.$timer)
        self.$timer = null
      }
      if (self.mergedConfig.autoClickEnable && self.datas.length > 0) {
        self.$nextTick(() => {
          setTimeout(() => {
            self.interaction(self.datas[0], 0, null)
          }, 100)
        })

        if (self.mergedConfig.autoLoop || !self.mergedConfig.firstok) {
          self.$timer = setInterval(() => {
            if (self.mouseInAble) {
              return
            }
            let nowindex = self.activeIndex + 1
            if (nowindex >= self.datas.length) {
              nowindex = 0
              if (!self.mergedConfig.autoLoop) {
                clearInterval(self.$timer)
                self.$timer = null
                return
              }
            }
            self.interaction(self.datas[nowindex], nowindex, null)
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
.btnfilter-chart {
  display: flex;
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  justify-content: center;
  align-items: center;
  z-index: 1;
  padding: 0 2px;
  .btnfilter {
    align-self: center;
    justify-self: center;
    overflow: hidden;
    min-width: 100%;
    min-height: 100%;
    .ulTab {
        height: 100%;
        overflow: hidden;
        display: flex;
        li {
            height: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
            cursor: pointer;
            flex: none;
            list-style: none;
            background-repeat: no-repeat;
            background-size: 100% 100%;
            background-position: center center;
            text-align: center;
            .tab_text{
              width: 100%;
              height: 100%;
              padding: 0 15px;
              box-sizing: border-box;
              white-space: nowrap;
              overflow: hidden;
              text-overflow: ellipsis;
            }
        }
    }
  }
}
</style>
