<template>
  <div class="nodata"
       v-if="show">
    <div class="icon"
         v-if="nodata[themeId].imgShow"
         :style="iconStyle">
      <img :src="pagemock + nodata[themeId].imgUrl"
           :style="`width: ${nodata[themeId].imgWidth}px;height: ${nodata[themeId].imgHeight}px;`" />
      <div class="text"
      v-if="nodata[themeId].titleShow"
           :style="`font-size: ${nodata[themeId].titleFontSize}px;color: ${nodata[themeId].titleColor};`">{{nodata[themeId].title}}</div>
    </div>
  </div>
</template>

<script>

export default {
  name: 'nodata',
  props: {
    explain: {
      type: String,
      default: function () {
        return '暂无数据'
      }
    },
    show: {
      type: Boolean,
      default: function () {
        return true
      }
    },
    fontColor: {
      type: String,
      default: function () {
        return '#43484d'
      }
    },
    fontSize: {
      type: Number,
      default: function () {
        return 12
      }
    },
    themeId: {
      type: String,
      default: function () {
        return 'blue'
      }
    }
  },
  data () {
    return {
      // healthImg: require('@/assets/images/nodata.svg')
      nodata: {},
      pagemock: window.g.vue_app_media_api
    }
  },
  watch: {
  },
  created () {
    this.nodata = window.g.nodata || { 'blue': {
      'imgHeight': 120,
      'imgShow': true,
      'imgUrl': '/nodata.svg',
      'imgWidth': 120,
      'title': '暂无数据',
      'titleColor': '#bfd9ff',
      'titleFontSize': 14,
      'titleShow': true
    },
    'white': {
      'imgHeight': 120,
      'imgShow': true,
      'imgUrl': '/nodata.svg',
      'imgWidth': 120,
      'title': '暂无数据',
      'titleColor': '#24515d',
      'titleFontSize': 14,
      'titleShow': true
    }
    }
  },
  computed: {
    healthImg () {
      let srvImg = require('@/assets/images/nodata2.svg')
      if (this.$parent && this.$parent.$el && this.$parent.$el.clientWidth) {
        if (this.$parent.$el.clientWidth > 400 && this.$parent.$el.clientWidth <= 800) {
          srvImg = require('@/assets/images/nodata2.svg')
        } else if (this.$parent.$el.clientWidth > 800 && this.$parent.$el.clientWidth <= 1000) {
          srvImg = require('@/assets/images/nodata2.svg')
        } else if (this.$parent.$el.clientWidth > 1000) {
          srvImg = require('@/assets/images/nodata3.svg')
        }
      }
      return srvImg
    },
    iconStyle () {
      let style = {}
      style['color'] = this.nodata[this.themeId].titleColor
      return style
    },
    showNodataImg () {
      let flag = false
      if (this.$parent && this.$parent.$el && this.$parent.$el.clientWidth) {
        flag = this.$parent.$el.clientWidth > 400
      }
      return flag
    }
  },
  mounted () {

  },
  beforeDestroy () { },
  methods: {
  }
}
</script>

<style lang="scss" scoped>
.nodata {
  z-index: 1000;
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  position: absolute;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  .icon {
    white-space: nowrap;
    overflow: hidden;
    text-align: center;
    .text {
      white-space: nowrap;
      overflow: hidden;
      text-align: center;
      margin-top: 10px;
    }
  }
}
</style>
