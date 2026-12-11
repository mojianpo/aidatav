<template>
  <div class="chart-widget">
    <chart-run-widget :dataJson="dataJson"
               mode="preview"
               ref="runchart" />
  </div>
</template>

<script>
import ChartRunWidget from '@/views/editchart/chart/others/ChartRunWidget.vue'

export default {
  name: 'chartWidget',
  props: {},
  watch: {},
  data () {
    return {
      dataJson: {}
    }
  },
  components: {
    ChartRunWidget
  },
  created () {},
  mounted () {},
  methods: {
    updateStyle (themeId) {
      if (this.$refs.runchart && this.$refs.runchart.updateStyle) {
        this.$refs.runchart.updateStyle(themeId)
      }
    },
    loadChart (dataJson) {
      this.dataJson = dataJson
    }
  }
}
</script>

<style lang="scss" scoped>
.chart-widget {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
