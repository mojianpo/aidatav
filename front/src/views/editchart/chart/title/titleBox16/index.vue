<template>
  <span class="chart_title"
        :longtitle="longtitle + ''"
        :title="title"
        :style="style"><span class="subtitle"
          :style="modestyle">{{ formatTitle(title) }}</span>
    <!--    <span class="more"-->
    <!--          v-if="more && (moreurl || moreEvents)"-->
    <!--          @click="moreopen">{{more}}</span>-->
    <more :more="more"
          :moreurl="moreurl"
          :moreEvents="moreEvents"
          :dataJson="dataJson"/>
  </span>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import bg from '@/assets/images/title/9.svg'
export default {
  name: 'DcTitleBox16',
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
      defaultColor: ['#1dc1f5', '#1dc1f5'],

      mergedColor: [],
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
      style['color'] = this.titleFontColor + '!important'
      style['background-image'] = 'url(' + bg + ')'
      return style
    },
  },
  watch: {
    color() {
      const { mergeColor } = this

      mergeColor()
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
  mounted() {
    const { mergeColor } = this
    mergeColor()
  },
}
</script>

<style lang="scss" scoped>
.chart_title {
  line-height: 35px;
  height: 35px;
  margin-left: 5px;
  padding-left: 40px;
  white-space: nowrap;
  text-overflow: ellipsis;
  display: inline-block;
  width: 100%;
  text-align: left;
  background-repeat: no-repeat;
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
    right: 20px;
    height: 100%;
    z-index: 2001;
    top: 0px;
    cursor: pointer;
  }
}
</style>
