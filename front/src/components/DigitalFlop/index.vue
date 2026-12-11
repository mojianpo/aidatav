<template>
  <div class="digital-flops-panel" :style="style">
    <dflop :themeId="themeId"
           :color="color"
           :fontSize="fontSize"
           v-for="(v,vi) in  datas"
           :key="vi + key"
           :value="v"
           :ledAble="ledAble"
           :height="height">
    </dflop>
  </div>
</template>

<script>
import dflop from '@/components/DigitalFlop/dflop.vue'
export default {
  name: 'digital-flops',
  props: {
    value: String,
    themeId: String,
    color: String,
    fontSize: Number,
    weimincount: Number,
    ledAble: Boolean,
    height: Number,
    align: String,
    lcdfont: Boolean
  },
  data () {
    return {
      datas: '',
      key: 0
    }
  },
  components: {
    dflop
  },
  watch: {
    value: {
      handler (val, oldVal) {
        this.init()
      },
      deep: true,
      immediate: true
    },
    weimincount: {
      handler (val, oldVal) {
        this.init()
      },
      deep: true,
      immediate: true
    }
  },
  created () {},
  computed: {
    style () {
      let style = {}
      style['text-align'] = this.align
      style['font-family'] = this.lcdfont ? 'lcd' : ''
      return style
    }
  },
  mounted () {},
  beforeDestroy () {},
  methods: {
    init () {
      let len = this.value.length || 0
      let s = ''

      if (this.weimincount && len < this.weimincount) {
        for (let i = 0, count = this.weimincount - len; i < count; i++) {
          s += ' '
        }
      }
      this.datas = s + this.value
      this.key++
    }
  }
}
</script>

<style lang="scss" scoped>
.digital-flops-panel {
  margin: 0;
  padding: 0;
  vertical-align: middle;
}
</style>
