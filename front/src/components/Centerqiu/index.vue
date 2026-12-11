<template>
  <div class="qiu-rotat" :style="rootStyle">
    <div class="qiu-rotate-guang" :style="rotateStyle"></div>
    <div class="qiu-rotate-text" :title="item.text" :style="textStyle">{{item.text}}</div>
  </div>
</template>

<script>
import centerq from '@/assets/images/center-q.png'
export default {
  name: 'centerqiu',
  props: {
    item: {
      type: Object,
      default: function () {
        return { fontSize: 14, color: '#333', text: '', width: 150 }
      }
    }
  },
  data () {
    return {}
  },
  watch: {

  },
  created () {},
  computed: {
    rotateStyle () {
      let style = {}
      style['background'] = 'url(' + centerq + ') no-repeat 50% 50%'
      style['animation-name'] = 'rotate-f'
      style['animation-duration'] = '10s'
      style['animation-timing-function'] = 'linear'
      style['animation-iteration-count'] = 'infinite'
      return style
    },
    textStyle () {
      let style = {}
      if (this.item) {
        style['color'] = this.item.color
        style['font-size'] = this.item.fontSize + 'px'
      }

      return style
    },
    rootStyle () {
      let style = {}
      let width = 150
      if (this.item && this.item.width) {
        width = this.item.width
      }
      let w = -width / 2
      style['width'] = width + 'px'
      style['margin'] = w + 'px 0 0 ' + w + 'px'
      return style
    }
  },
  mounted () {},
  beforeDestroy () {},
  methods: {

  }
}
</script>

<style lang="scss" scoped>
.qiu-rotate {
    position: absolute !important;
    top: 50%;
    left: 50%;
}

.qiu-rotate .qiu-rotate-guang {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    -webkit-animation-duration: 5s;
    -moz-animation-duration: 5s;
    -o-animation-duration: 5s;
    animation-duration: 5s;
    animation-iteration-count: infinite;
}

.qiu-rotate .qiu-rotate-text {
    width: 100%;
    height: 100%;
    text-align: center;
    font-weight: bold;
    padding-top: 40%;
    overflow: hidden;
}
</style>
