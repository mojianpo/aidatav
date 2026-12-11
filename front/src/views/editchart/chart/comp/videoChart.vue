<template>
  <div class="video"
       :ref="ref"
       :style="style">
    <video-player v-if="src"
                  ref="videoPlayer"
                  class="vjs"
                  :options="playerOptions"
                  :playsinline="true"
                  :data-autoplay="mergedConfig?mergedConfig.autoplayvideo:true"
                  :data-isLive="isRtmp"
                  :data-popupplay="false"
                  @ready="onPlayerReady($event)"></video-player>
    <video v-else-if="!src && mergedConfig && mergedConfig.localcamera"
           preload="true"
           ref="videoPlayer"
           class="dvicompvideo"
           :controls="mergedConfig?mergedConfig.controls:true"
           width="100%"
           height="100%"
           :src="src"
           :muted="mergedConfig?mergedConfig.muted:true"
           :autoplay="mergedConfig?mergedConfig.autoplayvideo:true"
           :loop="mergedConfig?mergedConfig.loop:true"></video>
  </div>
</template>

<script>
import { deepMerge, deepClone, formatVideo } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import VideoPlayer from '@/components/VideoPlayer/index.vue'

export default {
  name: 'videoChart',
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
    VideoPlayer
  },
  data () {
    return {
      ref: 'video',
      title: '',
      defaultConfig: {
        src: ''
      },
      dataParam: {},
      mergedConfig: null,
      src: '',
      ws: null,
      msrecord: null,
      playerOptions: {}
    }
  },
  computed: {
    style () {
      return function () {
        let style = {}

        return style
      }
    },
    isRtmp () {
      return this.src && this.src.includes('rtmp://')
    }
  },
  beforeDestroy () {
    if (this.ws && this.ws.close) {
      try {
        this.ws.close()
      } catch (e) { }
      this.ws = null
    }
    if (this.msrecord && this.msrecord.stop) {
      try {
        this.msrecord.stop()
      } catch (e) { }
      this.msrecord = null
    }
    this.dataParam = {}
  },

  created () {
  },
  mounted () {

  },
  methods: {
    onPlayerReady () {
      let self = this
      let muted = true
      if (this.mergedConfig) {
        muted = self.mergedConfig.muted
      }
      let player = self.$refs.videoPlayer.player
      if (player) {
        player.muted(muted)
        if (muted) {
          player.volume(0)
        }
        player.src(self.playerOptions.sources[0])
        if (self.mergedConfig.autoplayvideo) {
          player.play()
        }
      }
    },
    handlePlayerOptions () {
      if (!this.src) {
        this.playerOptions = {}
        return
      }
      let { mergedConfig } = this

      let option = {
        height: '100%',
        controls: mergedConfig ? mergedConfig.controls : true,
        autoplay: mergedConfig ? mergedConfig.autoplayvideo : true,
        muted: mergedConfig ? mergedConfig.muted : true,
        loop: mergedConfig ? mergedConfig.loop : true,
        fluid: true,
        language: 'zh-CN',
        playbackRates: ['0.7', '1.0', '1.5', '2.0'],
        sources: [
          {
            withCredentials: false,
            type: 'video/mp4',
            src: this.src
          }
        ],
        techOrder: ['html5'],
        flash: {
          hls: {
            withCredentials: false
          },
          swf: this.swf
        },
        flvjs: {
          mediaDataSource: {
            isLive: true,
            cors: true,
            hasAudio: true
          }
        },
        preload: 'auto',
        poster: '',
        controlBar: {
          timeDivider: false,
          durationDisplay: false,
          remainingTimeDisplay: false,
          fullscreenToggle: true
        },
        notSupportedMessage: 'unavailableVideo'
      }
      if (!this.src.includes('rtmp') && this.src.includes('.flv')) {
        option.techOrder = ['html5', 'flvjs']
        option.sources[0].type = 'video/x-flv'
      }
      if (this.src.includes('.mp4')) {
        option.sources[0].type = 'video/mp4'
      }
      if (this.src.includes('rtmp')) {
        option.techOrder = ['flash', 'html5']
        option.sources[0].type = 'rtmp/flv'
      }
      if (this.src.includes('.m3u8')) {
        option.sources[0].type = 'application/x-mpegURL'
      }
      this.playerOptions = Object.assign({}, option, { autoplay: this.isRtmp || mergedConfig ? mergedConfig.autoplayvideo : true })
    },
    loadChart (dataParam) {
      const self = this
      let { defaultConfig } = self
      self.dataParam = dataParam
      self.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )

      if (self.mergedConfig.localcamera) {
        self.src = ''
        const wsconn = self.mergedConfig.wsconn
        const reconnectWebSocket = function (obj) {
          if (obj.ws != null && obj.ws.close) {
            try {
              obj.ws.close()
            } catch (e) { }
            obj.ws = null
          };
          let wsUrl = window.g.vue_app_base_ws_api + '/streamws?wscode=' + obj.mergedConfig.wscode
          obj.ws = new WebSocket(wsUrl)
          obj.ws.binaryType = 'arraybuffer'
          obj.ws.onopen = (evt) => {
            // console.log('ws video onopen')
          }
          obj.ws.onmessage = (evt) => {
            // ignore
            // console.log('ws video onmessage ignore')
          }
          obj.ws.onclose = (evt) => {
            self.ws = null
            // console.log('ws video onclose')
          }
          obj.ws.onerror = (evt) => {
            // var msg = evt.data
            // console.log(msg)
          }
        }
        const success = (stream) => {
          try {
            let CompatibleURL = window.URL || window.webkitURL
            self.$refs.player.src = CompatibleURL.createObjectURL(stream)
          } catch (e) {
            self.$refs.player.srcObject = stream
          }
          self.$refs.player.play()
          if (wsconn) {
            if (self.msrecord && self.msrecord.stop) {
              try {
                self.msrecord.stop()
              } catch (e) { }
              self.msrecord = null
            }
            reconnectWebSocket(self)
            if (typeof MediaRecorder.isTypeSupported === 'function') {
              let mediaOptions = {}
              if (MediaRecorder.isTypeSupported('video/webm;codecs=vp9')) {
                mediaOptions = {
                  mimeType: 'video/webm;codecs=h264'
                }
              } else if (MediaRecorder.isTypeSupported('video/webm;codecs=h264')) {
                mediaOptions = {
                  mimeType: 'video/webm;codecs=h264'
                }
              } else if (MediaRecorder.isTypeSupported('video/webm;codecs=vp8')) {
                mediaOptions = {
                  mimeType: 'video/webm;codecs=vp8'
                }
              }
              self.msrecord = new MediaRecorder(stream, mediaOptions)
            } else {
              // console.log('isTypeSupported is not supported, using default codecs for browser')
              self.msrecord = new MediaRecorder(stream)
            }
            self.msrecord.ondataavailable = (curBlob) => {
              let reader = new FileReader()
              reader.addEventListener('loadend', () => {
                // reader.result 包含转化为类型数组的blob
                var buf = new Uint8Array(reader.result)
                if (self.ws != null && self.ws.readyState === 1) {
                  self.ws.send(buf)
                  // console.log('ws send ok')
                }
              })
              reader.readAsArrayBuffer(curBlob.data)
            }
            self.msrecord.start(10000)
          }
        }

        const error = (error) => {
          console.log(`访问用户媒体设备失败${error.name}, ${error.message}`)
        }
        self.getUserMedia({ video: { width: self.width, height: self.height } }, success, error)
      } else {
        self.src = formatVideo(self.mergedConfig.src) || ''
        self.handlePlayerOptions()
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.video {
  display: grid;
  position: relative;
  z-index: 1;
  .dvicompvideo {
    align-self: center;
    justify-self: center;
    object-fit: cover;
    pointer-events: none;
  }
  .vjs {
    height: 100% !important;
  }
  .vjs ::v-deep .vjs-big-play-button {
    top: calc(50% - 3rem);
    left: calc(50% - 3rem);
  }
}
</style>
