<template>
  <span class="chart_title"
        :longtitle="longtitle + ''"
        :title="title"
        :style="style"><span class="subtitle"
          :style="modestyle">
      <!--<span class="titleicon"><i class="i0"></i><i class="i1"></i><i class="i2"></i></span>-->{{ formatTitle(title) }}
    </span>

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
import bg from './title.png'
export default {
  name: 'DcTitleBox21',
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
      // style['border-image'] = 'url(' + bg + ') 1 fill'
      style['background'] = 'url(' + bg + ') no-repeat center'
      style['background-size'] = '100% 60%'
      // style['background-position'] = '0 55%'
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
  line-height: 50px;
  height: 50px;
  padding-left: 30px;
  margin-left: 5px;
  white-space: nowrap;
  text-overflow: ellipsis;
  display: inline-block;
  width: calc(100% - 10px);
  text-align: left;
  border: 1px solid transparent;
  .subtitle {
    width: calc(100% - 100px);
    min-width: 40px;
    white-space: nowrap;
    text-overflow: ellipsis;
    display: inline-block;
    padding-left: 2%;
    z-index: 2001;
    line-height: 35px;
    height: 35px;
    vertical-align: top;
    overflow: hidden;
  }
  .titleicon {
    width: 20px;
    height: 100%;
    vertical-align: middle;
    display: inline-flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
  }
  .i0 {
    display: inline-block;
    width: 2px;
    height: 12px;
    margin-right: 2px;
    background-color: #75fbfd;
  }
  .i1 {
    width: 2px;
    height: 8px;
    margin-right: 2px;
    display: inline-block;
    background-color: rgba(117, 251, 253, 0.6);
  }
  .i2 {
    width: 2px;
    height: 4px;
    margin-right: 2px;
    display: inline-block;
    background-color: rgba(117, 251, 253, 0.4);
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
