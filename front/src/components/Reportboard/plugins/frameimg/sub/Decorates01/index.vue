<template>
  <svg :width="wh.w" :height="wh.h">
    <rect :x="rectX" :y="rectY" :width="wh.w" :height="2" :fill="subAttr.colors[0]">
      <animate attributeName="width" from="0" :to="wh.w" :dur="`${subAttr.dur}s`" calcMode="spline" keyTimes="0;1"
        keySplines=".42,0,.58,1" repeatCount="indefinite" />
    </rect>

    <rect :x="rectX" :y="rectY" :width="5" :height="2" :fill="subAttr.colors[1]">
      <animate attributeName="x" from="0" :to="wh.w" :dur="`${subAttr.dur}s`" calcMode="spline" keyTimes="0;1"
        keySplines="0.42,0,0.58,1" repeatCount="indefinite" />
    </rect>
  </svg>
</template>
<script lang="ts">

export default ({
  name: 'Decorates01',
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
  methods: {

  },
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
