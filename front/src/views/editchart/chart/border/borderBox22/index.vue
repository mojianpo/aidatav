<template>
  <div class="dv-border-box-22"
       :ref="ref">
    <svg class="dv-border-svg-container"
         :width="width"
         :height="height">
      <path fill="transparent"
            :stroke="mergedColor[0]"
            :stroke-width="0.2"
            :d="`
          M 5 50 L 5 25 L 20 10
          L ${width - 5} 10
          L ${width - 5} ${height - 10}
          L 5 ${height - 10} L 5 25 `" />

       <path fill="transparent"
            stroke-width="1"
            :stroke="mergedColor[0]"
            :d="`M 5 ${height * 0.15} L 5 25 L 20 10 L ${width * 0.25} 10`" >
            <animate attributeName="stroke"
                 :values="`${mergedColor[0]};${mergedColor[1]};${mergedColor[0]}`"
                 dur="0.5s"
                 begin="0s"
                 repeatCount="indefinite" />
       </path>

        <path fill="transparent"
            stroke-width="3"
            :stroke="mergedColor[1]"
            :d="`M 5 25 L 5 25 L 20 10  L 100 10`" >
       </path>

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
  name: 'DcBorderBox22',
  props: {
    color: {
      type: Array,
      default: () => []
    }
  },
  mixins: [autoResize],
  data () {
    return {
      ref: 'border-box-22',

      defaultColor: ['#6586ec', '#2cf7fe'],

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
      this.height = (this.$el.offsetHeight < 5 || isNaN(this.$el.offsetHeight)) ? 5 : this.$el.offsetHeight
      this.width = (this.$el.offsetWidth < 5 || isNaN(this.$el.offsetWidth)) ? 5 : this.$el.offsetWidth
      mergeColor()
    })
  }
}
</script>

<style lang="scss" scoped>
.dv-border-box-22 {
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
    padding-top: 10px;
  }
}
</style>
