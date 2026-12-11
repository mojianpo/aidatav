<template>
  <span class="chart_title"
        :longtitle="longtitle + ''"
        :title="title"
        :ref="ref">

    <span class="title-content"
          :style="style">
      <span class="subtitle"
            :style="modestyle">{{ formatTitle(title) }}</span>
      <span :style="substyle"></span>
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
  name: 'DcTitleBox19',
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
      ref: 'title-box-3',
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
    substyle() {
      let style = {}
      let v = 0
      if (this.titleFontSize <= 15) {
        v = 0
      } else if (this.titleFontSize < 25) {
        v = 12
      } else if (this.titleFontSize < 30) {
        v = 10
      } else {
        v = this.titleFontSize - 20
        if (this.titleFontSize < 15) {
          v = 15
        }
        if (this.titleFontSize >= 80) {
          v = v * 0.8
        } else if (this.titleFontSize >= 50) {
          v = v * 0.9
        }
      }
      style['position'] = 'absolute'
      style['bottom'] = -v + 'px'
      style['left'] = '15px'
      style['width'] = this.titleFontSize * 3 + 'px'
      if (this.mergedColor && this.mergedColor.length > 0) {
        style['border-bottom'] = '3px solid ' + this.mergedColor[0]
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
  padding-left: 10px;
  white-space: nowrap;
  text-overflow: ellipsis;
  width: 100%;
  display: flex;
  align-items: flex-start;
  text-align: left;
  justify-content: flex-start;
  .title-content {
    text-align: left;
    margin-left: 5px;
    width: 98%;
  }
  .subtitle {
    width: calc(100% - 100px);
    min-width: 40px;
    white-space: nowrap;
    text-overflow: ellipsis;
    display: inline-block;
    z-index: 2001;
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
