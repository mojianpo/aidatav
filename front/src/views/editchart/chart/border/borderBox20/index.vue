
<template>
  <div class="dv-border-box-20"
       :style="`background-color: ${mergedColor[0]}`"
       :ref="ref">
    <div class="dv-svg-container trigle"
         :width="width"
         :height="height">
        <div class="back_img" :style="style02"></div>
        <div class="back_img1" :style="style03"></div>
        <div class="back_img2" :style="style04"></div>
    </div>

    <div class="border-box-content">
      <slot></slot>
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import db02 from './images/db02.png'
import db03 from './images/db03.png'
import db04 from './images/db04.png'

export default {
  name: 'DcBorderBox20',
  props: {
    color: {
      type: Array,
      default: () => []
    }
  },
  mixins: [autoResize],
  computed: {
    style02 () {
      let style = {}

      style['background-image'] = 'url(' + db02 + ')'

      return style
    },
    style03 () {
      let style = {}

      style['background-image'] = 'url(' + db03 + ')'

      return style
    },
    style04 () {
      let style = {}

      style['background-image'] = 'url(' + db04 + ')'

      return style
    }
  },
  data () {
    return {
      ref: 'border-box-0',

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
.dv-border-box-20 {
  position: relative;
  width: 100%;
  height: 100%;

  .dv-svg-container {
    position: absolute;
    top: 0px;
    left: 0px;
    width: 100%;
    height: 100%;
    .back_img {
        position: absolute;
        bottom: -10px;
        width: 100%;
        height: 60%;
        background-size: 85%;
        background-repeat: no-repeat;
        background-position: center;
        transform: rotateX(0deg);
        background-size: 80% 84%;
    }
    .back_img1 {
        position: absolute;
        bottom: -10px;
        width: 100%;
        height: 60%;
        transform: rotateX(65deg);
        background-size: 60%;
        background-repeat: no-repeat;
        background-position: center;
        animation: trigle_move 10s linear infinite;
        -webkit-animation: trigle_move 10s linear infinite;
    }
    .back_img2 {
        position: absolute;
        bottom: -10px;
        width: 100%;
        height: 60%;
        transform: rotateX(66deg);
        background-size: 40%;
        background-repeat: no-repeat;
        background-position: center;
        animation: trigle_move1 10s linear infinite;
        -webkit-animation: trigle_move1 10s linear infinite;
    }
  }

  .border-box-content {
    position: relative;
    width: 100%;
    height: 100%;
  }

}
</style>
