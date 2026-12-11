<template>
  <div class="devicestatus-chart"
       :ref="ref">

    <div class="item"
         v-for="(item,index) in datas"
         :key="index"
         :style="style">
      <div class="content"
           :style="normalStyle"
           @click="interaction(item,index,$event)">
        <circle-obj :obj="generateObj(item)"
                    @rightMenu="rightMenu" />
      </div>
    </div>

  </div>
</template>

<script>
import { deepMerge, deepClone, isMob } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import { numberGolbalFormat } from '@/utils/index.js'
import themeFacade from '@/utils/themeFacade'
import CircleObj from '@/components/CircleObj'

export default {
  name: 'DeviceStatusChart',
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
      ref: 'deviceStatusChart',
      dataParam: {},
      defaultConfig: {
        datas: [],
        formatterNum: false,
        columncount: 1,
        shineAble: true,
        showCount: false
      },
      mergedConfig: null,
      datas: [],
      itemWidth: 100,
      activeIndex: -1,
      $timer: null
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
      if (mergedConfig) {
        rowheight = mergedConfig.rowheight
      }
      let theme = this.dataParam.theme || 'white'
      style['font-size'] = fontSize + 'px'
      style['height'] = rowheight + 'px'
      style['color'] = themeFacade[theme].state.color
      style['align-content'] = 'left'
      return style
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
  components: { CircleObj },
  created () {},
  mounted () {},
  methods: {
    generateObj (item) {
      let obj = {}
      obj.config = this.mergedConfig
      obj.name = item.name
      obj.value = item.value
      obj.namecolor = this.mergedConfig.cirnamecolor
      obj.valuecolor = this.mergedConfig.cirvaluecolor
      obj.namesize = this.mergedConfig.cirnamesize
      obj.valuesize = this.mergedConfig.cirvaluesize
      return obj
    },
    interaction (item, index, event) {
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
.devicestatus-chart {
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
    }
  }
}
</style>
