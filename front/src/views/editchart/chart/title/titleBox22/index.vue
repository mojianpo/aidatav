<template>
  <span class="chart_title"
        :longtitle="longtitle + ''"
        :title="title"
        :ref="ref">

    <svg :width="`${width - 20}`"
         height="10px"
         style="margin-top: 25px;">
      <defs>
        <linearGradient x1="100%"
                        y1="100%"
                        x2="0%"
                        y2="100%"
                        id="linearGradient-1">
          <stop :stop-color="mergedColor[1]"
                stop-opacity="0"
                offset="0%"></stop>
          <stop stop-color="#3B8BFF"
                stop-opacity="0.4"
                offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="100%"
                        y1="100%"
                        x2="0%"
                        y2="100%"
                        id="linearGradient-2">
          <stop :stop-color="mergedColor[1]"
                stop-opacity="0"
                offset="0%"></stop>
          <stop :stop-color="mergedColor[1]"
                offset="100%"></stop>
        </linearGradient>
      </defs>
      <g id="大屏/标题底2"
         stroke="none"
         stroke-width="1"
         fill="none"
         fill-rule="evenodd">
        <rect id="矩形"
              :fill="mergedColor[0]"
              x="0"
              y="8"
              width="14"
              height="2"></rect>
        <polygon id="路径-2"
                 fill="url(#linearGradient-1)"
                 fill-rule="nonzero"
                 :points="`${width - 20} 8.51818616e-14 ${width - 20} 9 149.633682 9 17.5 9 17.5 8 149.304982 8 156.147631 0`"></polygon>
        <polygon id="路径-2备份"
                 fill="url(#linearGradient-2)"
                 fill-rule="nonzero"
                 :points="`${width - 20} 8.51818616e-14 ${width - 20} 1 156.522978 1 149.633682 9 17.5 9 17.5 8 149.304982 8 156.147631 0`"></polygon>
      </g>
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
  name: 'DcTitleBox22',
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
      ref: 'title-box-22',
      mergedColor: [],
      x: 0,
      y: 0,
      width: 0,
      heght: 0,
      w: 0,
      h: 0,
      defaultColor: ['#00E1E4', '#3B8BFF'],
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
    text-align: left;
    align-items: center;
    justify-content: flex-start;
  }
  .subtitle {
    width: calc(100% - 100px);
    min-width: 40px;
    padding-left: 10px;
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
    top: 0px;
    cursor: pointer;
  }
}
</style>
