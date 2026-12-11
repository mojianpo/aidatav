<template>
  <div class="blank-chart">
  </div>
</template>

<script>
import autoResize from '@/mixin/autoResize'
export default {
  name: 'blankChart',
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
.blank-chart {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0 auto;
  text-align: center;
  vertical-align: middle;
  z-index: 1;
}
</style>
