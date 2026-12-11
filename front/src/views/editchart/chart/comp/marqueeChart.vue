<template>
  <div class="marquee-chart"
       :ref="ref"
       :style="style">

    <div class="marquee__inner"
         :style="marqueeStyle"
         @click="interaction($event)"
         v-html="msg"></div>

  </div>
</template>

<script>
import { deepMerge, deepClone, htmlEncode } from '@/utils/index'
import autoResize from '@/mixin/autoResize'

export default {
  name: 'marqueeChart',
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
      ref: 'marqueeChart',
      dataParam: {},
      defaultConfig: {
        verhor: 'toleft',
        speeds: 3,
        fontSize: 12,
        gradientColors: ['rgb(36, 203, 255)', 'rgb(144, 0, 255)']
      },
      mergedConfig: null,
      index: 0,
      msg: ''
    }
  },
  computed: {
    style () {
      const { mergedConfig } = this
      let style = {}
      if (!mergedConfig) {
        return style
      }
      let fontSize = mergedConfig.fontSize
      style['font-size'] = fontSize + 'px'

      return style
    },
    marqueeStyle () {
      const { mergedConfig } = this
      let style = {}
      if (!mergedConfig) {
        return style
      }
      let a =
        mergedConfig.speeds +
        's linear 0s infinite normal none running ' +
        mergedConfig.verhor
      let shadowColor = mergedConfig.shadowColor
      let shadow = `${shadowColor} 2px 2px 8px`
      let jc = 'flex-end'
      if (mergedConfig.verhor === 'toright') {
        jc = 'flex-start'
      }

      style['animation'] = a
      style['text-shadow'] = shadow
      style['justify-content'] = jc

      return style
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$timer) {
      clearInterval(this.$timer)
    }
    this.$timer = null
    if (this.$refs[this.ref]) {
      this.$refs[this.ref].innerHTML = ''
    }
  },
  watch: {},
  components: {},
  created () {},
  mounted () {},
  methods: {
    interaction (event) {
      let value = this.msg
      let label = ''
      let pos = {
        x:
          event.clientX -
          this.$refs[this.ref].getBoundingClientRect().left +
          10,
        y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top
      }
      this.rightMenu(label, value, pos, this.mergedConfig.datas)
    },
    beforerightMenu (item) {
      if (this.dataParam) {
        if (this.dataParam.beforerightMenu) {
          this.dataParam.beforerightMenu(this.$refs.commonElement, item)
        }
      }
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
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
      if (this.$timer) {
        clearInterval(this.$timer)
      }
      let { dataParam, defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )
      if (!this.mergedConfig) {
        return
      }
      let msg = ''
      let datas = this.mergedConfig.datas || []
      let flag = false
      for (let item of datas) {
        if (flag) {
          msg += '<br/>'
        }
        msg += htmlEncode(item[this.mergedConfig.dimField])
        flag = true
      }
      this.msg = msg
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
.marquee-chart {
  position: relative;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  overflow: hidden;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  overflow: auto;
  overflow-x: hidden;
  z-index: 1;

  .marquee__inner {
    height: 100%;
    width: 100%;
    display: flex;
    align-items: center;
  }
}
</style>
