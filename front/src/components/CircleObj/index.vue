<template>
  <div class="circle" :ref="ref">

  </div>
</template>

<script>
import autoResize from '@/mixin/autoResize'
import { CircleObj } from './CircleObj.js'

export default {
  name: 'CircleObj',
  props: {
    obj: Object
  },
  mixins: [autoResize],
  data () {
    return {
      ref: 'circle'
    }
  },
  watch: {
    obj: {
      handler (val, oldVal) {
        this.init()
      },
      deep: true,
      immediate: true
    }
  },
  computed: {

  },
  methods: {
    init () {
      this.obj.el = this.$refs[this.ref]
      if (!this.obj.el) {
        return
      }
      this.circleObj = new CircleObj(this.obj, this)
      this.circleObj.init()
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightMenu', { label, value, pos, data })
    }
  },
  mounted () {
    setTimeout(() => { this.init() }, 1000)
  }
}
</script>

<style lang="scss" scoped>
.circle {
  position: relative;
  width: 100%;
  height: 100%;
}
</style>
