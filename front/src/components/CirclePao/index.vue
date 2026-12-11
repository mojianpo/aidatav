<template>
    <div class="circle-chart" :ref="ref" :style="style" >
        <div :style="style1"></div>
        <div :style="style2"></div>
        <div :style="valueStyle">
          <div :style="`font-size: ${fontSize}px;text-align:center;font-weight:${fontWeight};`" :title="value">{{value}}</div>
        </div>
    </div>
</template>

<script>

export default {
  name: 'circlePao',
  props: {
    width: Number,
    height: Number,
    status: String,
    level: Number,
    value: Number,
    fontSize: Number,
    color: String,
    fontWeight: String,
    backgroundColor: String
  },
  data () {
    return {
      colormap: { red: '#CF3D64', yellow: '#FFB542', blue: '#74F4F8', green: '#1EC15E' },
      ref: 'circlePao'
    }
  },
  computed: {
    style () {
      let style = {}
      style['width'] = this.width + 'px'
      style['height'] = this.height + 'px'
      return style
    },
    valueStyle () {
      let style = {}
      let level = this.level || 1
      style['border'] = '2px solid ' + this.colormap[this.status || 'blue']
      style['border-radius'] = '50%'
      style['box-shadow'] = 'inset 0 0 10px ' + level + 'px ' + this.colormap[this.status || 'blue']
      style['background-color'] = this.backgroundColor || 'transparent'
      style['display'] = 'flex'
      style['flex-direction'] = 'column'
      style['justify-content'] = 'center'
      style['position'] = 'relative'
      style['color'] = this.color || '#fff'
      style['z-index'] = 3
      let width = 0
      let height = 0
      width = this.width
      height = this.height
      let min = width > height ? height : width || 0
      min = min * 0.55
      style['width'] = min + 'px'
      style['height'] = min + 'px'
      return style
    },
    style1 () {
      let style = {}
      let width = 0
      let height = 0
      width = this.width
      height = this.height
      let min = width > height ? height : width || 0
      style['width'] = min + 'px'
      style['height'] = min + 'px'

      style['border'] = '0px solid ' + this.colormap[this.status || 'blue']
      style['border-radius'] = '50%'
      style['box-shadow'] = 'inset 0 0 10px 5px ' + this.colormap[this.status || 'blue']
      style['opacity'] = 0
      style['position'] = 'absolute'
      style['z-index'] = 1
      style['animation'] = 'warn 1s ease-out'
      style['animation-iteration-count'] = 'infinite'

      return style
    },
    style2 () {
      let style = {}
      let width = 0
      let height = 0
      width = this.width
      height = this.height
      let min = width > height ? height : width || 0
      style['width'] = min + 'px'
      style['height'] = min + 'px'

      style['border'] = '0px solid ' + this.colormap[this.status || 'blue']
      style['border-radius'] = '50%'
      style['box-shadow'] = 'inset 0 0 10px 5px ' + this.colormap[this.status || 'blue']
      style['opacity'] = 0
      style['position'] = 'absolute'
      style['z-index'] = 2
      style['animation'] = 'warn1 1s ease-out'
      style['animation-iteration-count'] = 'infinite'
      return style
    }
  },
  watch: {},
  components: { },
  created () {},
  mounted () {

  },
  methods: {

  },
  beforeDestroy () {

  }
}
</script>

<style lang="scss" scoped>

.circle-chart {
  position: relative;
  overflow: hidden;
  display: inline-flex;
  flex-direction: row;
  justify-content: center;
  flex-wrap: wrap;
  align-items: center;
  z-index: 1;
}
</style>
