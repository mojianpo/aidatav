<template>
  <div class="dv-border-box-16" :ref="ref">
    <div class="dv-border-svg-container" :style="style">
      <svg preserveAspectRatio="none meet" viewBox="0 0 755 344" :width="width" :height="height">
<title>边框3</title>
    <desc>Created with Sketch.</desc>
    <defs>
        <linearGradient x1="50.0006635%" y1="103.441156%" x2="50.0006635%" y2="-3.44115623%" id="linearGradient-1">
            <stop stop-color="#31DCFD" stop-opacity="0" offset="0%"></stop>
            <stop stop-color="#3198FD" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="0%" y1="49.9655884%" x2="100%" y2="49.9655884%" id="linearGradient-2">
            <stop stop-color="#31DCFD" stop-opacity="0" offset="0%"></stop>
            <stop stop-color="#31DCFD" stop-opacity="0.02" offset="5%"></stop>
            <stop stop-color="#31DCFD" stop-opacity="0.07" offset="11%"></stop>
            <stop stop-color="#31DCFD" stop-opacity="0.16" offset="18%"></stop>
            <stop stop-color="#31DCFD" stop-opacity="0.28" offset="24%"></stop>
            <stop stop-color="#31DCFD" stop-opacity="0.43" offset="30%"></stop>
            <stop stop-color="#31DCFD" stop-opacity="0.62" offset="37%"></stop>
            <stop stop-color="#31DCFD" stop-opacity="0.84" offset="43%"></stop>
            <stop stop-color="#31DCFD" offset="48%"></stop>
            <stop stop-color="#31DCFD" stop-opacity="0.83" offset="52%"></stop>
            <stop stop-color="#31DCFD" stop-opacity="0.62" offset="59%"></stop>
            <stop stop-color="#31DCFD" stop-opacity="0.43" offset="66%"></stop>
            <stop stop-color="#31DCFD" stop-opacity="0.27" offset="72%"></stop>
            <stop stop-color="#31DCFD" stop-opacity="0.15" offset="79%"></stop>
            <stop stop-color="#31DCFD" stop-opacity="0.07" offset="85%"></stop>
            <stop stop-color="#31DCFD" stop-opacity="0.02" offset="91%"></stop>
            <stop stop-color="#31DCFD" stop-opacity="0" offset="97%"></stop>
        </linearGradient>
        <radialGradient cx="50%" cy="50.00152%" fx="50%" fy="50.00152%" r="11630%" gradientTransform="translate(0.500000,0.500015),scale(1.000000,0.003040),translate(-0.500000,-0.500015)" id="radialGradient-3">
            <stop stop-color="#017FFC" offset="0%"></stop>
            <stop stop-color="#017FFC" stop-opacity="0.96" offset="3%"></stop>
            <stop stop-color="#017EFC" stop-opacity="0.67" offset="24%"></stop>
            <stop stop-color="#007EFB" stop-opacity="0.43" offset="44%"></stop>
            <stop stop-color="#007DFB" stop-opacity="0.25" offset="62%"></stop>
            <stop stop-color="#007DFB" stop-opacity="0.11" offset="78%"></stop>
            <stop stop-color="#007DFB" stop-opacity="0.03" offset="91%"></stop>
            <stop stop-color="#007DFB" stop-opacity="0" offset="100%"></stop>
        </radialGradient>
        <radialGradient cx="50%" cy="50.0015676%" fx="50%" fy="50.0015676%" r="11277%" gradientTransform="translate(0.500000,0.500016),scale(1.000000,0.003135),translate(-0.500000,-0.500016)" id="radialGradient-4">
            <stop stop-color="#017FFC" offset="0%"></stop>
            <stop stop-color="#007DFB" stop-opacity="0" offset="100%"></stop>
        </radialGradient>
    </defs>
    <g id="切图" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="桌面端-HD" transform="translate(-53.000000, -598.000000)">
            <g id="边框3" transform="translate(53.000000, 598.000000)">
                <polyline id="路径" stroke="url(#linearGradient-1)" opacity="0.5" points="754.03 15.03 510.92 15.03 495.39 0.5 261.55 0.5 247.03 15.03 0.5 15.03"></polyline>
                <polygon id="路径" fill="#083A88" fill-rule="nonzero" opacity="0.1" points="0.5 343.49 0.5 14.53 253.87 14.53 268.4 0 488.55 0 504.08 14.53 754.03 14.53 754.03 343.49"></polygon>
                <polyline id="路径" stroke="url(#linearGradient-2)" points="754.03 15.03 504.08 15.03 488.55 0.5 268.4 0.5 253.87 14.48 2.5 14.48"></polyline>
                <line x1="0.5" y1="15.03" x2="0.5" y2="343.98" id="路径" stroke="url(#radialGradient-3)"></line>
                <line x1="754.03" y1="25.03" x2="754.03" y2="343.98" id="路径" stroke="url(#radialGradient-4)"></line>
            </g>
        </g>
    </g>
      </svg>
    </div>

    <div class="border-box-content">
      <slot></slot>
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'

export default {
  name: 'DcBorderBox16',
  props: {
    color: {
      type: Array,
      default: () => []
    }
  },
  mixins: [autoResize],
  data () {
    return {
      ref: 'border-box-16',
      defaultColor: ['#01529a', '#93cbff'],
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
    style () {
      let style = {}

      // style['border'] = '1px solid'
      // style['border-image'] = 'url(' + bg + ') 1 fill'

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
.dv-border-box-16 {
  position: relative;
  width: 100%;
  height: 100%;

  .dv-border-svg-container {
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0px;
    left: 0px;
    background-repeat: no-repeat;
    background-size: 100% 100%;
    background-position: 0 0;
  }

  .border-box-content {
    position: relative;
    width: 100%;
    height: 100%;
    padding-top: 2px;
  }
}
</style>
