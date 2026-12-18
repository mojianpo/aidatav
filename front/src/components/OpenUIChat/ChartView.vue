<template>
  <div>
    <template v-if="table">
      <p v-if="error">{{ error }}，以下是原始数据。</p>
      <el-table :data="records" max-height="360">
        <el-table-column v-for="(label, i) in item.columns" :key="i" :label="label" :prop="String(i)" />
      </el-table>
    </template>
    <div v-else-if="kind === 'plot'" ref="plot" class="plot"></div>
    <div v-else-if="kind === 'native'" class="native-chart">
      <component v-if="view" :is="view" ref="widget" :dataJson="params.json" mode="preview"
                 @hook:mounted="loadWidget" />
    </div>
    <div v-else-if="kind === 'control'">
      <el-date-picker v-if="type === 'dateEvents'" value-format="yyyy-MM-dd" :disabled="busy" @change="answer" />
      <el-select v-else-if="type === 'cascadeTitle' || (type.toLowerCase().includes('filter') && type !== 'btnfilter')"
                 v-model="selected" :disabled="busy" @change="answer">
        <el-option v-for="(row, i) in item.rows" :key="i" :value="row[0]" :label="String(row[0])" />
      </el-select>
      <el-radio-group v-else-if="['tabs', 'htabs', 'menulist'].includes(type)" v-model="selected" :disabled="busy" @change="answer">
        <el-radio-button v-for="(row, i) in item.rows" :key="i" :label="row[0]" />
      </el-radio-group>
      <template v-else>
        <el-button v-for="(row, i) in item.rows" :key="i" :disabled="busy" @click="answer(row[0])">{{ row[0] }}</el-button>
      </template>
    </div>
    <div v-else-if="kind === 'layout'" class="layout" :style="{ gridTemplateColumns: 'repeat(' + tracks + ', minmax(0,1fr))' }">
      <div v-for="(row, i) in item.rows" :key="i">
        <div v-for="(value, j) in row" :key="j">{{ item.columns[j] }}：{{ value }}</div>
      </div>
    </div>
    <div v-else>
      <small v-if="kind === 'preview'">仅预览内容，不执行脚本或访问外部资源</small>
      <pre v-for="(row, i) in item.rows" :key="i">{{ row.join(' · ') }}</pre>
    </div>
  </div>
</template>

<script>
import * as echarts from 'echarts'
import { chartData, chartOption, registry } from './library'

export default {
  props: { item: Object, busy: Boolean },
  data() {
    const { panel, kind } = registry.get(this.item.typeName)
    return { type: panel.type, kind, view: null, selected: null, table: false, error: '' }
  },
  computed: {
    tracks() {
      return this.type === 'layout3' ? 3 : this.type === 'layout2' ? 2 : 1
    },
    records() {
      return this.item.rows.map(row => ({ ...row }))
    }
  },
  methods: {
    answer(value) {
      if (value != null) this.$emit('answer', this.item.title + '：' + value)
    },
    loadWidget() {
      this.$refs.widget.loadChart(this.params)
    },
    fallback(error, reason) {
      this.error = reason || registry.get(this.item.typeName).panel.title + '无法显示'
      this.table = true
      console.warn(this.error, error.message)
    }
  },
  errorCaptured(error) {
    this.fallback(error)
    return false
  },
  async mounted() {
    if (!['native', 'plot'].includes(this.kind)) return
    try {
      // 旧组件可能将字段写入 HTML；模型只可提供纯数据。
      const unsafe = value => typeof value === 'string' && /[<>]|__proto__|^constructor$|^prototype$|javascript:|data:text\/html/i.test(value)
      if (unsafe(this.item.title) || this.item.columns.some(unsafe) || this.item.rows.some(row => row.some(unsafe))) throw Error('需要纯文本数据')
      if (this.kind === 'native') {
        if (['bubbleMap', 'regionalMap', 'flyLineMap', 'mapfiltercurrent'].includes(this.type)) {
          try {
            const response = await fetch(window.g.vue_app_base_api + '/static/mapdata/china.json')
            if (!response.ok || !(await response.json()).features.length) throw Error('地图数据无效')
          } catch (error) {
            this.fallback(error, '未能加载地图底图')
            return
          }
        }
        const { componentType } = registry.get(this.item.typeName).panel
        const module = await import(/* webpackChunkName: 'chart' */ `@/views/editchart/chart/comp/${componentType}.vue`)
        if (this._isDestroyed) return
        this.params = chartData(this.item)
        this.view = module.default
        return
      }
      this.plot = echarts.init(this.$refs.plot)
      this.plot.setOption(chartOption(this.item))
      this.observer = new ResizeObserver(() => this.plot.resize())
      this.observer.observe(this.$refs.plot)
    } catch (error) {
      this.fallback(error)
    }
  },
  beforeDestroy() {
    if (this.observer) this.observer.disconnect()
    if (this.plot) this.plot.dispose()
  }
}
</script>

<style scoped>
.native-chart, .plot { height: var(--chart-height, 280px); position: relative; }
.native-chart { overflow: auto; }
.native-chart > * { width: 100%; height: 100%; }
.layout { display: grid; gap: 8px; }
.layout > div { border: 1px solid #dce3ed; padding: 10px; border-radius: 8px; }
.layout, pre { white-space: pre-wrap; overflow-wrap: anywhere; }
</style>
