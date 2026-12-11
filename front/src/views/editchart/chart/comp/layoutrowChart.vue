<template>
  <div class="layouts-chart scrolllorc"
       :ref="ref"
       :style="style">
    <eno-auto-scroll style="height: 100%;">
      <template v-for="(subDataJson,index) in datas">
        <div class="layout"
             :style="itemStyle(subDataJson,index)"
             @click="rightMenu('','',$event)"
             :key="'layoutcolumn' + index"
             v-if="showItem(subDataJson)">
          <chart-run-widget :dataJson="subDataJson"
                            mode="preview" />
        </div>
      </template>
    </eno-auto-scroll>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import ChartRunWidget from '@/views/editchart/chart/others/ChartRunWidget.vue'
import EnoAutoScroll from '@/components/AutoScroll/index.vue'

export default {
  name: 'layoutcolumnChart',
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
      ref: 'layoutcolumnChart',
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
      return style
    },
    itemStyle () {
      return function (json, index) {
        let style = {}
        const { mergedConfig } = this
        if (mergedConfig) {
          let rowheight = mergedConfig.rowheight
          let marginBottom = mergedConfig.layoutItemMarginBottom
          let config = json.config || {}
          style['width'] = '100%'
          style['margin-bottom'] = marginBottom + 'px'
          style['height'] = rowheight + 'px'
          if (config.width) {
            style['width'] = config.width
          }
          if (config.height) {
            style['height'] = config.height
          }
          if (config.display) {
            style['display'] = config.display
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
    ChartRunWidget,
    EnoAutoScroll
  },
  created () { },
  mounted () {
  },
  methods: {
    showItem (json) {
      const { mergedConfig } = this
      let showJs = mergedConfig.showJs || ''
      let show = true
      if (showJs) {
        let func = null
        try {
          // eslint-disable-next-line no-new-func
          func = new Function('self', 'dataJson', showJs)
          show = func(this, json)
        } catch (e) { }
      }
      return show
    },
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
        result = []
      }

      for (let item of result) {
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
  justify-content: center;
  flex-direction: row;
  z-index: 1;
  overflow-y: auto;
  flex-wrap: wrap;
  .layout {
    display: flex;
    align-content: flex-start;
    justify-content: flex-start;
    position: relative;
  }
}
.layouts-chart::-webkit-scrollbar {
  width: 6px;
}
.layouts-chart::-webkit-scrollbar-thumb {
  background: rgba(39, 93, 128, 0.8);
  border-radius: 20px;
}
.layouts-chart::-webkit-scrollbar-track {
  background: rgba(39, 93, 128, 0);
}
</style>
