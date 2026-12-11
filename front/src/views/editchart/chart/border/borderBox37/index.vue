<template>
  <div class="dv-border-box-37"
       :ref="ref">
    <svg class="dv-svg-container"
         :width="width"
         :height="height">
      <defs>
        <path :id="path"
              :d="svgd"
              fill="transparent" />

      </defs>

      <use :stroke="mergedColor[0]"
           stroke-width="1.5"
           :xlink:href="`#${path}`" />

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
  name: 'DcBorderBox37',
  props: {
    color: {
      type: Array,
      default: () => [],
    },
    dur: {
      type: Number,
      default: 5,
    },
  },
  mixins: [autoResize],
  data() {
    // const timestamp = Date.now() + Math.floor(Math.random() * 100)
    return {
      ref: 'border-box-37',
      // path: `border-box-37-path-${timestamp}`,
      defaultColor: ['#123d8e', '#123d8e'],

      mergedColor: [],
      width: 300,
      height: 300,
      svgd: ''
    }
  },
  computed: {
    length() {
      const { width, height } = this

      return (width + height - 5) * 2
    },

    path() {
      return `border-box-37-path-${this.generateRandomString(8)}`
    }
  },
  watch: {
    color() {
      const { mergeColor } = this

      mergeColor()
    },
    width (val) {
      this.svgd = `M${val - 8}, 35 L${val - 8}, ${this.height - 4} L2, ${this.height - 2} L2,35`
    },
    height (val) {
      this.svgd = `M${this.width - 8}, 35 L${this.width - 8}, ${val - 4} L2, ${val - 2} L2,35`
    },
  },
  methods: {
    mergeColor() {
      const { color, defaultColor } = this

      this.mergedColor = deepMerge(deepClone(defaultColor, true), color || [])
    },
    generateRandomString(length) {
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
      let result = ''
      for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length))
      }
      return result
    },
  },
  mounted() {
    const { mergeColor } = this
    this.$nextTick(() => {
      setTimeout(() => {
        this.height =
          this.$el.offsetHeight < 5 || isNaN(this.$el.offsetHeight)
            ? 5
            : this.$el.offsetHeight
        this.width =
          this.$el.offsetWidth < 5 || isNaN(this.$el.offsetWidth)
            ? 5
            : this.$el.offsetWidth
      }, 100)
      this.svgd = `M${this.width - 8}, 35 L${this.width - 8}, ${this.height - 4} L2, ${this.height - 2} L2,35`
      mergeColor()
    })
  },
}
</script>

<style lang="scss" scoped>
.dv-border-box-37 {
  position: relative;
  width: 100%;
  height: 100%;

  svg {
    position: absolute;
    width: 100%;
    height: 100%;
    left: 0px;
    top: 0px;
  }

  .border-box-content {
    position: relative;
    width: 100%;
    height: 100%;
    padding-top: 2px;
  }
}
</style>
