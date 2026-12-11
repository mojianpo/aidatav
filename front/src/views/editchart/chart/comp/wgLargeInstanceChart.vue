<template>
  <div class="wgLargeInstanceChart"
       :ref="ref">
    <span class="chart_title"
          :title="title"
          :style="style"><span class="subtitle"
            :style="modestyle">{{ formatTitle(title) }}</span></span>
    <h4>数据显示</h4>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'

export default {
  name: 'wgLargeInstanceChart',
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      }
    }
  },
  mixins: [autoResize],
  data () {
    return {
      ref: 'wgLargeInstanceChart',
      defaultConfig: {
        options: [],
        columncount: 1
      },
      options: [],
      mergedConfig: null,
      itemWidth: 100,
      rowheight: 300,
      dataParam: {},
      curPos: 0,
      topoData: {}
    }
  },
  computed: {
    style () {
      let style = {}
      style['height'] = this.rowheight + 'px'

      style['width'] = this.itemWidth + '%'
      if (this.options.length <= 1) {
        style['height'] = '100%'
        style['width'] = '100%'
      }
      return style
    }
  },
  watch: {},
  created () { },
  mounted () { },
  methods: {
    formatTitle (title) {
      return title
    },
    getCustomCavansSize () {
      // console.log('执行了getCustomCavansSize')
      const wrapper = this.$refs[this.ref]
      return {
        width: wrapper.offsetWidth,
        height: wrapper.offsetHeight
      }
    },
    interaction (item) {
      let data = item.d || {}
      let label = item.label
      let value = item.value
      let pos = item.pos || {}
      this.rightMenu(label, value, pos, data)
    },
    beforerightMenu (item) {
      if (this.dataParam) {
        if (this.dataParam.beforerightMenu) {
          this.dataParam.beforerightMenu(this.$refs.commonElement, item)
        }
      }
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    calcWidths () { },
    loadChart (dataParam) {
      this.dataParam = dataParam
      // const data = this.dataParam.srcdata ? this.dataParam.srcdata[0] || '' : ''
      // if (data) {
      //   console.log(data)
      // }
    },
    onResize () {
      const { mergedConfig } = this
      if (!mergedConfig) return
      this.loadChart(this.dataParam)
    },
    calcData () {
      const { mergeConfig } = this
      mergeConfig()
    },
    fillOptions () {
      this.options = this.mergedConfig.options || []
    },
    mergeConfig () {
      let { dataParam, defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )

      const { width } = this
      const { columncount, rowheight } = this.mergedConfig
      if (!isNaN(width) && columncount > 0) {
        this.itemWidth = 100 / columncount
      }
      this.rowheight = rowheight
      this.fillOptions()
      let themeId = dataParam.themeId || 'white'
      setTimeout(() => {
        this.$nextTick(() => {
          let ec = this.$refs['topo']
          if (ec) {
            if (!(ec instanceof Array)) {
              ec = [ec]
            }
            for (let i = 0; i < ec.length; i++) {
              if (ec[i] && ec[i].loadChart) {
                let datavo = this.options[i].dataVo
                datavo.layoutMode = this.mergedConfig.layoutMode
                ec[i].loadChart({
                  option: datavo,
                  name: this.options[i].name,
                  themeId: themeId,
                  mode: this.mode,
                  config: this.mergedConfig
                })
              }
            }
          }
        })
      }, 10)
    },
    updateStyle (themeId) {
      this.dataParam['themeId'] = themeId
      this.loadChart(this.dataParam)
    },
    resizeWin () {
      this.initWH(true)
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs[this.ref]) {
      this.$refs[this.ref].innerHTML = ''
    }
  }
}
</script>

<style lang="scss" scoped>
.wgtopo-chart {
  position: relative;
  width: 100%;
  height: 100%;
  overflow-x: hidden;
  overflow-y: hidden;
  display: flex;
  flex-direction: row;
  justify-content: center;
  flex-wrap: wrap;
  z-index: 1;
  .topoitem {
    align-self: stretch;
  }
  .editorMainClass {
    display: flex;
    height: 100%;
    width: 100%;
    box-sizing: border-box;
    min-height: 500px;
    margin-bottom: 20px;
  }
}
.topoEditorMain {
  display: flex;
  flex-direction: column;
  height: calc(100% - 102px);
  border-radius: 4px;
  .topoEditorDiv {
    height: 100%;
    position: relative;
    .legendTopDiv {
      position: relative;
      z-index: 99;
      width: 100%;
      text-align: center;
    }
    .legendBottomDiv {
      position: absolute;
      z-index: 99;
      bottom: 0;
    }
  }
}
</style>
<style lang="scss" scoped>
.chart_title {
  line-height: 35px;
  height: 35px;
  white-space: nowrap;
  text-overflow: ellipsis;
  display: inline-block;
  width: 100%;
  text-align: center;
  justify-content: center;
  background-repeat: no-repeat;
  background-size: 100% 100%;
  background-position: center;
  .subtitle {
    width: calc(100% - 140px);
    min-width: 40px;
    white-space: nowrap;
    text-overflow: ellipsis;
    display: inline-block;
    overflow: hidden;
    z-index: 2001;
  }
}
</style>
