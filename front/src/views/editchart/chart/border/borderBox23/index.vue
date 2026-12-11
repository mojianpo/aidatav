<template>
  <div class="dv-border-box-23"
       :ref="ref">
    <div class="dv-border-svg-container" :style="style">

    </div>

    <div class="border-box-content" >
      <slot></slot>
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import bg from './bg.svg'

export default {
  name: 'DcBorderBox23',
  props: {
    color: {
      type: Array,
      default: () => []
    }
  },
  mixins: [autoResize],
  data () {
    return {
      ref: 'border-box-23',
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

      style['background-image'] = 'url(' + bg + ')'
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
  .dv-border-box-23 {
    position: relative;
    width: 100%;
    height: 100%;

    .dv-border-svg-container {
      position: absolute;
      width: 100%;
      height: 100%;
      background-repeat: no-repeat;
      background-size: 100% 94%;
      background-position: center center;
    }

    .border-box-content {
      position: relative;
      width: 100%;
      height: 100%;
      padding-top: 2px;
    }
  }
</style>
