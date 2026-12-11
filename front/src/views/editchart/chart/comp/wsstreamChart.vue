<template>
  <div class="wsstreamChart"
       :ref="ref"
       :style="style">
    <video ref="player"
           class="dvicompvideo"
           width="100%"
           height="100%"
           controls
           muted
           :loop="false"></video>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'

export default {
  name: 'wsstreamChart',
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
      ref: 'wsstream',
      defaultConfig: {
        url: ''
      },
      dataParam: {},
      mergedConfig: null,
      ws: null,
      remotemediasource: null,
      remotesourcebuffer: null
    }
  },
  computed: {
    style () {
      return function () {
        let style = {}

        return style
      }
    }

  },
  beforeDestroy () {
    if (this.ws && this.ws.close) {
      try {
        this.ws.close()
      } catch (e) { }
      this.ws = null
    }
    this.remotesourcebuffer = null
    this.remotemediasource = null
    this.dataParam = {}
    window.removeEventListener('resize', this.resizeWin, false)
  },

  created () {
    window.addEventListener('resize', this.resizeWin, false)
  },
  mounted () {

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
      let { defaultConfig } = this
      this.dataParam = dataParam
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )
      let self = this
      let url = this.mergedConfig.url || ''

      if (self.ws != null && self.ws.close) {
        try {
          self.ws.close()
        } catch (e) { }
        self.ws = null
      };
      var wsUrl = window.g.vue_app_base_ws_api + '/streamws?wscode=' + self.mergedConfig.wscode
      if (url) {
        wsUrl = url
      }
      self.ws = new WebSocket(wsUrl)
      self.ws.binaryType = 'arraybuffer'
      self.ws.onopen = (evt) => {
        // console.log('ws open')
      }
      self.ws.onmessage = (evt) => {
        // ignore
        if (self.remotesourcebuffer) {
          self.remotesourcebuffer.appendBuffer(evt.data)
        }
      }
      self.ws.onclose = function (evt) {
        self.ws = null
      }
      self.ws.onerror = function (evt) {
        // var msg = evt.data
        // console.log(msg)
      }
      // todo
      self.remotemediasource = new MediaSource()
      self.$refs.player.src = URL.createObjectURL(self.remotemediasource)

      self.remotemediasource.addEventListener('sourceopen', () => {
        try {
          self.remotesourcebuffer = self.remotemediasource.addSourceBuffer('video/mp4; codecs="avc1.42E01E, mp4a.40.2"')
          self.remotesourcebuffer.addEventListener('updateend', () => {
            self.remotemediasource.endOfStream()
            self.$refs.player.play()
          })
        } catch (e) {
          // console.log(e)
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.wsstreamChart {
  display: grid;
  position: relative;
  z-index: 1;
  .dvicompvideo {
    align-self: center;
    justify-self: center;
    object-fit: cover;
    pointer-events: none;
  }
}
</style>
