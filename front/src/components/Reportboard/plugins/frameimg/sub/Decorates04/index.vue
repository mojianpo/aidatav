<template>
  <svg :width="width" :height="height">
    <polyline :stroke="subAttr.colors[1]" stroke-width="2" :points="`0, ${height / 2} ${width}, ${height / 2}`" />

    <polyline :stroke="subAttr.colors[0]" stroke-width="2"
      :points="`5, ${height / 2} ${width * 0.2 - 3}, ${height / 2}`" :stroke-dasharray="`0, ${width * 0.2}`"
      fill="freeze">
      <animate :id="animationId2" attributeName="stroke-dasharray" :values="`0, ${width * 0.2};${width * 0.2}, 0;`"
        :dur="subAttr.dur" :begin="`${animationId1}.end`" fill="freeze" />
      <animate attributeName="stroke-dasharray" :values="`${width * 0.2}, 0;0, ${width * 0.2}`" dur="0.01s"
        :begin="`${animationId7}.end`" fill="freeze" />
    </polyline>

    <polyline :stroke="subAttr.colors[0]" stroke-width="2"
      :points="`${width * 0.2 + 3}, ${height / 2} ${width * 0.8 - 3}, ${height / 2}`"
      :stroke-dasharray="`0, ${width * 0.6}`">
      <animate :id="animationId4" attributeName="stroke-dasharray" :values="`0, ${width * 0.6};${width * 0.6}, 0`"
        :dur="subAttr.dur" :begin="`${animationId3}.end + 1s`" fill="freeze" />
      <animate attributeName="stroke-dasharray" :values="`${width * 0.6}, 0;0, ${width * 0.6}`" dur="0.01s"
        :begin="`${animationId7}.end`" fill="freeze" />
    </polyline>

    <polyline :stroke="subAttr.colors[0]" stroke-width="2"
      :points="`${width * 0.8 + 3}, ${height / 2} ${width - 5}, ${height / 2}`" :stroke-dasharray="`0, ${width * 0.2}`">
      <animate :id="animationId6" attributeName="stroke-dasharray" :values="`0, ${width * 0.2};${width * 0.2}, 0`"
        :dur="subAttr.dur" :begin="`${animationId5}.end + 1s`" fill="freeze" />
      <animate attributeName="stroke-dasharray" :values="`${width * 0.2}, 0;0, ${width * 0.3}`" dur="0.01s"
        :begin="`${animationId7}.end`" fill="freeze" />
    </polyline>

    <circle cx="2" :cy="height / 2" r="2" :fill="subAttr.colors[1]">
      <animate :id="animationId1" attributeName="fill" :values="`${subAttr.colors[1]};${subAttr.colors[0]}`"
        :begin="`0s;${animationId7}.end`" dur="0.3s" fill="freeze" />
    </circle>

    <circle :cx="width * 0.2" :cy="height / 2" r="2" :fill="subAttr.colors[1]">
      <animate :id="animationId3" attributeName="fill" :values="`${subAttr.colors[1]};${subAttr.colors[0]}`"
        :begin="`${animationId2}.end`" dur="0.3s" fill="freeze" />
      <animate attributeName="fill" :values="`${subAttr.colors[1]};${subAttr.colors[1]}`" dur="0.01s"
        :begin="`${animationId7}.end`" fill="freeze" />
    </circle>

    <circle :cx="width * 0.8" :cy="height / 2" r="2" :fill="subAttr.colors[1]">
      <animate :id="animationId5" attributeName="fill" :values="`${subAttr.colors[1]};${subAttr.colors[0]}`"
        :begin="`${animationId4}.end`" dur="0.3s" fill="freeze" />
      <animate attributeName="fill" :values="`${subAttr.colors[1]};${subAttr.colors[1]}`" dur="0.01s"
        :begin="`${animationId7}.end`" fill="freeze" />
    </circle>

    <circle :cx="width - 2" :cy="height / 2" r="2" :fill="subAttr.colors[1]">
      <animate :id="animationId7" attributeName="fill" :values="`${subAttr.colors[1]};${subAttr.colors[0]}`"
        :begin="`${animationId6}.end`" dur="0.3s" fill="freeze" />
      <animate attributeName="fill" :values="`${subAttr.colors[1]};${subAttr.colors[1]}`" dur="0.01s"
        :begin="`${animationId7}.end`" fill="freeze" />
    </circle>
  </svg>
</template>

<script lang="ts">

export default ({
  name: 'Decorates04',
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
  data () {
    return {
      id: new Date().getTime(),
      animationId1: `d10ani1${this.id}`,
      animationId2: `d10ani2${this.id}`,
      animationId3: `d10ani3${this.id}`,
      animationId4: `d10ani4${this.id}`,
      animationId5: `d10ani5${this.id}`,
      animationId6: `d10ani6${this.id}`,
      animationId7: `d10ani7${this.id}`
    }
  },
  // setup(props) {
  //   const wh = computed(() => {
  //     return { w: props.width, h: props.height }
  //   })

  //   const rectX = computed(() => 0)
  //   const rectY = computed(() => wh.value.h / 2)
  //   const id = new Date().getTime()

  //   const animationId1 = `d10ani1${id}`
  //   const animationId2 = `d10ani2${id}`
  //   const animationId3 = `d10ani3${id}`
  //   const animationId4 = `d10ani4${id}`
  //   const animationId5 = `d10ani5${id}`
  //   const animationId6 = `d10ani6${id}`
  //   const animationId7 = `d10ani7${id}`

  //   return {
  //     wh,
  //     rectX,
  //     rectY,
  //     animationId1,
  //     animationId2,
  //     animationId3,
  //     animationId4,
  //     animationId5,
  //     animationId6,
  //     animationId7,
  //   }
  // },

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
