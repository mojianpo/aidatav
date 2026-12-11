<template>
  <div class="decorates-2" :style="`width:${wh.w}px; height: ${2}px; animation-duration:${subAttr.dur}s`">
    <svg :width="wh.w" :height="3">
      <polyline :stroke="subAttr.colors[0]" :points="`0, 2.5 ${wh.w}, 2.5`" />
      <polyline :stroke="subAttr.colors[1]" stroke-width="3" stroke-dasharray="20, 80" stroke-dashoffset="-30"
        :points="`0, 2.5 ${wh.w}, 2.5`" />
    </svg>
  </div>
</template>

<script lang="ts">

export default ({
  name: 'Decorates02',
  props: {
    subAttr: {
      require: true,
      type: Object,
      default: () => ({})
    },
    width: {
      require: true,
      type: Number,
      default: () => 0
    },
    height: {
      require: true,
      type: Number,
      default: () => 0
    }
  },
  components: {},
  computed: {
    wh () {
      return { w: this.width, h: this.height }
    },
    rectX () {
      return 0
    },
    rectY () {
      return this.wh.h / 2
    }
  }
})
</script>
<style lang="scss" scoped>
.decorates-2 {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
</style>
