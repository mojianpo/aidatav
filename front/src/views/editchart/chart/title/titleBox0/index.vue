<template>
  <span class="chart_title"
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
import { Base64 } from 'js-base64'
export default {
  name: 'DcTitleBox0',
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
        style['width'] = '65%'
      }
      return style
    },
    style() {
      let style = {}
      if (this.titleFontColor === null) {
        style['color'] = 'inherit!important'
      } else {
        style['color'] = this.titleFontColor + '!important'
      }
      style['font-size'] = this.titleFontSize + 'px'
      let c1 = '#1dc1f5'
      let c0 = '#00b7ff'
      if (this.mergedColor && this.mergedColor.length > 1) {
        c0 = this.mergedColor[0]
        c1 = this.mergedColor[1]
      }
      let svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 640.12 43.5"><defs><style>.cls-1{isolation:isolate;}.cls-2{fill:#fff;opacity:0;}.cls-3{fill:${c1};}.cls-4,.cls-8{fill:none;stroke-miterlimit:10;stroke-width:0.5px;}.cls-4{stroke:#93cbff;}.cls-5{mask:url(#mask);}.cls-6{opacity:0.35;mix-blend-mode:screen;}.cls-7{fill:${c0};}.cls-8{stroke:${c0};}.cls-9{filter:url(#luminosity-invert);}</style><filter id="luminosity-invert" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feColorMatrix values="-1 0 0 0 1 0 -1 0 0 1 0 0 -1 0 1 0 0 0 1 0"/></filter><mask id="mask" x="104" y="-2.08" width="412" height="48" maskUnits="userSpaceOnUse"><g class="cls-9"><image width="412" height="48" transform="translate(104 -2.08)" xlink:href="data:image/png;base64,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"/></g></mask></defs><title>边框</title><g class="cls-1"><g id="图层_2" data-name="图层 2"><g id="图层_1-2" data-name="图层 1"><rect class="cls-2" y="6.25" width="640.12" height="31"/><polygon class="cls-3" points="442.58 43.25 167.46 43.25 107.46 0.25 512.58 0.25 442.58 43.25"/><polygon class="cls-4" points="442.58 43.25 167.46 43.25 107.46 0.25 512.58 0.25 442.58 43.25"/><g class="cls-5"><g class="cls-6"><polygon class="cls-7" points="442.58 43.25 167.46 43.25 107.46 0.25 512.58 0.25 442.58 43.25"/><polygon class="cls-8" points="442.58 43.25 167.46 43.25 107.46 0.25 512.58 0.25 442.58 43.25"/></g></g></g></g></g></svg>`

      let bg = 'data:image/svg+xml;base64,' + Base64.encode(svg)
      // style['background-image'] = 'url(' + bg + ')'
      // if (this.title && this.title.length <= 10) {
      //   style['background-size'] = '100% 100%'
      // }
      style['border'] = '1px solid'
      style['border-image'] = 'url(' + bg + ') 1 fill'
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
    // moreopen() {
    //   let url = this.moreurl || ''
    //   if (url) {
    //     window.open(url, '_blank')
    //   }
    // },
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
  display: inline-block;
  width: 100%;
  text-align: center;
  justify-content: center;
  background-repeat: no-repeat;
  background-size: 100% 100%;
  background-position: center;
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
