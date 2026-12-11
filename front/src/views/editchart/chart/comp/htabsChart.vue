<template>
  <div :class="`htabs-chart ${dataParam.themeId}`">
    <div class="htabs"
         :ref="ref"
         :style="rootStyle"
         @mouseover="mouseOver()"
         @mouseout="mouseOut()">
      <div class="ulBox">
        <ul class="ulTab"
            ref="tabWrapper"
            :style="style">
          <li v-for="(item,index) in datas"
              :key="index"
              :style="normalStyle(item,index)"
              ref="tabitem"
              :title="item.name"
              @click="interaction(item,index,$event)">
            <div class="tab_text"
                 :style="nameStyle(item,index)"
                 :title="item.name">
              {{item.name}}

            </div>
            <div class="tab_sub_text"
                 :style="subnameStyle(item,index)"
                 v-if="mergedConfig && mergedConfig.subtitlefield"
                 :title="item.subname">
              {{item.subname}}
            </div>
          </li>
        </ul>
      </div>
    </div>
    <div v-if="showarrow"
         class="leftarrow"
         @click="goleft"
         :style="arrowstyle">&lt;</div>
    <div v-if="showarrow"
         class="rightarrow"
         @click="goright"
         :style="arrowstyle">&gt;</div>
  </div>
</template>

<script>
import { deepMerge, deepClone, formatBg, urlImageToBase64 } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import BScroll from 'better-scroll'

