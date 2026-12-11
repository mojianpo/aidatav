<template>
  <div style="height: 100%;">
     <iframe :src="contenturl" allowTransparency="true" style="background-color:transparent;width: 100%; height: 100%;" />
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'

export default {
  name: 'resourcePreviewChart',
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
      defaultConfig: {
        chooseRes: '{}'
      },
      contenturl: ''
    }
  },
  watch: {},
  components: {

  },
  created () {
    window.addEventListener('resize', this.resizeWin, false)
  },
  mounted () {
    if (this.mode !== 'preview') {
    }
  },
  beforeDestroy () {
    this.instance = null
    this.dataParam = {}
    window.removeEventListener('resize', this.resizeWin, false)
  },
  methods: {
    resizeWin () {

    },
    loadChart (dataParam) {
      this.dataParam = dataParam
      if (this.dataParam) {
        this.mergedConfig = deepMerge(deepClone(this.defaultConfig, true), dataParam.config || {})
        let temurl = JSON.parse(this.mergedConfig.chooseRes) || {}
        if (temurl.fullUrl) {
          if (window.g.online_preview_url) {
            this.contenturl = window.g.online_preview_url + encodeURIComponent(btoa(unescape(encodeURIComponent(temurl.fullUrl || ''))))
          } else {
            this.contenturl = temurl.fullUrl
          }
        }
      }
    }
  }
}
</script>
