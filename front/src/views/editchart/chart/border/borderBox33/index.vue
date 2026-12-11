
<template>
  <div class="dv-border-box-33"
       :style="`background-color: ${mergedColor[0]};border-left: 1.5px solid ${mergedColor[1]};border-right: 1.5px solid ${mergedColor[1]};border-bottom: 0px solid;border-top: 0px solid;`"
       :ref="ref">
    <div class="bottomline"
         :style="`border-bottom: 1px solid ${mergedColor[1]};`"></div>
    <div class="border-box-content">
      <slot></slot>
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'

export default {
  name: 'DcBorderBox33',
  props: {
    color: {
      type: Array,
      default: () => []
    }
  },
  mixins: [autoResize],
  data () {
    return {
      ref: 'border-box-33',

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
.dv-border-box-33 {
  position: relative;
  width: 100%;
  height: 100%;

  .bottomline {
    position: absolute;
    bottom: 0;
    margin-left: 15px;
    width: calc(100% - 30px);
    height: 1px;
    overflow: hidden;
    background-color: transparent;
  }

  .border-box-content {
    position: relative;
    width: 100%;
    height: 100%;
  }
}
</style>
