<template>
  <span class="chart_title"
        :longtitle="longtitle + ''"
        :title="title"
        :ref="ref">

    <svg :width="`${width * 0.5}px`"
         :height="`${height}px`">
      <rect :x="x"
            :y="y"
            :width="w"
            :height="h"
            :fill="mergedColor[0]">
        <animate :attributeName="reverse ? 'height' : 'width'"
                 from="0"
                 :to="reverse ? height : width * 0.5"
                 dur="10s"
                 calcMode="spline"
                 keyTimes="0;1"
                 keySplines=".42,0,.58,1"
                 repeatCount="indefinite" />
      </rect>

      <rect :x="x"
            :y="y - 1"
            width="3"
            height="3"
            :fill="mergedColor[1]">
        <animate :attributeName="reverse ? 'y' : 'x'"
                 from="0"
                 :to="reverse ? height : width * 0.5"
                 dur="10s"
                 calcMode="spline"
                 keyTimes="0;1"
                 keySplines="0.42,0,0.58,1"
                 repeatCount="indefinite" />
      </rect>
    </svg>

    <div class="title-content"
         :style="titleStyle">
      <span class="subtitle">{{ formatTitle(title) }}</span>
      <!--    <span class="more"-->
      <!--          v-if="more && (moreurl || moreEvents)"-->
      <!--          @click="moreopen">{{more}}</span>-->
    <more :more="more"
          :moreurl="moreurl"
          :moreEvents="moreEvents"
          :dataJson="dataJson"/>
    </div>

  </span>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'

export default {
  name: 'DcTitleBox1',
  mixins: [autoResize],
  props: {
    more: {
      type: String,
      default: () => '',
    },
    moreurl: {
      type: String,
      default: () => '',
    },
    title: {
      type: String,
      default: () => '',
    },
    color: {
      type: Array,
      default: () => [],
    },
    reverse: {
      type: Boolean,
      default: false,
    },
    titleFontColor: {
      type: String,
      default: null,
    },
    titleFontSize: {
      type: Number,
      default: null,
    },
    mode: {
      type: String,
      default: 'preview',
    },
    dataJson: {
      type: Object,
      default: function () {
        return {}
      }
    },
    moreEvents: {
      type: String,
      default: () => '',
    }
  },
  data() {
    return {
      ref: 'title-box-1',
      mergedColor: [],
      x: 0,
      y: 0,
      width: 0,
      heght: 0,
      w: 0,
      h: 0,
      defaultColor: ['#4fd2dd', '#235fa7'],
    }
  },
  computed: {
    modestyle() {
      let style = {}
      if (this.$route.path.indexOf('sharepage') >= 0) {
        style['width'] = '90%'
      }
      return style
    },
    longtitle() {
      if (this.title && this.title.length >= 10) {
        return true
      } else {
        return false
      }
    },
    titleStyle() {
      let style = {}
      style['color'] = this.titleFontColor
      style['font-size'] = this.titleFontSize + 'px'
      return style
    },
  },
  watch: {
    color: {
      handler(val, oldVal) {
        const { mergeColor } = this
        mergeColor()
      },
      deep: true,
      immediate: true,
    },
  },
  methods: {
    moreopen() {
      let url = this.moreurl || ''
      if (url) {
        window.open(url, '_blank')
      }
    },
    afterAutoResizeMixinInit() {
      const { calcSVGData } = this

      calcSVGData()
    },
    calcSVGData() {
      this.width = this.$el.clientWidth
      const { reverse, width, height } = this
      if (reverse) {
        this.w = 1
        this.h = height
        this.x = width / 2
        this.y = 0
      } else {
        this.w = width
        this.h = 1
        this.x = 0
        this.y = height / 2
      }
    },
    onResize() {
      const { calcSVGData } = this
      calcSVGData()
    },
    formatTitle(title) {
      return title
    },
    mergeColor() {
      const { color, defaultColor } = this

      this.mergedColor = deepMerge(deepClone(defaultColor, true), color || [])
    },
  },
}
</script>

<style lang="scss" scoped>
.chart_title {
  line-height: 35px;
  height: 35px;
  white-space: nowrap;
  text-overflow: ellipsis;
  width: 100%;
  display: flex;
  align-items: center;
  text-align: center;
  justify-content: center;
  .title-content {
    position: absolute;
    top: 0px;
    left: 0px;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .subtitle {
    width: calc(100% - 100px);
    min-width: 40px;
    white-space: nowrap;
    text-overflow: ellipsis;
    display: inline-block;
    overflow: hidden;
  }
  .more {
    position: absolute;
    right: 15px;
    height: 100%;
    z-index: 2001;
    cursor: pointer;
  }
}
</style>
