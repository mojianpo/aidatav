<template>
  <div class="layouts-chart"
       :ref="ref"
       :style="style">
    <div class="layout run-widget dvi-widget"
         @click="rightMenu"
         :style="itemStyle(index)"
         v-for="(subDataJson,index) in datas"
         :key="'layout2' + kk + index">
      <chart-run-widget :dataJson="subDataJson"
                        mode="preview" />
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import ChartRunWidget from '@/views/editchart/chart/others/ChartRunWidget.vue'

export default {
  name: 'layout2Chart',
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
      kk: new Date().getTime(),
      width: 0,
      height: 0,
      ref: 'layout2Chart',
      dataParam: {},
      defaultConfig: {
      },
      mergedConfig: null,
      datas: []
    }
  },
  computed: {
    style () {
      let style = {}
      const { mergedConfig } = this
      if (mergedConfig) {
        let direct = mergedConfig.direct
        if (direct !== 'zuoyou') {
          style['flex-direction'] = 'column'
        } else {
          style['flex-direction'] = 'row'
        }
      }

      return style
    },
    itemStyle () {
      return function (index) {
        let style = {}
        const { mergedConfig } = this
        if (mergedConfig) {
          let direct = mergedConfig.direct
          let firstwh = mergedConfig.firstwh
          if (index % 2 === 0) {
            if (direct === 'shangxia') {
              style['width'] = '100%'
              style['height'] = firstwh
            } else {
              style['flex'] = '0 0 ' + firstwh
            }
          } else {
            if (direct === 'shangxia') {
              style['width'] = '100%'
              style['height'] = 'calc(100% - ' + firstwh + ')'
            } else {
              style['flex'] = '0 0 ' + 'calc(100% - ' + firstwh + ')'
            }
          }
        }
        return style
      }
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs[this.ref]) {
      this.$refs[this.ref].innerHTML = ''
    }
  },
  watch: {},
  components: {
    ChartRunWidget
  },
  created () { },
  mounted () { },
  methods: {
    renderUI () {
      let result = null
      const { mergedConfig } = this
      let functionJs = mergedConfig.functionJs || ''
      if (functionJs) {
        let func = null
        try {
          // eslint-disable-next-line no-new-func
          func = new Function('self', functionJs)
          result = func(this)
        } catch (e) { }
      }
      if (!result) {
        result = [{ type: 'blank' }, { type: 'blank' }]
      } else {
        //
        let newresult = []
        for (let item of result) {
          if (newresult.length < 2) {
            newresult.push(item)
          }
        }
        let index = newresult.length
        if (index < 2) {
          for (; index < 2; index++) {
            newresult.push({ type: 'blank' })
          }
        }

        for (let item of newresult) {
          if (this.dataParam && this.dataParam.srcparam) {
            let srcparam = item.srcparam || {}
            srcparam = deepMerge(srcparam, this.dataParam.srcparam || {})
            item.srcparam = srcparam
          }
          if (this.dataParam && this.dataParam.srcdata) {
            item.srcdata = this.dataParam.srcdata
          }
          if (this.dataParam && this.dataParam.themeId) {
            item.themeId = this.dataParam.themeId
          }
        }

        result = newresult
      }
      return result
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    loadChart (dataParam) {
      this.dataParam = dataParam
      this.calcData()
    },
    onResize () {
      // const { mergedConfig, calcData } = this
      // if (!mergedConfig) return
      // calcData()
    },
    calcData () {
      const { mergeConfig } = this
      mergeConfig()
    },
    mergeConfig () {
      let { dataParam, defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )
      this.datas = this.renderUI()
      // this.kk++
    },
    updateStyle (themeId) {
      this.dataParam['themeId'] = themeId
      this.loadChart(this.dataParam)
    },
    resizeWin () {
      this.initWH(true)
    }
  }
}
</script>

<style lang="scss" scoped>
.layouts-chart {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-content: flex-start;
  justify-content: flex-start;
  z-index: 1;
  .layout {
    display: flex;
    align-content: flex-start;
    justify-content: flex-start;
    position: relative;
  }
}
</style>
