<template>
  <div class="decorates-6">
    <svg width="12px" :height="height / 2" style="padding: 0px">
      <rect :x="0" :y="0" :width="12" :height="height / 2" :fill="subAttr.colors[0]" />
    </svg>
  </div>
</template>

<script lang="ts">

export default ({
  name: 'Decorates06',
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
.decorates-6 {
  position: relative;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  width: 100%;

  svg {
    position: absolute;
    z-index: -1;
  }

  .fill-none {
    fill: none;
  }
}
</style>
