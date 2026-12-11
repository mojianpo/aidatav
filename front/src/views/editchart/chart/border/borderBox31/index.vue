
<template>
  <div class="dv-border-box-31"
       :key="key"
       :style="`background-color: ${mergedColor[0]};border-top: 1.5px solid ${mergedColor[1]};;border-left: 1.5px solid ${mergedColor[1]};;border-right: 1.5px solid ${mergedColor[1]};border-bottom: 0px solid;border-radius: 6px 6px 0px 0px;`"
       :ref="ref">
    <div class="border-box-content">
      <slot></slot>
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'

export default {
  name: 'DcBorderBox31',
  props: {
    color: {
      type: Array,
      default: () => []
    }
  },
  mixins: [autoResize],
  data () {
    return {
      key: 0,
      ref: 'border-box-31',

      defaultColor: ['rgba(13,15,151,0.5)', 'rgba(13,15,151,0.5)'],

      mergedColor: [],
      width: 300,
      height: 300
    }
  },
  watch: {
    color () {
      const { mergeColor } = this

      mergeColor()
      this.key++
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
.dv-border-box-31 {
  position: relative;
  width: 100%;
  height: 100%;

  .border-box-content {
    position: relative;
    width: 100%;
    height: 100%;
  }
}
</style>
