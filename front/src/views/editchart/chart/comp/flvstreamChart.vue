<template>
  <div class="flvstream"
       :ref="ref"
       :style="style"
       @click="videoClick">
    <video :ref="videoRef"
           width="100%"
           height="100%"
           style="object-fit:fill;width: 100%;height: 100%;"></video>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import flvjs from 'flv.js'
import { _flvstreamUrl } from '@/api/flvstream.js'

export default {
  name: 'flvstreamChart',
  mixins: [autoResize],
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      }
    }
  },
  components: {

  },
  data () {
    return {
      ref: 'videoroot',
      videoRef: 'video',
      title: '',
      defaultConfig: {
        src: ''
      },
      dataParam: {},
      mergedConfig: null,
      src: '',
      flvPlayer: null,
      playing: false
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
    try {
      if (this.flvPlayer) {
        this.flvPlayer.unload()
        this.flvPlayer.destroy()
      }
    } catch (e) { }
    this.dataParam = {}
  },

  created () {
  },
  mounted () {

  },
  methods: {
    videoClick () {
      if (!this.playing) {
        this.play()
      } else {
        this.pause()
      }
    },
    loadChart (dataParam) {
      const self = this
      let { defaultConfig } = self
      self.dataParam = dataParam
      self.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )

      self.src = self.mergedConfig.src || ''
      self.handlePlayerOptions()
    },
    handlePlayerOptions () {
      const self = this
      let { mergedConfig } = self
      self.playing = false
      try {
        if (this.flvPlayer) {
          this.flvPlayer.unload()
          this.flvPlayer.destroy()
        }
      } catch (e) { }
      if (!self.src) {
        return
      }
      let url = self.src
      url = _flvstreamUrl(window.btoa(url))
      self.flvPlayer = flvjs.createPlayer(
        { type: 'flv', url: url, isLive: true, hasAudio: false },
        {
          enableStashBuffer: false,
          autoCleanupSourceBuffer: true,
          autoCleanupMaxBackwardDuration: 1 * 60,
          autoCleanupMinBackwardDuration: 30,
          lazyLoadMaxDuration: 0,
          lazyLoadRecoverDuration: 0,
          enableWorker: false
        })
      self.flvPlayer.attachMediaElement(self.$refs[self.videoRef])
      self.flvPlayer.load()
      if (mergedConfig.autoplayvideo) {
        setTimeout(() => {
          self.play()
        }, 1000)
      }
    },
    play () {
      if (this.flvPlayer) {
        try {
          this.flvPlayer.play()
        } catch (e) { }
        this.playing = true
      }
    },
    pause () {
      if (this.flvPlayer) {
        try {
          this.flvPlayer.pause()
        } catch (e) { }
        this.playing = false
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.flvstream {
  display: grid;
  position: relative;
  z-index: 1;
  video {
    align-self: center;
    justify-self: center;
    object-fit: cover;
    pointer-events: none;
  }
}
</style>
