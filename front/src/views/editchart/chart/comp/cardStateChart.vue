<template>
  <div class="cardstate-chart"
       :ref="ref"
       :style="rootStyle">

    <div class="item"
         v-for="(item,index) in datas"
         :key="index"
         :style="style">
      <div class="content"
           @click="interaction(item,index,$event)">

        <div class="left"
             style=" box-shadow:rgba(42, 174, 255, 0.3) 0px 0px 16px inset, rgba(255, 255, 255, 0) 0px 0px 0px;text-shadow: rgba(255, 255, 255, 0) 0px 0px 0px;padding: 0px 10px;"
             :style="normalStyle(item,index)">

          <span class="devicename"
                v-text="item.name"
                :title="item.title"></span>

        </div>

      </div>
    </div>

  </div>
</template>

<script>
import { deepMerge, deepClone, isMob } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import themeFacade from '@/utils/themeFacade'

export default {
  name: 'cardStateChart',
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
      ref: 'cardStateChart',
      dataParam: {},
      defaultConfig: {
        datas: [],
        columncount: 3,
        fontSize: 12,
        borderRadius: 5,
        cardSet: '',
        autoClickEnable: false
      },
      mergedConfig: null,
      datas: [],
      itemWidth: 100,
      activeIndex: -1,
      $timer: null
    }
  },
  computed: {
    rootStyle () {
      let style = {}
      const { mergedConfig } = this
      if (mergedConfig) {
        style['justify-content'] = mergedConfig.hdirect
        style['align-content'] = mergedConfig.vdirect
      }
      return style
    },
    style () {
      let style = {}
      style['width'] = this.itemWidth + '%'
      const { mergedConfig } = this
      if (mergedConfig) {
        let h = mergedConfig.rowheight
        style['height'] = h + 'px'
      }

      return style
    },
    normalStyle () {
      return function (item, index) {
        let style = {}
        const { mergedConfig } = this
        let fontSize = 12
        let cardset = ''
        let borderRadius = 5
        if (mergedConfig) {
          fontSize = mergedConfig.fontSize
          cardset = mergedConfig.cardset
          borderRadius = mergedConfig.borderRadius
        }
        let theme = this.dataParam.theme || 'white'
        let bg = themeFacade[theme].state.normalBgColor
        let value = item.value
        let name = item.name
        let shineAble = false
        let dd = []
        try {
          if (cardset) {
            dd = JSON.parse(cardset)
          }
        } catch (e) { }
        if (dd) {
          for (let d of dd) {
            let dv = d.value
            let dbgcolor = d.bgcolor
            let dshineAble = d.shineAble
            if (name === dv || dv === value || parseInt(dv) === value) {
              bg = dbgcolor
              shineAble = dshineAble
              break
            }
          }
        }

        style['border'] = '1px solid ' + bg
        style['border-radius'] = borderRadius + '%'
        style['background-color'] = bg
        style['font-size'] = fontSize + 'px'
        style['color'] = themeFacade[theme].state.color

        if (index === this.activeIndex) {
          style['font-weight'] = 'bold'
        }
        if (shineAble) {
          style['animation'] = 'opacityShine 2s'
          style['animation-iteration-count'] = 'infinite'
        }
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
    interaction (item, index, event) {
      this.activeIndex = index
      let label = this.mergedConfig.dimField
      let value = item.name
      let pos = { x: 0, y: 0 }
      if (event) {
        pos = { x: event.clientX - this.$refs[this.ref].getBoundingClientRect().left + 10, y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top }
      }
      this.rightMenu(label, value, pos, item)
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    calcItemWidth () {
      const { mergedConfig, width } = this
      let columncount = 3
      if (mergedConfig) {
        columncount = mergedConfig.columncount
      }
      if (isMob()) {
        if (columncount > 2) {
          columncount = 2
        }
      }
      if (!isNaN(width) && columncount > 0) {
        this.itemWidth = 100 / columncount
      }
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

      setTimeout(() => {
        if (this.$timer) {
          clearInterval(this.$timer)
          this.$timer = null
        }
        if (this.mergedConfig.autoClickEnable && this.datas.length > 0) {
          this.interaction(this.datas[0], 0, null)
          if (this.mergedConfig.autoLoop || !this.mergedConfig.firstok) {
            this.$timer = setInterval(() => {
              let nowindex = this.activeIndex + 1
              if (nowindex >= this.datas.length) {
                nowindex = 0
                if (!this.mergedConfig.autoLoop) {
                  clearInterval(this.$timer)
                  this.$timer = null
                  return
                }
              }
              this.interaction(this.datas[nowindex], nowindex, null)
            }, this.mergedConfig.autointerval * 1000)
          }
        }
      }, 10)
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
.cardstate-chart {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  z-index: 1;
  .item {
    align-self: stretch;
    display: inline-block;
    vertical-align: top;
    box-sizing: border-box;
    text-align: center;
    padding: 5px;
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
        cursor: pointer;
        .devicename {
          text-align: center;
          align-self: center;
        }
      }
    }
  }
}
</style>
