<template>

  <div class="dflop-panel"
       :style="style">
    <span v-if="ledAble"
          class="span"
          :style="spanstyle">
      <el-image class="image"
                :src="curvled"
                :style="imagestyle"
                fit="fill">
        <span slot="error"
              :style="valuestyle"><i style="width: 100%;" v-if="(('' + curv).length ===1 )">{{curv}}</i></span>
      </el-image>
    </span>

    <span v-else>
      {{value}}
    </span>
  </div>

</template>

<script>
import themeFacade from '@/utils/themeFacade'
import numberbg from '@/assets/images/numberbg.png'
import { Base64 } from 'js-base64'
import _ from 'lodash'

export default {
  name: 'dflop',
  props: {
    value: String,
    themeId: String,
    color: String,
    fontSize: Number,
    ledAble: Boolean,
    height: Number
  },
  data () {
    return {
      start: -1,
      end: -1,
      curv: '',
      curvled: '',
      timer: null,
      direct: 0,
      atimer: null
    }
  },
  watch: {
    value: {
      handler (val, oldVal) {
        this.init()
      },
      deep: true,
      immediate: true
    },
    ledAble: {
      handler (val, oldVal) {
        this.init()
      },
      deep: true,
      immediate: true
    },
    fontSize: {
      handler (val, oldVal) {
        this.init()
      },
      deep: true,
      immediate: true
    },
    height: {
      handler (val, oldVal) {
        this.init()
      },
      deep: true,
      immediate: true
    },
    color: {
      handler (val, oldVal) {
        this.init()
      },
      deep: true,
      immediate: true
    }
  },
  created () { },
  computed: {
    spanstyle () {
      let style = {}
      let fontSize = this.fontSize
      if (!fontSize) {
        fontSize = 30
      }
      style['width'] = ((fontSize * 1.8) / 50) * 32 + 'px'
      style['height'] = fontSize * 1.5 + 'px'
      style['background-image'] = 'url(' + numberbg + ')'
      return style
    },
    valuestyle () {
      let style = {}
      let fontSize = this.fontSize
      if (!fontSize) {
        fontSize = 30
      }
      style['color'] = this.color
      style['font-size'] = fontSize / 1.4 + 'px'
      style['height'] = '100%'
      style['line-height'] = '100%'
      style['display'] = 'flex'
      style['justify-content'] = 'center'
      style['align-items'] = 'center'
      return style
    },
    imagestyle () {
      let style = {}
      let fontSize = this.fontSize
      if (!fontSize) {
        fontSize = 30
      }
      // style['width'] = ((fontSize * 0.8) / 49) * 32 + 'px'
      if(this.curvled){
        style['height'] = fontSize * 0.8 + 'px'
      }
      return style
    },
    style () {
      let style = {}
      let cc = this.color
      if (cc && cc !== '') {
      } else {
        let t = this.themeId || 'white'
        cc = themeFacade[t].label.color
        style['color'] = cc
      }

      let height = this.height
      if (!height) {
        height = 30
      }
      let fontSize = this.fontSize

      if (fontSize < 10) {
        fontSize = 10
      }

      style['font-size'] = fontSize + 'px'
      return style
    }
  },
  mounted () { },
  beforeDestroy () {
    if (this.atimer) {
      clearInterval(this.atimer)
      this.atimer = null
    }
  },
  methods: {
    animateGoLed () {
      let color = this.color
      if (color && color !== '') {
      } else {
        let t = this.themeId || 'white'
        color = themeFacade[t].label.color
      }
      let map = {}
      const n0 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 15.24 25.42"><defs><style>.cls-1{isolation:isolate;}.cls-2{fill:${color};}</style></defs><title></title><g id="图层_2" data-name="图层 2"><g id="图层_1-2" data-name="图层 1"><g class="cls-1"><path class="cls-2" d="M2.73,10.47,1,12.18l-1-1V.47L2.73,3.2Zm0,11.71L0,24.91V14.25L1,13.2l1.71,1.71ZM14.73,0,12,2.73H3.2L.51,0Zm0,25.42H.51L3.2,22.69H12Zm.51-14.25-1,1-1.73-1.71V3.2L15.24.47Zm0,13.75-2.73-2.73V14.91l1.73-1.71,1,1.05Z"/></g></g></g></svg>`
      map[0] = 'data:image/svg+xml;base64,' + Base64.encode(n0)
      const n1 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2.73 24.45"><defs><style>.cls-1{fill:${color};}</style></defs><title>数字1</title><g id="图层_2" data-name="图层 2"><g id="图层_1-2" data-name="图层 1"><path class="cls-1" d="M0,10V2.73L2.73,0V10.7l-1,1Zm2.73,3.78V24.45L0,21.72V14.45l1.71-1.71Z"/></g></g></svg>`
      map[1] = 'data:image/svg+xml;base64,' + Base64.encode(n1)
      const n2 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 15.24 25.42"><defs><style>.cls-1{fill:${color};}</style></defs><title>数字2</title><g id="图层_2" data-name="图层 2"><g id="图层_1-2" data-name="图层 1"><path class="cls-1" d="M2.73,14.91v7.27L0,24.91V14.25L1,13.2ZM14.73,0,12,2.73H3.2L.51,0Zm0,25.42H.51L3.2,22.69H12ZM12.36,11.35l1.38,1.36-1.38,1.36H2.87L1.53,12.71l1.35-1.36Zm.15-.87V3.2L15.24.47V11.16l-1,1Z"/></g></g></svg>`
      map[2] = 'data:image/svg+xml;base64,' + Base64.encode(n2)
      const n3 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14.73 25.42"><defs><style>.cls-1{fill:${color};}</style></defs><title>数字3</title><g id="图层_2" data-name="图层 2"><g id="图层_1-2" data-name="图层 1"><path class="cls-1" d="M14.22,0,11.53,2.73H2.69L0,0Zm0,25.42H0l2.69-2.73h8.84ZM11.85,11.35l1.38,1.36-1.38,1.36H2.36L1,12.71l1.35-1.36Zm.15-.87V3.2L14.73.47V11.16l-1,1Zm2.73,3.78V24.91L12,22.18V14.91l1.73-1.71Z"/></g></g></svg>`
      map[3] = 'data:image/svg+xml;base64,' + Base64.encode(n3)
      const n4 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 15.24 24.45"><defs><style>.cls-1{fill:${color};}</style></defs><title>数字4</title><g id="图层_2" data-name="图层 2"><g id="图层_1-2" data-name="图层 1"><path class="cls-1" d="M0,10.7V0L2.73,2.73V10L1,11.72Zm12.36.18,1.38,1.36-1.38,1.36H2.87L1.53,12.25l1.35-1.36Zm.15-.87V2.74L15.24,0V10.7l-1,1Zm2.73,3.78V24.45l-2.73-2.73V14.45l1.73-1.71Z"/></g></g></svg>`
      map[4] = 'data:image/svg+xml;base64,' + Base64.encode(n4)
      const n5 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 15.24 25.42"><defs><style>.cls-1{fill:${color};}</style></defs><title>数字5</title><g id="图层_2" data-name="图层 2"><g id="图层_1-2" data-name="图层 1"><path class="cls-1" d="M0,11.16V.47L2.73,3.2v7.27L1,12.18ZM14.73,0,12,2.73H3.2L.51,0Zm0,25.42H.51L3.2,22.69H12ZM12.36,11.35l1.38,1.36-1.38,1.36H2.87L1.53,12.71l1.35-1.36Zm2.87,2.91V24.91l-2.73-2.73V14.91l1.73-1.71Z"/></g></g></svg>`
      map[5] = 'data:image/svg+xml;base64,' + Base64.encode(n5)
      const n6 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 15.24 25.42"><defs><style>.cls-1{fill:${color};}</style></defs><title>数字6</title><g id="图层_2" data-name="图层 2"><g id="图层_1-2" data-name="图层 1"><path class="cls-1" d="M0,11.16V.47L2.73,3.2v7.27L1,12.18Zm2.73,3.75v7.27L0,24.91V14.25L1,13.2ZM14.73,0,12,2.73H3.2L.51,0Zm0,25.42H.51L3.2,22.69H12ZM12.36,11.35l1.38,1.36-1.38,1.36H2.87L1.53,12.71l1.35-1.36Zm2.87,2.91V24.91l-2.73-2.73V14.91l1.73-1.71Z"/></g></g></svg>`
      map[6] = 'data:image/svg+xml;base64,' + Base64.encode(n6)
      const n7 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14.73 24.92"><defs><style>.cls-1{fill:${color};}</style></defs><title>数字7</title><g id="图层_2" data-name="图层 2"><g id="图层_1-2" data-name="图层 1"><path class="cls-1" d="M14.22,0,11.53,2.73H2.69L0,0ZM12,10.47V3.2L14.73.47V11.16l-1,1Zm2.73,3.78V24.92L12,22.19V14.91l1.73-1.71Z"/></g></g></svg>`
      map[7] = 'data:image/svg+xml;base64,' + Base64.encode(n7)
      const n8 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 15.24 25.42"><defs><style>.cls-1{fill:${color};}</style></defs><title>数字8</title><g id="图层_2" data-name="图层 2"><g id="图层_1-2" data-name="图层 1"><path class="cls-1" d="M0,11.16V.47L2.73,3.2v7.27L1,12.18Zm2.73,3.75v7.27L0,24.91V14.25L1,13.2ZM14.73,0,12,2.73H3.2L.51,0Zm0,25.42H.51L3.2,22.69H12ZM12.36,11.35l1.38,1.36-1.38,1.36H2.87L1.53,12.71l1.35-1.36Zm.15-.87V3.2L15.24.47V11.16l-1,1Zm2.73,3.78V24.91l-2.73-2.73V14.91l1.73-1.71Z"/></g></g></svg>`
      map[8] = 'data:image/svg+xml;base64,' + Base64.encode(n8)
      const n9 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 15.24 25.42"><defs><style>.cls-1{fill:${color};}</style></defs><title>数字9</title><g id="图层_2" data-name="图层 2"><g id="图层_1-2" data-name="图层 1"><path class="cls-1" d="M0,11.16V.47L2.73,3.2v7.27L1,12.18ZM14.73,0,12,2.73H3.2L.51,0Zm0,25.42H.51L3.2,22.69H12ZM12.36,11.35l1.38,1.36-1.38,1.36H2.87L1.53,12.71l1.35-1.36Zm.15-.87V3.2L15.24.47V11.16l-1,1Zm2.73,3.78V24.91l-2.73-2.73V14.91l1.73-1.71Z"/></g></g></svg>`
      map[9] = 'data:image/svg+xml;base64,' + Base64.encode(n9)
      this.curvled = map[this.start]
      if (!this.curv || this.start === this.end) {
        if (this.timer) {
          clearInterval(this.timer)
          this.timer = null
        }
      } else {
        if (this.direct === 0) {
          this.start++
        } else {
          this.start--
        }
      }
    },
    init () {
      _.throttle(() => {
        this.initSelf()
      }, 200)()
      if (this.atimer) {
        clearInterval(this.atimer)
        this.atimer = null
      }
      this.atimer = setTimeout(() => {
        this.initSelf()
      }, Math.random() * 5 * 1000)
    },
    initSelf () {
      if (this.timer) {
        clearInterval(this.timer)
        this.timer = null
      }
      this.curvled = ''
      this.curv = ''
      let v = parseInt(this.value)
      if (isNaN(v) || v >= 10 || v < 0) {
        this.curv = '' + this.value
      } else {
        if (v < 4) {
          this.direct = 1
          this.start = 4 + parseInt(Math.random() * 4)
        } else {
          this.direct = 0
          this.start = 0
        }

        this.end = v
        if (this.ledAble) {
          this.curv = '' + this.value
          this.animateGoLed()
          this.timer = setInterval(this.animateGoLed, 50)
        } else {
          this.timer = setInterval(this.animateGo, 50)
        }
      }
    },
    animateGo () {
      this.curv = this.start + ''
      if (this.start === this.end) {
        if (this.timer) {
          clearInterval(this.timer)
          this.timer = null
        }
      } else {
        if (this.direct === 0) {
          this.start++
        } else {
          this.start--
        }
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.dflop-panel {
  margin: 0;
  padding: 0 3px;
  display: inline-block;
  text-align: center;
  vertical-align: middle;
  justify-content: center;
  align-items: center;
  background-repeat: no-repeat;
  background-size: 100% 100%;
  background-position: 0 0;

  .image {
    margin: 0;
    padding: 0;
    background-repeat: no-repeat;
    background-size: 100% 100%;
    background-position: 0 0;
    vertical-align: middle;
  }

  .span {
    margin: 0;
    padding: 0;
    background-repeat: no-repeat;
    background-size: 100% 100%;
    background-position: 0 0;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>
