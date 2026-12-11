<template>
  <div class="decorates-3" :style="`width: ${width}px; height: ${height}px`">
    <svg :width="20" :height="20">
      <polyline stroke-width="4" fill="transparent" :stroke="subAttr.colors[0]" points="10, 0 19, 10 10, 20" />
      <polyline stroke-width="2" fill="transparent" :stroke="subAttr.colors[1]" points="2, 0 11, 10 2, 20" />
    </svg>
    <svg :width="20" :height="20">
      <polyline stroke-width="4" fill="transparent" :stroke="subAttr.colors[0]" points="11, 0 2, 10 11, 20" />
      <polyline stroke-width="2" fill="transparent" :stroke="subAttr.colors[1]" points="19, 0 10, 10 19, 20" />
    </svg>
  </div>
</template>

<script lang="ts">

export default ({
  name: 'Decorates03',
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
.decorates-3 {
  display: flex;
  justify-content: space-between;
  align-items: center;

  span {
    text-align: center;
    flex: 1;
  }
}
</style>
