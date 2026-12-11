<template>
  <div class="dv-border-box-9"
       :ref="ref">
    <svg class="dv-border-svg-container">
      <rect :stroke="mergedColor[1]"
            x="2"
            y="2"
            :width="width - 5"
            :height="height - 5"
            fill="none" />
      <polyline :stroke="mergedColor[0]"
                fill="none"
                stroke-miterlimit="10"
                stroke-width="2px"
                points="2,25 2,2 25,2" />
      <polyline :stroke="mergedColor[0]"
                fill="none"
                stroke-miterlimit="10"
                stroke-width="2px"
                :points="`23 ${height - 3} 2 ${height - 3} 2 ${height - 25}`" />
      <polyline :stroke="mergedColor[0]"
                fill="none"
                stroke-miterlimit="10"
                stroke-width="2px"
                :points="`${width - 4} ${height - 25} ${width - 4} ${height - 4} ${width - 25} ${height - 4}`" />
      <polyline :stroke="mergedColor[0]"
                fill="none"
                stroke-miterlimit="10"
                stroke-width="2px"
                :points="`${width - 25} 2 ${width - 4} 2 ${width - 4} 25`" />
    </svg>

    <div class="border-box-content">
      <slot></slot>
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import { fade } from '@/utils/color/index'

export default {
  name: 'DcBorderBox9',
  props: {
    color: {
      type: Array,
      default: () => []
    }
  },
  mixins: [autoResize],
  data () {
    const timestamp = +new Date()
    return {
      ref: 'border-box-9',
      filterId: `borderr-box-9-filterId-${timestamp}`,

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
  methods: {
    mergeColor () {
      const { color, defaultColor } = this

      this.mergedColor = deepMerge(deepClone(defaultColor, true), color || [])
    },
    fade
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
.dv-border-box-9 {
  position: relative;
  width: 100%;
  height: 100%;

  .dv-border-svg-container {
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0px;
    left: 0px;
  }

  .border-box-content {
    position: relative;
    width: 100%;
    height: 100%;
    padding-top: 2px;
  }
}
</style>
