<template>
  <span class="chart_title"
        :longtitle="longtitle + ''"
        :title="title"
        :style="style"><span class="subtitle"
          :style="modestyle">{{ formatTitle(title) }}&nbsp;<i style="height:10px;display:block;width:100%;"></i></span>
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
import bg from '@/assets/images/title/0.png'
export default {
  name: 'DcTitleBox15',
  props: {
    more: {
      type: String,
      default: () => ''
    },
    moreurl: {
      type: String,
      default: () => ''
    },
    title: {
      type: String,
      default: () => ''
    },
    color: {
      type: Array,
      default: () => []
    },
    titleFontColor: {
      type: String,
      default: null
    },
    titleFontSize: {
      type: Number,
      default: null
    },
    mode: {
      type: String,
      default: 'preview'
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
  data () {
    return {
      defaultColor: ['#1dc1f5', '#1dc1f5'],

      mergedColor: []
    }
  },
  computed: {
    modestyle () {
      let style = {}
      if (this.$route.path.indexOf('sharepage') >= 0) {
        // style['width'] = '100%'
      }
      return style
    },
    longtitle () {
      if (this.title && this.title.length >= 10) {
        return true
      } else {
        return false
      }
    },
    style () {
      let style = {}
      style['font-size'] = this.titleFontSize + 'px'
      style['color'] = this.titleFontColor + '!important'
      style['background-image'] = 'url(' + bg + ')'
      return style
    }
  },
  watch: {
    color () {
      const { mergeColor } = this

      mergeColor()
    }
  },
  methods: {
    moreopen () {
      let url = this.moreurl || ''
      if (url) {
        window.open(url, '_blank')
      }
    },
    formatTitle (title) {
      return title
    },
    mergeColor () {
      const { color, defaultColor } = this

      this.mergedColor = deepMerge(deepClone(defaultColor, true), color || [])
    }
  },
  mounted () {
    const { mergeColor } = this
    mergeColor()
  }
}
</script>

<style lang="scss" scoped>
.chart_title {
  white-space: nowrap;
  text-overflow: ellipsis;
  display: inline-block;
  width: 100%;
  text-align: center;
  padding-bottom: 10px;
  background-size: 70% 100%;
  background-position-x: -10px;
  background-position: bottom;
  background-repeat: no-repeat;
  .subtitle {
    text-align: center;
    white-space: nowrap;
    text-overflow: ellipsis;
    display: inline;
    z-index: 2001;
    overflow: hidden;
  }
  .more {
    position: absolute;
    right: 15px;
    height: 100%;
    z-index: 2001;
    top: 10px;
    cursor: pointer;
  }
}
</style>
