
<template>
  <div class="dv-border-box-25"
       :ref="ref">
    <div class="bb" :style="bbStyle"></div>
    <div class="border-box-content">
      <slot></slot>
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import { Base64 } from 'js-base64'

export default {
  name: 'DcBorderBox25',
  props: {
    color: {
      type: Array,
      default: () => []
    }
  },
  mixins: [autoResize],
  data () {
    return {
      ref: 'border-box-25',

      defaultColor: ['#2862b7', '#0078d2'],

      mergedColor: [],
      width: 300,
      height: 300
    }
  },
  watch: {
    color () {
      const { mergeColor } = this

      mergeColor()
    }
  },
  computed: {
    bbStyle () {
      let style = {}
      if (this.mergedColor && this.mergedColor.length >= 2) {
        let c0 = this.mergedColor[0]
        // let c1 = this.mergedColor[1]

        let bg = `<svg width="1120px" height="20px" viewBox="0 0 1120 20" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>分割线</title>
    <defs>
        <radialGradient cx="50%" cy="0%" fx="50%" fy="0%" r="100%" gradientTransform="translate(0.500000,0.000000),scale(0.017857,1.000000),rotate(90.000000),scale(1.000000,21.323965),translate(-0.500000,-0.000000)" id="radialGradient-1">
            <stop stop-color="${c0}" offset="0%"></stop>
            <stop stop-color="${c0}" stop-opacity="0" offset="100%"></stop>
        </radialGradient>
        <linearGradient x1="5.68950496%" y1="49.9999601%" x2="92.4062105%" y2="50.0000399%" id="linearGradient-2">
            <stop stop-color="${c0}" stop-opacity="0" offset="0%"></stop>
            <stop stop-color="${c0}" offset="50.4971591%"></stop>
            <stop stop-color="${c0}" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
    </defs>
    <g id="容器云监控1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="系统总览-查询" transform="translate(-398.000000, -998.000000)">
            <g id="分割线" transform="translate(398.000000, 998.000000)">
                <rect id="矩形备份-4" fill-opacity="0.2" fill="url(#radialGradient-1)" x="0" y="0" width="1120" height="20"></rect>
                <rect id="矩形" fill="url(#linearGradient-2)" x="0" y="0" width="1120" height="1"></rect>
            </g>
        </g>
    </g>
</svg>`

        bg = 'data:image/svg+xml;base64,' + Base64.encode(bg)
        style['border'] = '1px solid transparent'
        style['border-image'] = 'url(' + bg + ') 1 fill'
      }
      return style
    }
  },
  methods: {
    mergeColor () {
      const { color, defaultColor } = this

      this.mergedColor = deepMerge(deepClone(defaultColor, true), color || [])
    }
  },
  mounted () {
    const { mergeColor } = this
    this.$nextTick(() => {
      this.height = (this.$el.offsetHeight < 5 || isNaN(this.$el.offsetHeight)) ? 5 : this.$el.offsetHeight
      this.width = (this.$el.offsetWidth < 5 || isNaN(this.$el.offsetWidth)) ? 5 : this.$el.offsetWidth
      mergeColor()
    })
  }
}
</script>

<style lang="scss" scoped>
.dv-border-box-25 {
  position: relative;
  width: 100%;
  height: 100%;
  .bb{
    height: 15px;
    position: absolute;
    top: 0px;
    left: 0px;
    width: 100%;
    opacity: 1;
  }
  .border-box-content {
    position: relative;
    width: 100%;
    height: 100%;
  }
}
</style>
