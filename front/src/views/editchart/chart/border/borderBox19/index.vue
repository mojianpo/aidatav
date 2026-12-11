
<template>
  <div class="dv-border-box-19"
       :style="`border: 1px solid ${mergedColor[0]}; border-radius: ${radius}px`"
       :ref="ref">
    <svg class="dv-svg-container"
         :width="width"
         :height="height">
    </svg>

    <div class="border-box-content">
      <slot></slot>
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'

export default {
  name: 'DcBorderBox19',
  props: {
    color: {
      type: Array,
      default: () => []
    },
    radius: {
      type: Number,
      default: () => 0
    }
  },
  mixins: [autoResize],
  data () {
    return {
      ref: 'border-box-0',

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
  methods: {
    mergeColor () {
      const { color, defaultColor } = this

      this.mergedColor = deepMerge(deepClone(defaultColor, true), color || [])
    }
  },
  mounted () {
    const { mergeColor } = this
    this.$nextTick(() => {
      this.height =
        this.$el.offsetHeight < 5 || isNaN(this.$el.offsetHeight)
          ? 5
          : this.$el.offsetHeight
      this.width =
        this.$el.offsetWidth < 5 || isNaN(this.$el.offsetWidth)
          ? 5
          : this.$el.offsetWidth
      mergeColor()
    })
  }
}
</script>

<style lang="scss" scoped>
.dv-border-box-19 {
  position: relative;
  width: 100%;
  height: 100%;

  .dv-svg-container {
    position: absolute;
    top: 0px;
    left: 0px;
    width: 100%;
    height: 100%;

    polyline {
      fill: none;
      stroke-linecap: round;
    }
  }

  .border-box-content {
    position: relative;
    width: 100%;
    height: 100%;
  }
}
</style>
