<template>
  <div class="dv-border-box-3"
       :ref="ref">
    <svg class="dv-svg-container"
         :width="width"
         :height="height">
      <defs>
        <path :id="path"
              :d="`M2.5, 2.5 L2.5, ${height - 2.5} L${width - 2.5}, ${height - 2.5}  L${width - 2.5}, 2.5  L2.5, 2.5`"
              fill="transparent" />
        <radialGradient :id="gradient"
                        cx="50%"
                        cy="50%"
                        r="50%">
          <stop offset="0%"
                stop-color="#fff"
                stop-opacity="1" />
          <stop offset="100%"
                stop-color="#fff"
                stop-opacity="0" />
        </radialGradient>

        <mask :id="mask">
          <circle cx="0"
                  cy="0"
                  r="150"
                  :fill="`url(#${gradient})`">
            <animateMotion :dur="`${dur}s`"
                           :path="`M2.5, 2.5 L2.5, ${height - 2.5} L${width - 2.5}, ${height - 2.5}  L${width - 2.5}, 2.5  L2.5, 2.5`"
                           rotate="auto"
                           repeatCount="indefinite" />
          </circle>
        </mask>
      </defs>

      <use :stroke="mergedColor[0]"
           stroke-width="1"
           :xlink:href="`#${path}`" />

      <use :stroke="mergedColor[1]"
           stroke-width="3"
           :xlink:href="`#${path}`"
           :mask="`url(#${mask})`">
        <animate attributeName="stroke-dasharray"
                 :from="`0, ${length}`"
                 :to="`${length}, 0`"
                 :dur="`${dur}s`"
                 repeatCount="indefinite" />
      </use>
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
  name: 'DcBorderBox3',
  props: {
    color: {
      type: Array,
      default: () => []
    },
    dur: {
      type: Number,
      default: 5
    }
  },
  mixins: [autoResize],
  data () {
    const timestamp = Date.now()
    return {
      ref: 'border-box-3',
      path: `border-box-3-path-${timestamp}`,
      gradient: `border-box-3-gradient-${timestamp}`,
      mask: `border-box-3-mask-${timestamp}`,

      defaultColor: ['#235fa7', '#4fd2dd'],

      mergedColor: [],
      width: 300,
      height: 300
    }
  },
  computed: {
    length () {
      const { width, height } = this

      return (width + height - 5) * 2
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
.dv-border-box-3 {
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
