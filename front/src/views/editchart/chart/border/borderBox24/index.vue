
<template>
  <div class="dv-border-box-24"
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

export default {
  name: 'DcBorderBox24',
  props: {
    color: {
      type: Array,
      default: () => []
    }
  },
  mixins: [autoResize],
  data () {
    return {
      ref: 'border-box-24',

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
        let c1 = this.mergedColor[1]
        style['background-image'] = `linear-gradient(180deg, ${c0} 0%, ${c1} 100%)`
        style['box-shadow'] = `inset 0px 2px 0px 0px ${c0}`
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
.dv-border-box-24 {
  position: relative;
  width: 100%;
  height: 100%;
  .bb{
    height: 25px;
    position: absolute;
    top: 0px;
    left: 0px;
    width: 100%;
    opacity: 0.2;
  }
  .border-box-content {
    position: relative;
    width: 100%;
    height: 100%;
  }
}
</style>
