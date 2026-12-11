<template>
    <div :class="rootclass" :ref="ref">
      <template >
        <slot></slot>
      </template>
    </div>
</template>

<script>
import autoResize from '@/mixin/autoResize'

export default {
  name: 'FullScreen',
  mixins: [autoResize],
  props: {
    ready: Boolean
  },
  data () {
    return {
      ref: 'full-screen-container',
      allWidth: 0,
      scale: 0,
      datavRoot: ''
    }
  },
  computed: {
    rootclass () {
      if (this.ready) {
        return 'root full-screen'
      } else {
        return 'root'
      }
    }
  },
  methods: {
    afterAutoResizeMixinInit () {
      const { initConfig, setAppScale } = this
      initConfig()
      setAppScale()
    },
    initConfig () {
      const { dom } = this
      const { width, height } = screen

      this.allWidth = width

      dom.style.width = `${width}px`
      dom.style.height = `${height}px`
    },
    setAppScale () {
      const { allWidth, dom } = this

      const currentWidth = document.body.clientWidth

      dom.style.transform = `scale(${currentWidth / allWidth})`
    },
    onResize () {
      const { setAppScale } = this

      setAppScale()
    }
  }
}
</script>

<style lang="scss" scoped>
.root{
  width: 100%;
  height: 100%;
}
.full-screen {
  position: fixed;
  top: 0px;
  left: 0px;
  right: 0px;
  bottom: 0px;
  transform-origin: left top;
  z-index: 999;
}
</style>
