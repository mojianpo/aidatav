<template>
  <span class="chart_title"
        :longtitle="longtitle + ''"
        :title="title"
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
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
export default {
  name: 'DcTitleBoxNone',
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
      } else {
        let js = this.moreEvents || ''
        if (js) {
          try {
            // eslint-disable-next-line no-new-func
            let func = new Function('dataJson', 'self', js)
            func(this.dataJson, this)
          } catch (error) {
            console.log(error)
          }
        }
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
  padding-left: 15px;
  white-space: nowrap;
  text-overflow: ellipsis;
  display: inline-block;
  width: 100%;
  text-align: left;
  .subtitle {
    width: calc(100% - 120px);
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
    cursor: pointer;
  }
}
</style>
