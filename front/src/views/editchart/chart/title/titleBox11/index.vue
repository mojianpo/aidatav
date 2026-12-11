<template>
  <span class="chart_title"
        :longtitle="longtitle + ''"
        :title="title"
        :ref="ref">

    <svg height="100%"
         width="55%"
         style="position:absolute;left:0;top:0;right:0;bottom:0;margin: 0 auto;">
      <defs>
        <linearGradient x1="0%"
                        y1="50%"
                        x2="100%"
                        y2="50%"
                        id="linearGradient-1">
          <stop :stop-color="mergedColor[0]"
                stop-opacity="0"
                offset="0%"></stop>
          <stop :stop-color="mergedColor[0]"
                stop-opacity="0.403818837"
                offset="50.4486909%"></stop>
          <stop :stop-color="mergedColor[0]"
                stop-opacity="0"
                offset="99.9049831%"></stop>
        </linearGradient>
        <linearGradient x1="0%"
                        y1="50%"
                        x2="100%"
                        y2="50%"
                        id="linearGradient-2">
          <stop :stop-color="mergedColor[1]"
                stop-opacity="0"
                offset="0.0897381757%"></stop>
          <stop :stop-color="mergedColor[1]"
                offset="52.7132601%"></stop>
          <stop :stop-color="mergedColor[1]"
                stop-opacity="0"
                offset="100%"></stop>
        </linearGradient>
      </defs>
      <g id="仪表板"
         stroke="none"
         stroke-width="1"
         fill="none"
         fill-rule="evenodd">

        <g id="tuopu_biaotidi">
          <rect id="矩形"
                fill="url(#linearGradient-1)"
                x="0"
                y="0"
                width="100%"
                height="40"></rect>
          <rect id="矩形备份"
                stroke="url(#linearGradient-2)"
                x="0.5"
                y="0.5"
                width="100%"
                height="39"></rect>
        </g>

      </g>
    </svg>

    <span class="title-content"
          :style="style">
      <span class="subtitle"
            :style="modestyle">{{ formatTitle(title) }}</span>
      <!--    <span class="more"-->
      <!--          v-if="more && (moreurl || moreEvents)"-->
      <!--          @click="moreopen">{{more}}</span>-->
    <more :more="more"
          :moreurl="moreurl"
          :moreEvents="moreEvents"
          :dataJson="dataJson"/>
    </span>

  </span>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'

export default {
  name: 'DcTitleBox11',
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
      ref: 'title-box-11',
      mergedColor: [],
      width: 0,
      heght: 0,

      defaultColor: ['#4B6EEF', '#235fa7'],
    }
  },
  computed: {
    modestyle() {
      let style = {}
      if (this.$route.path.indexOf('sharepage') >= 0) {
        style['width'] = '100%'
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
    style() {
      let style = {}
      style['font-size'] = this.titleFontSize + 'px'
      if (this.titleFontColor !== null) {
        style['color'] = this.titleFontColor
      } else {
        style['color'] = this.mergedColor[0]
      }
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
  line-height: 40px;
  height: 35px;
  white-space: nowrap;
  text-overflow: ellipsis;
  width: 100%;
  display: flex;
  align-items: center;
  text-align: center;
  justify-content: center;
  .title-content {
    text-align: center;
    margin-left: 5px;
    margin-top: 2px;
    width: 98%;
    height: 100%;
  }
  .subtitle {
    width: calc(100% - 100px);
    min-width: 40px;
    white-space: nowrap;
    text-overflow: ellipsis;
    display: inline-block;
    overflow: hidden;
    z-index: 2001;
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
