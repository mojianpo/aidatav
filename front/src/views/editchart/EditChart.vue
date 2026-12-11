<template>
  <div class="editchart-chart">
    <run-chart :dataJson="dataJson"
               mode="edit"
               ref="runChart" />
  </div>
</template>

<script>
import RunChart from '@/views/editchart/chart/runchart/RunChart.vue'
export default {
  name: 'EditChart',
  props: {
    dataJson: {
      type: Object,
      default: function () {
        return {}
      }
    }
  },

  components: {
    RunChart
  },
  mounted () {},
  methods: {
    setForbidUpdate (flag) {
      if (this.$refs.runChart) {
        this.$refs.runChart.setForbidUpdate(flag)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.editchart-chart {
  width: 100%;
  height: 100%;
  position: relative;
  box-shadow: 0 0 6px 0 rgba(0,0,0,0.14);
}
</style>
