<template>
  <div class="kvcontainer"
       :style="kvcontainerStyle">
    <titlecomp :titledata="data.titledata"/>
    <kvcomp :kvdata="data.kvdata" :kvstyle="data.kvstyle"/>
  </div>
</template>

<script>
import { formatBg, urlImageToBase64 } from '@/utils/index'
import titlecomp from './title.vue'
import kvcomp from './kv.vue'
export default {
  name: '',
  props: {
    data: {
      type: Object,
      default: function () {
        return {
          backgroundImage: 'kaohewarn.png',
          kvdata: [{
            k: 'key',
            v: 'value',
            kvsinglestyle: { width: '100%', height: '100%', display: 'grid', 'grid-template-columns': 0, 'grid-template-rows': 0 },
            kstyle: { 'font-size': '12px', color: 'red' },
            vstyle: { 'font-size': '12px', color: 'red' }
          }],
          kvstyle: { position: 'absolute', left: 0, right: 0 },
          titledata: { name: 'title', style: { position: 'absolute', left: 0, right: 0, 'font-size': '12px', color: 'red' } }
        }
      }
    },
    containerstyle: {
      type: Object,
      default: function () {
        return {
          height: '0px'
        }
      }
    }
  },
  components: {
    titlecomp,
    kvcomp
  },
  data () {
    return {
    }
  },
  computed: {
    kvcontainerStyle () {
      let style = {}
      if (this.data && this.data.backgroundImage) {
        try {
          let bg = formatBg(this.data.backgroundImage)
          if (bg.startsWith('linear')) {
            style['border-image'] = bg
          } else {
            if (bg.indexOf('http:') === 0) {
              bg = urlImageToBase64(bg)
            }
            style['border-image'] = 'url(' + bg + ') 1 fill'
          }
        } catch (e) {
          console.warn(e)
        }
      }
      if (this.data && this.data.shineAble) {
        style['animation'] = 'opacityShine 2s'
        style['animation-iteration-count'] = 'infinite'
      }
      style = Object.assign(style, this.containerstyle)
      return style
    }
  }
}
</script>

<style lang="scss" scoped>
.kvcontainer {
  position: relative;
  border: 1px solid transparent;
  width: 100%;
  height: 100%;
}
</style>
