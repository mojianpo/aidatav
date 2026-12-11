<template>
  <div ref="chartRef" style="width: 100%; height:100%">
    <div class="qk-frameimg" :style="`
      width: 100%;
      height: 100%;
      overflow: hidden;
      position: absolute;
      display: flex;
      align-items: center;
      z-index: 1;
      padding-left: ${pageData.paddingLeft}px;

    `">
      {{ this.frameimg.text }}
    </div>
    <div style="
        width: 100%;
        height: 100%;
        overflow: hidden;
        position: absolute;
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 0;
      ">
      <component :is="pageData.compName" :subAttr="pageData.subAttr" :width="width" :height="height" />
    </div>

  </div>

</template>

<script>
import Decorates00 from '../sub/Decorates00/index.vue'
import Decorates01 from '../sub/Decorates01/index.vue'
import Decorates02 from '../sub/Decorates02/index.vue'
import Decorates03 from '../sub/Decorates03/index.vue'
import Decorates04 from '../sub/Decorates04/index.vue'
import Decorates05 from '../sub/Decorates05/index.vue'
import Decorates06 from '../sub/Decorates06/index.vue'
import DecoratesNone from '../sub/DecoratesNone.vue'
export default {
  name: 'QkFrameimg', // 这个名字很重要，它就是未来的标签名
  props: {
    frameimg: {
      type: Object,
      default: () => {
        return {
          text: 'text',
          subAttr: {
            type: 'Decorates00',
            colors: ['rgba(0,194,255,1)', 'rgba(0,194,255,0.56)'],
            bgcolor: 'rgba(59,139,255,1)',
            dur: 3
          },
          paddingLeft: 40

        }
      }
    },
    width: {
      type: Number,
      default: () => {
        return 0
      }
    },
    height: {
      type: Number,
      default: () => {
        return 0
      }
    }
  },
  components: {
    Decorates00,
    Decorates01,
    Decorates02,
    Decorates03,
    Decorates04,
    Decorates05,
    Decorates06,
    DecoratesNone
  },
  data () {
    return {
      pageData: {
        width: 0,
        height: 0,
        compName: '',
        subAttr: { type: '', colors: ['#3faacb', '#fff'], dur: 3 },
        paddingLeft: 0

      }
    }
  },
  watch: {
    frameimg: {
      handler (newVal, oldVal) {
        this.init()
      },
      deep: true,
      immediate: true
    }
  },
  created () {
  },
  mounted () {
    this.init()
  },

  methods: {
    init () {
      this.pageData.compName = this.frameimg.subAttr.type || ''
      this.pageData.subAttr = this.frameimg.subAttr
      this.pageData.paddingLeft = this.frameimg.paddingLeft
    }
  }

}
</script>

<style lang="scss" scoped>
.qk-frameimg {
  word-break: break-all;
}
</style>
