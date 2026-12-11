<template>
  <div class="dv-border-box-28"
       :ref="ref">
    <svg :width="width"
         :height="height"
         :viewBox="`0 0 ${width} ${height}`"
         preserveAspectRatio="none meet"
         class="dv-border-svg-container">
      <g id="统一展示" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" fill-opacity="0.1">
        <g id="统一展示-数据库维度" transform="translate(-20.000000, -157.000000)" :fill="mergedColor[0]" :stroke="mergedColor[1]">
          <g id="编组-42备份-7" transform="translate(20.000000, 157.000000)">
            <path
                :d="`
          M 5 50 L 5 25 L 20 10
          L ${width - 5} 10
          L ${width - 5} ${height - 10}
          L 5 ${height - 10} L 5 25 `"
                id="外框"></path>
          </g>
        </g>
      </g>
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
  name: 'DcBorderBox28',
  props: {
    color: {
      type: Array,
      default: () => []
    }
  },
  mixins: [autoResize],
  data () {
    return {
      ref: 'border-box-28',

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
.dv-border-box-28 {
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
