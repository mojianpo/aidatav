<template>
  <svg class="decorates-0" :width="`${width}px`" :height="`${height}px`" :viewBox="`0 0 ${width} ${height}`"
    version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>边框标题</title>
    <defs>
      <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-1">
        <stop :stop-color="subAttr.colors[1]" stop-opacity="0" offset="0%" />
        <stop :stop-color="subAttr.colors[1]" offset="100%" />
      </linearGradient>
    </defs>
    <g id="DVM" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
      <g id="DVM图表" transform="translate(-19.000000, -1373.000000)">
        <g id="边框标题" transform="translate(19.000000, 1373.000000)">
          <path
            :d="`M9.00777743,0.5 L${width},0.5 L${width},${height} L0.5,${height} L0.5,14.8433833 L9.00777743,0.5 Z`"
            id="形状结合" stroke-opacity="0.4" :stroke="subAttr.bgcolor" fill-opacity="0.2" :fill="subAttr.bgcolor" />
          <polygon id="路径-6" :fill="subAttr.colors[0]" fill-rule="nonzero" opacity="0.6" :points="`${width / 2.7} 0 ${
            width / 2.7
          } 1 9.178 1 1 15.002 1 27.5 9.09494702e-13 27.5 8.74765538e-13 14.6278452 8.72301196 0`" />
          <polygon id="路径-6备份" :fill="subAttr.colors[0]" fill-rule="nonzero"
            :points="`${height + 9} 0 ${height + 9} 2 8.943058 2 3.506116 11.6579541 2 10.3420459 8.03594656 0`" />
          <rect id="矩形" fill="#FFFFFF" opacity="0" x="211" y="7" :width="`${width / 1.88}`"
            :height="`${height / 1.21}`" />
          <g :transform="`translate(${width - 450},0)`">
            <path
              :d="`M240,21 L224.681384,${height} L211,${height} L226.318616,21 L240,21 Z M266,21 L250.681384,${height} L237,${height} L252.318616,21 L266,21 Z M293,21 L277.681384,${height} L264,${height} L279.318616,21 L293,21 Z M319,21 L303.681384,${height} L290,${height} L305.318616,21 L319,21 Z M344,21 L328.681384,${height} L315,${height} L330.318616,21 L344,21 Z M371,21 L355.681384,${height} L342,${height} L357.318616,21 L371,21 Z M397,21 L381.681384,${height} L368,${height} L383.318616,21 L397,21 Z M424,21 L408.681384,${height} L395,${height} L410.318616,21 L424,21 Z M450,21 L434.681384,${height} L421,${height} L436.318616,21 L450,21 Z`"
              id="形状" fill="url(#linearGradient-1)" opacity="0.143945313" />
          </g>
          <rect id="矩形" :fill="subAttr.colors[0]" x="20" :y="`${(height - 14) / 2}`" width="2" height="14" />
          <rect id="矩形备份" :fill="subAttr.colors[0]" opacity="0.6" x="26" :y="`${(height - 10) / 2}`" width="2"
            height="10" />
          <rect id="矩形备份-2" :fill="subAttr.colors[0]" opacity="0.397925967" x="32" :y="`${(height - 6) / 2}`" width="2"
            height="6" />
          <polyline stroke-width="2" :stroke="subAttr.colors[1]" :points="`${width - 8}, 0 ${width}, 0 ${width}, 8`" />
        </g>
      </g>
    </g>
  </svg>
</template>

<script lang="ts">

export default ({
  name: 'Decorates00',
  props: {
    subAttr: {
      require: true,
      type: Object,
      default: () => ({})
    },
    width: {
      require: true,
      type: Number,
      default: () => 100
    },
    height: {
      require: true,
      type: Number,
      default: () => 100
    }
  },
  watch: {
    width: {
      handler (val, oldVal) {
      },
      immediate: true
    }
  },
  components: {},
  methods: {

    // const wh = computed(() => {
    //   return { w: props.width, h: props.height }
    // })

    // const rectX = computed(() => 0)
    // const rectY = computed(() => wh.value.h / 2)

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
<style lang="scss" scoped>
.decorates-0 {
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
