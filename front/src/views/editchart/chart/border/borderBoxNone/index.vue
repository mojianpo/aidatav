<template>
  <div class="dv-border-box-none">
    <div class="border-box-content">
      <slot></slot>
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'

export default {
  name: 'DcBorderBoxNone',
  props: {
    color: {
      type: Array,
      default: () => []
    }
  },
  data () {
    return {
      border: ['left-top', 'right-top', 'left-bottom', 'right-bottom'],

      defaultColor: ['#4fd2dd', '#235fa7'],

      mergedColor: []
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

    mergeColor()
  }
}
</script>

<style lang="scss" scoped>
.dv-border-box-none {
  position: relative;
  width: 100%;
  height: 100%;

  .border-box-content {
    width: 100%;
    height: 100%;
    position: relative;
  }
}
</style>
