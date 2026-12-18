<template>
  <div>
    <div v-if="!table" ref="plot" style="height: 300px"></div>
    <template v-else>
      <p v-if="item.typeName !== 'Table'">图表无法显示，以下是原始数据。</p>
      <el-table :data="records" max-height="360">
        <el-table-column v-for="(label, i) in item.columns" :key="i" :label="label" :prop="String(i)" />
      </el-table>
    </template>
  </div>
</template>

<script>
import * as echarts from 'echarts'
import { chartOption } from './library'

export default {
  props: { item: Object },
  data() {
    return { table: this.item.typeName === 'Table' }
  },
  computed: {
    records() {
      return this.item.rows.map(row => ({ ...row }))
    }
  },
  mounted() {
    if (this.table) return
    try {
      this.plot = echarts.init(this.$refs.plot)
      this.plot.setOption(chartOption(this.item))
      this.observer = new ResizeObserver(() => this.plot.resize())
      this.observer.observe(this.$refs.plot)
    } catch (error) {
      this.table = true
    }
  },
  beforeDestroy() {
    if (this.observer) this.observer.disconnect()
    if (this.plot) this.plot.dispose()
  }
}
</script>
