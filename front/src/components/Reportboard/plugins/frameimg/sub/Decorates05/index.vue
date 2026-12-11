<template>
  <div class="decorates-5">
    <svg xmlns="http://www.w3.org/2000/svg" :width="width" :height="height">
      <polygon class="stroke fill" :points="`15.5 6.5 20.5 0.5 50.5 0.5 55.5 6.5 15.5 6.5`" />
      <polygon class="stroke fill" :stroke="subAttr.colors[1]" :fill="subAttr.colors[0]" :points="`15.5 ${height - 6.5} 20.5 ${height - 0.5} 50.5 ${height - 0.5} 55.5 ${height - 6.5} 15.5 ${
        height - 6.5
      }`" />
      <polygon class="stroke fill" :stroke="subAttr.colors[1]" :fill="subAttr.colors[0]"
        :points="`${width - 15.5} 6.5 ${width - 20.5} 0.5 ${width - 50.5} 0.5 ${width - 55.5} 6.5 ${width - 15.5} 6.5`" />
      <polygon class="stroke fill" :stroke="subAttr.colors[1]" :fill="subAttr.colors[0]" :points="`${width - 15.5} ${height - 6.5} ${width - 20.5} ${height - 0.5} ${width - 50.5} ${height - 0.5} ${
        width - 55.5
      } ${height - 6.5} ${width - 15.5} ${height - 6.5}`" />
      <polygon class="stroke fill" :stroke="subAttr.colors[1]" :fill="subAttr.colors[0]" :points="`15.5 6.5 0.5 ${height / 2} 15.5 ${height - 6.5} ${width - 15.5} ${height - 6.5} ${width - 0.5} ${
        height / 2
      } ${width - 15.5} 6.5 15.5 6.5`" />
      <polyline class="stroke fill-none" :stroke="subAttr.colors[1]"
        :points="`20.5 14.5 8.5 ${height / 2} 20.5 ${height - 14.5}`" />
      <polyline class="stroke fill-none" :stroke="subAttr.colors[1]"
        :points="`${width - 20.5} 14.5 ${width - 8.5} ${height / 2} ${width - 20.5} ${height - 14.5}`" />
    </svg>
  </div>
</template>

<script lang="ts">

export default ({
  name: 'Decorates05',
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
.decorates-5 {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;

  svg {
    position: absolute;
    z-index: -1;
  }

  .fill-none {
    fill: none;
  }
}
</style>
