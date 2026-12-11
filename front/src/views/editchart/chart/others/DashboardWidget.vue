<template>
  <div class="dashboard-widget">
    <drag-grid-layout ref="dragGridLayout"
                      :chartLayout="dataJson"
                      :getDashboardList="getDashboardList"
                      :drag="false"
                      :controlToolBar="true"
                      > </drag-grid-layout>
  </div>
</template>

<script>
import DragGridLayout from '@/components/GridLayout/DragGridLayout'
export default {
  name: 'dashboardWidget',
  props: {},
  data () {
    return {
      dataJson: []
    }
  },
  watch: {},
  components: {
    DragGridLayout
  },
  created () {},
  mounted () {},
  methods: {
    updateStyle (themeId) {
      if (this.$refs.dragGridLayout && this.$refs.dragGridLayout.updateStyle) {
        this.$refs.dragGridLayout.updateStyle(themeId)
      }
    },
    getDashboardList () {},
    disposeDom () {

    },
    chartinit () {

    },
    loadChart (dataJson, themeId) {
      this.dataJson = dataJson
      this.chartinit()
    }
  }
}
</script>

<style lang="scss" scoped>
.dashboard-widget {
  height: 100%;
  width: 100%;
  position: relative;
}
</style>