export default {
  name: 'htabsnChart',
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
      diffvalue: 0,
      showarrow: true,
      goleftpx: 0,
      mouseInAble: false,
      width: 0,
      height: 0,
      ref: 'htabsChart',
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
    rootStyle () {
      let style = {}
      const { mergedConfig } = this
      if (mergedConfig && mergedConfig.vdirect) {
        style['align-items'] = mergedConfig.vdirect
      }
      return style
    },
    arrowstyle () {
      let style = {}
      const { mergedConfig } = this
      style['font-size'] = '15px'
      if (mergedConfig) {
        style['height'] = mergedConfig.rowheight + 'px'
        style['line-height'] = mergedConfig.rowheight + 'px'
      }
      return style
    },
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
      style['left'] = this.goleftpx + 'px'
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
    },
    subnameStyle () {
      return function (item, index) {
        let style = {}
        const { mergedConfig } = this
        if (!mergedConfig) {
          return style
        }

        let fontSize = mergedConfig.fontSize
        let marginTop = mergedConfig.marginTop
        style['font-size'] = fontSize * 0.8 + 'px'
        style['margin-top'] = marginTop + 'px'
        return style
      }
    },
    nameStyle () {
      return function (item, index) {
        let style = {}
        const { mergedConfig } = this
        if (!mergedConfig) {
          return style
        }

        let marginTop = mergedConfig.marginTop
        if (marginTop) {
          style['margin-top'] = marginTop + 'px'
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
    goleft () {
      const left = parseInt(this.$refs.tabWrapper.style.left.slice(0, -2))
      let self = this
      let { dataParam, defaultConfig } = self
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )
      self.datas = self.mergedConfig.datas || []
      if (this.diffvalue === 0) {
        return
      }
      if (self.mouseInAble) {
        return
      }
      let nowindex = self.activeIndex - 1
      if (left >= 0) {
        this.goleftpx -=
          this.mergedConfig.width + this.mergedConfig.leftTransSize
      }
      if (nowindex <= 0) {
        nowindex = 0
        this.goleftpx = 0
      } else {
        this.goleftpx +=
          this.mergedConfig.width + this.mergedConfig.leftTransSize
      }
      self.interaction(self.datas[nowindex], nowindex)
      self.showarrow = self.mergedConfig.showarrow
    },
    goright () {
      let self = this
      let { dataParam, defaultConfig } = self
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )
      self.datas = self.mergedConfig.datas || []
      if (this.diffvalue === 0) {
        return
      }
      if (self.mouseInAble) {
        return
      }
      let nowindex = self.activeIndex + 1
      if (nowindex >= self.datas.length && nowindex) {
        nowindex = 0
        this.goleftpx = 0
      }
      if (self.activeIndex === -1) {
        nowindex = 0
        this.goleftpx = 0
      } else {
        this.goleftpx -=
          this.mergedConfig.width + this.mergedConfig.leftTransSize
      }
      self.interaction(self.datas[nowindex], nowindex)
      self.showarrow = self.mergedConfig.showarrow
    },
    mouseOver () {
      this.mouseInAble = true
    },
    mouseOut () {
      this.mouseInAble = false
    },
    interaction (item, index, event) {
      setTimeout(this.mergedConfig.waitloadingtime * 1000)
      this.activeIndex = index
      let label = this.mergedConfig.dimField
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
      this.rightMenu(label, value, pos, item)
      if (
        this.$refs[this.ref].clientWidth - pos.x <=
        this.mergedConfig.width + this.mergedConfig.leftTransSize
      ) {
        return
      } else if (this.activeIndex === -1) {
        this.activeIndex = 0
        this.goleftpx -=
          this.$refs[this.ref].clientWidth -
          (this.mergedConfig.width + this.mergedConfig.leftTransSize)
      }
      if (this.activeIndex === 0) {
        this.goleftpx = 0
      }
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    loadChart (dataParam) {
      this.activeIndex = 0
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
          const width = this.$refs.htabsChart.clientWidth
          const width2 = this.$refs.tabWrapper.clientWidth
          if (width2 - width > 0) {
            this.diffvalue = width2 - width
          } else {
            this.diffvalue = 0
          }
        })
      })
    },
    mergeConfig () {
      let self = this
      let { dataParam, defaultConfig } = self
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )
      self.datas = self.mergedConfig.datas || []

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
          
          if (self.mergedConfig.enableTimer) {
            self.$timer = setInterval(() => {
            if (self.mouseInAble) {
              return
            }
            let nowindex = self.activeIndex + 1
            if (nowindex >= self.datas.length) {
              nowindex = 0
              this.goleftpx = 0
              if (!self.mergedConfig.autoLoop) {
                clearInterval(self.$timer)
                self.$timer = null
                return
              }
            }
            let num = Math.floor(
              this.$refs[this.ref].clientWidth /
                (this.mergedConfig.width + this.mergedConfig.leftTransSize)
            )
            if (nowindex === 0) {
              this.goleftpx = 0
            } else if (nowindex % num === 0 && nowindex !== 0) {
              this.goleftpx -=
                num * this.mergedConfig.width + this.mergedConfig.leftTransSize
            }
            self.interaction(self.datas[nowindex], nowindex, null)
          }, 86400 * 1000)
          }else{
            self.$timer = setInterval(() => {
            if (self.mouseInAble) {
              return
            }
            let nowindex = self.activeIndex + 1
            if (nowindex >= self.datas.length) {
              nowindex = 0
              this.goleftpx = 0
              if (!self.mergedConfig.autoLoop) {
                clearInterval(self.$timer)
                self.$timer = null
                return
              }
            }
            let num = Math.floor(
              this.$refs[this.ref].clientWidth /
                (this.mergedConfig.width + this.mergedConfig.leftTransSize)
            )
            if (nowindex === 0) {
              this.goleftpx = 0
            } else if (nowindex % num === 0 && nowindex !== 0) {
              this.goleftpx -=
                num * this.mergedConfig.width + this.mergedConfig.leftTransSize
            }
            self.interaction(self.datas[nowindex], nowindex, null)
          }, self.mergedConfig.autointerval * 1000)
          }

        }
      }
      self.showarrow = self.mergedConfig.showarrow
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
.htabs-chart {
  display: flex;
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  justify-content: center;
  align-items: center;
  z-index: 1;
  padding: 0 2px;

  .htabs {
    align-self: center;
    justify-self: center;
    overflow: hidden;
    min-width: 100%;
    min-height: 100%;
    display: flex;
  }
  .ulBox .ulTab {
    position: relative;
    height: 100%;
    overflow: hidden;
    display: flex;
    scroll-behavior: smooth;
    margin: 0 auto;
    // top: 10px;
    li {
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
      align-items: center;
      cursor: pointer;
      flex: none;
      list-style: none;
      background-repeat: no-repeat;
      background-size: 100% 100%;
      background-position: center center;
      text-align: center;
      position: relative;
      .tab_text {
        position: absolute;
        width: 100%;
        height: 100%;
        padding: 0 15px;
        box-sizing: border-box;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .tab_sub_text {
        position: absolute;
        width: 85%;
        height: 100%;
        padding: 5px 15px;
        padding-top: 15px;
        box-sizing: border-box;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
    }
  }
  .leftarrow,
  .rightarrow {
    position: absolute;
    right: 0;
    top: 0;
    width: 15px;
    color: rgb(135, 207, 250);
  }
  .leftarrow:hover,
  .rightarrow:hover {
    background: #33fafe4d;
    cursor: pointer;
  }
  .leftarrow {
    left: 0;
  }
}
.ulTab {
  transition: left 0.5s;
}
.white {
  .leftarrow,
  .rightarrow {
    font-size: 14px;
    font-weight: bold;
    color: rgba(0, 0, 0, 0.45);
  }
  .leftarrow:hover,
  .rightarrow:hover {
    color: #4b6eef;
    background: transparent;
    cursor: pointer;
  }
}
</style>
