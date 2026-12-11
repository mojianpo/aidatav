<template>
  <div class="wgapptopo-chart topoEditorMain"
       :ref="ref">

    <topo-editor ref="topoEditor"
                 :data="topoData"
                 :dataParam="dataParam"
                 v-if="dataParam && dataParam.obj"
                 main-class="editorMainClass"
                 :get-custom-cavans-size="getCustomCavansSize"
                 :edit-mode="false"
                 @rightmenuevent="rightMenu" />
    <div class="tuli"
         v-if="dataParam && dataParam.obj && dataParam.obj.showLegend">
      <p>
        <img :src="chealthImg" />
        <span>容器化应用</span>
      </p>
      <p>
        <img :src="healthImg" />
        <span>非容器化应用</span>
      </p>
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import TopoEditor from '@/components/TopoEditor/index'
import { formatTopoDataToG6ForContainer } from '@/components/TopoEditor/util'
import eventBus from '@/utils/bus'

export default {
  name: 'wgapptopoChart',
  props: {
    mode: {
      type: String,
      default: function() {
        return 'preview'
      }
    }
  },
  mixins: [autoResize],
  data() {
    return {
      ref: 'wgtopo',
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
      topoData: {},
      chealthImg: require('@/assets/images/g6-icons/node/state_zhengchang_c.svg'),
      healthImg: require('@/assets/images/g6-icons/node/state_zhengchang.svg')
    }
  },
  computed: {},
  watch: {},
  components: {
    TopoEditor
  },
  created() {},
  mounted() {},
  methods: {
    getCustomCavansSize() {
      // console.log('执行了getCustomCavansSize')
      const wrapper = this.$refs[this.ref]
      return {
        width: wrapper.offsetWidth,
        height: wrapper.offsetHeight
      }
    },
    interaction(item) {
      let data = item.d || {}
      let label = item.label
      let value = item.value
      let pos = item.pos || {}
      this.rightMenu(label, value, pos, data)
    },
    beforerightMenu(item) {
      if (this.dataParam) {
        if (this.dataParam.beforerightMenu) {
          this.dataParam.beforerightMenu(this.$refs.commonElement, item)
        }
      }
    },
    rightMenu({ label, value, pos, data }) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    calcWidths() {},
    loadChart(dataParam) {
      this.dataParam = dataParam
      const data =
        this.dataParam.srcdata && this.dataParam.srcdata.length > 0
          ? this.dataParam.srcdata[0]
          : ''
      if (data) {
        data.nodes.forEach((item, index) => {
          item.themeId = dataParam.themeId
          data.nodes[index].tipData = {}
          item.icon = item.imageBase64
          if (item.type !== '应用') {
            item.comboId = 'A'
          }
          if (item.type === '应用') {
            item.comboId = 'B'
          }
          data.nodes[index].fontSize = dataParam.obj.labelfontSize
          data.nodes[index].fontColor = dataParam.obj.labelcolor
        })
        data.edges.forEach((item, index) => {
          item.themeId = dataParam.themeId
        })
        this.$nextTick(() => {
          const g6TopoData = formatTopoDataToG6ForContainer(data)
          this.topoData = g6TopoData
          setTimeout(() => {
            this.$refs.topoEditor.refreshTopo(g6TopoData) // 刷新拓扑图
            // this.$refs.topoEditor.refreshLegend(data)// 刷新图例
          }, 1500)
        })
      }
    },
    onResize() {
      const { mergedConfig } = this
      if (!mergedConfig) return
      this.loadChart(this.dataParam)
    },
    calcData() {
      const { mergeConfig } = this
      mergeConfig()
    },
    fillOptions() {
      this.options = this.mergedConfig.options || []
    },
    mergeConfig() {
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
    updateStyle(themeId) {
      this.dataParam['themeId'] = themeId
      this.loadChart(this.dataParam)
    },
    resizeWin() {
      eventBus.$emit('changeTopoEditorSize')
      this.initWH(true)
    }
  },
  beforeDestroy() {
    this.dataParam = {}
    if (this.$refs[this.ref]) {
      this.$refs[this.ref].innerHTML = ''
    }
  }
}
</script>

<style lang="scss" scoped>
.wgapptopo-chart {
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
    padding: 0;
  }
}
.topoEditorMain {
  display: flex;
  flex-direction: column;
  height: calc(100% - 102px);
  padding: 0px !important;
  // border-radius: 4px;
  .topoEditorDiv {
    height: 100%;
    position: relative;
    .legendTopDiv {
      position: absolute;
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
.tuli {
  z-index: 10000;
  position: absolute;
  top: 8px;
  left: 8px;
  text-align: left;
  width: 100%;
  span {
    vertical-align: top;
    line-height: 26px;
    padding-left: 8px;
    font-size: 12px;
  }
  img {
    width: 24px;
    height: 24px;
  }
}
</style>
