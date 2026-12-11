<template>
  <div class="none-chart"
       ref="noneElement">
    <h4 v-if="mode ==='edit'">{{$t('charts.none')}}</h4>
  </div>
</template>

<script>
import autoResize from '@/mixin/autoResize'
export default {
  name: 'noneChart',
  mixins: [autoResize],
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      }
    }
  },
  data () {
    return {
      dataParam: {}
    }
  },
  watch: {},
  components: {},
  computed: {},
  mounted () {},
  methods: {
    disposeDom () {},
    loadChart (dataParam) {
      this.dataParam = dataParam
    }
  }
}
</script>

<style lang="scss" scoped>
.none-chart {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0 auto;
  z-index: 1;
  h4 {
    width: 100%;
    line-height: 100%;
    font-size: 16px;
    text-align: center;
    vertical-align: middle;
  }
}
</style>
