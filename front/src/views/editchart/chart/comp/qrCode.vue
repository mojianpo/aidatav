<template>
  <div class="qrCode"
       :ref="ref"
       :style="style">
        <div class="dvicompqrcode" ref="dvicompqrcode"></div>
  </div>
</template>

<script>
import { deepMerge, deepClone, replaceDyVars, replaceUrlVars } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import QRCode from 'qrcodejs2'
export default {
  name: 'qrCode',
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
      ref: 'qrCode',
      title: '',
      defaultConfig: {
        str: ''
      },
      dataParam: {},
      mergedConfig: null
    }
  },
  computed: {
    style () {
      return function () {
        let style = {}

        return style
      }
    },
    titleStyle () {
      return function () {
        let style = {}

        return style
      }
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    window.removeEventListener('resize', this.resizeWin, false)
  },

  created () {
    window.addEventListener('resize', this.resizeWin, false)
  },
  mounted () {
    if (this.qrcode) {
      if (this.qrcode.clear) {
        this.qrcode.clear()
      }
      this.qrcode = null
    }
  },
  methods: {
    resizeWin () {
      if (this.dataParam && this.dataParam.init) {
        this.dataParam.init(
          this.$refs.titleElement,
          this.mode,
          this.dataParam.themeId
        )
      }
    },
    loadChart (dataParam) {
      let { mergedConfig, defaultConfig } = this
      this.dataParam = dataParam
      mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )
      if (this.qrcode) {
        if (this.qrcode.clear) {
          this.qrcode.clear()
        }
        this.qrcode = null
      }
      this.$nextTick(() => {
        let dom = this.$refs.dvicompqrcode
        if (dom) {
          let width = this.$refs[this.ref].offsetWidth
          let height = this.$refs[this.ref].offsetHeight
          let vv = (width > height ? height : width)

          vv = vv - (mergedConfig.padding || 0) - 60
          if (isNaN(vv) || vv <= 0) {
            vv = 100
          }

          let content = mergedConfig.str || ''
          let data = dataParam.srcdata || []
          if (data.length > 0) {
            content = replaceDyVars(data, content)
          }
          content = replaceUrlVars(content)

          dom.innerHTML = ''
          this.qrcode = new QRCode(dom, {
            width: vv,
            height: vv,
            render: 'canvas',
            text: content,
            correctLevel: QRCode.CorrectLevel.H
          })
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.qrCode {
  display: flex;
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  justify-content: center;
  align-items: center;
  z-index: 1;
  .dvicompqrcode {
    align-self: center;
    justify-self: center;
  }
}
</style>
